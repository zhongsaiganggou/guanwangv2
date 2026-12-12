/**
 * ZhongSai V2 - Project Inquiry API
 * Cloudflare Pages Function: POST /api/project-inquiry
 *
 * Flow: Turnstile verify -> Server validation -> D1 lead persist -> R2 file persist -> Optional webhook
 */

const ALLOWED_EXTENSIONS = ['pdf', 'dwg', 'dxf', 'jpg', 'jpeg', 'png', 'xls', 'xlsx'];
const ALLOWED_MIME_PREFIXES = ['application/pdf', 'image/', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml'];
const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25MB per file
const MAX_TOTAL_SIZE = 75 * 1024 * 1024; // 75MB total
const MAX_TEXT_LENGTH = 5000;

// Stable project-stage codes — single source of truth for the form value,
// webhook payload, D1 column and Google Sheet column. Display labels live in
// the UI only, so wording can change without splitting the data.
const PROJECT_STAGE_CODES = [
  'planning',            // 规划阶段 / Planning
  'drawing_in_progress', // 图纸设计中 / Drawings in Progress
  'ready_for_quote',     // 准备报价 / Ready for Quotation
  'tendering',           // 招标中 / Tendering
  'procurement',         // 采购阶段 / Procurement
  'plan_idea',           // 有建厂想法（仅概念） / Plan idea (concept only)
  'site_no_drawings',    // 有地没图纸 / Site only, no drawings
  'design_needed',       // 想做图纸 / 需要设计支持 / Design needed
  'installation',        // 准备安装 / Ready for installation
];

const PROJECT_STAGE_LABELS = {
  planning: { zh: '规划阶段', en: 'Planning' },
  drawing_in_progress: { zh: '图纸设计中', en: 'Drawings in Progress' },
  ready_for_quote: { zh: '准备报价', en: 'Ready for Quotation' },
  tendering: { zh: '招标中', en: 'Tendering' },
  procurement: { zh: '采购阶段', en: 'Procurement' },
  plan_idea: { zh: '有建厂想法（仅概念）', en: 'Plan idea (concept only)' },
  site_no_drawings: { zh: '有地没图纸', en: 'Site only, no drawings' },
  design_needed: { zh: '想做图纸 / 需要设计支持', en: 'Design needed (detailing support)' },
  installation: { zh: '准备安装', en: 'Ready for installation' },
};

// Pre-0004 submissions and cached pages may still send the old display text;
// map it forward so the column stays within the stable code set. Historical
// rows are not rewritten.
const PROJECT_STAGE_LEGACY = {
  '规划阶段': 'planning',
  'Planning': 'planning',
  '前期了解/做预算': 'planning',
  'Early research / budgeting': 'planning',
  '图纸设计中': 'drawing_in_progress',
  'Drawings in Progress': 'drawing_in_progress',
  '准备报价': 'ready_for_quote',
  'Ready for Quotation': 'ready_for_quote',
  '已有图纸找报价': 'ready_for_quote',
  'Have drawings, need quote': 'ready_for_quote',
  '招标中': 'tendering',
  'Tendering': 'tendering',
  '采购阶段': 'procurement',
  'Procurement': 'procurement',
  '近期准备下单': 'procurement',
  'Ready to order soon': 'procurement',
  '有建厂想法（仅概念）': 'plan_idea',
  'Plan idea (concept only)': 'plan_idea',
  '先了解对比一下': 'plan_idea',
  'Just comparing options': 'plan_idea',
  '有地没图纸': 'site_no_drawings',
  'Site only, no drawings': 'site_no_drawings',
  '想做图纸 / 需要设计支持': 'design_needed',
  'Design needed (detailing support)': 'design_needed',
  '准备安装': 'installation',
  'Ready for installation': 'installation',
};

function normalizeProjectStage(value) {
  if (typeof value !== 'string') return '';
  const raw = value.trim();
  if (!raw) return '';
  const lower = raw.toLowerCase();
  if (PROJECT_STAGE_CODES.includes(lower)) return lower;
  return PROJECT_STAGE_LEGACY[raw] || PROJECT_STAGE_LEGACY[lower] || '';
}

function projectStageLabel(code, lang) {
  const entry = PROJECT_STAGE_LABELS[code];
  if (!entry) return '';
  return lang === 'zh' ? entry.zh : entry.en;
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Frame-Options': 'DENY',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    },
  });
}

