export type DeliveryLang = 'en' | 'zh';
export type DeliveryPageKey = 'mining' | 'warehouse' | 'workshop' | 'default';

export interface DeliverableItem {
  code: string;
  title: string;
  desc: string;
}

export interface ResponsibilityRow {
  item: string;
  zhongsai: string;
  client: string;
}

export interface OpportunityAddon {
  eyebrow: string;
  title: string;
  intro: string;
  steps: { num: string; title: string; desc: string }[];
}

export const DELIVERY_PACK: Record<
  DeliveryLang,
  {
    eyebrow: string;
    title: string;
    intro: string;
    items: DeliverableItem[];
    boundaryTitle: string;
    colItem: string;
    colZhongSai: string;
    colClient: string;
    rows: ResponsibilityRow[];
    addons: Partial<Record<DeliveryPageKey, OpportunityAddon>>;
  }
> = {
  en: {
    eyebrow: 'Deliverables & Scope Boundary',
    title: 'What You Receive Before Shipment — and Who Handles Each Stage',
    intro:
      'Overseas steel projects depend on clear documentation and scope boundaries. Actual deliverables depend on drawings, BOQ, agreed specifications and project scope.',
    items: [
      {
        code: '01',
        title: 'Shop & Erection Drawings',
        desc: 'Fabrication-ready shop drawings, member layouts, connection details and erection reference sheets coordinated with approved structural designs.',
      },
      {
        code: '02',
        title: 'Member Marking & Packing Lists',
        desc: 'Project-specific piece and erection marks aligned between drawings, steel members, bolt packages and bundle packing lists.',
      },
      {
        code: '03',
        title: 'QC, Welding & Coating Records',
        desc: 'Dimensional checks, welding procedure/NDT documentation and dry-film thickness records according to agreed inspection requirements.',
      },
      {
        code: '04',
        title: 'Loading Plan & Export Docs',
        desc: 'Container loading sequence, commercial invoice, packing list, bill of lading coordination and agreed export handover documents.',
      },
    ],
    boundaryTitle: 'Scope & Responsibility Boundary',
    colItem: 'Project Stage',
    colZhongSai: 'ZhongSai Scope (Export Supply)',
    colClient: 'Owner / Local Contractor Scope',
    rows: [
      {
        item: 'Design & Local Code Compliance',
        zhongsai: 'Drawing review, detailing coordination and shop drawings based on confirmed inputs.',
        client: 'Local code verification, registered engineer sign-off, permits and statutory approvals.',
      },
      {
        item: 'Fabrication & Surface Treatment',
        zhongsai: 'Fabrication, welding, blasting and coating at Guangdong manufacturing bases per drawings.',
        client: 'Confirming project specs, coating environment and any special client requirements.',
      },
      {
        item: 'Quality & Third-Party Inspection',
        zhongsai: 'In-process inspection records and cooperation with client-appointed inspectors.',
        client: 'Appointing and scheduling independent third-party inspection if required.',
      },
      {
        item: 'Packing & Sea Freight Handover',
        zhongsai: 'Member marking, export packing, container loading and agreed export documentation.',
        client: 'Destination import clearance, duties, inland trucking and site unloading.',
      },
      {
        item: 'Civil Works & Site Erection',
        zhongsai: 'Remote erection drawing clarification; optional on-site technical guidance if agreed.',
        client: 'Foundations, anchor bolt setting, cranes, labor, safety and physical erection.',
      },
    ],
    addons: {
      mining: {
        eyebrow: 'China Procurement Workflow',
        title: 'Sourcing Mining Equipment Steel Structures from China',
        intro:
          'For conveyor galleries, pipe racks, equipment support platforms and process buildings, procurement scope is aligned around equipment loads, corrosion exposure and transport limits before fabrication.',
        steps: [
          { num: 'Step 1', title: 'Equipment & Drawing Input', desc: 'Share process layouts, BOQ, equipment loads and site corrosion conditions for review.' },
          { num: 'Step 2', title: 'Detailing & Connection Review', desc: 'Coordinate bolted splices, platform interfaces and container segmentation before cutting.' },
          { num: 'Step 3', title: 'Fabrication & Witnessed QC', desc: 'Control welds, dimensions, trial-fit match marks (where required) and coating thickness.' },
          { num: 'Step 4', title: 'Export Packing & Handover', desc: 'Pack by installation sequence with member lists and container loading records.' },
        ],
      },
      warehouse: {
        eyebrow: 'Logistics & Storage Planning',
        title: 'Preparing a Logistics Storage Steel Warehouse for Export',
        intro:
          'Storage efficiency depends on clear span, eaves height, racking clearances, loading dock canopies and local wind/rain codes. Share site dimensions or drawings to align layout and supply scope.',
        steps: [
          { num: 'Step 1', title: 'Racking & Dock Brief', desc: 'Define bay spacing, clear height, dock door openings and canopy projections.' },
          { num: 'Step 2', title: 'Envelope & Insulation Spec', desc: 'Select roof/wall panel profiles, skylights and ventilation to match stored goods.' },
          { num: 'Step 3', title: 'Fabrication & Member Marking', desc: 'Produce primary frames, purlins and cladding packages with matching erection IDs.' },
          { num: 'Step 4', title: 'Containerized Delivery', desc: 'Optimize long-member splices and bundle packing for efficient site unloading.' },
        ],
      },
      workshop: {
        eyebrow: 'Manufacturer Procurement Guide',
        title: 'Working with a Steel Structure Workshop Manufacturer in China',
        intro:
          'Comparing workshop proposals requires matching tonnage, steel grade, crane loads, cladding scope, surface treatment and export packing — not looking at headline numbers alone.',
        steps: [
          { num: 'Step 1', title: 'Clarify Production Loads', desc: 'Specify crane capacity, mezzanine areas, ventilation and equipment support loads.' },
          { num: 'Step 2', title: 'Align Scope & BOQ', desc: 'Confirm included steel members, bolts, cladding, coating system and exclusions.' },
          { num: 'Step 3', title: 'Inspect Before Dispatch', desc: 'Verify dimensional tolerances, weld reports and coating records before container loading.' },
          { num: 'Step 4', title: 'Coordinate Site Assembly', desc: 'Deliver erection drawings and bolt schedules so local contractors erect accurately.' },
        ],
      },
    },
  },
  zh: {
    eyebrow: '交付文件与责任边界',
    title: '出货前您会收到什么资料——各环节由谁负责',
    intro:
      '海外钢结构项目最关键的是资料齐全、责任清晰。具体交付清单取决于项目图纸、BOQ、约定技术要求及合同范围。',
    items: [
      {
        code: '01',
        title: '加工深化图与安装参考图',
        desc: '依据已批准的结构设计协调输出加工图、构件布置图、节点详图与现场安装参考图纸。',
      },
      {
        code: '02',
        title: '构件编号与装箱清单',
        desc: '确保图纸、构件本体编号、螺栓包与捆包装箱单一一对应，便于目的港清点与现场找件。',
      },
      {
        code: '03',
        title: '质检、焊接与涂装记录',
        desc: '按约定检验标准留存尺寸检验、焊接工艺/无损检测文件及涂层干膜厚度记录。',
      },
      {
        code: '04',
        title: '装柜方案与出口交接单证',
        desc: '提供集装箱装柜顺序、商业发票、装箱单、提单协调及约定出口交接文件。',
      },
    ],
    boundaryTitle: '中赛与业主/当地总包责任对照',
    colItem: '项目环节',
    colZhongSai: '中赛负责范围（出口供应）',
    colClient: '业主 / 当地总包负责范围',
    rows: [
      {
        item: '设计与当地规范审批',
        zhongsai: '按确认输入资料进行图纸审核、深化协调与加工图绘制。',
        client: '当地规范核验、注册工程师签章、施工许可与政府审批。',
      },
      {
        item: '制造加工与表面处理',
        zhongsai: '按确认图纸在广东制造基地完成加工、焊接、抛丸及涂装。',
        client: '确认项目技术规格书、防腐环境等级及特殊要求。',
      },
      {
        item: '质量检验与第三方见证',
        zhongsai: '提供过程检验记录，配合客户指定的第三方检验机构见证。',
        client: '如需独立第三方检验，负责委托与排期协调。',
      },
      {
        item: '包装装柜与海运交接',
        zhongsai: '构件编号、出口包装、装柜固定及约定出口单证准备。',
        client: '目的港清关、关税、内陆运输及现场卸货。',
      },
      {
        item: '土建基础与现场吊装',
        zhongsai: '远程安装图纸澄清；如需驻场技术指导须另行合同约定。',
        client: '基础土建、预埋锚栓、吊机设备、人工安全及现场安装施工。',
      },
    ],
    addons: {
      mining: {
        eyebrow: '中国采购实施流程',
        title: '矿业与重工业设备钢结构从中国采购的 4 个关键阶段',
        intro:
          '输送廊道、管廊支架、设备支撑平台及选矿厂房需在排产前明确设备荷载、防腐腐蚀环境及集装箱运输分段边界。',
        steps: [
          { num: '阶段 1', title: '设备与图纸输入', desc: '提供工艺布置、BOQ、设备荷载及现场腐蚀等级供工程评审。' },
          { num: '阶段 2', title: '深化与分段协调', desc: '下料前确认螺栓拼接节点、设备接口与集装箱运输尺寸分段。' },
          { num: '阶段 3', title: '制造与检验见证', desc: '控制焊缝、尺寸、必要的试装与配对标记及涂层干膜厚度。' },
          { num: '阶段 4', title: '出口包装与交接', desc: '按安装顺序分包打包，附完整构件清单与装柜记录。' },
        ],
      },
      warehouse: {
        eyebrow: '物流仓储规划要点',
        title: '出口物流仓储钢结构仓库的筹备与采购路径',
        intro:
          '仓储效率取决于跨度柱网、檐口净高、货架通道、装卸月台雨棚及当地风雪荷载规范。发送场地尺寸或图纸即可对齐方案范围。',
        steps: [
          { num: '阶段 1', title: '货架与月台需求梳理', desc: '明确柱距、净高、月台门洞尺寸及雨棚挑出要求。' },
          { num: '阶段 2', title: '围护与保温配置', desc: '结合存储货物特性确认屋墙面板型、采光与通风方式。' },
          { num: '阶段 3', title: '制造与构件编号', desc: '主钢架、檩条及围护系统成套加工并统一安装编号。' },
          { num: '阶段 4', title: '集装箱海运交付', desc: '优化长构件分段与捆包方式，提升现场卸货与吊装效率。' },
        ],
      },
      workshop: {
        eyebrow: '厂房采购核对指南',
        title: '向中国钢结构厂房厂家询价与协作的关键核对项',
        intro:
          '对比不同厂房报价时，应核对钢材牌号、构件范围、行车荷载、围护系统、涂装标准及出口包装责任，而非只看单一总价。',
        steps: [
          { num: '阶段 1', title: '明确生产与行车条件', desc: '确认吊车吨位、夹层区域、通风要求及设备支撑荷载。' },
          { num: '阶段 2', title: '对齐供货范围与 BOQ', desc: '核清主次构件、高强螺栓、围护材料、防腐标准及不含项。' },
          { num: '阶段 3', title: '出厂前质量核验', desc: '装柜前复核尺寸公差、焊接检验报告与涂层厚度记录。' },
          { num: '阶段 4', title: '衔接现场安装资料', desc: '交付安装图与螺栓清单，便于当地施工队伍高效吊装。' },
        ],
      },
    },
  },
};
