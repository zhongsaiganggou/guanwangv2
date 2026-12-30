import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * LinkedIn Official API Scheduled Publisher (Video / Image / Text+Link)
 * Reads tools/linkedin-scheduler/schedule.json, finds pending items whose scheduledAt <= now,
 * uploads media via official LinkedIn REST API, creates the post, and updates schedule.json.
 *
 * Usage:
 *   node tools/linkedin-scheduler/publish.mjs            # Publish all due pending posts
 *   node tools/linkedin-scheduler/publish.mjs --dry-run  # Preview due posts without publishing
 */
const DIR = path.dirname(fileURLToPath(import.meta.url));
const TOKEN_FILE = path.join(DIR, 'token.json');
const SCHEDULE_FILE = path.join(DIR, 'schedule.json');
const DRY_RUN = process.argv.includes('--dry-run');
const LI_VERSION = '202610';

function liHeaders(token, extra = {}) {
  return {
    Authorization: `Bearer ${token}`,
    'LinkedIn-Version': LI_VERSION,
    'X-Restli-Protocol-Version': '2.0.0',
    ...extra,
  };
}

async function uploadImage(token, authorUrn, filePath) {
  const initRes = await fetch('https://api.linkedin.com/rest/images?action=initializeUpload', {
    method: 'POST',
    headers: liHeaders(token, { 'Content-Type': 'application/json' }),
    body: JSON.stringify({ initializeUploadRequest: { owner: authorUrn } }),
  });
  const initJson = await initRes.json();
  if (!initRes.ok) throw new Error(`Image init failed: ${JSON.stringify(initJson)}`);
  const { uploadUrl, image } = initJson.value;

  const bytes = fs.readFileSync(filePath);
  const putRes = await fetch(uploadUrl, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/octet-stream' },
    body: bytes,
  });
  if (!putRes.ok) throw new Error(`Image upload failed: HTTP ${putRes.status}`);
  return image;
}

