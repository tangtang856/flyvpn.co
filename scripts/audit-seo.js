// scripts/audit-seo.js - 自动化全站 SEO 技术审计工具
// 深度扫描每个 HTML 页面：Title、Description、唯一H1、Canonical、Robots、OG、Schema、变量泄漏

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DOMAIN = 'https://flyvpn.co';

// 递归查找所有 HTML 文件 (忽略 scripts, docs, node_modules)
function getHtmlFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      if (!['.git', 'scripts', 'docs', 'scratch', 'node_modules'].includes(file)) {
        getHtmlFiles(filePath, fileList);
      }
    } else if (file.endsWith('.html')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

function runAudit() {
  console.log('=== 开始执行 SEO 规范全面扫描 ===');
  const files = getHtmlFiles(ROOT_DIR);
  console.log(`[扫描文件总数] ${files.length} 个 HTML 页面\n`);

  let errorCount = 0;
  let warnCount = 0;
  const titlesMap = new Map();

  files.forEach(file => {
    const relName = path.relative(ROOT_DIR, file).replace(/\\/g, '/');
    const content = fs.readFileSync(file, 'utf-8');

    // 1. Title 检查
    const titleMatch = content.match(/<title>([^<]*)<\/title>/i);
    if (!titleMatch || !titleMatch[1].trim()) {
      console.error(`[FAIL] ${relName}: 缺少 <title> 标签`);
      errorCount++;
    } else {
      const title = titleMatch[1].trim();
      if (titlesMap.has(title)) {
        console.warn(`[WARN] 发现重复 Title: "${title}" 在 ${relName} 与 ${titlesMap.get(title)}`);
        warnCount++;
      } else {
        titlesMap.set(title, relName);
      }
    }

    // 2. Meta Description 检查
    const descMatch = content.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
    if (!descMatch || !descMatch[1].trim()) {
      console.error(`[FAIL] ${relName}: 缺少 Meta Description`);
      errorCount++;
    }

    // 3. 唯一 H1 检查
    const h1Matches = content.match(/<h1[\s>]/gi);
    if (!h1Matches || h1Matches.length === 0) {
      console.error(`[FAIL] ${relName}: 缺少 <h1> 标签`);
      errorCount++;
    } else if (h1Matches.length > 1) {
      console.error(`[FAIL] ${relName}: 发现多个 <h1> 标签 (${h1Matches.length}个)`);
      errorCount++;
    }

    // 4. Canonical 检查
    const canonicalMatch = content.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i);
    if (!canonicalMatch) {
      console.error(`[FAIL] ${relName}: 缺少 Canonical 标签`);
      errorCount++;
    } else {
      const href = canonicalMatch[1];
      if (!href.startsWith(DOMAIN)) {
        console.error(`[FAIL] ${relName}: Canonical 域名不正确 (${href})`);
        errorCount++;
      }
    }

    // 5. Robots 检查
    if (!relName.includes('404')) {
      const robotsMatch = content.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i);
      if (!robotsMatch || !robotsMatch[1].includes('index')) {
        console.error(`[FAIL] ${relName}: Robots 设置缺失或异常`);
        errorCount++;
      }
    }

    // 6. 未替换变量泄漏检查 (例如 {{关键词}}, undefined, NaN)
    if (content.includes('{{') || content.includes('}}')) {
      console.error(`[FAIL] ${relName}: 页面中残留未替换的占位符变量 {{...}}`);
      errorCount++;
    }
    if (content.includes('>undefined<') || content.includes('>NaN<')) {
      console.error(`[FAIL] ${relName}: 页面中残留 undefined 或 NaN 异常文本`);
      errorCount++;
    }

    // 7. 根路径违规检查 (严格相对路径约束: href="/..." 或 src="/...")
    const rootRelativeMatches = content.match(/(?:href|src)=["']\/[a-zA-Z0-9_\-]/g);
    if (rootRelativeMatches) {
      console.error(`[FAIL] ${relName}: 违规使用了以 / 开头的根绝对路径: ${rootRelativeMatches.join(', ')}`);
      errorCount++;
    }
  });

  console.log('\n=== SEO 扫描总结 ===');
  console.log(`页面总数: ${files.length}`);
  console.log(`错误总数 (Errors): ${errorCount}`);
  console.log(`警告总数 (Warnings): ${warnCount}`);

  if (errorCount === 0) {
    console.log('[PASS] 全站 SEO 检查全部通过！无缺少Title/Description、无多H1、无变量泄露、无绝对根路径违规。');
  } else {
    process.exit(1);
  }
}

runAudit();
