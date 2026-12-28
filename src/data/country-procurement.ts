export type CountryKey = 'malaysia' | 'indonesia' | 'saudi-arabia' | 'thailand' | 'tanzania';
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
};