async function uploadVideo(token, authorUrn, filePath) {
  const bytes = fs.readFileSync(filePath);
  const initRes = await fetch('https://api.linkedin.com/rest/videos?action=initializeUpload', {
    method: 'POST',
    headers: liHeaders(token, { 'Content-Type': 'application/json' }),
    body: JSON.stringify({
      initializeUploadRequest: {
        owner: authorUrn,
        fileSizeBytes: bytes.length,
        uploadCaptions: false,
        uploadThumbnail: false,
      },
    }),
  });
  const initJson = await initRes.json();
  if (!initRes.ok) throw new Error(`Video init failed: ${JSON.stringify(initJson)}`);

  const { video, uploadInstructions, uploadToken } = initJson.value;
  const uploadedPartIds = [];

  for (const part of uploadInstructions) {
    const chunk = bytes.subarray(part.firstByte, part.lastByte + 1);
    const putRes = await fetch(part.uploadUrl, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/octet-stream' },
      body: chunk,
    });
    if (!putRes.ok) throw new Error(`Video chunk upload failed: HTTP ${putRes.status}`);
    const etag = putRes.headers.get('etag');
    if (etag) uploadedPartIds.push(etag.replace(/"/g, ''));
  }

  const finRes = await fetch('https://api.linkedin.com/rest/videos?action=finalizeUpload', {
    method: 'POST',
    headers: liHeaders(token, { 'Content-Type': 'application/json' }),
    body: JSON.stringify({
      finalizeUploadRequest: {
        video,
        uploadToken: uploadToken || '',
        uploadedPartIds,
      },
    }),
  });
  if (!finRes.ok) throw new Error(`Video finalize failed: HTTP ${finRes.status} ${await finRes.text()}`);

  // Wait until LinkedIn finishes processing the video; it can only be referenced in a post when AVAILABLE.
  const videoPath = encodeURIComponent(video);
  for (let i = 0; i < 120; i++) {
    await new Promise((r) => setTimeout(r, 5000));
    const stRes = await fetch(`https://api.linkedin.com/rest/videos/${videoPath}`, {
      headers: liHeaders(token),
    });
    if (!stRes.ok) continue;
    const st = await stRes.json();
    if (st.status === 'AVAILABLE') return video;
    if (st.status === 'PROCESSING_FAILED') {
      throw new Error(`Video processing failed: ${st.processingFailureReason || 'unknown'}`);
    }
  }
  throw new Error('Timed out waiting for LinkedIn video processing');
}

async function createPost(token, authorUrn, item) {
  const payload = {
    author: authorUrn,
    commentary: item.text,
    visibility: 'PUBLIC',
    distribution: {
      feedDistribution: 'MAIN_FEED',
      targetEntities: [],
      thirdPartyDistributionChannels: [],
    },
    lifecycleState: 'PUBLISHED',
    isReshareDisabledByAuthor: false,
  };

  if (item.mediaType === 'video' && item.mediaPath) {
    const abs = path.isAbsolute(item.mediaPath) ? item.mediaPath : path.resolve(DIR, item.mediaPath);
    if (!fs.existsSync(abs)) throw new Error(`Video file not found: ${abs}`);
    const videoUrn = await uploadVideo(token, authorUrn, abs);
    payload.content = { media: { title: item.mediaTitle || 'ZhongSai Steel Structure', id: videoUrn } };
  } else if (item.mediaType === 'image' && item.mediaPath) {
    const abs = path.isAbsolute(item.mediaPath) ? item.mediaPath : path.resolve(DIR, item.mediaPath);
    if (!fs.existsSync(abs)) throw new Error(`Image file not found: ${abs}`);
    const imageUrn = await uploadImage(token, authorUrn, abs);
    payload.content = { media: { altText: item.mediaTitle || 'ZhongSai Steel Structure', id: imageUrn } };
  }

  const res = await fetch('https://api.linkedin.com/rest/posts', {
    method: 'POST',
    headers: liHeaders(token, { 'Content-Type': 'application/json' }),
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(`Post creation failed: HTTP ${res.status} ${await res.text()}`);
  }
  return res.headers.get('x-restli-id') || 'PUBLISHED';
}

async function main() {
  if (!fs.existsSync(SCHEDULE_FILE)) {
    console.log('No schedule.json found. Copy schedule.example.json to schedule.json first.');
    return;
  }
  const schedule = JSON.parse(fs.readFileSync(SCHEDULE_FILE, 'utf8'));
  const now = Date.now();
  const due = schedule.filter((item) => item.status === 'pending' && new Date(item.scheduledAt).getTime() <= now);

  console.log(`[${new Date().toISOString()}] Total items: ${schedule.length}, Due now: ${due.length}`);
  if (due.length === 0) return;

  if (DRY_RUN) {
    for (const item of due) {
      console.log(`[DRY-RUN] Would publish #${item.id} (${item.mediaType}) scheduled for ${item.scheduledAt}`);
    }
    return;
  }

  if (!fs.existsSync(TOKEN_FILE)) {
    console.error('Missing token.json. Run `node tools/linkedin-scheduler/auth.mjs` first.');
    process.exit(1);
  }
  const tokenObj = JSON.parse(fs.readFileSync(TOKEN_FILE, 'utf8'));
  const authorUrn = tokenObj.organization_urn || tokenObj.author_urn;

  for (const item of due) {
    try {
      console.log(`Publishing #${item.id} (${item.mediaType})...`);
      const postUrn = await createPost(tokenObj.access_token, authorUrn, item);
      item.status = 'published';
      item.postUrn = postUrn;
      item.publishedAt = new Date().toISOString();
      delete item.error;
      console.log(`  OK -> ${postUrn}`);
    } catch (err) {
      item.status = 'failed';
      item.error = String(err.message || err);
      console.error(`  FAIL #${item.id}:`, item.error);
    }
    fs.writeFileSync(SCHEDULE_FILE, JSON.stringify(schedule, null, 2), 'utf8');
  }
}

main();
