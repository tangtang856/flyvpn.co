// scripts/check-links.js - 站内超链接连通性与相对路径校验工具
// 深度解析每个页面的 href 与 src，确保本地 file:// 双击与上线后零死链

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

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

function checkLinks() {
  console.log('=== 开始执行站内链接与资源连通性检查 ===');
  const files = getHtmlFiles(ROOT_DIR);
  let deadLinkCount = 0;
  let totalLinksChecked = 0;

  files.forEach(file => {
    const fromDir = path.dirname(file);
    const relFile = path.relative(ROOT_DIR, file).replace(/\\/g, '/');
    const content = fs.readFileSync(file, 'utf-8');

    // 提取所有 a href、link href、script src
    const linkRegex = /(?:href|src)=["']([^"']+)["']/g;
    let match;

    while ((match = linkRegex.exec(content)) !== null) {
      let target = match[1].trim();

      // 跳过外部链接、锚点内部跳转、javascript: 与 mailto:
      if (
        target.startsWith('http://') ||
        target.startsWith('https://') ||
        target.startsWith('mailto:') ||
        target.startsWith('#') ||
        target.startsWith('javascript:') ||
        target.includes('schema.org')
      ) {
        continue;
      }

      totalLinksChecked++;

      // 去掉 URL 中的 query 与 hash 参数
      const cleanTarget = target.split('?')[0].split('#')[0];
      if (!cleanTarget) continue;

      // 解析目标绝对文件路径
      const targetAbsPath = path.resolve(fromDir, cleanTarget);

      if (!fs.existsSync(targetAbsPath)) {
        console.error(`[DEAD LINK] 文件 ${relFile} 中的链接无效: "${target}" -> 解析物理路径不存在: ${targetAbsPath}`);
        deadLinkCount++;
      }
    }
  });

  console.log('\n=== 链接检查总结 ===');
  console.log(`已核查内部相对链接/资源引用总数: ${totalLinksChecked}`);
  console.log(`失效死链总数 (Dead Links): ${deadLinkCount}`);

  if (deadLinkCount === 0) {
    console.log('[PASS] 全站所有站内链接与静态资源引用 100% 连通无误！在本地直接双击 file:// 与服务器均可畅行跳转。');
  } else {
    process.exit(1);
  }
}

checkLinks();
