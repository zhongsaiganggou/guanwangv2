export interface BlogServiceCtaData {
  eyebrow: string;
  title: string;
  desc: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
}

export function getBlogServiceCta(
  lang: 'en' | 'zh',
  slug: string,
  _category?: string
): BlogServiceCtaData {
  const s = (slug || '').toLowerCase();
  const base = `/${lang}`;
  const secondaryHref = `${base}/contact/#quote-form`;
  const secondaryLabel = lang === 'zh' ? '发送图纸评估' : 'Send Drawings';

  if (/detailing|shop-drawing|erection-mark|match-mark|fabrication-drawing|tekla|connection|bolt/.test(s)) {
    return lang === 'zh'
      ? {
          eyebrow: '相关工程服务',
          title: '需要钢结构深化设计与加工图服务？',
          desc: '基于已批准的结构图纸，提供加工图、制造图、构件编号与节点详图协调，衔接广东制造基地生产与出口包装。',
          primaryHref: `${base}/services/structural-steel-detailing/`,
          primaryLabel: '了解深化设计服务',
          secondaryHref,
          secondaryLabel,
        }
      : {
          eyebrow: 'Related Engineering Service',
          title: 'Need shop drawings or structural steel detailing?',
          desc: 'We produce fabrication-ready shop drawings, member marks and connection details from approved structural designs, coordinated for export manufacturing.',
          primaryHref: `${base}/services/structural-steel-detailing/`,
          primaryLabel: 'View Detailing Service',
          secondaryHref,
          secondaryLabel,
        };
  }

  if (/mining|pipe-rack|conveyor|silo|heavy/.test(s)) {
    return lang === 'zh'
      ? {
          eyebrow: '相关行业方案',
          title: '正在规划矿业或重工业钢结构项目？',
          desc: '涵盖输送廊道、管廊支架、设备平台与加工厂房钢结构，依据项目图纸、荷载与当地规范推进深化与制造。',
          primaryHref: `${base}/steel-mining-factory/`,
          primaryLabel: '查看矿业钢结构方案',
          secondaryHref,
          secondaryLabel,
        }
      : {
          eyebrow: 'Related Industry Solution',
          title: 'Planning a mining or heavy industrial steel project?',
          desc: 'Fabrication support for conveyor galleries, pipe racks, equipment platforms and process buildings based on your drawings, loads and local codes.',
          primaryHref: `${base}/steel-mining-factory/`,
          primaryLabel: 'View Mining Solutions',
          secondaryHref,
          secondaryLabel,
        };
  }

  if (/warehouse|logistics|storage|loading-dock|cold-storage/.test(s)) {
    return lang === 'zh'
      ? {
          eyebrow: '相关建筑方案',
          title: '筹备钢结构仓库或物流中心项目？',
          desc: '提供大跨度仓储、物流配送中心及带行车仓库的深化制造与装柜出口支持，具体参数取决于项目图纸与现场条件。',
          primaryHref: `${base}/steel-warehouse/`,
          primaryLabel: '查看钢结构仓库方案',
          secondaryHref,
          secondaryLabel,
        }
      : {
          eyebrow: 'Related Building Solution',
          title: 'Planning a steel warehouse or logistics center?',
          desc: 'Detailing, fabrication and containerized export for clear-span warehouses and distribution centers, tailored to project drawings and site requirements.',
          primaryHref: `${base}/steel-warehouse/`,
          primaryLabel: 'View Warehouse Solutions',
          secondaryHref,
          secondaryLabel,
        };
  }

  if (/workshop|factory|plant|cost|price|quotation/.test(s)) {
    return lang === 'zh'
      ? {
          eyebrow: '相关建筑方案',
          title: '需要工业厂房钢结构方案或项目评估？',
          desc: '覆盖生产车间、加工厂房与带行车工业建筑，发送图纸、BOQ 或场地用途尺寸即可获取工程评审与分项报价方向。',
          primaryHref: `${base}/steel-workshop/`,
          primaryLabel: '查看工业厂房方案',
          secondaryHref,
          secondaryLabel,
        }
      : {
          eyebrow: 'Related Building Solution',
          title: 'Evaluating a steel workshop or factory building?',
          desc: 'Send drawings, BOQ or approximate building dimensions for engineering review and itemized quotation planning — tailored to your loads and intended use.',
          primaryHref: `${base}/steel-workshop/`,
          primaryLabel: 'View Workshop Solutions',
          secondaryHref,
          secondaryLabel,
        };
  }

  if (/agri|poultry|livestock|farm|barn/.test(s)) {
    return lang === 'zh'
      ? {
          eyebrow: '相关建筑方案',
          title: '规划家禽舍、牛舍或农业钢结构建筑？',
          desc: '结合项目气候、通风、保温与防腐条件提供深化与制造支持，欢迎发送场地尺寸与用途进行评估。',
          primaryHref: `${base}/agricultural-steel-buildings/`,
          primaryLabel: '查看农业钢结构方案',
          secondaryHref,
          secondaryLabel,
        }
      : {
          eyebrow: 'Related Building Solution',
          title: 'Planning an agricultural or livestock steel building?',
          desc: 'Structural steel framing coordinated for ventilation, insulation and corrosion conditions based on project location and use.',
          primaryHref: `${base}/agricultural-steel-buildings/`,
          primaryLabel: 'View Agricultural Solutions',
          secondaryHref,
          secondaryLabel,
        };
  }

  if (/coating|corrosion|fire|weld|qc|inspection|fabrication|container|shipping|import|export/.test(s)) {
    return lang === 'zh'
      ? {
          eyebrow: '制造与质量体系',
          title: '了解中赛制造基地的加工、质检与出口流程',
          desc: '覆盖图纸评审、下料、组立焊接、涂层检验、构件编号与出口装柜全流程，按确认图纸与项目质量要求交付。',
          primaryHref: `${base}/manufacturing-quality/`,
          primaryLabel: '查看制造与质量控制',
          secondaryHref,
          secondaryLabel,
        }
      : {
          eyebrow: 'Manufacturing & Quality',
          title: 'See how fabrication, inspection and export packing work',
          desc: 'From drawing review, cutting and welding to coating checks, member marking and container loading at our Guangdong manufacturing bases.',
          primaryHref: `${base}/manufacturing-quality/`,
          primaryLabel: 'View Manufacturing & QC',
          secondaryHref,
          secondaryLabel,
        };
  }

  return lang === 'zh'
    ? {
        eyebrow: '按图定制加工',
        title: '有非标钢构件或按图加工项目需求？',
        desc: '依据确认图纸与 BOQ 提供钢梁、钢柱、桁架及定制构件加工制造，支持编号打包与集装箱出口交付。',
        primaryHref: `${base}/products/custom-engineering/`,
        primaryLabel: '查看定制加工服务',
        secondaryHref,
        secondaryLabel,
      }
    : {
        eyebrow: 'Custom Fabrication',
        title: 'Need custom structural steel fabricated to drawings?',
        desc: 'Fabrication of beams, columns, trusses and custom assemblies per confirmed drawings and BOQ, with member marking and export packing.',
        primaryHref: `${base}/products/custom-engineering/`,
        primaryLabel: 'View Custom Fabrication',
        secondaryHref,
        secondaryLabel,
      };
}
