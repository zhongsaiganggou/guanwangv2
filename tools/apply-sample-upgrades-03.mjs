import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BLOG_DIR = path.join(ROOT, 'src', 'content', 'blog');
const PUBLIC_DIR = path.join(ROOT, 'public');

function assertImage(webPath) {
  const disk = path.join(PUBLIC_DIR, webPath.replace(/^\//, ''));
  if (!fs.existsSync(disk)) throw new Error(`Missing image on disk: ${webPath}`);
}

const upgrades = [
  {
    slug: 'steel-structure-quotation-reading-guide',
    en: {
      svg: '/images/diagrams/quotation-scope-breakdown-en.svg',
      svgAlt: 'Six-layer steel structure quotation scope breakdown schematic (primary frame, secondary framing, cladding, surface protection, fasteners, export packing)',
      photo: '/images/home-exp/mfg-3-qc-900.webp',
      photoAlt: 'Real steel fabrication quality inspection inside ZhongSai manufacturing base before export packing',
      insertBlock: `
## Visual Scope Audit: 6 Layers Every Comparable Quotation Must Separate

Before comparing totals across two suppliers, map each offer onto the six scope layers below. Any missing layer is not a saving—it is a hidden site cost you will pay later.

![Six-layer steel structure quotation scope breakdown schematic (primary frame, secondary framing, cladding, surface protection, fasteners, export packing)](/images/diagrams/quotation-scope-breakdown-en.svg)

*Schematic note: Concept reference for commercial bid-leveling; confirm exact inclusions against your project BOQ and contract technical appendix.*

### Real Fabrication & QA Verification Behind the Line Items

When a quotation specifies Sa2.5 shot blasting, multi-coat dry film thickness (DFT), or piece-mark traceability, ask whether those checks are executed in-house before containerization. You can review our standard fabrication checkpoints on the [Manufacturing & Quality](/en/manufacturing-quality/) page and export packing boundaries on [Export Delivery](/en/export-delivery/).

![Real steel fabrication quality inspection inside ZhongSai manufacturing base before export packing](/images/home-exp/mfg-3-qc-900.webp)

> **Already holding drawings, a BOQ, or two competing quotes?** Upload your files directly on our [Steel Structure Quote & Scope Review](/en/steel-structure-quote/) page for an apples-to-apples scope clarification, or browse verified [Completed Steel Projects](/en/projects/) for reference.
`,
    },
    zh: {
      svg: '/images/diagrams/quotation-scope-breakdown-zh.svg',
      svgAlt: '钢结构报价单六大核心供货范围拆解示意图（主刚架、次结构、围护、防腐、连接附件、出口装柜）',
      photo: '/images/home-exp/mfg-3-qc-900.webp',
      photoAlt: '中赛制造基地出厂前钢结构构件质量检验实拍',
      insertBlock: `
## 报价范围可视化核对：先对齐六大供货层，再看总价

对比两家供应商的钢结构报价前，先按下面六个供货层逐项打勾。任何被省略的项都不是“省下来的钱”，而是后期现场或清关环节必须补齐的隐性成本。

![钢结构报价单六大核心供货范围拆解示意图（主刚架、次结构、围护、防腐、连接附件、出口装柜）](/images/diagrams/quotation-scope-breakdown-zh.svg)

*图示说明：用于采购比价时的范围核对示意，具体供货边界以合同技术附件与工程量清单（BOQ）为准。*

### 报价条款背后的真实制造与质检控制

如果报价单中列明了 Sa2.5 抛丸除锈、干膜厚度（DFT）检测及构件编码追溯，采购方应在下单前确认工厂是否具备完整的检验流程。可进一步查看中赛的[制造与质量控制体系](/zh/manufacturing-quality/)以及[出口包装与海运交付范围](/zh/export-delivery/)。

![中赛制造基地出厂前钢结构构件质量检验实拍](/images/home-exp/mfg-3-qc-900.webp)

> **手里已有图纸、BOQ 或多份待对比报价？** 可直接前往[钢结构在线报价与图纸上传页](/zh/steel-structure-quote/)提交资料，获取同口径范围复核；也可先参考[中赛代表工程案例](/zh/projects/)。
`,
    },
  },
  {
    slug: 'automated-warehouse-steel-building-asrs-guide',
    en: {
      svg: '/images/diagrams/asrs-rack-column-clearance-en.svg',
      svgAlt: 'Automated warehouse (AS/RS) rack aisle versus steel column grid and roof clear height schematic',
      photo: '/images/home-exp/v2/sol-warehouse.avif',
      photoAlt: 'Large-span steel warehouse exterior built for industrial storage and logistics operations',
      insertBlock: `
## Structural Interface Schematic: Rack Aisles vs. Steel Column Grid

In an AS/RS facility, the steel frame cannot be sized independently of the racking and stacker-crane supplier. Column grids must align out of automated aisles, while roof clear height must reserve margin for sprinklers, MEP, and rafter deflection under live/wind loads.

![Automated warehouse (AS/RS) rack aisle versus steel column grid and roof clear height schematic](/images/diagrams/asrs-rack-column-clearance-en.svg)

*Schematic note: Concept layout only—not for construction. Final bay spacing, slab flatness, and lateral drift limits require joint sign-off between the structural engineer and automation integrator.*

### Connecting Warehouse Geometry to Detailing & Fabrication

For logistics owners comparing conventional portal frames against high-bay automated storage, see our dedicated [Steel Warehouse Solutions](/en/steel-warehouse/) and [Engineering & Tekla Detailing](/en/engineering-design/) scope.

![Large-span steel warehouse exterior built for industrial storage and logistics operations](/images/home-exp/v2/sol-warehouse.avif)

> **Planning stage vs. tender stage:** If you have land dimensions but no rack-coordinated drawings yet, explore preliminary bay layouts in our [3D Steel Building Configurator](https://design.zhongsai-steelstructure.com/workbench?lang=en). If you already have rack interface drawings or a BOQ, upload them directly via [Request a Steel Structure Quote](/en/steel-structure-quote/).
`,
    },
    zh: {
      svg: '/images/diagrams/asrs-rack-column-clearance-zh.svg',
      svgAlt: '自动化立体库（AS/RS）货架巷道、钢柱排布与屋面净高界面示意图',
      photo: '/images/home-exp/v2/sol-warehouse.avif',
      photoAlt: '大跨度钢结构物流仓库建筑外景实拍',
      insertBlock: `
## 界面协调示意：货架巷道、钢柱排布与净高余量

自动化立体库最容易返工的环节，是钢结构柱网与货架巷道未提前对齐。下面这张示意图展示了钢柱避让巷道、屋面净高预留（货架顶 + 消防喷淋 + 钢梁挠度余量）以及高平整度地坪锚栓复核的核心界面关系。

![自动化立体库（AS/RS）货架巷道、钢柱排布与屋面净高界面示意图](/images/diagrams/asrs-rack-column-clearance-zh.svg)

*图示说明：工程概念示意，非正式施工图；实际柱距、地坪平整度与柱顶位移限值需由结构工程师与货架集成商联合复核。*

### 从仓库方案到深化与制造衔接

如果你正在评估高位货架库或自动化物流中心，可结合查看中赛的[钢结构仓库解决方案](/zh/steel-warehouse/)与[工程深化设计能力](/zh/engineering-design/)，提前锁定结构接口。

![大跨度钢结构物流仓库建筑外景实拍](/images/home-exp/v2/sol-warehouse.avif)

> **按项目阶段选择下一步：** 仅有地块尺寸、尚未出图时，可先用[3D 钢结构建筑配置器](https://design.zhongsai-steelstructure.com/workbench?lang=zh)探索初步跨度与檐高方案；已有货架接口图或 BOQ 时，请直接到[在线报价与图纸上传页](/zh/steel-structure-quote/)提交初审。
`,
    },
  },
  {
    slug: 'steel-structure-mill-test-certificate-guide',
    en: {
      svg: '/images/diagrams/mtc-traceability-flow-en.svg',
      svgAlt: 'EN 10204 3.1 steel Mill Test Certificate (MTC) traceability chain from steel mill heat number to export packing',
      photo: '/images/home-exp/mfg-1-cnc-cutting-900.webp',
      photoAlt: 'CNC steel plate cutting in ZhongSai manufacturing base with plate-to-part heat number traceability',
      insertBlock: `
## End-to-End EN 10204 3.1 MTC Traceability Chain

An MTC PDF alone does not prove traceability unless the steel mill heat number is transferred through incoming inspection, CNC nesting, welding records, and final piece-marks on the packing list.

![EN 10204 3.1 steel Mill Test Certificate (MTC) traceability chain from steel mill heat number to export packing](/images/diagrams/mtc-traceability-flow-en.svg)

*Schematic note: Illustrative QA traceability workflow; chemical composition, Charpy impact testing, and third-party witness requirements follow your contract ITP.*

### Shop-Floor Execution: Heat Number Transfer at Cutting

During CNC cutting and drilling, plate heat numbers are mapped to part marks so that every primary flange, web, and connection plate remains auditable during third-party inspection. Learn more about our [Manufacturing & Quality Control](/en/manufacturing-quality/) and [Export Delivery Documentation](/en/export-delivery/).

![CNC steel plate cutting in ZhongSai manufacturing base with plate-to-part heat number traceability](/images/home-exp/mfg-1-cnc-cutting-900.webp)

> **Need project-specific ITP or EN 10204 3.1 documentation before awarding?** Share your technical specification on our [Contact & Engineering Review](/en/contact/) page or upload drawings via [Steel Structure Quote](/en/steel-structure-quote/).
`,
    },
    zh: {
      svg: '/images/diagrams/mtc-traceability-flow-zh.svg',
      svgAlt: 'EN 10204 3.1 钢材材质证明（MTC）从钢厂炉批号到出口装箱单的全链路追溯流程图',
      photo: '/images/home-exp/mfg-1-cnc-cutting-900.webp',
      photoAlt: '中赛制造基地数控钢板下料与炉批号移植实拍',
      insertBlock: `
## EN 10204 3.1 材质证明（MTC）全链路追溯闭环

仅有一份钢厂 MTC 扫描件并不等于实现了可追溯——关键在于钢板炉批号能否从进厂复核、数控下料移植、焊接记录一直贯通到最终装箱单的构件编号。

![EN 10204 3.1 钢材材质证明（MTC）从钢厂炉批号到出口装箱单的全链路追溯流程图](/images/diagrams/mtc-traceability-flow-zh.svg)

*图示说明：质量追溯流程示意；具体化学成分复检、冲击功试验及第三方见证节点按合同检验试验计划（ITP）执行。*

### 车间落地：从数控下料开始锁定炉批号

在主刚架翼缘、腹板与节点板数控切割阶段，排料图与构件编号同步绑定钢板炉批号，便于海外业主或第三方监理随时抽查。详见[制造与质量控制](/zh/manufacturing-quality/)与[出口交付单证体系](/zh/export-delivery/)。

![中赛制造基地数控钢板下料与炉批号移植实拍](/images/home-exp/mfg-1-cnc-cutting-900.webp)

> **项目招标或监理验收有特定 ITP / EN 10204 3.1 要求？** 可直接通过[联系我们](/zh/contact/)或[钢结构报价与图纸上传页](/zh/steel-structure-quote/)发送技术规范书，由工程师提前核对文件清单。
`,
    },
  },
  {
    slug: 'purlin-selection-c-vs-z',
    en: {
      svg: '/images/diagrams/cz-purlin-section-comparison-en.svg',
      svgAlt: 'C-purlin versus Z-purlin cross-section geometry and continuous lapping comparison schematic',
      photo: '/images/home-exp/fct-3-assembly-900.webp',
      photoAlt: 'Steel structure secondary and primary framing fabrication inside ZhongSai manufacturing base',
      insertBlock: `
## Section Geometry Schematic: Why Z-Purlins Lap and C-Purlins Butt

This article focuses specifically on **structural selection between C and Z purlins** (simple-span vs. continuous nested lapping). If you need a full **size/thickness lookup table**, see [Steel Purlin Types, Sizes & Uses](/en/blog/steel-purlin-types-sizes-uses-guide/); if you are ready to **source galvanized purlins directly**, visit our [Steel Purlins Product Page](/en/components/steel-purlins/).

![C-purlin versus Z-purlin cross-section geometry and continuous lapping comparison schematic](/images/diagrams/cz-purlin-section-comparison-en.svg)

*Schematic note: Concept geometry only—not for construction. Exact purlin depth, gauge, lap length, and sag-rod spacing depend on local wind uplift and structural calculations.*

### Integrated Supply with Primary Framing & Cladding

Coordinating purlin punching, cleat locations, and galvanizing coating mass (e.g., Z275 for coastal sites) alongside primary frame detailing prevents field drilling delays. Explore our [Steel Workshop Solutions](/en/steel-workshop/) and [Engineering Design](/en/engineering-design/) scope.

![Steel structure secondary and primary framing fabrication inside ZhongSai manufacturing base](/images/home-exp/fct-3-assembly-900.webp)

> **Ready to verify purlin sizing or bundle purlins with your main steel frame?** Upload your roof layout or BOQ at [Steel Structure Quote](/en/steel-structure-quote/) for an engineering check.
`,
    },
    zh: {
      svg: '/images/diagrams/cz-purlin-section-comparison-zh.svg',
      svgAlt: 'C型檩条与Z型檩条截面形式及连续搭接受力对比示意图',
      photo: '/images/home-exp/fct-3-assembly-900.webp',
      photoAlt: '中赛制造基地钢结构主次构件组立加工实拍',
      insertBlock: `
## 截面与受力对比示意：为什么屋面大柱距优先用 Z 型檩条

本文专门解决 **C 型与 Z 型檩条的选型决策**。如果你需要查阅**具体型号尺寸与壁厚规格**，请跳转[钢檩条类型、尺寸与用途指南](/zh/blog/steel-purlin-types-sizes-uses-guide/)；如果已确定规格准备采购，可直接查看[镀锌钢檩条产品页](/zh/components/steel-purlins/)。

![C型檩条与Z型檩条截面形式及连续搭接受力对比示意图](/images/diagrams/cz-purlin-section-comparison-zh.svg)

*图示说明：工程概念示意，非正式施工图；实际檩条截面高度、壁厚、搭接长度及拉条布置需依据当地风吸力与结构计算确定。*

### 与主刚架及围护系统同步深化，避免现场二次打孔

檩条冲孔位置、檩托板角度与镀锌层重量（如沿海项目常用的高镀锌量要求）若在主刚架深化阶段一次性锁死，可大幅减少海外工地现场返工。可结合查看[钢结构厂房方案](/zh/steel-workshop/)与[工程深化设计](/zh/engineering-design/)。

![中赛制造基地钢结构主次构件组立加工实拍](/images/home-exp/fct-3-assembly-900.webp)

> **需要连同主刚架一起复核檩条规格或单独采购镀锌檩条？** 前往[钢结构在线报价页](/zh/steel-structure-quote/)上传屋面布置图或清单即可核价。
`,
    },
  },
  {
    slug: 'how-to-steel-structure-cost',
    en: {
      svg: '/images/diagrams/steel-building-cost-drivers-en.svg',
      svgAlt: 'Five primary cost drivers affecting steel workshop and warehouse budgets',
      photo: '/images/home-exp/v2/sol-workshop.avif',
      photoAlt: 'Industrial steel structure workshop interior with overhead crane beams',
      insertBlock: `
## Why There Is No Single "Per-Sqm" Price: 5 Primary Cost Drivers

Two 3,000 m² steel buildings can differ substantially in total steel tonnage and budget depending on clear span, overhead crane capacity, local wind/seismic code, cladding insulation, and coastal corrosion protection.

![Five primary cost drivers affecting steel workshop and warehouse budgets](/images/diagrams/steel-building-cost-drivers-en.svg)

*Schematic note: Qualitative cost-driver weighting for early budgeting; exact pricing depends on structural drawings, design loads, local code, and destination port freight.*

### Matching Your Budget Stage to the Right Engineering Path

For industrial plants with overhead cranes, review our [Steel Workshop Solutions](/en/steel-workshop/); for clear-span storage facilities, see [Steel Warehouse Solutions](/en/steel-warehouse/). To compare supplier offers accurately once quotes arrive, read our [Steel Structure Quotation Reading Guide](/en/blog/steel-structure-quotation-reading-guide/).

![Industrial steel structure workshop interior with overhead crane beams](/images/home-exp/v2/sol-workshop.avif)

> **Choose your fastest path to a reliable budget:**
> - **Have drawings or a BOQ?** Upload them directly on [Steel Structure Quote](/en/steel-structure-quote/) for an itemized fabrication & export quote.
> - **No drawings yet?** Test dimensions and layout options in our [3D Steel Building Configurator](https://design.zhongsai-steelstructure.com/workbench?lang=en) or message our engineering team via [Contact Us](/en/contact/).
`,
    },
    zh: {
      svg: '/images/diagrams/steel-building-cost-drivers-zh.svg',
      svgAlt: '钢结构厂房造价五大核心影响变量示意图（跨度檐高、行车荷载、围护保温、防腐防火、加工海运）',
      photo: '/images/home-exp/v2/sol-workshop.avif',
      photoAlt: '带桥式行车梁的重型工业钢结构厂房内部实拍',
      insertBlock: `
## 为什么钢结构没有统一的“每平米固定单价”：五大核心造价变量

同样是 3,000 ㎡ 的钢结构厂房，跨度、檐高、是否带桥式行车、当地风雪/抗震规范、保温夹芯板配置以及沿海防腐等级不同，最终用钢量与造价会有显著差异。

![钢结构厂房造价五大核心影响变量示意图（跨度檐高、行车荷载、围护保温、防腐防火、加工海运）](/images/diagrams/steel-building-cost-drivers-zh.svg)

*图示说明：用于前期预算拆解的定性权重示意；精确造价需依据图纸、荷载条件、当地规范与目的港海运方式核算。*

### 按建筑用途与手头资料匹配最高效的报价路径

如果是带行车的生产车间，可先看[钢结构厂房方案](/zh/steel-workshop/)；如果是物流仓储建筑，可看[钢结构仓库方案](/zh/steel-warehouse/)。拿到多家报价后，建议对照[钢结构报价单阅读指南](/zh/blog/steel-structure-quotation-reading-guide/)统一核对供货范围。

![带桥式行车梁的重型工业钢结构厂房内部实拍](/images/home-exp/v2/sol-workshop.avif)

> **按当前阶段选择下一步：**
> - **已有图纸或 BOQ？** 直接前往[钢结构在线报价页](/zh/steel-structure-quote/)上传文件，获取分项核算报价；
> - **仅有地块尺寸、尚未出图？** 可先用[3D 钢结构建筑配置器](https://design.zhongsai-steelstructure.com/workbench?lang=zh)试算建筑体量，或通过[联系我们](/zh/contact/)沟通初步估算。
`,
    },
  },
  {
    slug: 'steel-structure-packing-list-container-loading-plan-guide',
    en: {
      svg: '/images/diagrams/export-container-loading-flow-en.svg',
      svgAlt: 'Export steel structure packing list, steel cradle bundling and container loading workflow schematic',
      photo: '/images/home-exp/container-loading-310_web-900.webp',
      photoAlt: 'Real steel structure components bundled on steel cradles being loaded into export shipping containers',
      insertBlock: `
## Export Containerization Flow: From Piece-Marks to Port Handover

Smooth site erection starts at container loading. Grouping members by erection zone, bundling onto steel cradles with timber dunnage, and documenting every container before sealing prevents port demurrage and site hunting.

![Export steel structure packing list, steel cradle bundling and container loading workflow schematic](/images/diagrams/export-container-loading-flow-en.svg)

*Schematic note: Standard export workflow; final container mix (40'HC, 40'OT, Flat Rack, or breakbulk) depends on max member envelope and destination port handling.*

### Real Factory Container Loading Practice

Every export shipment from our manufacturing bases follows a pre-verified loading plan paired with photo records per container. Review our complete [Export Delivery & Sea Freight Scope](/en/export-delivery/) and [Manufacturing & Quality Inspection](/en/manufacturing-quality/), or inspect past deliveries on [Overseas Projects](/en/projects/).

![Real steel structure components bundled on steel cradles being loaded into export shipping containers](/images/home-exp/container-loading-310_web-900.webp)

> **Planning an overseas steel shipment?** Upload your drawings or member list at [Steel Structure Quote](/en/steel-structure-quote/) so our logistics team can estimate container count and FOB/CIF options alongside fabrication pricing.
`,
    },
    zh: {
      svg: '/images/diagrams/export-container-loading-flow-zh.svg',
      svgAlt: '钢结构出口构件编码、钢托架打捆、集装箱配载与清关交付全流程图',
      photo: '/images/home-exp/container-loading-310_web-900.webp',
      photoAlt: '中赛制造基地钢结构构件钢托架打捆及集装箱装柜实拍',
      insertBlock: `
## 出口装柜标准链路：从构件编码分组到目的港清关交付

海外工地能不能顺利吊装，一半取决于出厂前的配载逻辑。按安装轴线分组、钢托架分托垫木保护涂层、每柜留存装柜实拍并匹配箱单单证，能有效避免目的港压港和现场翻找构件。

![钢结构出口构件编码、钢托架打捆、集装箱配载与清关交付全流程图](/images/diagrams/export-container-loading-flow-zh.svg)

*图示说明：标准出口装柜流程示意；实际柜型（40'HC / 40'OT / 框架柜或散货）以构件最大外形尺寸、单件重量与目的港吊卸条件为准。*

### 车间装柜实拍与交付边界

中赛出口订单均按预先审核的装箱单与装柜方案执行，并逐柜留存现场装柜照片。可进一步查看[出口交付与海运服务](/zh/export-delivery/)、[制造与质量控制](/zh/manufacturing-quality/)及[海外代表工程案例](/zh/projects/)。

![中赛制造基地钢结构构件钢托架打捆及集装箱装柜实拍](/images/home-exp/container-loading-310_web-900.webp)

> **正在核算海外项目的柜量与海运交付方式？** 前往[钢结构在线报价页](/zh/steel-structure-quote/)上传图纸或构件清单，我们在报价时同步评估配载柜型与 FOB/CIF 方案。
`,
    },
  },
];

let updated = 0;

for (const item of upgrades) {
  for (const lang of ['en', 'zh']) {
    const cfg = item[lang];
    assertImage(cfg.svg);
    assertImage(cfg.photo);
    const filePath = path.join(BLOG_DIR, lang, `${item.slug}.md`);
    let raw = fs.readFileSync(filePath, 'utf8');

    // Clean any internal AI prompt labels
    raw = raw
      .replace(/^##\s*Standalone answers for citation\s*$/gim, '## Key Engineering Takeaways')
      .replace(/^###\s*Standalone answers for citation\s*$/gim, '### Key Engineering Takeaways')
      .replace(/Standalone answers for citation/gi, 'Key Engineering Takeaways')
      .replace(/^##\s*可直接引用的结论\s*$/gm, '## 采购核对速览')
      .replace(/^###\s*可直接引用的结论\s*$/gm, '### 采购核对速览')
      .replace(/可直接引用的结论/g, '核心核对要点');

    // Update updatedAt
    raw = raw.replace(/^updatedAt:\s*['"][^'"]+['"]/m, 'updatedAt: "2026-12-29"');

    // Avoid duplicate injection if re-run
    if (!raw.includes(cfg.svg)) {
      // Insert cleanly before the first H2 (## ) in the markdown body
      const fmEnd = raw.indexOf('\n---', 3);
      if (fmEnd === -1) throw new Error(`Frontmatter end not found in ${filePath}`);
      const bodyStart = raw.indexOf('\n', fmEnd + 4) + 1;
      const head = raw.slice(0, bodyStart);
      let body = raw.slice(bodyStart);
      const firstH2 = body.search(/\r?\n## /);
      if (firstH2 !== -1) {
        body = body.slice(0, firstH2) + '\n' + cfg.insertBlock.trim() + '\n' + body.slice(firstH2);
      } else {
        body = body + '\n\n' + cfg.insertBlock.trim() + '\n';
      }
      raw = head + body;
    }

    fs.writeFileSync(filePath, raw, 'utf8');
    updated++;
  }
}

// Also clean the 1 remaining AI prompt leak in multi-storey-steel-frame-buildings-guide.md
const extraPath = path.join(BLOG_DIR, 'en', 'multi-storey-steel-frame-buildings-guide.md');
if (fs.existsSync(extraPath)) {
  let extra = fs.readFileSync(extraPath, 'utf8');
  extra = extra
    .replace(/^##\s*Standalone answers for citation\s*$/gim, '## Key Engineering Takeaways')
    .replace(/Standalone answers for citation/gi, 'Key Engineering Takeaways');
  fs.writeFileSync(extraPath, extra, 'utf8');
}

console.log(`Successfully upgraded ${updated} bilingual sample articles + cleaned 1 extra AI prompt leak.`);
