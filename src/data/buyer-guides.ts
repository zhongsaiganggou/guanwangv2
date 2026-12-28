// WEB-GROWTH-02 · 商业页面“客户下一步”指南（中英文）
// 只使用已核实的品牌能力口径；工程参数均为项目条件相关，不承诺固定价格或未经证实的结果。

export type BuyerGuideLang = 'en' | 'zh';
export type BuyerGuideKey =
  | 'steel-workshop'
  | 'steel-warehouse'
  | 'agricultural-steel-buildings'
  | 'steel-mining-factory'
  | 'engineering-design'
  | 'manufacturing-quality'
  | 'custom-engineering'
  | 'structural-steel-detailing';

export interface BuyerQuestion {
  q: string;
  a: string;
}

export interface BuyerStep {
  stage: string;
  title: string;
  desc: string;
  cta: string;
  href: string;
}

export interface BuyerRelatedLink {
  label: string;
  href: string;
}

export interface BuyerGuideCopy {
  eyebrow: string;
  title: string;
  intro: string;
  questionsTitle: string;
  questions: BuyerQuestion[];
  stepsTitle: string;
  stepsIntro: string;
  steps: BuyerStep[];
  relatedTitle: string;
  related: BuyerRelatedLink[];
}

export const BUYER_GUIDES: Record<BuyerGuideLang, Record<BuyerGuideKey, BuyerGuideCopy>> = {
  en: {
    'steel-workshop': {
      eyebrow: 'Next Steps',
      title: 'How to Move Your Workshop Project Forward',
      intro: 'The right next step depends on what you already have: a site and production idea, a preliminary layout, or approved structural drawings.',
      questionsTitle: 'Questions buyers ask before quoting a workshop',
      questions: [
        { q: 'Can you quote without complete drawings?', a: 'Yes. Send your site size, intended use, crane or equipment needs and target date. We review the brief and tell you which missing inputs affect the layout, steel quantity and quotation.' },
        { q: 'What drives the cost of a steel workshop?', a: 'Cost depends on span, eave height, crane capacity, floor loading, roof and wall systems, corrosion protection, local code and transport. A line-item quotation is prepared from drawings or agreed design inputs.' },
        { q: 'Who is responsible for design and local compliance?', a: 'ZhongSai provides engineering coordination and shop detailing. The structural design must meet the local code and be reviewed by the qualified local engineer of record; the responsibility split is confirmed before fabrication.' }
      ],
      stepsTitle: 'Choose the path that matches your stage',
      stepsIntro: 'Not every workshop inquiry needs the same first action. Pick the one closest to your current situation.',
      steps: [
        { stage: '01 · No drawings yet', title: 'Start from site size and production plan', desc: 'Send site dimensions, intended use and target date. We reply with a preliminary scheme direction and the information needed for pricing.', cta: 'Start a project brief', href: '/en/project-planning/' },
        { stage: '02 · Sketch or dimensions ready', title: 'Review the layout before committing', desc: 'Share a sketch, column grid or equipment layout. We check clear spans, crane needs and circulation before an itemized quote.', cta: 'Discuss your layout', href: '/en/contact/?source=steel-workshop' },
        { stage: '03 · Approved drawings or BOQ', title: 'Submit drawings for fabrication review', desc: 'Upload structural drawings or a BOQ for takeoff, detailing checks and a line-item quotation for supply and export packing.', cta: 'Submit drawings', href: '#quote' }
      ],
      relatedTitle: 'Related capabilities',
      related: [
        { label: 'Engineering design & detailing', href: '/en/engineering-design/' },
        { label: 'Manufacturing & quality control', href: '/en/manufacturing-quality/' },
        { label: 'Export delivery & container loading', href: '/en/export-delivery/' }
      ]
    },
    'steel-warehouse': {
      eyebrow: 'Next Steps',
      title: 'Plan a Warehouse Around Storage, Flow and Future Growth',
      intro: 'Warehouse performance depends on clear height, column grid, loading docks and material flow. Start from the information you already have.',
      questionsTitle: 'Questions buyers ask before quoting a warehouse',
      questions: [
        { q: 'How do I confirm the column grid and clear height?', a: 'Share your racking layout, storage type, forklift or truck access, dock requirements and future expansion plan. We check how clear height and column spacing affect usable storage.' },
        { q: 'Can the warehouse include loading docks or an overhead crane?', a: 'Yes. Send dock count, vehicle type, crane capacity and duty, and local fire requirements. Layout and structure are coordinated around these inputs and confirmed by the local engineer of record.' },
        { q: 'How are warehouse components packed for export?', a: 'Members are marked, packed by installation unit and loaded in a planned sequence. Packing details depend on member lengths, shipping route and site unloading arrangements.' }
      ],
      stepsTitle: 'Choose the path that matches your stage',
      stepsIntro: 'A storage project can start from a site brief, a layout sketch or a complete drawing package.',
      steps: [
        { stage: '01 · No drawings yet', title: 'Define storage use, capacity and site', desc: 'Send site size, stored goods, pallet or racking plan and target date. We help frame the layout and information needed for pricing.', cta: 'Start a project brief', href: '/en/project-planning/' },
        { stage: '02 · Layout sketch ready', title: 'Check flow, clear height and docks', desc: 'Share a sketch or racking layout. We review column positions, circulation and dock planning before an itemized quote.', cta: 'Discuss your warehouse layout', href: '/en/contact/?source=steel-warehouse' },
        { stage: '03 · Approved drawings or BOQ', title: 'Submit drawings for fabrication review', desc: 'Upload drawings or a BOQ for takeoff, detailing checks and a line-item quotation covering supply and export packing.', cta: 'Submit drawings', href: '#quote' }
      ],
      relatedTitle: 'Related capabilities',
      related: [
        { label: 'Engineering design & detailing', href: '/en/engineering-design/' },
        { label: 'Manufacturing & quality control', href: '/en/manufacturing-quality/' },
        { label: 'Export delivery & container loading', href: '/en/export-delivery/' }
      ]
    },
    'agricultural-steel-buildings': {
      eyebrow: 'Next Steps',
      title: 'Plan a Livestock Building Around Climate, Hygiene and Daily Operation',
      intro: 'A poultry house, cattle barn or farm warehouse works best when ventilation, insulation and corrosion protection are decided together with the frame.',
      questionsTitle: 'Questions buyers ask before quoting a farm building',
      questions: [
        { q: 'Can you adapt a poultry house or cattle barn to tropical conditions?', a: 'Yes. Ventilation, roof insulation, eave height and corrosion protection are selected for the local climate and livestock environment. Final values depend on wind and rain loads, housing density, site conditions and local code.' },
        { q: 'What corrosion protection options are available?', a: 'Coating systems and hot-dip galvanized components can be specified where required. The choice depends on humidity, manure or ammonia exposure, cleaning practice, required service life and budget.' },
        { q: 'Can we define our own supply boundary?', a: 'Yes. Tell us whether you need the frame and secondary members only, or a broader scope including cladding and roof systems. We confirm the supply boundary in the quotation so local work is clear.' }
      ],
      stepsTitle: 'Choose the path that matches your stage',
      stepsIntro: 'Tell us the animal capacity or storage need and how much of the design is already fixed.',
      steps: [
        { stage: '01 · No drawings yet', title: 'Share site, livestock type and capacity', desc: 'Send site size, animal type and planned capacity, climate and target date. We outline the layout direction and missing inputs.', cta: 'Start a project brief', href: '/en/project-planning/' },
        { stage: '02 · Preliminary layout ready', title: 'Review ventilation and enclosure', desc: 'Share a sketch or basic layout. We review span, eave height, ventilation openings and corrosion protection before quoting.', cta: 'Discuss your farm building', href: '/en/contact/?source=agricultural-steel-buildings' },
        { stage: '03 · Approved drawings or BOQ', title: 'Submit drawings for fabrication review', desc: 'Upload drawings or a BOQ for takeoff, detailing checks and an itemized quotation for supply and export packing.', cta: 'Submit drawings', href: '#quote' }
      ],
      relatedTitle: 'Related capabilities',
      related: [
        { label: 'Steel workshop for processing and feed storage', href: '/en/steel-workshop/' },
        { label: 'Manufacturing & quality control', href: '/en/manufacturing-quality/' },
        { label: 'Export delivery & container loading', href: '/en/export-delivery/' }
      ]
    },
    'steel-mining-factory': {
      eyebrow: 'Next Steps',
      title: 'Move a Heavy Industrial Project from Equipment Layout to Fabrication',
      intro: 'Mining, energy and processing structures are driven by equipment loads, access, corrosion exposure and site interfaces. Clear inputs shorten the review.',
      questionsTitle: 'Questions buyers ask before quoting heavy industrial steelwork',
      questions: [
        { q: 'What information is needed for mining equipment steel structures?', a: 'Send equipment layout and loads, platform elevations, conveyor or pipe-rack routes, material handling requirements, corrosion environment, site conditions and required standards. Existing drawings or a BOQ speed up review.' },
        { q: 'Can you fabricate heavy members and complex connections?', a: 'We fabricate to project drawings, including built-up members, connections, platforms and bracing. Cutting, fit-up, welding, dimensions and coating are checked against approved drawings and project specifications.' },
        { q: 'How is surface protection selected for harsh environments?', a: 'Protection depends on the corrosion category, humidity, dust, temperature, maintenance plan and project specification. Coating or hot-dip galvanizing systems are confirmed for each project.' }
      ],
      stepsTitle: 'Choose the path that matches your stage',
      stepsIntro: 'Heavy industrial projects usually enter with equipment data, a preliminary scheme or a tender drawing package.',
      steps: [
        { stage: '01 · Concept or equipment data only', title: 'Start with the process and equipment brief', desc: 'Send equipment layout, loads, elevations and site conditions. We identify the structural inputs needed before design coordination or pricing.', cta: 'Start a technical brief', href: '/en/project-planning/' },
        { stage: '02 · Preliminary scheme ready', title: 'Coordinate structural and detailing scope', desc: 'Share preliminary drawings or a BOQ. Our engineering team reviews interfaces, connection needs and information gaps before quoting.', cta: 'Discuss your project scope', href: '/en/contact/?source=steel-mining-factory' },
        { stage: '03 · Tender or approved drawings', title: 'Submit drawings for fabrication review', desc: 'Upload drawings, specifications and BOQ for takeoff review and a line-item fabrication quotation.', cta: 'Submit drawings', href: '#quote' }
      ],
      relatedTitle: 'Related capabilities',
      related: [
        { label: 'Engineering design & detailing', href: '/en/engineering-design/' },
        { label: 'Manufacturing & quality control', href: '/en/manufacturing-quality/' },
        { label: 'Export delivery & container loading', href: '/en/export-delivery/' }
      ]
    },
    'engineering-design': {
      eyebrow: 'Next Steps',
      title: 'Start Engineering Support with the Documents You Already Have',
      intro: 'You do not need a complete drawing set to begin. Share what exists and we will confirm the practical next step before any detailing or fabrication work.',
      questionsTitle: 'Questions buyers ask before starting engineering support',
      questions: [
        { q: 'Can you start from an architectural plan or concept drawings?', a: 'Yes. We review the available documents, list missing structural inputs and confirm what engineering coordination or detailing scope is practical before fabrication.' },
        { q: 'What does the detailing scope include?', a: 'Drawing review, member and connection details, shop and fabrication drawings, and marking information for fabrication. The exact deliverables are confirmed in the project scope.' },
        { q: 'Who is responsible for the final structural design?', a: 'The local engineer of record remains responsible for the structural design under local code. ZhongSai supports drawing coordination, detailing and fabrication readiness; the responsibility split is confirmed in writing.' }
      ],
      stepsTitle: 'Choose the path that matches your stage',
      stepsIntro: 'Early concepts, preliminary schemes and approved drawings need different levels of engineering support.',
      steps: [
        { stage: '01 · Concept only', title: 'Clarify the building brief in 3D', desc: 'Use the 3D configurator for a concept layout, then send your site size, use and target date for a project brief review.', cta: 'Start from a project brief', href: '/en/project-planning/' },
        { stage: '02 · Preliminary scheme', title: 'Review drawings and define the scope', desc: 'Share whatever drawings or calculations exist. We list missing information and confirm the detailing or coordination deliverables.', cta: 'Send your current documents', href: '/en/contact/?source=engineering-design' },
        { stage: '03 · Approved structural drawings', title: 'Submit for detailing and fabrication review', desc: 'Upload drawings or a BOQ for drawing review, shop detailing checks and a quotation for the agreed scope.', cta: 'Submit drawings', href: '#quote' }
      ],
      relatedTitle: 'Related capabilities',
      related: [
        { label: 'Structural steel detailing service', href: '/en/services/structural-steel-detailing/' },
        { label: 'Custom fabrication from drawings', href: '/en/products/custom-engineering/' },
        { label: 'Project planning without drawings', href: '/en/project-planning/' }
      ]
    },
    'manufacturing-quality': {
      eyebrow: 'Next Steps',
      title: 'Confirm Scope, Inspection and Documentation Before Production',
      intro: 'A clear inspection plan and supply boundary prevent surprises later. Tell us what you need documented and when site delivery is required.',
      questionsTitle: 'Questions buyers ask before placing a fabrication order',
      questions: [
        { q: 'How do you control quality during fabrication?', a: 'Checks are made at drawing review, material receipt, cutting, fit-up and welding, dimensions, surface treatment, marking and packing. Inspection records are project-specific and agreed before production.' },
        { q: 'How should we read the certificates on this page?', a: 'Certificates such as EN 1090-1 CE (EXC2) and ISO 3834-2 are held by the named manufacturing entity. The holder, scope, number and validity are confirmed against the original documents before an order.' },
        { q: 'Can you provide project quality documents?', a: 'Yes, when agreed in the scope. Typical documents include material certificates, dimensional inspection records, coating checks and packing lists. Requirements beyond these are confirmed before production.' }
      ],
      stepsTitle: 'Choose the path that matches your stage',
      stepsIntro: 'The earlier the inspection and documentation requirements are agreed, the smoother production and export preparation become.',
      steps: [
        { stage: '01 · Choosing a fabrication partner', title: 'Review the base and inspection scope', desc: 'Tell us your project type and required quality documents. We confirm the applicable manufacturing base, certificate holder and inspection plan.', cta: 'Ask a quality question', href: '/en/contact/?source=manufacturing-quality' },
        { stage: '02 · Drawings under review', title: 'Align detailing and fabrication inputs', desc: 'Share drawings or a BOQ. We review what is needed for fabrication readiness and flag clashes or missing information before production.', cta: 'Discuss drawing readiness', href: '/en/engineering-design/' },
        { stage: '03 · Approved for production', title: 'Send the package for manufacturing review', desc: 'Upload approved drawings, specifications and inspection requirements to receive a fabrication review and itemized quotation.', cta: 'Submit project drawings', href: '#quote' }
      ],
      relatedTitle: 'Related capabilities',
      related: [
        { label: 'Engineering design & detailing', href: '/en/engineering-design/' },
        { label: 'Export delivery & container loading', href: '/en/export-delivery/' },
        { label: 'Selected project references', href: '/en/projects/' }
      ]
    },
    'custom-engineering': {
      eyebrow: 'Next Steps',
      title: 'Turn Your Drawings or BOQ into a Fabrication Scope',
      intro: 'Custom fabrication is quoted from the actual scope: member sizes, connections, material grade, surface treatment, packing and delivery terms.',
      questionsTitle: 'Questions buyers ask before custom fabrication',
      questions: [
        { q: 'Can you fabricate from structural drawings that are not shop drawings?', a: 'Yes. Send structural drawings, specifications and BOQ. We review completeness and list what is needed for detailing and a firm quotation. Detailing can be included or coordinated with your engineer.' },
        { q: 'How do you price custom steel fabrication?', a: 'Quotes are built from drawings or a BOQ by material grade, section size, connection complexity, surface treatment, packing and shipping terms. Pricing is project-specific rather than a fixed per-square-meter rate.' },
        { q: 'What quality documents can be provided?', a: 'Records are agreed per project and may cover material traceability, dimensions, welding visual checks, coating and packing lists. Project-specific requirements are confirmed before production.' }
      ],
      stepsTitle: 'Choose the path that matches your stage',
      stepsIntro: 'Custom steelwork can enter from a BOQ, a drawing package or a design brief that still needs detailing.',
      steps: [
        { stage: '01 · Scope still forming', title: 'Define members, quantities and standards', desc: 'Send a list of members, drawings or a short brief. We help identify what a fabrication quotation requires and whether detailing is needed.', cta: 'Start a scope review', href: '/en/project-planning/' },
        { stage: '02 · Drawings need detailing', title: 'Connect engineering and fabrication', desc: 'Share existing drawings for drawing review and shop detailing so the package is ready for production.', cta: 'Review engineering scope', href: '/en/engineering-design/' },
        { stage: '03 · Drawings or BOQ ready', title: 'Submit for itemized quotation', desc: 'Upload drawings, specifications and BOQ for takeoff review, fabrication feasibility and a line-item quotation.', cta: 'Submit drawings or BOQ', href: '#quote' }
      ],
      relatedTitle: 'Related capabilities',
      related: [
        { label: 'Engineering design & detailing', href: '/en/engineering-design/' },
        { label: 'Manufacturing & quality control', href: '/en/manufacturing-quality/' },
        { label: 'Export delivery & container loading', href: '/en/export-delivery/' }
      ]
    },
    'structural-steel-detailing': {
      eyebrow: 'Next Steps',
      title: 'Prepare a Shop Drawing Package That Fabrication Can Use',
      intro: 'Detailing quality depends on clear design inputs and a defined review route. Send the current documents and we will confirm the scope.',
      questionsTitle: 'Questions buyers ask before starting detailing',
      questions: [
        { q: 'Do you provide detailing only, or detailing plus fabrication?', a: 'Both scopes can be discussed. Detailing can support your own fabricator, or connect directly to fabrication at our manufacturing bases with one point of coordination.' },
        { q: 'What inputs are needed for shop drawings?', a: 'Approved structural design, architectural drawings, project specifications, connection requirements and BOQ or existing drawings. Where inputs are missing, we list what is needed before starting.' },
        { q: 'Who approves the shop drawings?', a: 'Shop drawings are checked against the approved structural design and project specifications. Final approval remains with the engineer of record or authorized reviewer before fabrication.' }
      ],
      stepsTitle: 'Choose the path that matches your stage',
      stepsIntro: 'Detailing can begin from approved design drawings or support a project that still needs design coordination.',
      steps: [
        { stage: '01 · Design not finalized', title: 'Coordinate the engineering inputs first', desc: 'Share the current drawings and calculations. We identify gaps and confirm what engineering coordination is needed before detailing.', cta: 'Review engineering scope', href: '/en/engineering-design/' },
        { stage: '02 · Design drawings ready', title: 'Scope shop and fabrication drawings', desc: 'Send structural and architectural drawings, specifications and connection requirements for a detailing scope review.', cta: 'Discuss detailing scope', href: '/en/contact/?source=structural-steel-detailing' },
        { stage: '03 · Detailing plus fabrication', title: 'Connect detailing to production', desc: 'Upload the drawing package for detailing review, fabrication feasibility and an itemized quotation.', cta: 'Submit your drawing package', href: '#quote' }
      ],
      relatedTitle: 'Related capabilities',
      related: [
        { label: 'Engineering design & detailing', href: '/en/engineering-design/' },
        { label: 'Custom fabrication from drawings', href: '/en/products/custom-engineering/' },
        { label: 'Manufacturing & quality control', href: '/en/manufacturing-quality/' }
      ]
    }
  },
  zh: {
    'steel-workshop': {
      eyebrow: '下一步行动',
      title: '如何推进您的钢结构厂房项目',
      intro: '合适的下一步取决于您现有的资料：只有场地与生产想法、已有初步布局，或已有批准的结构图纸。',
      questionsTitle: '厂房报价前，采购方最常问的问题',
      questions: [
        { q: '没有完整图纸可以报价吗？', a: '可以。请提供场地尺寸、用途、行车或设备需求及目标时间。我们先审阅项目条件，并说明哪些缺失信息会影响布局、用钢量和报价。' },
        { q: '钢结构厂房的成本由什么决定？', a: '成本取决于跨度、檐高、行车吨位、地面荷载、屋面与墙面系统、防腐要求、当地规范和运输条件。正式报价依据图纸或双方确认的设计输入逐项编制。' },
        { q: '设计和当地合规由谁负责？', a: '中赛钢构提供工程配合和加工图深化。结构设计需符合项目所在地规范，并由当地注册结构工程师审核确认；双方责任边界在制造前书面确认。' }
      ],
      stepsTitle: '按您当前阶段选择下一步',
      stepsIntro: '不同阶段的厂房询盘需要不同的起点，请选择最接近您现状的一项。',
      steps: [
        { stage: '01 · 尚无图纸', title: '先提供场地尺寸和生产计划', desc: '提供场地尺寸、用途、目标时间。我们回复初步方案方向和报价所需资料清单。', cta: '填写项目简报', href: '/zh/project-planning/' },
        { stage: '02 · 已有草图或尺寸', title: '先评审布局再报价', desc: '提供草图、柱网或设备布局。我们核查跨度、行车需求与物流通道，再给出分项报价。', cta: '沟通项目布局', href: '/zh/contact/?source=steel-workshop' },
        { stage: '03 · 已有批准图纸或BOQ', title: '提交图纸进行制造评审', desc: '上传结构图纸或BOQ，用于算量复核、深化检查和制造及出口包装分项报价。', cta: '提交图纸', href: '#quote' }
      ],
      relatedTitle: '相关能力',
      related: [
        { label: '工程设计与深化', href: '/zh/engineering-design/' },
        { label: '制造与质量控制', href: '/zh/manufacturing-quality/' },
        { label: '出口交付与装柜', href: '/zh/export-delivery/' }
      ]
    },
    'steel-warehouse': {
      eyebrow: '下一步行动',
      title: '围绕存储、物流动线与扩展需求规划钢结构仓库',
      intro: '仓库的使用效率取决于净高、柱网、装卸口和货物流线。请从您已有的资料开始。',
      questionsTitle: '仓库报价前，采购方最常问的问题',
      questions: [
        { q: '如何确认柱网和净高？', a: '请提供货架布局、储存类型、叉车或货车进出方式、装卸口需求和扩建计划。我们核查净高与柱距对可用仓储面积的影响。' },
        { q: '仓库可以配置装卸口或行车吗？', a: '可以。请提供装卸口数量、车型、行车吨位与工作级别及当地消防要求。布局与结构围绕这些条件协调，并由当地注册工程师确认。' },
        { q: '仓库构件如何包装出口？', a: '构件按安装单元编号、打包并按计划顺序装柜。包装方式取决于构件长度、运输路线和现场卸货安排。' }
      ],
      stepsTitle: '按您当前阶段选择下一步',
      stepsIntro: '仓储项目可以从场地简报、布局草图或完整图纸包开始。',
      steps: [
        { stage: '01 · 尚无图纸', title: '明确存储用途、容量与场地', desc: '提供场地尺寸、储存物品、托盘或货架计划及目标时间。我们协助梳理布局方向和报价资料。', cta: '填写项目简报', href: '/zh/project-planning/' },
        { stage: '02 · 已有布局草图', title: '核查物流动线、净高与装卸口', desc: '提供草图或货架布局。我们核查柱位、通道和装卸规划，再给出分项报价。', cta: '沟通仓库布局', href: '/zh/contact/?source=steel-warehouse' },
        { stage: '03 · 已有批准图纸或BOQ', title: '提交图纸进行制造评审', desc: '上传图纸或BOQ，用于算量复核、深化检查及制造和出口包装分项报价。', cta: '提交图纸', href: '#quote' }
      ],
      relatedTitle: '相关能力',
      related: [
        { label: '工程设计与深化', href: '/zh/engineering-design/' },
        { label: '制造与质量控制', href: '/zh/manufacturing-quality/' },
        { label: '出口交付与装柜', href: '/zh/export-delivery/' }
      ]
    },
    'agricultural-steel-buildings': {
      eyebrow: '下一步行动',
      title: '围绕气候、卫生与日常运营规划养殖钢结构建筑',
      intro: '家禽舍、牛舍或农业仓库只有在通风、保温、防腐与主体结构一起确定时，才能更好地服务日常运营。',
      questionsTitle: '农业建筑报价前，采购方最常问的问题',
      questions: [
        { q: '家禽舍或牛舍可以适应热带气候吗？', a: '可以。通风、屋面保温、檐高和防腐按当地气候与养殖环境选择。最终参数取决于风雨荷载、养殖密度、场地条件和当地规范。' },
        { q: '有哪些防腐方案可选？', a: '可按项目要求配置涂层体系或热浸镀锌构件。选择取决于湿度、粪便或氨气暴露、清洗方式、设计使用年限和预算。' },
        { q: '可以自行确定供货边界吗？', a: '可以。请说明只需要主体框架和次构件，还是需要包含围护板、屋面系统等更完整范围。我们在报价中明确供货边界，便于划分当地施工内容。' }
      ],
      stepsTitle: '按您当前阶段选择下一步',
      stepsIntro: '告诉我们养殖容量或仓储需求，以及目前已经确定的设计条件。',
      steps: [
        { stage: '01 · 尚无图纸', title: '提供场地、养殖类型与规模', desc: '提供场地尺寸、养殖种类与计划容量、气候条件和目标时间。我们给出布局方向和所需补充资料。', cta: '填写项目简报', href: '/zh/project-planning/' },
        { stage: '02 · 已有初步布局', title: '核查通风与围护方案', desc: '提供草图或基础布局。我们核查跨度、檐高、通风开口和防腐要求，再给出报价。', cta: '沟通农业建筑需求', href: '/zh/contact/?source=agricultural-steel-buildings' },
        { stage: '03 · 已有批准图纸或BOQ', title: '提交图纸进行制造评审', desc: '上传图纸或BOQ，用于算量复核、深化检查及制造和出口包装分项报价。', cta: '提交图纸', href: '#quote' }
      ],
      relatedTitle: '相关能力',
      related: [
        { label: '加工与饲料仓储钢结构厂房', href: '/zh/steel-workshop/' },
        { label: '制造与质量控制', href: '/zh/manufacturing-quality/' },
        { label: '出口交付与装柜', href: '/zh/export-delivery/' }
      ]
    },
    'steel-mining-factory': {
      eyebrow: '下一步行动',
      title: '从设备布局推进到重工业钢结构制造',
      intro: '矿业、能源和加工设施钢结构主要受设备荷载、检修通道、腐蚀环境和现场接口控制。输入越清晰，技术评审越高效。',
      questionsTitle: '重工业钢结构报价前，采购方最常问的问题',
      questions: [
        { q: '矿业设备钢结构需要提供哪些资料？', a: '请提供设备布局与荷载、平台标高、输送廊道或管廊走向、物料处理要求、腐蚀环境、场地条件和适用标准。现有图纸或BOQ可加快评审。' },
        { q: '可以加工重型构件和复杂连接节点吗？', a: '中赛钢构按项目图纸加工，包括焊接组合构件、连接节点、平台和支撑。下料、组立、焊接、尺寸和涂层均按批准图纸及项目规格核查。' },
        { q: '苛刻环境下的表面防护如何选择？', a: '防护方案取决于腐蚀等级、湿度、粉尘、温度、维护计划及项目规格。涂层或热浸镀锌体系按项目确认。' }
      ],
      stepsTitle: '按您当前阶段选择下一步',
      stepsIntro: '重工业项目通常从设备资料、初步方案或招标图纸包进入评审。',
      steps: [
        { stage: '01 · 仅有概念或设备资料', title: '先梳理工艺与设备条件', desc: '提供设备布局、荷载、标高和场地条件。我们识别设计配合或报价前还需补充的结构输入。', cta: '提交技术简报', href: '/zh/project-planning/' },
        { stage: '02 · 已有初步方案', title: '协调结构与深化范围', desc: '提供初步图纸或BOQ。工程团队核查接口、连接需求和资料缺口，再确认报价范围。', cta: '沟通项目范围', href: '/zh/contact/?source=steel-mining-factory' },
        { stage: '03 · 已有招标或批准图纸', title: '提交图纸进行制造评审', desc: '上传图纸、规格书和BOQ，用于算量复核和分项制造报价。', cta: '提交图纸', href: '#quote' }
      ],
      relatedTitle: '相关能力',
      related: [
        { label: '工程设计与深化', href: '/zh/engineering-design/' },
        { label: '制造与质量控制', href: '/zh/manufacturing-quality/' },
        { label: '出口交付与装柜', href: '/zh/export-delivery/' }
      ]
    },
    'engineering-design': {
      eyebrow: '下一步行动',
      title: '用现有资料启动工程技术配合',
      intro: '启动工程配合不要求先有完整图纸。请提供现有资料，我们先确认实际可推进的下一步，再开展深化或制造工作。',
      questionsTitle: '启动工程配合前，客户最常问的问题',
      questions: [
        { q: '只有建筑平面图或概念图，可以开始吗？', a: '可以。我们先评审现有文件、列出缺失的结构输入，并确认在制造前适合开展哪些工程配合或深化工作。' },
        { q: '深化设计范围包括什么？', a: '包括图纸审核、构件与连接节点详图、加工图和制造图，以及面向制造的构件编号信息。具体交付物在项目范围中确认。' },
        { q: '最终结构设计由谁负责？', a: '当地注册结构工程师按当地规范对结构设计负责。中赛钢构提供图纸协调、深化和制造准备支持，责任划分在开展前以书面确认。' }
      ],
      stepsTitle: '按您当前阶段选择下一步',
      stepsIntro: '概念阶段、初步方案和批准图纸需要的工程支持深度不同。',
      steps: [
        { stage: '01 · 仅有概念', title: '先用三维明确建筑条件', desc: '可用三维配置工具查看概念布局，再提供场地尺寸、用途和目标时间，进入项目简报评审。', cta: '填写项目简报', href: '/zh/project-planning/' },
        { stage: '02 · 已有初步方案', title: '审核现有图纸并明确范围', desc: '提供现有图纸或计算书。我们列出缺失信息，并确认深化或工程配合交付范围。', cta: '提交现有资料', href: '/zh/contact/?source=engineering-design' },
        { stage: '03 · 已有批准结构图', title: '提交深化与制造评审', desc: '上传图纸或BOQ，用于图纸审核、加工图深化检查和约定范围的分项报价。', cta: '提交图纸', href: '#quote' }
      ],
      relatedTitle: '相关能力',
      related: [
        { label: '钢结构深化设计与加工图服务', href: '/zh/services/structural-steel-detailing/' },
        { label: '按图定制加工', href: '/zh/products/custom-engineering/' },
        { label: '尚无图纸的项目规划', href: '/zh/project-planning/' }
      ]
    },
    'manufacturing-quality': {
      eyebrow: '下一步行动',
      title: '生产前确认范围、检验与质量文件',
      intro: '提前明确检验计划与供货边界，可以减少后期变更。请告诉我们您需要哪些质量文件以及现场交付时间。',
      questionsTitle: '下单制造前，采购方最常问的问题',
      questions: [
        { q: '制造过程如何控制质量？', a: '从图纸评审、材料入库、下料、组立焊接、尺寸检验、表面处理、构件编号到包装，各阶段按项目要求检查。检验记录按项目约定并在生产前确认。' },
        { q: '页面上的认证应如何理解？', a: 'EN 1090-1 CE（EXC2）、ISO 3834-2 等证书由页面列明的制造实体持有。证书持有人、适用范围、编号和有效期在接单前按证书原件确认。' },
        { q: '可以提供项目质量文件吗？', a: '可以，需在项目范围中约定。常见文件包括材料证明、尺寸检验记录、涂层检查和装箱单。超出常规范围的要求在生产前确认。' }
      ],
      stepsTitle: '按您当前阶段选择下一步',
      stepsIntro: '检验和质量文件要求确认得越早，制造和出口准备越顺畅。',
      steps: [
        { stage: '01 · 正在选择制造方', title: '核查制造基地与检验范围', desc: '告诉我们项目类型和所需质量文件。我们确认适用制造基地、证书持有人和检验计划。', cta: '咨询质量要求', href: '/zh/contact/?source=manufacturing-quality' },
        { stage: '02 · 图纸审核阶段', title: '对齐深化与制造输入', desc: '提供图纸或BOQ。我们核查制造准备资料，并在生产前提示信息缺口或接口问题。', cta: '沟通图纸准备情况', href: '/zh/engineering-design/' },
        { stage: '03 · 已完成生产批准', title: '提交制造评审资料', desc: '上传批准图纸、规格书和检验要求，获取制造评审和分项报价。', cta: '提交项目图纸', href: '#quote' }
      ],
      relatedTitle: '相关能力',
      related: [
        { label: '工程设计与深化', href: '/zh/engineering-design/' },
        { label: '出口交付与装柜', href: '/zh/export-delivery/' },
        { label: '精选工程案例', href: '/zh/projects/' }
      ]
    },
    'custom-engineering': {
      eyebrow: '下一步行动',
      title: '把图纸或BOQ转成可执行的定制加工范围',
      intro: '定制钢构件按实际范围报价，包括构件规格、连接复杂度、材质、表面处理、包装和交付条款。',
      questionsTitle: '定制加工前，采购方最常问的问题',
      questions: [
        { q: '结构图纸不是加工图，可以加工吗？', a: '可以。请提供结构图、规格书和BOQ。我们审核完整度，并列出深化和正式报价所需资料。深化可由中赛配合，也可与您的工程师协调。' },
        { q: '定制钢构件的报价如何构成？', a: '报价依据图纸或BOQ，按材质、截面规格、连接复杂度、表面处理、包装和运输条款编制。价格按项目条件确定，不采用固定每平方米单价。' },
        { q: '可以提供哪些质量文件？', a: '质量文件按项目约定，可包括材料追溯、尺寸检验、焊接外观检查、涂层检查和装箱单。项目特定要求在生产前确认。' }
      ],
      stepsTitle: '按您当前阶段选择下一步',
      stepsIntro: '定制加工可以从BOQ、图纸包或仍需深化的设计资料开始。',
      steps: [
        { stage: '01 · 范围仍在形成', title: '明确构件、数量与标准', desc: '提供构件清单、图纸或简短需求。我们协助梳理报价所需资料及是否需要深化。', cta: '启动范围评审', href: '/zh/project-planning/' },
        { stage: '02 · 图纸需要深化', title: '衔接工程设计与加工', desc: '提供现有图纸，进行图纸审核和加工图深化，使资料满足生产要求。', cta: '查看工程深化范围', href: '/zh/engineering-design/' },
        { stage: '03 · 图纸或BOQ齐全', title: '提交资料获取分项报价', desc: '上传图纸、规格书和BOQ，用于算量复核、加工可行性评审和分项报价。', cta: '提交图纸或BOQ', href: '#quote' }
      ],
      relatedTitle: '相关能力',
      related: [
        { label: '工程设计与深化', href: '/zh/engineering-design/' },
        { label: '制造与质量控制', href: '/zh/manufacturing-quality/' },
        { label: '出口交付与装柜', href: '/zh/export-delivery/' }
      ]
    },
    'structural-steel-detailing': {
      eyebrow: '下一步行动',
      title: '准备一套可直接用于制造的加工图资料',
      intro: '深化质量取决于清晰的设计输入和明确的审核路径。请提供现有资料，我们确认工作范围。',
      questionsTitle: '启动深化前，客户最常问的问题',
      questions: [
        { q: '只做深化，还是可以深化加制造？', a: '两种范围都可以沟通。深化可配合您现有加工厂，也可衔接中赛制造基地的加工，由同一团队协调。' },
        { q: '加工图需要哪些输入资料？', a: '需要已批准的结构设计、建筑图、项目规格书、连接要求及BOQ或现有图纸。如资料不完整，我们会在开始前列出所需补充内容。' },
        { q: '加工图由谁审批？', a: '加工图按批准的结构设计和项目规格审核。最终审批由注册结构工程师或授权审核人完成，之后才进入制造。' }
      ],
      stepsTitle: '按您当前阶段选择下一步',
      stepsIntro: '深化可从批准的设计图开始，也可配合尚需设计协调的项目。',
      steps: [
        { stage: '01 · 设计尚未定稿', title: '先协调工程输入', desc: '提供现有图纸和计算书。我们识别缺口并确认深化前需要的工程配合范围。', cta: '查看工程配合范围', href: '/zh/engineering-design/' },
        { stage: '02 · 设计图已具备', title: '明确加工图与制造图范围', desc: '提供结构图、建筑图、规格书和连接要求，用于深化范围评审。', cta: '沟通深化范围', href: '/zh/contact/?source=structural-steel-detailing' },
        { stage: '03 · 深化加制造', title: '衔接深化与生产', desc: '上传图纸包，用于深化审核、加工可行性评审和分项报价。', cta: '提交图纸包', href: '#quote' }
      ],
      relatedTitle: '相关能力',
      related: [
        { label: '工程设计与深化', href: '/zh/engineering-design/' },
        { label: '按图定制加工', href: '/zh/products/custom-engineering/' },
        { label: '制造与质量控制', href: '/zh/manufacturing-quality/' }
      ]
    }
  }
};