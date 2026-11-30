const fs = require('fs');
const airports = require('../data/airports.js');

console.log('=== 验证全站 14 大品牌 TDK 与测速数据 ===\n');

airports.forEach((a, i) => {
  const revPath = `review/${a.slug}.html`;
  const apPath = `airport/${a.slug}.html`;

  const revHtml = fs.readFileSync(revPath, 'utf8');
  const apHtml = fs.readFileSync(apPath, 'utf8');

  const revTitle = revHtml.match(/<title>([^<]*)<\/title>/)[1];
  const revDesc = revHtml.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/)[1];
  const revKey = revHtml.match(/<meta\s+name=["']keywords["']\s+content=["']([^"']*)["']/)[1];
  const hasSpeedTable = revHtml.includes('Speed Test Benchmark');

  console.log(`[${i + 1}] 品牌: ${a.name} (${a.slug})`);
  console.log(`    评测标题 (T): ${revTitle}`);
  console.log(`    评测描述 (D): ${revDesc.slice(0, 80)}...`);
  console.log(`    评测关键词 (K): ${revKey}`);
  console.log(`    含实测测速矩阵: ${hasSpeedTable ? '✓ PASS' : '✗ FAIL'}\n`);
});
