export type CountryKey = 'malaysia' | 'indonesia' | 'saudi-arabia' | 'thailand' | 'tanzania' | 'australia' | 'vietnam' | 'philippines' | 'brazil' | 'mexico' | 'chile' | 'nigeria' | 'kenya' | 'peru';
export type CountryLang = 'en' | 'zh';

export interface CountryBriefData {
  eyebrow: string;
  title: string;
  intro: string;
  rows: { label: string; value: string }[];
  linksTitle: string;
  links: { label: string; href: string }[];
}

export const COUNTRY_BRIEFS: Record<CountryKey, Partial<Record<CountryLang, CountryBriefData>>> = {
  malaysia: {
    en: {
      eyebrow: 'Malaysia Procurement Snapshot',
      title: 'Key Export, Coating & Approval Considerations for Malaysia',
      intro:
        'Final specifications, structural checks and statutory approvals depend on project location, drawings, loads and local Malaysia codes.',
      rows: [
        { label: 'Common Destination Ports', value: 'Port Klang, Penang, Pasir Gudang (final port confirmed per project).' },
        { label: 'Climate & Coating Focus', value: 'Tropical humidity and coastal exposure require coating/galvanizing systems defined in project specs.' },
        { label: 'CIDB IBS Reference', value: 'CIDB IBS qualification support is available through partner-held certification; specific project applicability and documentation are confirmed against the original certificate.' },
        { label: 'Code & Approval Boundary', value: 'Local PE endorsement, permits, foundations and site erection remain with the owner or appointed local engineer.' },
        { label: 'Standard Export Handover', value: 'Shop/erection drawings, member marks, QC/coating records, packing list, commercial invoice and loading plan.' },
      ],
      linksTitle: 'Related Solutions',
      links: [
        { label: 'Industrial Workshop', href: '/en/steel-workshop/' },
        { label: 'Steel Warehouse', href: '/en/steel-warehouse/' },
        { label: 'Manufacturing & QC', href: '/en/manufacturing-quality/' },
      ],
    },
    zh: {
      eyebrow: '马来西亚采购速览',
      title: '马来西亚项目出口、防腐与审批边界要点',
      intro: '具体结构规格、荷载验算与合规审批取决于项目地点、确认图纸及马来西亚当地适用规范。',
      rows: [
        { label: '常见目的港', value: '巴生港（Port Klang）、槟城港、巴西古当港（具体以项目合同为准）。' },
        { label: '气候与防腐考量', value: '热带高湿及沿海环境，需依据项目技术规格书明确涂装或热镀锌方案。' },
        { label: 'CIDB IBS 资质参考', value: '具备合作持证渠道的 CIDB IBS 资质支持，具体项目适用范围与文件以原件确认为准。' },
        { label: '规范与审批边界', value: '当地注册工程师签章、许可审批、土建基础与现场吊装由业主或当地总包负责。' },
        { label: '常规出口交付资料', value: '深化加工图、构件编号表、质检与涂装记录、装箱单、商业发票及装柜方案。' },
      ],
      linksTitle: '相关方案入口',
      links: [
        { label: '工业厂房方案', href: '/zh/steel-workshop/' },
        { label: '钢结构仓库方案', href: '/zh/steel-warehouse/' },
        { label: '制造与质量控制', href: '/zh/manufacturing-quality/' },
      ],
    },
  },
  indonesia: {
    en: {
      eyebrow: 'Indonesia Procurement Snapshot',
      title: 'Key Export, Seismic & Approval Considerations for Indonesia',
      intro:
        'Seismic design, coating durability and shipping plans depend on project location, drawings, loads and applicable Indonesian standards.',
      rows: [
        { label: 'Common Destination Ports', value: 'Tanjung Priok (Jakarta), Tanjung Perak (Surabaya), or project-designated port.' },
        { label: 'Seismic & Climate Focus', value: 'Projects in seismic zones require site-specific seismic inputs from the local engineer; coastal/industrial sites need defined corrosion protection.' },
        { label: 'Code & Approval Boundary', value: 'SNI compliance, local permits, geotechnical/foundation works and erection remain with the owner or local contractor.' },
        { label: 'Standard Export Handover', value: 'Shop/erection drawings, piece marks, weld/coating QC records, packing list, invoice and container loading plan.' },
      ],
      linksTitle: 'Related Solutions',
      links: [
        { label: 'Mining & Heavy Industry', href: '/en/steel-mining-factory/' },
        { label: 'Industrial Workshop', href: '/en/steel-workshop/' },
        { label: 'Structural Detailing', href: '/en/services/structural-steel-detailing/' },
      ],
    },
    zh: {
      eyebrow: '印尼采购速览',
      title: '印尼项目出口、抗震与审批边界要点',
      intro: '抗震参数、防腐等级与海运计划均取决于项目位置、图纸、荷载及印尼当地适用规范。',
      rows: [
        { label: '常见目的港', value: '雅加达丹戎不碌港（Tanjung Priok）、泗水港（Surabaya）或项目指定港口。' },
        { label: '抗震与气候考量', value: '地震带项目需由当地工程师提供抗震输入条件；沿海与工业区需明确防腐涂层体系。' },
        { label: '规范与审批边界', value: 'SNI 等当地规范符合性、许可报批、土建基础与现场安装由业主或当地施工方负责。' },
        { label: '常规出口交付资料', value: '深化加工图、构件编号表、焊接与涂装检验记录、装箱单、发票及装柜方案。' },
      ],
      linksTitle: '相关方案入口',
      links: [
        { label: '矿业与重工业钢结构', href: '/zh/steel-mining-factory/' },
        { label: '工业厂房方案', href: '/zh/steel-workshop/' },
        { label: '钢结构深化设计', href: '/zh/services/structural-steel-detailing/' },
      ],
    },
  },
  'saudi-arabia': {
    en: {
      eyebrow: 'Saudi Arabia Procurement Snapshot',
      title: 'Key Export, Climate & Approval Considerations for Saudi Arabia',
      intro:
        'Design parameters, thermal insulation, surface treatment and compliance depend on project location, drawings, loads and applicable local codes.',
      rows: [
        { label: 'Common Destination Ports', value: 'Dammam (King Abdulaziz Port), Jeddah Islamic Port, or project-designated port.' },
        { label: 'Heat, Sand & Coastal Focus', value: 'High ambient temperatures, sandstorms and coastal salinity require coating, insulation and sealing specs confirmed per site exposure.' },
        { label: 'Code & Approval Boundary', value: 'SBC verification, local engineering approvals, civil foundations and site erection remain with the owner or local contractor.' },
        { label: 'Standard Export Handover', value: 'Shop/erection drawings, member marking lists, WPS/NDT/coating QC records, packing list, invoice and container loading plan.' },
      ],
      linksTitle: 'Related Solutions',
      links: [
        { label: 'Steel Warehouse', href: '/en/steel-warehouse/' },
        { label: 'Mining & Heavy Industry', href: '/en/steel-mining-factory/' },
        { label: 'Manufacturing & QC', href: '/en/manufacturing-quality/' },
      ],
    },
    zh: {
      eyebrow: '沙特阿拉伯采购速览',
      title: '沙特项目出口、高温防沙与审批边界要点',
      intro: '结构设计参数、保温隔热、防腐处理与合规要求均取决于项目位置、图纸、荷载及沙特当地适用规范。',
      rows: [
        { label: '常见目的港', value: '达曼港（King Abdulaziz Port）、吉达伊斯兰港（Jeddah Islamic Port）或项目指定港口。' },
        { label: '高温防沙与防腐考量', value: '高温、风沙与沿海高盐雾环境，需按现场暴露条件在规格书中明确涂装、保温及密封方案。' },
        { label: '规范与审批边界', value: 'SBC 当地规范核验、政府审批、清关、土建基础及现场安装由业主或当地总包负责。' },
        { label: '常规出口交付资料', value: '深化加工图、构件编号表、WPS/NDT/涂装检验记录、装箱单、商业发票及装柜方案。' },
      ],
      linksTitle: '相关方案入口',
      links: [
        { label: '钢结构仓库方案', href: '/zh/steel-warehouse/' },
        { label: '矿业与重工业钢结构', href: '/zh/steel-mining-factory/' },
        { label: '制造与质量控制', href: '/zh/manufacturing-quality/' },
      ],
    },
  },
  thailand: {
    en: {
      eyebrow: 'Thailand Procurement Snapshot',
      title: 'Key Export, Coating & Approval Considerations for Thailand',
      intro:
        'Structural design, corrosion protection and delivery scheduling depend on project location, drawings, loads and applicable local Thailand codes.',
      rows: [
        { label: 'Common Destination Ports', value: 'Bangkok Port, Laem Chabang Port (final port confirmed per project).' },
        { label: 'Climate & Coating Focus', value: 'Tropical heat, high humidity and heavy seasonal rainfall require roof drainage planning and coating/galvanizing systems suited to site exposure.' },
        { label: 'Code & Approval Boundary', value: 'Local Thai code compliance, registered engineer sign-off, permits, foundations and site erection remain with the owner or appointed local engineer.' },
        { label: 'Standard Export Handover', value: 'Shop/erection drawings, member marks, QC/coating records, packing list, commercial invoice and container loading plan.' },
      ],
      linksTitle: 'Related Solutions',
      links: [
        { label: 'Industrial Workshop', href: '/en/steel-workshop/' },
        { label: 'Steel Warehouse', href: '/en/steel-warehouse/' },
        { label: 'Agricultural Buildings', href: '/en/agricultural-steel-buildings/' },
      ],
    },
    zh: {
      eyebrow: '泰国采购速览',
      title: '泰国项目出口、防腐与审批边界要点',
      intro: '具体结构设计、防腐等级与交付排期取决于项目位置、图纸、荷载及泰国当地适用规范。',
      rows: [
        { label: '常见目的港', value: '曼谷港（Bangkok）、林查班港（Laem Chabang），具体以项目合同为准。' },
        { label: '气候与防腐考量', value: '热带高温高湿及雨季强降雨，需结合现场环境明确屋面排水与防腐涂装/镀锌方案。' },
        { label: '规范与审批边界', value: '泰国当地规范核验、注册工程师签章、许可审批、土建基础及现场吊装由业主或当地总包负责。' },
        { label: '常规出口交付资料', value: '深化加工图、构件编号表、质检与涂装记录、装箱单、商业发票及装柜方案。' },
      ],
      linksTitle: '相关方案入口',
      links: [
        { label: '工业厂房方案', href: '/zh/steel-workshop/' },
        { label: '钢结构仓库方案', href: '/zh/steel-warehouse/' },
        { label: '农业与养殖钢结构', href: '/zh/agricultural-steel-buildings/' },
      ],
    },
  },
  tanzania: {
    en: {
      eyebrow: 'Tanzania Procurement Snapshot',
      title: 'Key Export, Logistics & Approval Considerations for Tanzania',
      intro:
        'Specifications, transport segmentation and site erection coordination depend on project location, drawings, loads and applicable Tanzania requirements.',
      rows: [
        { label: 'Common Destination Ports', value: 'Dar es Salaam Port, Tanga Port (with inland road transport considered during member segmentation).' },
        { label: 'Climate & Site Logistics', value: 'Coastal humidity and inland industrial sites require coating durability matched to exposure; container packing is organized around site unloading and crane availability.' },
        { label: 'Code & Approval Boundary', value: 'Local Tanzania code checks, statutory permits, civil foundations, customs clearance and physical erection remain with the owner or local contractor.' },
        { label: 'Standard Export Handover', value: 'Shop/erection drawings, piece marks, bolt schedules, QC/coating records, packing list, invoice and container loading plan.' },
      ],
      linksTitle: 'Related Solutions',
      links: [
        { label: 'Industrial Workshop', href: '/en/steel-workshop/' },
        { label: 'Steel Warehouse', href: '/en/steel-warehouse/' },
        { label: 'Mining & Heavy Industry', href: '/en/steel-mining-factory/' },
      ],
    },
    zh: {
      eyebrow: '坦桑尼亚采购速览',
      title: '坦桑尼亚项目出口、内陆运输与审批边界要点',
      intro: '具体规格、构件分段与现场安装衔接取决于项目位置、图纸、荷载及坦桑尼亚当地适用要求。',
      rows: [
        { label: '常见目的港', value: '达累斯萨拉姆港（Dar es Salaam）、坦噶港（Tanga），并结合内陆陆运尺寸规划构件分段。' },
        { label: '防腐与现场衔接', value: '沿海高湿与内陆工业环境按规格书配置防腐涂装；装箱顺序结合现场卸货与吊机条件统筹安排。' },
        { label: '规范与审批边界', value: '坦桑尼亚当地规范核验、报建许可、清关、土建基础及现场吊装由业主或当地施工方负责。' },
        { label: '常规出口交付资料', value: '深化加工图、构件编号表、螺栓清单、质检与涂装记录、装箱单、发票及装柜方案。' },
      ],
      linksTitle: '相关方案入口',
      links: [
        { label: '工业厂房方案', href: '/zh/steel-workshop/' },
        { label: '钢结构仓库方案', href: '/zh/steel-warehouse/' },
        { label: '矿业与重工业钢结构', href: '/zh/steel-mining-factory/' },
      ],
    },
  },
  australia: {
    en: {
      eyebrow: 'Australia Procurement Snapshot',
      title: 'Key Export, Biosecurity & Code Considerations for Australia',
      intro:
        'Specifications, cyclonic wind loads, corrosion protection and packing requirements depend on project state, approved drawings, loads and applicable Australian Standards.',
      rows: [
        { label: 'Common Destination Ports', value: 'Brisbane, Sydney (Port Botany), Melbourne, Fremantle (Perth), Darwin (final port confirmed per project).' },
        { label: 'Wind & Corrosion Focus', value: 'Northern/coastal sites (QLD, WA, NT) require cyclonic wind inputs (AS/NZS 1170.2) and marine/mining coating systems referenced to AS/NZS 2312.' },
        { label: 'Packing & Biosecurity (DAFF)', value: 'Steel stillages or ISPM 15 certified, bark-free dunnage are planned ahead of loading to avoid Australian biosecurity quarantine holds.' },
        { label: 'Code & Approval Boundary', value: 'AS 4100 / AS/NZS 4600 compliance checks, RPEQ/CPEng certification, council permits, foundations and erection remain with the owner or local contractor.' },
        { label: 'Standard Export Handover', value: 'Shop/erection drawings, piece marks, weld/DFT/MTC records, packing list, biosecurity packing declarations and container loading plan.' },
      ],
      linksTitle: 'Related Solutions',
      links: [
        { label: 'Mining & Heavy Industry', href: '/en/steel-mining-factory/' },
        { label: 'Steel Warehouse', href: '/en/steel-warehouse/' },
        { label: 'Export Delivery', href: '/en/export-delivery/' },
      ],
    },
    zh: {
      eyebrow: '澳大利亚采购速览',
      title: '澳大利亚项目出口、生物安全包装与规范边界要点',
      intro: '具体结构规格、台风/气旋风载、防腐体系与包装方式均取决于项目所在州、确认图纸、荷载及澳大利亚适用标准。',
      rows: [
        { label: '常见目的港', value: '布里斯班（Brisbane）、悉尼（Port Botany）、墨尔本、弗里曼特尔（珀斯）、达尔文港（具体以项目合同为准）。' },
        { label: '风载与防腐考量', value: '昆州/西澳/北领地等沿海及矿区需明确 AS/NZS 1170.2 气旋风载输入，并按 AS/NZS 2312 等级确定防腐涂装或热镀锌方案。' },
        { label: '包装与检疫要求（DAFF）', value: '优先采用钢托架或符合 ISPM 15 标准且无树皮、无虫害的垫木，提前配合澳洲生物安全检疫要求以降低港口滞留风险。' },
        { label: '规范与审批边界', value: 'AS 4100 / AS/NZS 4600 验算、RPEQ/CPEng 注册工程师签章、市政许可、土建基础及现场安装由业主或当地承包商负责。' },
        { label: '常规出口交付资料', value: '深化加工图、构件编号表、焊接/膜厚/材质证明（MTC）、装箱单、检疫包装声明及装柜方案。' },
      ],
      linksTitle: '相关方案入口',
      links: [
        { label: '矿业与重工业钢结构', href: '/zh/steel-mining-factory/' },
        { label: '钢结构仓库方案', href: '/zh/steel-warehouse/' },
        { label: '出口交付能力', href: '/zh/export-delivery/' },
      ],
    },
  },
  vietnam: {
    en: {
      eyebrow: 'Vietnam Procurement Snapshot',
      title: 'Key Export, Monsoon & Industrial Park Delivery Points for Vietnam',
      intro:
        'Design parameters, drainage details and container unloading sequences depend on project province, drawings, loads and applicable Vietnamese requirements.',
      rows: [
        { label: 'Common Destination Ports', value: 'Hai Phong (Northern), Cat Lai / Cai Mep (Ho Chi Minh City / Southern), Da Nang (Central).' },
        { label: 'Climate & Drainage Focus', value: 'Tropical monsoon rainfall and coastal typhoons require roof drainage, waterproofing and humidity-resistant coating systems specified per site.' },
        { label: 'Industrial Park Logistics', value: 'Fast-track FDI industrial park sites often have tight laydown space; packing lists and container loading sequences are aligned with local erection order.' },
        { label: 'Code & Approval Boundary', value: 'TCVN compliance checks, local design appraisal, industrial park permits, foundations and erection remain with the owner or local contractor.' },
        { label: 'Standard Export Handover', value: 'Shop/erection drawings, piece marks, bolt lists, QC/coating records, packing list, invoice and container loading plan.' },
      ],
      linksTitle: 'Related Solutions',
      links: [
        { label: 'Industrial Workshop', href: '/en/steel-workshop/' },
        { label: 'Steel Warehouse', href: '/en/steel-warehouse/' },
        { label: 'Manufacturing & QC', href: '/en/manufacturing-quality/' },
      ],
    },
    zh: {
      eyebrow: '越南采购速览',
      title: '越南项目出口、雨季排水与工业园交付要点',
      intro: '具体结构参数、排水构造与分批装柜顺序取决于项目所在省份、确认图纸、荷载及越南当地适用规范。',
      rows: [
        { label: '常见目的港', value: '北部海防港（Hai Phong）、南部凯莱/盖梅港（胡志明市）、中部岘港（Da Nang）。' },
        { label: '气候与排水考量', value: '热带季风强降雨与沿海台风影响屋面排水、防水收边与高湿防腐，需按场地暴露条件确认规格。' },
        { label: '工业园交付衔接', value: '外资工业园快节奏项目常受限于堆场空间，装柜顺序与装箱单需配合当地吊装进度分段组织。' },
        { label: '规范与审批边界', value: 'TCVN 规范符合性核验、当地审图、工业园许可、土建基础与现场安装由业主或当地总包负责。' },
        { label: '常规出口交付资料', value: '深化加工图、构件编号表、螺栓清单、质检与涂装记录、装箱单、商业发票及装柜方案。' },
      ],
      linksTitle: '相关方案入口',
      links: [
        { label: '工业厂房方案', href: '/zh/steel-workshop/' },
        { label: '钢结构仓库方案', href: '/zh/steel-warehouse/' },
        { label: '制造与质量控制', href: '/zh/manufacturing-quality/' },
      ],
    },
  },
  philippines: {
    en: {
      eyebrow: 'Philippines Procurement Snapshot',
      title: 'Key Export, Typhoon, Seismic & Packing Points for the Philippines',
      intro:
        'Wind pressures, seismic detailing, corrosion protection and ocean/inter-island packing depend on island location, drawings, loads and applicable Philippine codes.',
      rows: [
        { label: 'Common Destination Ports', value: 'Manila, Subic Bay, Batangas, Cebu, Davao (inter-island transshipment confirmed per project).' },
        { label: 'Typhoon & Seismic Focus', value: 'Pacific typhoon wind zones and seismic detailing under NSCP govern connection design, bracing and steel grade inputs provided by the local engineer.' },
        { label: 'Coastal & Archipelago Packing', value: 'Salt-spray exposure calls for matched coating or galvanizing systems; reinforced bundling protects edges during port and inter-island handling.' },
        { label: 'Code & Approval Boundary', value: 'NSCP compliance, licensed structural engineer sign-off, building permits, customs clearance, foundations and erection remain with the owner or local contractor.' },
        { label: 'Standard Export Handover', value: 'Shop/erection drawings, piece marks, bolt schedules, QC/coating records, packing list, invoice and container loading plan.' },
      ],
      linksTitle: 'Related Solutions',
      links: [
        { label: 'Steel Warehouse', href: '/en/steel-warehouse/' },
        { label: 'Industrial Workshop', href: '/en/steel-workshop/' },
        { label: 'Mining & Heavy Industry', href: '/en/steel-mining-factory/' },
      ],
    },
    zh: {
      eyebrow: '菲律宾采购速览',
      title: '菲律宾项目出口、台风抗震与群岛包装要点',
      intro: '抗风压、抗震节点、防腐涂层与海运/岛际转运包装均取决于项目所在岛屿、确认图纸、荷载及菲律宾适用规范。',
      rows: [
        { label: '常见目的港', value: '马尼拉（Manila）、苏比克湾、八打雁、宿务（Cebu）、达沃港（岛际中转方案按项目确认）。' },
        { label: '台风与抗震考量', value: '太平洋台风带强风荷载与 NSCP 抗震延性构造要求需由当地注册工程师明确节点、支撑及钢材牌号输入。' },
        { label: '防腐与转运包装', value: '沿海高盐雾环境宜按规格书选用重防腐涂装或热镀锌；群岛多次吊装转运需加强构件边缘防护与捆扎。' },
        { label: '规范与审批边界', value: 'NSCP 符合性核验、当地注册结构工程师签章、报建许可、清关、土建基础及现场吊装由业主或当地施工方负责。' },
        { label: '常规出口交付资料', value: '深化加工图、构件编号表、螺栓清单、质检与涂装记录、装箱单、商业发票及装柜方案。' },
      ],
      linksTitle: '相关方案入口',
      links: [
        { label: '钢结构仓库方案', href: '/zh/steel-warehouse/' },
        { label: '工业厂房方案', href: '/zh/steel-workshop/' },
        { label: '矿业与重工业钢结构', href: '/zh/steel-mining-factory/' },
      ],
    },
  },
  brazil: {
    en: {
      eyebrow: 'Brazil Procurement Snapshot',
      title: 'Key Export, Customs & Code Considerations for Brazil',
      intro:
        'Structural checks, wind loads, coating systems and import documentation depend on project state, approved drawings, loads and applicable Brazilian codes.',
      rows: [
        { label: 'Common Destination Ports', value: 'Santos (SP), Paranaguá (PR), Itajaí / Navegantes (SC), Suape (PE) (final port confirmed per project).' },
        { label: 'Code & Climate Focus', value: 'ABNT NBR 8800 / NBR 6123 wind and load inputs are confirmed by the local CREA engineer; coastal and tropical industrial sites require matched coating or galvanizing systems.' },
        { label: 'Customs & Packing Alignment', value: 'Itemized commercial invoices, net/gross weight schedules, piece marks and ISPM 15 / steel stillage records are checked prior to shipment.' },
        { label: 'Code & Approval Boundary', value: 'Local CREA sign-off, permits, Brazilian customs clearance, foundations and erection remain with the owner or local contractor.' },
        { label: 'Standard Export Handover', value: 'Shop/erection drawings, piece marks, MTC/weld/DFT records, packing list, invoice and container loading plan.' },
      ],
      linksTitle: 'Related Solutions',
      links: [
        { label: 'Industrial Workshop', href: '/en/steel-workshop/' },
        { label: 'Steel Warehouse', href: '/en/steel-warehouse/' },
        { label: 'Mining & Heavy Industry', href: '/en/steel-mining-factory/' },
      ],
    },
    zh: {
      eyebrow: '巴西采购速览',
      title: '巴西项目出口、清关单证与规范边界要点',
      intro: '具体结构验算、风荷载、防腐体系与进口单证要求均取决于项目所在州、确认图纸、荷载及巴西当地适用规范。',
      rows: [
        { label: '常见目的港', value: '桑托斯港（Santos）、帕拉纳瓜港（Paranaguá）、伊塔雅伊港（Itajaí）、苏阿佩港（具体以项目合同为准）。' },
        { label: '规范与气候考量', value: 'ABNT NBR 8800 / NBR 6123 风载与结构输入由当地 CREA 注册工程师确认；大西洋沿海与热带工业区需匹配对应防腐涂装或热镀锌。' },
        { label: '清关与装箱明细', value: '装柜前与进口方逐项核对商业发票、分项净毛重、构件编号表及钢托架 / ISPM 15 包装记录，保障目的港清关顺畅。' },
        { label: '规范与审批边界', value: '当地 CREA 签章、报建许可、巴西进口清关、土建基础与现场吊装由业主或当地总包负责。' },
        { label: '常规出口交付资料', value: '深化加工图、构件编号表、材质证明（MTC）/焊接/膜厚记录、装箱单、商业发票及装柜方案。' },
      ],
      linksTitle: '相关方案入口',
      links: [
        { label: '工业厂房方案', href: '/zh/steel-workshop/' },
        { label: '钢结构仓库方案', href: '/zh/steel-warehouse/' },
        { label: '矿业与重工业钢结构', href: '/zh/steel-mining-factory/' },
      ],
    },
  },
  mexico: {
    en: {
      eyebrow: 'Mexico Procurement Snapshot',
      title: 'Key Export, Seismic & Industrial Park Delivery Points for Mexico',
      intro:
        'Seismic detailing, crane loads, steel grades and batch delivery schedules depend on project state, approved drawings and applicable Mexican codes.',
      rows: [
        { label: 'Common Destination Ports', value: 'Manzanillo, Lázaro Cárdenas (Pacific coast), Veracruz, Altamira (Gulf coast).' },
        { label: 'Seismic & Crane Focus', value: 'AISC / NTC / CFE seismic inputs and heavy overhead crane loads govern connection details, camber and weld inspection scope.' },
        { label: 'Sequenced Batch Delivery', value: 'Multi-container industrial park shipments are batched by erection zone (anchor bolts, columns, rafters) to minimize site double-handling.' },
        { label: 'Code & Approval Boundary', value: 'Local DRO sign-off, building permits, Mexican customs clearance, foundations and erection remain with the owner or local contractor.' },
        { label: 'Standard Export Handover', value: 'Shop/erection drawings, piece marks, MTC/NDT/DFT records, bolt schedules, packing list and loading plan.' },
      ],
      linksTitle: 'Related Solutions',
      links: [
        { label: 'Industrial Workshop', href: '/en/steel-workshop/' },
        { label: 'Steel Warehouse', href: '/en/steel-warehouse/' },
        { label: 'Custom Structures', href: '/en/special-custom-steel-structures/' },
      ],
    },
    zh: {
      eyebrow: '墨西哥采购速览',
      title: '墨西哥项目出口、抗震与工业园分批交付要点',
      intro: '具体抗震构造、行车荷载、钢材牌号与分批交付计划取决于项目所在州、确认图纸及墨西哥适用规范。',
      rows: [
        { label: '常见目的港', value: '曼萨尼约港（Manzanillo）、拉萨罗卡德纳斯港（太平洋岸）、韦拉克鲁斯港、阿尔塔米拉港（墨西哥湾岸）。' },
        { label: '抗震与行车考量', value: '按 AISC 及当地 NTC / CFE 抗震输入与重型桥式行车条件协调节点构造、起拱及焊缝检验要求。' },
        { label: '工业园分批装柜', value: '多柜厂房项目可按地脚螺栓、钢柱、主梁及柱网分区组织分批装柜，贴合工业园现场吊装节奏。' },
        { label: '规范与审批边界', value: '当地 DRO 签章、施工许可、墨西哥清关、土建基础及现场吊装由业主或当地总包负责。' },
        { label: '常规出口交付资料', value: '深化加工图、构件编号表、材质证明（MTC）/探伤/膜厚记录、螺栓清单、装箱单及装柜方案。' },
      ],
      linksTitle: '相关方案入口',
      links: [
        { label: '工业厂房方案', href: '/zh/steel-workshop/' },
        { label: '钢结构仓库方案', href: '/zh/steel-warehouse/' },
        { label: '特种与定制钢结构', href: '/zh/special-custom-steel-structures/' },
      ],
    },
  },
  chile: {
    en: {
      eyebrow: 'Chile Procurement Snapshot',
      title: 'Key Export, Seismic & Mining QC Considerations for Chile',
      intro:
        'Seismic connection detailing, steel toughness grades, NDT scope and heavy-duty coatings depend on project region, approved drawings and applicable Chilean standards.',
      rows: [
        { label: 'Common Destination Ports', value: 'San Antonio, Valparaíso (Central), Antofagasta, Mejillones, Iquique (Northern mining corridor).' },
        { label: 'High-Seismic & NDT Focus', value: 'NCh 2369 / NCh 433 seismic inputs govern full-penetration welds, steel toughness and UT/MT/PT inspection scope confirmed per project.' },
        { label: 'Mining & Coastal Protection', value: 'Sa 2.5 blast cleaning with heavy-duty industrial coatings or hot-dip galvanizing matched to high-altitude UV, saline mist or coastal conditions.' },
        { label: 'Code & Approval Boundary', value: 'Local NCh engineering sign-off, permits, customs clearance, mine-site transport, foundations and erection remain with the owner or local EPC contractor.' },
        { label: 'Standard Export Handover', value: 'Shop/erection drawings, steel-stamped piece marks, MTC/WPS/NDT/DFT dossier, packing list and stillage loading plan.' },
      ],
      linksTitle: 'Related Solutions',
      links: [
        { label: 'Mining & Heavy Industry', href: '/en/steel-mining-factory/' },
        { label: 'Steel Components', href: '/en/components/' },
        { label: 'Manufacturing & QC', href: '/en/manufacturing-quality/' },
      ],
    },
    zh: {
      eyebrow: '智利采购速览',
      title: '智利项目出口、高抗震与矿业质检要点',
      intro: '具体抗震节点、钢材韧性等级、无损检测比例及重防腐涂层取决于项目大区、确认图纸及智利当地适用规范。',
      rows: [
        { label: '常见目的港', value: '圣安东尼奥港（San Antonio）、瓦尔帕莱索港（中部）；安托法加斯塔港、梅希约内斯港、伊基克港（北部矿区）。' },
        { label: '高抗震与探伤考量', value: '按 NCh 2369 / NCh 433 抗震图纸要求控制全熔透焊缝、钢材冲击韧性及 UT/MT/PT 无损检测，并支持第三方见证验货。' },
        { label: '矿区与沿海重防腐', value: 'Sa 2.5 抛丸除锈配合多层工业重防腐体系或热镀锌，适应阿塔卡马高海拔盐雾与沿海腐蚀工况。' },
        { label: '规范与审批边界', value: '智利 NCh 规范签认、项目许可、清关、矿区陆运、土建基础及现场吊装由业主或当地 EPC 总包负责。' },
        { label: '常规出口交付资料', value: '深化加工图、耐久钢印编号表、MTC/WPS/NDT/膜厚完整质保资料包、装箱单及加固装柜方案。' },
      ],
      linksTitle: '相关方案入口',
      links: [
        { label: '矿业与重工业钢结构', href: '/zh/steel-mining-factory/' },
        { label: '钢构件与输送廊道', href: '/zh/components/' },
        { label: '制造与质量控制', href: '/zh/manufacturing-quality/' },
      ],
    },
  },
  nigeria: {
    en: {
      eyebrow: 'Nigeria Procurement Snapshot',
      title: 'Key Export, Bolted Assembly & Container Points for Nigeria',
      intro:
        'Structural specifications, corrosion protection, container segmentation and inspection documentation depend on project state, drawings, loads and applicable local requirements.',
      rows: [
        { label: 'Common Destination Ports', value: 'Lagos (Apapa, Tin Can Island, Lekki Deep Sea Port), Onne / Port Harcourt.' },
        { label: 'Site-Friendly Bolted Assembly', value: 'Shop-welded main frames with graded high-strength bolted field splices reduce reliance on site welding and accelerate erection.' },
        { label: 'Coastal Climate & 40HQ Packing', value: 'Humid coastal salinity requires matched blast-cleaning and coating specs; members are segmented for efficient 40HQ container loading.' },
        { label: 'Code & Approval Boundary', value: 'Local structural approval, Form M / PAAR / SONCAP importer procedures, customs clearance, foundations and site erection remain with the owner or local contractor.' },
        { label: 'Standard Export Handover', value: 'Shop/erection drawings, piece marks, bolt box lists, MTC/QC/DFT records, packing list, invoice and loading plan.' },
      ],
      linksTitle: 'Related Solutions',
      links: [
        { label: 'Industrial Workshop', href: '/en/steel-workshop/' },
        { label: 'Steel Warehouse', href: '/en/steel-warehouse/' },
        { label: 'Export Delivery', href: '/en/export-delivery/' },
      ],
    },
    zh: {
      eyebrow: '尼日利亚采购速览',
      title: '尼日利亚项目出口、全螺栓拼装与 40HQ 装柜要点',
      intro: '具体结构规格、防腐涂装、构件分段与装船前检验资料取决于项目所在州、确认图纸、荷载及尼日利亚适用要求。',
      rows: [
        { label: '常见目的港', value: '拉各斯港区（阿帕帕 Apapa、廷坎 Tin Can Island、莱基深水港 Lekki）及奥内港/哈科特港。' },
        { label: '全螺栓现场拼装', value: '工厂完成主体焊接与预检，现场采用高强螺栓拼接，减少对现场焊接条件与熟练焊工的依赖。' },
        { label: '热带防腐与 40HQ 装柜', value: '针对沿海高湿盐雾配置匹配防腐涂装；构件按 40HQ 集装箱尺寸分段并紧凑捆扎以控制海运成本。' },
        { label: '规范与审批边界', value: '当地结构审批、进口商侧 Form M / PAAR / SONCAP 手续、清关、土建基础及现场吊装由业主或当地总包负责。' },
        { label: '常规出口交付资料', value: '深化加工图、构件编号表、分类螺栓箱清单、MTC/质检/膜厚记录、装箱单、商业发票及装柜方案。' },
      ],
      linksTitle: '相关方案入口',
      links: [
        { label: '工业厂房方案', href: '/zh/steel-workshop/' },
        { label: '钢结构仓库方案', href: '/zh/steel-warehouse/' },
        { label: '出口交付能力', href: '/zh/export-delivery/' },
      ],
    },
  },
  kenya: {
    en: {
      eyebrow: 'Kenya Procurement Snapshot',
      title: 'Key Export, Mombasa Port & Inland Haulage Points for Kenya',
      intro:
        'Structural specifications, corrosion protection, container segmentation and inspection documentation depend on project location, approved drawings, loads and applicable Kenyan requirements.',
      rows: [
        { label: 'Common Destination Port', value: 'Port of Mombasa (40HQ containerization aligned with SGR rail and highway haulage to Nairobi, Naivasha and Kisumu).' },
        { label: 'Coastal vs. Highland Specs', value: 'Mombasa coastal sites require marine corrosion coatings; Nairobi and Rift Valley industrial zones focus on UV-resistant topcoats and roof ventilation.' },
        { label: 'Pre-Export Inspection (PVoC)', value: 'We coordinate factory inspection access, MTCs and packing lists for buyer-nominated KEBS PVoC / CoC procedures where required.' },
        { label: 'Code & Approval Boundary', value: 'Local structural sign-off, import clearance, inland haulage, civil foundations and erection remain with the owner or local contractor.' },
        { label: 'Standard Export Handover', value: 'Shop/erection drawings, piece marks, bolt lists, MTC/QC/DFT records, packing list, commercial invoice and loading plan.' },
      ],
      linksTitle: 'Related Solutions',
      links: [
        { label: 'Industrial Workshop', href: '/en/steel-workshop/' },
        { label: 'Steel Warehouse', href: '/en/steel-warehouse/' },
        { label: 'Export Delivery', href: '/en/export-delivery/' },
      ],
    },
    zh: {
      eyebrow: '肯尼亚采购速览',
      title: '肯尼亚项目出口、蒙巴萨港配载与内陆运输要点',
      intro: '具体结构规格、防腐涂装、构件分段与检验资料取决于项目所在地、确认图纸、荷载及肯尼亚当地适用要求。',
      rows: [
        { label: '常见目的港', value: '蒙巴萨港（Port of Mombasa），采用 40HQ 集装箱配载以衔接蒙内标轨铁路及内陆公路至内罗毕、奈瓦沙与基苏木。' },
        { label: '沿海与高原差异', value: '蒙巴萨沿海侧重海洋高湿防腐；内罗毕及裂谷高原工业区侧重耐紫外线面漆与大跨屋面通风。' },
        { label: '装船前检验（PVoC）', value: '如需办理 KEBS PVoC 符合性证书（CoC），可提前配合买方指定检验机构验厂并提供 MTC 与箱单。' },
        { label: '规范与审批边界', value: '当地结构签章、清关、内陆运输、土建基础与现场吊装由业主或当地总包负责。' },
        { label: '常规出口交付资料', value: '深化加工图、构件编号表、螺栓清单、MTC/质检/膜厚记录、装箱单、商业发票及装柜方案。' },
      ],
      linksTitle: '相关方案入口',
      links: [
        { label: '工业厂房方案', href: '/zh/steel-workshop/' },
        { label: '钢结构仓库方案', href: '/zh/steel-warehouse/' },
        { label: '出口交付能力', href: '/zh/export-delivery/' },
      ],
    },
  },
  peru: {
    en: {
      eyebrow: 'Peru Procurement Snapshot',
      title: 'Key Seismic, Coastal Coating & Mining Logistics Points for Peru',
      intro:
        'Structural specifications, seismic detailing, NDT coverage and shipping modes depend on project region, altitude, approved drawings and applicable Peruvian requirements.',
      rows: [
        { label: 'Common Destination Ports', value: 'Callao, Chancay (Lima & central corridors), Matarani / Ilo (southern mining regions).' },
        { label: 'Seismic & NDT Focus', value: 'High Pacific seismic demands (E.030 / AISC inputs) require strict weld WPS control, bolt grade traceability and UT/MT NDT records.' },
        { label: 'Coastal vs. Andean Climate', value: 'Lima/Callao coastal fog demands Sa2.5 + marine multi-coat or hot-dip galvanizing; Andean mining sites require high-UV durable topcoats.' },
        { label: 'Code & Approval Boundary', value: 'Peruvian licensed engineer sign-off, customs clearance, mountain haulage, civil foundations and site erection remain with the owner or local EPC.' },
        { label: 'Standard Export Handover', value: 'Shop/erection drawings, stamped piece marks, MTC/WPS/NDT/DFT dossier, packing list, invoice and container/breakbulk plan.' },
      ],
      linksTitle: 'Related Solutions',
      links: [
        { label: 'Mining & Heavy Industry', href: '/en/steel-mining-factory/' },
        { label: 'Steel Warehouse', href: '/en/steel-warehouse/' },
        { label: 'Manufacturing & QC', href: '/en/manufacturing-quality/' },
      ],
    },
    zh: {
      eyebrow: '秘鲁采购速览',
      title: '秘鲁项目抗震深化、沿海防腐与矿业发运要点',
      intro: '具体结构规格、抗震节点、无损检测比例与海运方式取决于项目所在大区、海拔、确认图纸及秘鲁适用要求。',
      rows: [
        { label: '常见目的港', value: '卡亚俄港（Callao）、钱凯港（Chancay，服务利马及中部），以及马塔拉尼港/伊洛港（服务南部矿区）。' },
        { label: '抗震与无损检测', value: '面向环太平洋高抗震设防（AISC / E.030 输入），严格执行 WPS 焊接工艺、高强螺栓追溯及 UT/MT 无损探伤。' },
        { label: '沿海与安第斯气候', value: '卡亚俄/钱凯沿海配 Sa2.5 抛丸+重防腐或热镀锌；安第斯高海拔矿区兼顾耐紫外线耐候面漆。' },
        { label: '规范与审批边界', value: '秘鲁注册工程师签章、当地清关、高原转运、土建基础及现场安装由业主或当地 EPC 总包负责。' },
        { label: '常规出口交付资料', value: '深化加工图、耐久钢印编号、MTC/WPS/NDT/膜厚质保包、装箱单、商业发票及装柜/散货方案。' },
      ],
      linksTitle: '相关方案入口',
      links: [
        { label: '矿业与重工业钢结构', href: '/zh/steel-mining-factory/' },
        { label: '钢结构仓库方案', href: '/zh/steel-warehouse/' },
        { label: '制造与质量控制', href: '/zh/manufacturing-quality/' },
      ],
    },
  },
};
