// WEB-EXPERIENCE-01 · 参数化门式刚架结构浏览器（演示模型）
// 真实工程逻辑的 PEB 门式刚架：H 型钢柱/变截面梁、檩条、支撑、围护。
// 同一几何在 完整/骨架/X光 三模式下保持一致；支持旋转/缩放/复位/构件点选/组装阶段。
// 明确标注：参数化结构演示，非项目实模；正式 GLB 待智能设计系统交付。
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const STEEL = 0x3a5a78;      // 自然工业涂装蓝灰（非金属镜面）
const STEEL_DARK = 0x2c4660;
const GALV = 0x9aa6ad;       // 镀锌檩条
const CLAD = 0xcfd6da;       // 围护板
const CONCRETE = 0x8d8d86;

export function initBuildingViewer(container, opts = {}) {
  const { onPick, onReady, reducedMotion = false, lowPower = false } = opts;
  const width = container.clientWidth, height = container.clientHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(lowPower ? Math.min(window.devicePixelRatio, 1.25) : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);
  renderer.domElement.classList.add('zx-stage-canvas');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.5, 400);
  const HOME = new THREE.Vector3(46, 30, 52);
  camera.position.copy(HOME);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 5, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 22;
  controls.maxDistance = 120;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.enablePan = false;
  // 移动端：单指旋转需先点按激活，避免劫持页面滚动
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

  // 灯光
  scene.add(new THREE.HemisphereLight(0xdfe8f0, 0x2a3340, 1.05));
  const key = new THREE.DirectionalLight(0xfff2df, 2.0);
  key.position.set(38, 52, 26);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -50; key.shadow.camera.right = 50;
  key.shadow.camera.top = 50; key.shadow.camera.bottom = -50;
  key.shadow.camera.far = 160;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fc0e0, 0.7);
  rim.position.set(-40, 20, -30);
  scene.add(rim);

  // 地面
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(70, 48),
    new THREE.MeshStandardMaterial({ color: 0x14283c, roughness: 1, metalness: 0 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  const grid = new THREE.GridHelper(120, 30, 0x2f4a66, 0x21384f);
  grid.position.y = 0.02;
  scene.add(grid);

  // ---- 材料 ----
  const mSteel = new THREE.MeshStandardMaterial({ color: STEEL, roughness: 0.55, metalness: 0.35 });
  const mSteelD = new THREE.MeshStandardMaterial({ color: STEEL_DARK, roughness: 0.6, metalness: 0.3 });
  const mGalv = new THREE.MeshStandardMaterial({ color: GALV, roughness: 0.4, metalness: 0.7 });
  const mClad = new THREE.MeshStandardMaterial({ color: CLAD, roughness: 0.7, metalness: 0.15, side: THREE.DoubleSide });
  const mCladX = new THREE.MeshStandardMaterial({ color: CLAD, roughness: 0.7, metalness: 0.1, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false });
  const mConc = new THREE.MeshStandardMaterial({ color: CONCRETE, roughness: 0.95, metalness: 0 });

  // ---- H 型钢构件（翼缘+腹板，真实截面，沿局部 Y 轴）----
  function hMember(len, h = 0.6, w = 0.3, tf = 0.03, tw = 0.02, mat = mSteel) {
    const g = new THREE.Group();
    const web = new THREE.Mesh(new THREE.BoxGeometry(tw, len, h - 2 * tf), mat);
    const top = new THREE.Mesh(new THREE.BoxGeometry(w, len, tf), mat);
    const bot = top.clone();
    top.position.z = (h - tf) / 2; bot.position.z = -(h - tf) / 2;
    g.add(web, top, bot);
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    return g;
  }

  const BAY = 9, NFRAMES = 7, SPAN = 24, EAVE = 8, RIDGE = 11;
  const L = (NFRAMES - 1) * BAY;
  const systems = {};
  function sys(key, order, name, desc) {
    const g = new THREE.Group();
    g.userData = { key, order, name, desc, isSystem: true };
    systems[key] = g; scene.add(g); return g;
  }
  const gFound = sys('foundation', 0, opts.i18n?.foundation || '基础', opts.i18n?.foundationD || '独立混凝土基础与锚栓，传递柱底反力。');
  const gCol = sys('columns', 1, opts.i18n?.columns || '钢柱', opts.i18n?.columnsD || '热轧 H 型钢柱，承受竖向与水平荷载。');
  const gRafter = sys('rafters', 2, opts.i18n?.rafters || '变截面钢梁', opts.i18n?.raftersD || '变截面门式刚架斜梁，形成屋面坡度。');
  const gBrace = sys('bracing', 3, opts.i18n?.bracing || '支撑系统', opts.i18n?.bracingD || '柱间与屋面支撑，保证整体稳定与抗风。');
  const gPurlin = sys('purlins', 4, opts.i18n?.purlins || '檩条与墙梁', opts.i18n?.purlinsD || '冷弯薄壁 C/Z 檩条，支承屋面板与墙面板。');
  const gClad = sys('cladding', 5, opts.i18n?.cladding || '围护系统', opts.i18n?.claddingD || '压型钢板屋面与墙面，含门窗洞口。');

  const x0 = -L / 2;
  for (let i = 0; i < NFRAMES; i++) {
    const x = x0 + i * BAY;
    // 基础
    for (const z of [-SPAN / 2, SPAN / 2]) {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.6, 1.6), mConc);
      pad.position.set(x, 0.3, z); pad.castShadow = true; pad.receiveShadow = true;
      gFound.add(pad);
    }
    // 柱
    for (const z of [-SPAN / 2, SPAN / 2]) {
      const col = hMember(EAVE, 0.7, 0.35, 0.035, 0.022, mSteel);
      col.position.set(x, EAVE / 2 + 0.6, z);
      gCol.add(col);
    }
    // 变截面斜梁（两段坡）：从檐口 (z=±SPAN/2, y=EAVE) 到屋脊 (z=0, y=RIDGE)
    for (const side of [-1, 1]) {
      const half = SPAN / 2;
      const rise = RIDGE - EAVE;
      const len = Math.hypot(half, rise);
      const raf = hMember(len, 0.65, 0.3, 0.03, 0.02, mSteelD);
      const ang = Math.atan2(rise, half);
      raf.rotation.set(-side * (Math.PI / 2 - ang), 0, 0);
      raf.position.set(x, EAVE + 0.6 + rise / 2, side * half / 2);
      gRafter.add(raf);
    }
    // 屋脊连接板
    const ridgePlate = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.7, 0.4), mSteelD);
    ridgePlate.position.set(x, RIDGE + 0.5, 0); ridgePlate.castShadow = true;
    gRafter.add(ridgePlate);
  }
  // 柱间支撑（X 形，两端开间）
  for (const i of [0, NFRAMES - 2]) {
    const xa = x0 + i * BAY, xb = xa + BAY;
    for (const z of [-SPAN / 2, SPAN / 2]) {
      for (const dir of [1, -1]) {
        const len = Math.hypot(BAY, EAVE);
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, len, 8), mGalv);
        rod.position.set((xa + xb) / 2, EAVE / 2 + 0.6, z);
        rod.rotation.z = Math.PI / 2;
        rod.rotation.y = dir * Math.atan2(EAVE, BAY);
        rod.castShadow = true;
        gBrace.add(rod);
      }
    }
  }
  // 屋面支撑（水平 X，端开间）
  for (const i of [0, NFRAMES - 2]) {
    const xa = x0 + i * BAY, xb = xa + BAY;
    for (const dir of [1, -1]) {
      const len = Math.hypot(BAY, SPAN);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, len, 8), mGalv);
      rod.position.set((xa + xb) / 2, EAVE + 0.7, 0);
      rod.rotation.x = Math.PI / 2;
      rod.rotation.z = dir * Math.atan2(SPAN, BAY);
      gBrace.add(rod);
    }
  }
  // 檩条（沿 X 通长，屋面每坡 6 道 + 墙梁每侧 4 道）
  const roofPts = [];
  for (let k = 0; k <= 6; k++) {
    const t = k / 6;
    roofPts.push({ z: -SPAN / 2 + t * SPAN, y: EAVE + 0.6 + (RIDGE - EAVE) * (1 - Math.abs(2 * t - 1)) });
  }
  for (const p of roofPts) {
    const pur = new THREE.Mesh(new THREE.BoxGeometry(L + 0.6, 0.16, 0.12), mGalv);
    pur.position.set(0, p.y + 0.12, p.z); pur.castShadow = true;
    gPurlin.add(pur);
  }
  for (const z of [-SPAN / 2, SPAN / 2]) {
    for (let k = 1; k <= 4; k++) {
      const girt = new THREE.Mesh(new THREE.BoxGeometry(L + 0.6, 0.14, 0.1), mGalv);
      girt.position.set(0, 0.6 + k * (EAVE / 5), z); girt.castShadow = true;
      gPurlin.add(girt);
    }
  }
  // 围护：屋面两坡 + 两面墙 + 两端墙（含门洞）
  for (const side of [-1, 1]) {
    const half = SPAN / 2, rise = RIDGE - EAVE;
    const len = Math.hypot(half, rise);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(L + 0.8, 0.06, len + 0.3), mClad);
    roof.position.set(0, EAVE + 0.6 + rise / 2 + 0.16, side * half / 2);
    roof.rotation.x = side * Math.atan2(rise, half);
    roof.castShadow = true; roof.receiveShadow = true;
    roof.userData.clad = true;
    gClad.add(roof);
    const wall = new THREE.Mesh(new THREE.BoxGeometry(L + 0.8, EAVE, 0.06), mClad);
    wall.position.set(0, EAVE / 2 + 0.6, side * (SPAN / 2 + 0.45));
    wall.castShadow = true; wall.receiveShadow = true; wall.userData.clad = true;
    gClad.add(wall);
  }
  for (const sx of [-1, 1]) {
    const gable = new THREE.Mesh(new THREE.BoxGeometry(0.06, EAVE, SPAN), mClad);
    gable.position.set(sx * (L / 2 + 0.05), EAVE / 2 + 0.6, 0);
    gable.userData.clad = true; gable.castShadow = true;
    gClad.add(gable);
    // 山墙三角
    const tri = new THREE.Shape();
    tri.moveTo(-SPAN / 2, 0); tri.lineTo(SPAN / 2, 0); tri.lineTo(0, RIDGE - EAVE); tri.closePath();
    const triMesh = new THREE.Mesh(new THREE.ShapeGeometry(tri), mClad);
    triMesh.rotation.y = Math.PI / 2;
    triMesh.position.set(sx * (L / 2 + 0.05), EAVE + 0.6, 0);
    triMesh.userData.clad = true;
    gClad.add(triMesh);
    // 门洞（深色凹陷）
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.1, 5, 5), new THREE.MeshStandardMaterial({ color: 0x1c2c3c, roughness: 0.9 }));
    door.position.set(sx * (L / 2 + 0.1), 3.1, 0);
    door.userData.clad = true;
    gClad.add(door);
  }

  // ---- 模式 / 阶段 ----
  const ORDER = ['foundation', 'columns', 'rafters', 'bracing', 'purlins', 'cladding'];
  let mode = 'complete', stage = ORDER.length - 1;
  function apply() {
    ORDER.forEach((k, idx) => {
      const g = systems[k];
      const visible = idx <= stage;
      g.visible = visible;
      if (k === 'cladding') {
        g.traverse(o => { if (o.isMesh && o.userData.clad) o.material = (mode === 'xray') ? mCladX : mClad; });
        g.visible = visible && mode !== 'frame';
      }
    });
  }
  apply();

  // ---- 点选 ----
  const ray = new THREE.Raycaster();
  const ptr = new THREE.Vector2();
  let downPos = null;
  renderer.domElement.addEventListener('pointerdown', e => { downPos = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', e => {
    if (!downPos) return;
    const moved = Math.hypot(e.clientX - downPos[0], e.clientY - downPos[1]);
    downPos = null;
    if (moved > 6) return; // 拖拽不触发点选
    const r = renderer.domElement.getBoundingClientRect();
    ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    ptr.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(ptr, camera);
    const hits = ray.intersectObjects(scene.children, true).filter(h => h.object.isMesh && h.object !== ground && !(h.object instanceof THREE.GridHelper));
    if (!hits.length) return;
    let o = hits[0].object;
    while (o && !o.userData.isSystem) o = o.parent;
    if (o && onPick) onPick(o.userData);
  });

  // ---- 渲染循环（可见时渲染，离屏/隐藏暂停）----
  let running = true, raf = 0, autoRotate = !reducedMotion;
  let lastT = 0;
  function loop(t) {
    raf = requestAnimationFrame(loop);
    if (!running) return;
    const dt = Math.min((t - lastT) / 1000, 0.05); lastT = t;
    if (autoRotate && !userInteracting) { scene.rotation.y += dt * 0.08; }
    controls.update();
    renderer.render(scene, camera);
  }
  let userInteracting = false;
  controls.addEventListener('start', () => { userInteracting = true; autoRotate = false; });
  raf = requestAnimationFrame(loop);

  const io = new IntersectionObserver(en => { running = en[0].isIntersecting; }, { threshold: 0.05 });
  io.observe(container);
  const onVis = () => { running = !document.hidden; };
  document.addEventListener('visibilitychange', onVis);
  const ro = new ResizeObserver(() => {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
  });
  ro.observe(container);

  if (onReady) onReady();

  return {
    setMode(m) { mode = m; apply(); },
    setStage(k) { stage = Math.max(0, Math.min(ORDER.length - 1, k)); apply(); },
    getStage() { return stage; },
    stageCount: ORDER.length,
    reset() { camera.position.copy(HOME); controls.target.set(0, 5, 0); scene.rotation.y = 0; controls.update(); },
    setAutoRotate(v) { autoRotate = v && !reducedMotion; },
    dispose() {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      controls.dispose(); renderer.dispose();
      renderer.domElement.remove();
    },
  };
}