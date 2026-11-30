// scripts/indexnow.js - IndexNow 协议自动推送模块 (Bing / Yandex / Seznam)
// 支持单 URL 提交、批量提交、新增/更新提交、重试机制与详细 HTTP 响应日志

const fs = require('fs');
const path = require('path');
const https = require('https');

const CONFIG_PATH = path.join(__dirname, '../indexnow.json');
if (!fs.existsSync(CONFIG_PATH)) {
  console.error('[Error] 未找到 indexnow.json 配置文件');
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf-8'));
const HOST = config.host || 'flyvpn.co';
const KEY = config.key;
const KEY_LOCATION = config.keyLocation;

// 发送 HTTPS 请求封装
function postIndexNow(payload, attempt = 1, maxAttempts = 3) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify(payload);
    const options = {
      hostname: 'api.indexnow.org',
      port: 443,
      path: '/indexnow',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(postData),
        'User-Agent': 'FlyVPN-IndexNow-Bot/1.0'
      },
      timeout: 10000
    };

    console.log(`[IndexNow] 发起推送请求 (尝试第 ${attempt}/${maxAttempts} 次) -> https://${options.hostname}${options.path}`);
    
    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        const statusCode = res.statusCode;
        console.log(`[IndexNow] HTTP 状态码: ${statusCode} ${res.statusMessage}`);
        
        if (statusCode === 200 || statusCode === 202) {
          console.log('[IndexNow 成功] URL 已成功接收至 Bing/IndexNow 调度队列。');
          console.log('[特别提示] 状态码 200/202 代表搜索引擎已成功受理推送，不等于网页已被即时收录。实际收录需等待 Bing 爬虫抓取评估。');
          resolve({ success: true, statusCode });
        } else if (statusCode === 400) {
          console.error('[IndexNow 失败 400] 格式无效或参数错误:', body);
          resolve({ success: false, statusCode, error: body });
        } else if (statusCode === 403) {
          console.error('[IndexNow 失败 403] Key 无效或未在服务器根目录找到对应的 Key 验证文件。请确认 keyLocation 可公网访问:', body);
          resolve({ success: false, statusCode, error: body });
        } else if (statusCode === 422) {
          console.error('[IndexNow 失败 422] 提交的 URL 与 Host 不匹配。', body);
          resolve({ success: false, statusCode, error: body });
        } else if (statusCode === 429) {
          console.warn('[IndexNow 告警 429] 推送过于频繁，触发限频。');
          if (attempt < maxAttempts) {
            console.log(`[IndexNow] 等待 3 秒后重试...`);
            setTimeout(() => {
              postIndexNow(payload, attempt + 1, maxAttempts).then(resolve).catch(reject);
            }, 3000);
          } else {
            resolve({ success: false, statusCode, error: 'Too Many Requests' });
          }
        } else {
          console.warn(`[IndexNow] 响应异常 ${statusCode}:`, body);
          if (attempt < maxAttempts) {
            setTimeout(() => {
              postIndexNow(payload, attempt + 1, maxAttempts).then(resolve).catch(reject);
            }, 2000);
          } else {
            resolve({ success: false, statusCode, error: body });
          }
        }
      });
    });

    req.on('error', (err) => {
      console.error(`[IndexNow 网络错误] 尝试 ${attempt} 失败:`, err.message);
      if (attempt < maxAttempts) {
        setTimeout(() => {
          postIndexNow(payload, attempt + 1, maxAttempts).then(resolve).catch(reject);
        }, 2000);
      } else {
        reject(err);
      }
    });

    req.write(postData);
    req.end();
  });
}

// 解析命令行参数
async function main() {
  const args = process.argv.slice(2);
  let urlList = [];

  if (args.includes('--url')) {
    const urlIdx = args.indexOf('--url');
    if (args[urlIdx + 1]) {
      urlList.push(args[urlIdx + 1]);
    }
  } else if (args.includes('--recent') || args.length === 0) {
    // 默认推送核心最近更新的落地页，避免无差别全量轰炸
    urlList = [
      `https://${HOST}/index.html`,
      `https://${HOST}/recommend/budget.html`,
      `https://${HOST}/ranking/overall.html`,
      `https://${HOST}/compare/index.html`,
      `https://${HOST}/guides/windows.html`
    ];
  } else if (args.includes('--all')) {
    // 全量从 sitemap 中解析（极少使用，通常首次上线使用）
    const sitemapPath = path.join(__dirname, '../sitemap.xml');
    if (fs.existsSync(sitemapPath)) {
      const sitemap = fs.readFileSync(sitemapPath, 'utf-8');
      const matches = sitemap.match(/<loc>(.*?)<\/loc>/g);
      if (matches) {
        urlList = matches.map(m => m.replace(/<\/?loc>/g, '').trim());
      }
    }
  }

  if (urlList.length === 0) {
    console.log('[IndexNow] 没有待推送的 URL。');
    return;
  }

  console.log(`[IndexNow] 准备推送 ${urlList.length} 个 URL:`);
  urlList.forEach((u, i) => console.log(`  ${i + 1}. ${u}`));

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urlList
  };

  try {
    await postIndexNow(payload);
  } catch (err) {
    console.error('[IndexNow 执行异常]', err.message);
  }
}

main();