function sanitizeText(value, maxLen = MAX_TEXT_LENGTH) {
  if (typeof value !== 'string') return '';
  let cleaned = value.trim();
  // Remove control characters except common whitespace
  cleaned = cleaned.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  if (cleaned.length > maxLen) cleaned = cleaned.substring(0, maxLen);
  return cleaned;
}

function isValidEmail(email) {
  if (!email) return true; // optional
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function generateId() {
  // crypto.randomUUID is available in Cloudflare Workers
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'lead-' + Date.now() + '-' + Math.random().toString(36).substring(2, 10);
}

async function verifyTurnstile(token, secret, remoteIp) {
  if (!secret) {
    return { success: false, error: 'TURNSTILE_SECRET_NOT_CONFIGURED' };
  }
  try {
    const formData = new FormData();
    formData.append('secret', secret);
    formData.append('response', token);
    if (remoteIp) formData.append('remoteip', remoteIp);

    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: formData,
    });
    const result = await response.json();
    return { success: result.success === true, error: result.success ? null : (result['error-codes'] || ['verification_failed']).join(',') };
  } catch (err) {
    return { success: false, error: 'TURNSTILE_VERIFY_ERROR' };
  }
}

function validateLead(data) {
  const errors = {};
  const hasDrawings = data.has_drawings === true || data.has_drawings === 'true' || data.has_drawings === '1' || data.active_path === 'drawings';

  const wechat = (data.wechat || '').trim();
  const phone = (data.phone || '').trim();
  const email = (data.email || '').trim();

  // Contact rule: at least one reachable channel (WhatsApp/phone, WeChat, or email).
  // WeChat must NOT be mandatory — overseas buyers mostly use WhatsApp.
  if (!wechat && !phone && !email) {
    errors.contact = 'Please provide at least one contact method (WhatsApp/phone, WeChat, or email)';
  }

  // Email optional but validate format if provided
  if (data.email && data.email.trim() && !isValidEmail(data.email.trim())) {
    errors.email = 'Invalid email format';
  }

  return { errors, hasDrawings };
}

