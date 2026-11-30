// scripts/validate-content.js - 内容质量与数据真实性校验工具
// 验证机场数据库完整性、Sitemap真实性、文章原创篇幅与空白占位检查

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const airports = require(path.join(ROOT_DIR, 'data/airports.js'));
const contentData = require(path.join(ROOT_DIR, 'data/content.js'));

function validateContent() {
  console.log('=== 开始执行内容深度与真实性校验 ===\n');
  let issues = 0;

  // 1. 验证机场数据库结构
  console.log(`[检查 1] 校验机场数据库规格完整性 (${airports.length} 家机场)...`);
  airports.forEach(a => {
    if (!a.id || !a.name || !a.slug || !a.plans || a.plans.length === 0) {
      console.error(`[FAIL] 机场 ${a.name || a.id} 缺少必要的核心字段`);
      issues++;
    }
    if (!a.testStatus || !['tested', 'official-data', 'unverified'].includes(a.testStatus)) {
      console.error(`[FAIL] 机场 ${a.name} 的 testStatus 标记不符合规范: ${a.testStatus}`);
      issues++;
    }
    if (!a.lastVerified) {
      console.error(`[FAIL] 机场 ${a.name} 缺少核验日期 lastVerified`);
      issues++;
    }
  });

  // 2. 验证原创博客与百科内容丰富度
  console.log(`[检查 2] 校验深度文章与百科词条篇幅...`);
  contentData.articles.forEach(art => {
    const totalWords = art.contentSections.map(s => s.h2 + s.p).join('').length;
    if (totalWords < 500) {
      console.error(`[FAIL] 博客文章 "${art.h1}" 篇幅过短 (${totalWords} 字)，不符合深度SEO要求`);
      issues++;
    }
  });

  contentData.glossary.forEach(g => {
    if (g.content.length < 300) {
      console.error(`[FAIL] 百科词条 "${g.h1}" 篇幅过短`);
      issues++;
    }
  });

  // 3. 验证 Sitemap.xml 中收录的每个文件是否在物理磁盘上真实存在
  console.log(`[检查 3] 校验 Sitemap 物理文件对应性...`);
  const sitemapPath = path.join(ROOT_DIR, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    console.error(`[FAIL] sitemap.xml 文件不存在`);
    issues++;
  } else {
    const sitemapContent = fs.readFileSync(sitemapPath, 'utf-8');
    const locMatches = sitemapContent.match(/<loc>https:\/\/flyvpn\.co\/(.*?)<\/loc>/g);
    if (!locMatches || locMatches.length === 0) {
      console.error(`[FAIL] sitemap.xml 中未匹配到有效的 URL 列表`);
      issues++;
    } else {
      let missingFileCount = 0;
      locMatches.forEach(loc => {
        const fileRel = loc.replace('<loc>https://flyvpn.co/', '').replace('</loc>', '').trim();
        const diskPath = path.join(ROOT_DIR, fileRel);
        if (!fs.existsSync(diskPath)) {
          console.error(`[FAIL] Sitemap 中的 URL 在磁盘上无对应静态文件: ${fileRel}`);
          missingFileCount++;
          issues++;
        }
      });
      if (missingFileCount === 0) {
        console.log(`  ✓ Sitemap 收录的 ${locMatches.length} 个页面全部物理存在。`);
      }
    }
  }

  // 4. 验证 robots.txt
  console.log(`[检查 4] 校验 robots.txt 规范...`);
  const robotsPath = path.join(ROOT_DIR, 'robots.txt');
  if (!fs.existsSync(robotsPath)) {
    console.error(`[FAIL] robots.txt 不存在`);
    issues++;
  } else {
    const robots = fs.readFileSync(robotsPath, 'utf-8');
    if (!robots.includes('Sitemap: https://flyvpn.co/sitemap.xml')) {
      console.error(`[FAIL] robots.txt 未包含正确的 Sitemap 声明`);
      issues++;
    }
  }

  console.log('\n=== 内容与规范校验总结 ===');
  console.log(`发现问题数量: ${issues}`);
  if (issues === 0) {
    console.log('[PASS] 内容数据模型规范、文章篇幅充实、Sitemap与Robots全部校验通过！');
  } else {
    process.exit(1);
  }
}

validateContent();
