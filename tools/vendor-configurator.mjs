// vendor-configurator.mjs - 构建前置步骤：把验收锁定的 C12 配置器 bundle 放到 public/c12/bundle.js。
//
// 为什么单独一步：astro build 会把 public/ 原样拷进 dist，构建期再写 public/ 时机不可靠；
// 放在 astro build 之前跑，dist/c12/bundle.js 才是可预期的。源文件哈希不符时直接失败。
//
// 用法：node tools/vendor-configurator.mjs

import { syncBundleToPublic, C12_PINS } from '../src/data/configurator-artifact.mjs';

const result = syncBundleToPublic();

if (result.sha256 !== C12_PINS.bundle) {
  console.error('[vendor-configurator] bundle 哈希不符，终止');
  process.exit(1);
}

console.log(
  `[vendor-configurator] ${result.path} <- ${result.bytes} bytes, sha256 ${result.sha256.slice(0, 12)}…`
);