export async function onRequestPost(context) {
  const { request, env, waitUntil } = context;
  const requestId = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : 'req-' + Date.now();

  try {
    const contentType = request.headers.get('content-type') || '';
    let formData;
    let fields = {};
    let files = [];

    if (contentType.includes('multipart/form-data')) {
      formData = await request.formData();
      for (const [key, value] of formData.entries()) {
        if (value instanceof File) {
          files.push({ field: key, file: value });
        } else {
          fields[key] = value;
        }
      }
    } else {
      // Try JSON
      try {
        fields = await request.json();
      } catch {
        return jsonResponse({ success: false, code: 'INVALID_CONTENT_TYPE', message: 'Expected multipart/form-data or JSON' }, 400);
      }
    }

    // Normalize browser field names to the API/database schema.
    fields.project_country = fields.project_country || fields.country || '';
    fields.calling_code = fields.calling_code || fields.phone_code || '';
    fields.project_type = fields.project_type || fields.projectType || fields.building_type || '';
    fields.intended_use = fields.intended_use || fields.intendedUse || '';
    fields.crane_requirement = fields.crane_requirement || fields.hasCrane || '';
    fields.form_path = fields.form_path || fields.active_path || '';
    fields.source_page = fields.source_page || fields.submission_page || '';
    fields.wind_load = fields.wind_load || fields.windLoad || '';
    fields.snow_load = fields.snow_load || fields.snowLoad || '';
    fields.seismic_requirement = fields.seismic_requirement || fields.seismicRequirement || '';
    fields.crane_capacity = fields.crane_capacity || fields.craneCapacity || '';
    fields.equipment_load = fields.equipment_load || fields.equipmentLoad || '';
    fields.project_stage = fields.project_stage || fields.projectStage || '';
    fields.customer_type = fields.customer_type || fields.customerType || '';
    fields.area_range = fields.area_range || fields.areaRange || '';

    // Honeypot check
    if (fields.website || fields.company_hp || fields.hp_field) {
      // Silently accept but mark as spam - don't reveal it's a honeypot
      return jsonResponse({ success: true, lead_id: 'filtered', message: 'Received' }, 200);
    }

    // Turnstile verification
    const turnstileToken = fields['cf-turnstile-response'] || fields.turnstile_token || fields.token;
    if (!turnstileToken) {
      return jsonResponse({ success: false, code: 'TURNSTILE_MISSING', message: 'Verification token is required' }, 400);
    }

    const turnstileSecret = env.TURNSTILE_SECRET_KEY;
    const remoteIp = request.headers.get('cf-connecting-ip') || '';
    const turnstileResult = await verifyTurnstile(turnstileToken, turnstileSecret, remoteIp);

    if (!turnstileResult.success) {
      return jsonResponse({
        success: false,
        code: 'TURNSTILE_FAILED',
        message: fields.language === 'zh' ? '验证失败，请重新提交。' : 'Verification failed. Please try again.',
      }, 400);
    }

    // Server-side validation
    const { errors, hasDrawings } = validateLead(fields);
    if (Object.keys(errors).length > 0) {
      return jsonResponse({ success: false, code: 'VALIDATION_ERROR', message: 'Please check required fields', errors }, 422);
    }

    // Reject invalid selected files before creating a lead. Upload itself remains optional.
    let totalSize = 0;
    for (const { file } of files) {
      totalSize += file.size;
      const ext = (file.name.split('.').pop() || '').toLowerCase();
      const mime = file.type || '';
      const mimeValid = ALLOWED_MIME_PREFIXES.some(prefix => mime.startsWith(prefix)) || mime === '';
      if (!ALLOWED_EXTENSIONS.includes(ext) || !mimeValid) {
        return jsonResponse({ success: false, code: 'INVALID_FILE', message: 'Unsupported file type' }, 400);
      }
      if (file.size > MAX_FILE_SIZE) {
        return jsonResponse({ success: false, code: 'FILE_TOO_LARGE', message: 'A file exceeds the 25MB limit' }, 400);
      }
    }
    if (totalSize > MAX_TOTAL_SIZE) {
      return jsonResponse({ success: false, code: 'FILES_TOO_LARGE', message: 'Total upload size exceeds the 75MB limit' }, 400);
    }

    // Check D1 binding
    if (!env.LEADS_DB) {
      return jsonResponse({ success: false, code: 'D1_NOT_CONFIGURED', message: 'Database not configured' }, 500);
    }

    // Generate lead ID
    const leadId = generateId();
    const language = fields.language === 'zh' ? 'zh' : 'en';
    // QA/test submissions are identified by a deliberately specific internal
    // marker in the name field ("v2 qa test"). Ordinary client names cannot
    // match this marker. A client-supplied test_record flag is never used as
    // the decision input here — it is only recorded for audit purposes.
    //
    // Additionally, PREVIEW_MODE=true (set only in Cloudflare Pages Preview
    // environment) forces every submission to be treated as test, regardless
    // of name. This guarantees Preview never sends real webhook / WeCom /
    // Meta CAPI events, and the frontend emits qa_form_submit instead of
    // generate_lead. Production never sets this variable.
    const QA_MARKER = 'v2 qa test';
    const isPreviewEnv = env.PREVIEW_MODE === 'true';
    const isTest = (isPreviewEnv || (fields.name && fields.name.toLowerCase().includes(QA_MARKER))) ? 1 : 0;

    // Build dimensions string
    const dimensions = [fields.length, fields.width, fields.height].filter(Boolean).join('x') || '';

    // Stage-based routing fields. project_stage is always stored as a stable
    // code; unknown/new values fall back to empty instead of polluting the
    // column with free text.
    const projectStage = normalizeProjectStage(fields.project_stage);
    const customerType = sanitizeText(fields.customer_type, 100);
    const areaRange = sanitizeText(fields.area_range, 100);

    // Insert lead into D1
    try {
      await env.LEADS_DB.prepare(`
        INSERT INTO leads (
          id, language, source_page, form_path, has_drawings,
          name, project_country, calling_code, phone_whatsapp, wechat, email,
          project_type, intended_use, dimensions, crane_requirement, message,
          customer_type, project_stage, area_range,
          utm_source, utm_medium, utm_campaign, utm_content, utm_term,
          gclid, gbraid, wbraid,
          referrer, landing_page, wind_load, snow_load, seismic_requirement, crane_capacity, equipment_load, turnstile_verified, submission_status, test_record
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).bind(
        leadId,
        language,
        sanitizeText(fields.source_page, 500),
        sanitizeText(fields.form_path, 500),
        hasDrawings ? 1 : 0,
        sanitizeText(fields.name, 200),
        sanitizeText(fields.project_country, 100),
        sanitizeText(fields.calling_code, 20),
        sanitizeText(fields.phone, 50),
        sanitizeText(fields.wechat, 100),
        sanitizeText(fields.email, 200),
        sanitizeText(fields.project_type, 100),
        sanitizeText(fields.intended_use, 500),
        sanitizeText(dimensions, 50),
        sanitizeText(fields.crane_requirement, 50),
        sanitizeText(fields.message, 5000),
        customerType,
        projectStage,
        areaRange,
        sanitizeText(fields.utm_source, 200),
        sanitizeText(fields.utm_medium, 200),
        sanitizeText(fields.utm_campaign, 200),
        sanitizeText(fields.utm_content, 200),
        sanitizeText(fields.utm_term, 200),
        sanitizeText(fields.gclid, 200),
        sanitizeText(fields.gbraid, 200),
        sanitizeText(fields.wbraid, 200),
        sanitizeText(fields.referrer, 500),
        sanitizeText(fields.landing_page, 500),
        sanitizeText(fields.wind_load, 100),
        sanitizeText(fields.snow_load, 100),
        sanitizeText(fields.seismic_requirement, 100),
        sanitizeText(fields.crane_capacity, 100),
        sanitizeText(fields.equipment_load, 100),
        1,
        'received',
        isTest
      ).run();
    } catch (dbErr) {
      console.error(JSON.stringify({requestId, stage: 'D1_INSERT', error: dbErr.message}));
      return jsonResponse({ success: false, code: 'DATABASE_ERROR', message: 'Failed to save inquiry' }, 500);
    }

    // Process file uploads to R2
    const savedFiles = [];
    let failedFiles = 0;
    if (files.length > 0) {
      if (!env.LEAD_FILES) {
        failedFiles = files.length;
        console.error(JSON.stringify({requestId, stage: "R2_UPLOAD", error: "R2 binding missing"}));
      } else {
        for (const { file } of files) {
          const timestamp = Date.now();
          const random = Math.random().toString(36).substring(2, 8);
          const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').substring(0, 100);
          const fileKey = `${leadId}/${timestamp}-${random}-${safeName}`;
          try {
            const fileBuffer = await file.arrayBuffer();
            await env.LEAD_FILES.put(fileKey, fileBuffer, {
              httpMetadata: { contentType: file.type || 'application/octet-stream' },
              customMetadata: { originalFilename: file.name, leadId },
            });

            const fileId = generateId();
            await env.LEADS_DB.prepare(`
              INSERT INTO lead_files (id, lead_id, file_key, original_filename, content_type, size)
              VALUES (?, ?, ?, ?, ?, ?)
            `).bind(fileId, leadId, fileKey, file.name, file.type || '', file.size).run();

            savedFiles.push({ name: file.name, size: file.size, fileKey });
          } catch (fileErr) {
            failedFiles += 1;
            console.error(JSON.stringify({requestId, stage: 'R2_UPLOAD', error: fileErr.message}));
            try { await env.LEAD_FILES.delete(fileKey); } catch { /* best-effort orphan cleanup */ }
          }
        }
      }
    }

    const submissionStatus = failedFiles > 0 ? 'file_upload_failed' : 'complete';
    try {
      await env.LEADS_DB.prepare('UPDATE leads SET submission_status = ? WHERE id = ?')
        .bind(submissionStatus, leadId).run();
    } catch (statusErr) {
      console.error(JSON.stringify({requestId, stage: 'STATUS_UPDATE', error: statusErr.message}));
    }

    // Generate download URLs for saved files using /api/lead-file endpoint
    const filesWithDownloadUrls = [];
    if (savedFiles.length > 0) {
      for (const f of savedFiles) {
        try {
          // Use our own API endpoint for download (validates file exists in DB)
          const downloadUrl = `https://zhongsai-steelstructure.com/api/lead-file?key=${encodeURIComponent(f.fileKey)}`;
          console.log("Download URL generated:", downloadUrl);
          filesWithDownloadUrls.push({ ...f, download_url: downloadUrl });
        } catch (urlErr) {
          console.error("Download URL generation error:", urlErr.message);
          filesWithDownloadUrls.push({ ...f, download_url: null });
        }
      }
    } else {
      filesWithDownloadUrls.push(...savedFiles.map(f => ({ ...f, download_url: null })));
    }

    // Return success immediately; send webhook + WeCom asynchronously
    const response = jsonResponse({
      success: true,
      lead_id: leadId,
      language,
      files_saved: savedFiles.length,
      files_failed: failedFiles,
      submission_status: submissionStatus,
      partial_success: failedFiles > 0,
      test_record: isTest === 1,
      message: failedFiles > 0
        ? (language === 'zh'
          ? '项目需求已收到，但附件未能完整保存。我们将通过您填写的联系方式跟进。'
          : 'Project inquiry received, but the attachments could not be fully saved. We will follow up using your contact details.')
        : (language === 'zh'
          ? '项目需求已提交。感谢您的提交。中赛钢构将根据您提供的项目资料进行审核，并通过您填写的联系方式进行后续沟通。如需补充资料，工程团队会通过 WhatsApp、微信或邮件与您联系确认。'
          : 'Project inquiry received. Thank you. ZhongSai will review the project information and follow up using the contact details you provided. We will reach out via WhatsApp, WeChat or email if any further details are needed.'),
    }, 201);

    // Background: send webhook + WeCom notification
    waitUntil((async () => {
    let webhookStatus = 'not_configured';
    let webhookError = null;
    if (!isPreviewEnv && env.LEAD_WEBHOOK_URL) {
      webhookStatus = 'attempted';
      try {
        const webhookPayload = {
          lead_id: leadId,
          created_at: new Date().toISOString(),
          language,
          form_path: sanitizeText(fields.form_path, 500),
          has_drawings: hasDrawings,
          name: sanitizeText(fields.name, 200),
          project_country: sanitizeText(fields.project_country, 100),
          calling_code: sanitizeText(fields.calling_code, 20),
          phone_whatsapp: sanitizeText(fields.phone, 50),
          wechat: sanitizeText(fields.wechat, 100),
          email: sanitizeText(fields.email, 200),
          project_type: sanitizeText(fields.project_type, 100),
          intended_use: sanitizeText(fields.intended_use, 500),
          dimensions,
          crane_requirement: sanitizeText(fields.crane_requirement, 50),
          customer_type: customerType,
          project_stage: projectStage,
          area_range: areaRange,
          wind_load: sanitizeText(fields.wind_load, 100),
          snow_load: sanitizeText(fields.snow_load, 100),
          seismic_requirement: sanitizeText(fields.seismic_requirement, 100),
          crane_capacity: sanitizeText(fields.crane_capacity, 100),
          equipment_load: sanitizeText(fields.equipment_load, 100),
          message: sanitizeText(fields.message, 5000),
          utm_source: sanitizeText(fields.utm_source, 200),
          utm_medium: sanitizeText(fields.utm_medium, 200),
          utm_campaign: sanitizeText(fields.utm_campaign, 200),
          utm_content: sanitizeText(fields.utm_content, 200),
          utm_term: sanitizeText(fields.utm_term, 200),
          gclid: sanitizeText(fields.gclid, 200),
          gbraid: sanitizeText(fields.gbraid, 200),
          wbraid: sanitizeText(fields.wbraid, 200),
          referrer: sanitizeText(fields.referrer, 500),
          source_page: sanitizeText(fields.source_page, 500),
          landing_page: sanitizeText(fields.landing_page, 500),
          files: filesWithDownloadUrls,
          files_count: savedFiles.length,
          submission_status: submissionStatus,
          test_record: isTest === 1,
        };

        const headers = { 'Content-Type': 'application/json' };
        if (env.LEAD_WEBHOOK_SECRET) {
          headers['X-Webhook-Secret'] = env.LEAD_WEBHOOK_SECRET;
        }

        const webhookResp = await fetch(env.LEAD_WEBHOOK_URL, {
          method: 'POST',
          headers,
          body: JSON.stringify(webhookPayload),
        });

        if (webhookResp.ok) {
          webhookStatus = 'success';
        } else {
          webhookStatus = 'failed';
          webhookError = `HTTP ${webhookResp.status}`;
        }
      } catch (whErr) {
        webhookStatus = 'failed';
        webhookError = whErr.message.substring(0, 200);
      }

      // Update lead with webhook status
      try {
        await env.LEADS_DB.prepare('UPDATE leads SET webhook_status = ?, webhook_error = ? WHERE id = ?')
          .bind(webhookStatus, webhookError, leadId).run();
      } catch { /* ignore */ }
    }

    // WeCom (企业微信) group bot notification - don't fail lead if this fails
    let wecomStatus = 'not_configured';
    if (!isPreviewEnv && env.WECHAT_WORK_WEBHOOK_URL) {
      wecomStatus = 'attempted';
      try {
        const isTestText = isTest === 1 ? '（测试）' : '';
        const hasDrawingsText = hasDrawings ? '有图纸' : '无图纸';
        const projectInfo = sanitizeText(fields.project_type, 80) || '未选择';
        const useInfo = sanitizeText(fields.intended_use, 100) || '';
        const dimsInfo = dimensions || '';
        const craneInfo = fields.crane_requirement ? sanitizeText(fields.crane_requirement, 30) : '';
        // Notification stays human-readable but always carries the stable
        // code first, so the WeCom text and the D1 / Sheet columns agree.
        const customerTypeInfo = customerType;
        const projectStageInfo = projectStage
          ? projectStage + '（' + projectStageLabel(projectStage, 'zh') + '）'
          : '';
        const areaRangeInfo = areaRange;
        const msgPreview = fields.message ? sanitizeText(fields.message, 200) : '';

        // Advanced options
        const advLines = [];
        if (fields.wind_load && String(fields.wind_load).trim()) advLines.push('风荷载: ' + sanitizeText(fields.wind_load, 50));
        if (fields.snow_load && String(fields.snow_load).trim()) advLines.push('雪荷载: ' + sanitizeText(fields.snow_load, 50));
        if (fields.seismic_requirement && String(fields.seismic_requirement).trim()) advLines.push('抗震: ' + sanitizeText(fields.seismic_requirement, 50));
        if (fields.crane_capacity && String(fields.crane_capacity).trim()) advLines.push('吊车吨位: ' + sanitizeText(fields.crane_capacity, 50));
        if (fields.equipment_load && String(fields.equipment_load).trim()) advLines.push('设备荷载: ' + sanitizeText(fields.equipment_load, 50));

        const mdLines = [
          '**新网站线索' + isTestText + '**',
          new Date().toLocaleString('zh-CN', {timeZone: 'Asia/Shanghai'}),
          '',
          '姓名: ' + sanitizeText(fields.name, 100),
          '国家: ' + sanitizeText(fields.project_country, 80),
          'WhatsApp: ' + sanitizeText(fields.calling_code, 20) + ' ' + sanitizeText(fields.phone, 50),
          '微信: ' + sanitizeText(fields.wechat, 80),
        ];
        if (fields.email) mdLines.push('邮箱: ' + sanitizeText(fields.email, 80));
        mdLines.push('');
        mdLines.push('路径: ' + hasDrawingsText + ' | 类型: ' + projectInfo);
        if (customerTypeInfo) mdLines.push('身份: ' + customerTypeInfo);
        if (projectStageInfo) mdLines.push('阶段: ' + projectStageInfo);
        if (areaRangeInfo) mdLines.push('面积: ' + areaRangeInfo);
        if (useInfo) mdLines.push('简述: ' + useInfo);
        if (dimsInfo) mdLines.push('尺寸: ' + dimsInfo);
        if (craneInfo) mdLines.push('吊车: ' + craneInfo);
        if (advLines.length) mdLines.push('高级参数: ' + advLines.join(' | '));
        if (msgPreview) mdLines.push('备注: ' + msgPreview);
        mdLines.push('来源: ' + sanitizeText(fields.source_page, 100));

        // Ad click attribution (only when present — natural traffic has none)
        const clickIdParts = [];
        if (fields.gclid && String(fields.gclid).trim()) clickIdParts.push('gclid=' + sanitizeText(fields.gclid, 100));
        if (fields.gbraid && String(fields.gbraid).trim()) clickIdParts.push('gbraid=' + sanitizeText(fields.gbraid, 100));
        if (fields.wbraid && String(fields.wbraid).trim()) clickIdParts.push('wbraid=' + sanitizeText(fields.wbraid, 100));
        if (clickIdParts.length) mdLines.push('广告点击: ' + clickIdParts.join(' | '));

        if (filesWithDownloadUrls.length > 0) {
          mdLines.push('');
          mdLines.push('附件 ' + filesWithDownloadUrls.length + ' 个:');
          for (const f of filesWithDownloadUrls) {
            const fileName = f.original_filename || f.name || '未知文件';
            const fileSize = f.size ? ' (' + (f.size / 1024 / 1024).toFixed(1) + 'MB)' : '';
            if (f.download_url) {
              mdLines.push('[' + fileName + fileSize + '](' + f.download_url + ')');
            } else {
              mdLines.push(fileName + fileSize);
            }
          }
        }

        const wecomPayload = {
          msgtype: 'markdown',
          markdown: {
            content: mdLines.join('\n')
          }
        };

        const wecomResp = await fetch(env.WECHAT_WORK_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(wecomPayload),
        });

        if (wecomResp.ok) {
          const wecomResult = await wecomResp.json();
          if (wecomResult.errcode === 0) {
            wecomStatus = 'success';
          } else {
            wecomStatus = 'failed';
            wecomError = `errcode=${wecomResult.errcode} errmsg=${wecomResult.errmsg}`;
          }
        } else {
          wecomStatus = 'failed';
          wecomError = `HTTP ${wecomResp.status}`;
        }
      } catch (wecomErr) {
        wecomStatus = 'failed';
        wecomError = wecomErr.message.substring(0, 200);
      }
    }

    // Meta Conversions API — server-side Lead event (non-blocking)
    if (!isPreviewEnv && env.FB_CAPI_ACCESS_TOKEN && !isTest) {
      try {
        const pixelId = '1268080202055777';
        const eventTime = Math.floor(Date.now() / 1000);
        const sourceUrl = sanitizeText(fields.landing_page || fields.source_page, 500) || 'https://zhongsai-steelstructure.com/';

        async function sha256(str) {
          const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str.trim().toLowerCase()));
          return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
        }

        const userData = {};
        if (fields.email && fields.email.trim()) userData.em = [await sha256(fields.email.trim())];
        if (fields.phone && fields.phone.trim()) {
          const fullPhone = (fields.calling_code || '') + fields.phone.trim();
          userData.ph = [await sha256(fullPhone.replace(/[^0-9]/g, ''))];
        }
        userData.client_ip_address = remoteIp;
        const userAgent = request.headers.get('user-agent') || '';
        if (userAgent) userData.client_user_agent = userAgent;

        const capiPayload = {
          data: [{
            event_name: 'Lead',
            event_time: eventTime,
            event_source_url: sourceUrl,
            action_source: 'website',
            user_data: userData,
            custom_data: {
              content_name: sanitizeText(fields.project_type, 100) || 'inquiry',
              project_country: sanitizeText(fields.project_country, 100),
              language: language,
              form_path: sanitizeText(fields.form_path, 100),
            },
          }],
        };

        if (env.FB_CAPI_TEST_CODE) {
          capiPayload.test_event_code = env.FB_CAPI_TEST_CODE;
        }

        const capiResp = await fetch('https://graph.facebook.com/v18.0/' + pixelId + '/events?access_token=' + env.FB_CAPI_ACCESS_TOKEN, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(capiPayload),
        });

        const capiResult = await capiResp.json();
        console.error(JSON.stringify({requestId: requestId, stage: 'META_CAPI', status: capiResp.status, result: capiResult}));
      } catch (capiErr) {
        console.error(JSON.stringify({requestId: requestId, stage: 'META_CAPI', error: capiErr.message}));
      }
    }
    })());

    return response;

  } catch (err) {
    console.error(JSON.stringify({requestId, stage: 'UNKNOWN', error: err.message, stack: (err.stack||'').substring(0,500)}));
    return jsonResponse({
      success: false,
      code: 'INTERNAL_ERROR',
      message: 'An unexpected error occurred. Please try again.',
    }, 500);
  }
}

// OPTIONS preflight
export async function onRequestOptions(context) {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Frame-Options': 'DENY',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    },
  });
}
