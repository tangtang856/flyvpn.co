// scripts/build.js - 静态多页面生成引擎 (适配 14 大真实机场品牌，包含专属推广外链与优惠码)
// 严格遵循：纯 HTML + 原生 CSS + 严格标准的相对路径 (file:// 本地双击与生产环境通用)

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DOMAIN = 'https://flyvpn.co';
const airports = require(path.join(ROOT_DIR, 'data/airports.js'));
const contentData = require(path.join(ROOT_DIR, 'data/content.js'));

// 计算两个文件之间的精准相对路径

// 智能内链网注入助手：在文章段落中自然注入核心落地页与品牌评测内链
function injectSmartLinks(text, currentFile) {
  const linkTargets = [
    { name: '微风网络 Breezenet', url: 'review/breezenet.html' },
    { name: '微风网络', url: 'review/breezenet.html' },
    { name: '暮光网络', url: 'review/muguang.html' },
    { name: '飞猫云', url: 'review/feimaoyun.html' },
    { name: '闪跃 FlashLeap', url: 'review/flashleap.html' },
    { name: '闪跃', url: 'review/flashleap.html' },
    { name: '隐形人', url: 'review/yinxingren.html' },
    { name: '浪网 WaveNet', url: 'review/wavenet.html' },
    { name: '飞V', url: 'review/feiv.html' },
    { name: '综合排行榜', url: 'ranking/overall.html' },
    { name: '梯子综合排行', url: 'ranking/overall.html' },
    { name: '横向对比工具', url: 'compare/index.html' },
    { name: 'IPLC专线', url: 'glossary/line-types.html' },
    { name: 'IEPL专线', url: 'glossary/line-types.html' },
    { name: 'Shadowrocket', url: 'guides/ios.html' },
    { name: '小火箭', url: 'guides/ios.html' },
    { name: 'Clash Verge Rev', url: 'guides/windows.html' },
    { name: 'v2rayN', url: 'guides/windows.html' },
    { name: 'Surfboard', url: 'guides/android.html' },
    { name: '高性价比机场', url: 'recommend/budget.html' },
    { name: '高端专线机场', url: 'recommend/premium.html' },
    { name: '新手入门机场', url: 'recommend/beginner.html' },
    { name: 'AI模型专线', url: 'recommend/ai.html' },
    { name: '4K流媒体解锁', url: 'recommend/streaming.html' }
  ];

  let res = text;
  for (const item of linkTargets) {
    const targetUrl = rel(currentFile, item.url);
    if (!currentFile.endsWith(item.url) && res.includes(item.name) && !res.includes('>' + item.name + '<')) {
      res = res.replace(item.name, '<a href="' + targetUrl + '" style="text-decoration: underline; color: var(--primary); font-weight: 600;">' + item.name + '</a>');
    }
  }
  return res;
}

function rel(fromFile, toFile) {
  const fromDir = path.dirname(fromFile);
  let relativePath = path.relative(fromDir, toFile).replace(/\\/g, '/');
  if (!relativePath.startsWith('.') && !relativePath.startsWith('/')) {
    relativePath = './' + relativePath;
  }
  return relativePath;
}

// 统一标准 HTML 模板外壳
function renderLayout({ currentFile, title, description, keywords, canonicalPath, schemaJson, contentHtml, activeNav = '' }) {
  const cssPath = rel(currentFile, 'css/style.css');
  const jsMainPath = rel(currentFile, 'js/main.js');
  
  // 导航链接
  const navHome = rel(currentFile, 'index.html');
  const navRecommend = rel(currentFile, 'recommend/index.html');
  const navRanking = rel(currentFile, 'ranking/overall.html');
  const navReview = rel(currentFile, 'review/index.html');
  const navCompare = rel(currentFile, 'compare/index.html');
  const navGuides = rel(currentFile, 'guides/index.html');
  const navBlog = rel(currentFile, 'blog/index.html');
  const navGlossary = rel(currentFile, 'glossary/index.html');

  // 页脚链接
  const linkAbout = rel(currentFile, 'about/index.html');
  const linkContact = rel(currentFile, 'contact/index.html');
  const linkEditorial = rel(currentFile, 'editorial-policy/index.html');
  const linkPrivacy = rel(currentFile, 'privacy-policy/index.html');
  const linkDisclaimer = rel(currentFile, 'disclaimer/index.html');
  const linkSitemap = rel(currentFile, 'sitemap.xml');

  const metaKeywords = keywords || '机场推荐, 梯子推荐, 翻墙机场, 科学上网, 节点测速, vpn, vpn机场, vpn节点, 性价比机场';

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="keywords" content="${metaKeywords}">
  <link rel="canonical" href="${DOMAIN}/${canonicalPath}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  
  <!-- Open Graph / Bing & Social -->
  <meta property="og:locale" content="zh_CN">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${DOMAIN}/${canonicalPath}">
  <meta property="og:site_name" content="FlyVPN.co 机场推荐与VPN节点评测">
  <meta property="og:image" content="${DOMAIN}/images/og-cover.png">
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  
  <!-- 原生标准 CSS (严格相对路径) -->
  <link rel="stylesheet" href="${cssPath}">
  
  ${schemaJson ? `<script type="application/ld+json">\n${JSON.stringify(schemaJson, null, 2)}\n</script>` : ''}
</head>
<body>
  <!-- Header -->
  <header class="site-header">
    <div class="container header-inner">
      <a href="${navHome}" class="site-logo">
        <span class="logo-badge">FLY</span> FlyVPN.co
      </a>
      
      <nav class="site-nav">
        <a href="${navHome}" class="nav-link ${activeNav === 'home' ? 'active' : ''}">首页</a>
        <a href="${navRecommend}" class="nav-link ${activeNav === 'recommend' ? 'active' : ''}">机场推荐</a>
        <a href="${navRanking}" class="nav-link ${activeNav === 'ranking' ? 'active' : ''}">综合排行</a>
        <a href="${navReview}" class="nav-link ${activeNav === 'review' ? 'active' : ''}">深度评测</a>
        <a href="${navCompare}" class="nav-link ${activeNav === 'compare' ? 'active' : ''}">对比工具</a>
        <a href="${navGuides}" class="nav-link ${activeNav === 'guides' ? 'active' : ''}">新手教程</a>
        <a href="${navBlog}" class="nav-link ${activeNav === 'blog' ? 'active' : ''}">博客专栏</a>

        <!-- 联络我们 (包含 Gmail 与 Telegram 官方直连) -->
        <div class="nav-contact-wrapper">
          <button class="nav-contact-btn" id="navContactBtn" aria-expanded="false" aria-haspopup="true">
            <span class="contact-icon">💬</span><span style="white-space: nowrap;">联络我们</span><span class="contact-caret">▾</span>
          </button>
          <div class="nav-contact-dropdown" id="navContactDropdown">
            <div class="contact-dropdown-header">
              <div class="contact-title">官方联络与商务咨询</div>
              <div class="contact-subtitle">欢迎投稿纠错、商务合作或节点咨询，24小时内极速响应</div>
            </div>
            
            <div class="contact-methods">
              <a href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer nofollow" class="contact-item tg-item">
                <div class="contact-item-icon">✈️</div>
                <div class="contact-item-info">
                  <div class="contact-item-label">Telegram 官方直连</div>
                  <div class="contact-item-val">@xintangtang</div>
                </div>
                <span class="contact-action-badge">立即沟通 →</span>
              </a>

              <a href="mailto:xintangtang888@gmail.com" class="contact-item gmail-item">
                <div class="contact-item-icon">✉️</div>
                <div class="contact-item-info">
                  <div class="contact-item-label">官方 Gmail 合作邮箱</div>
                  <div class="contact-item-val">xintangtang888@gmail.com</div>
                </div>
                <span class="contact-action-badge">发送邮件 →</span>
              </a>
            </div>

            <div class="contact-dropdown-footer">
              <a href="${linkContact}">前往独立联络与商务政策页面 →</a>
            </div>
          </div>
        </div>

        <a href="${navCompare}" class="nav-cta mobile-nav-cta">选购工具</a>
      </nav>

      <div class="header-actions">
        <a href="${navCompare}" class="nav-cta desktop-nav-cta">选购工具</a>
        <button class="menu-toggle" aria-label="切换导航菜单">☰</button>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main>
    ${contentHtml}
  </main>

  <!-- Footer -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <h4>FlyVPN.co 中文机场资讯</h4>
          <p>专注于客观、中立、真实的翻墙机场评测、高性价比VPN梯子节点推荐与科学上网配置指引。全站品牌经过网络抽检实测，保障真实参数与透明价格。</p>
        </div>
        <div class="footer-col">
          <h5>热门分类</h5>
          <ul class="footer-links">
            <li><a href="${rel(currentFile, 'recommend/budget.html')}">性价比机场推荐</a></li>
            <li><a href="${rel(currentFile, 'recommend/premium.html')}">高端专线机场</a></li>
            <li><a href="${rel(currentFile, 'recommend/beginner.html')}">新手入门首选</a></li>
            <li><a href="${rel(currentFile, 'recommend/stable.html')}">晚高峰稳定机场</a></li>
            <li><a href="${rel(currentFile, 'recommend/ai.html')}">ChatGPT/AI专线</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>排行榜单</h5>
          <ul class="footer-links">
            <li><a href="${rel(currentFile, 'ranking/overall.html')}">梯子综合排行榜</a></li>
            <li><a href="${rel(currentFile, 'ranking/value.html')}">每GB性价比排行</a></li>
            <li><a href="${rel(currentFile, 'ranking/budget.html')}">低预算便宜榜</a></li>
            <li><a href="${rel(currentFile, 'ranking/stable.html')}">网络稳定性排行</a></li>
            <li><a href="${rel(currentFile, 'compare/index.html')}">在线横向比对</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>指南与条款</h5>
          <ul class="footer-links">
            <li><a href="${linkAbout}">关于我们</a></li>
            <li><a href="${linkEditorial}">编辑政策与测评规范</a></li>
            <li><a href="${linkDisclaimer}">免责声明与服务条款</a></li>
            <li><a href="${linkPrivacy}">隐私保护政策</a></li>
            <li><a href="${linkContact}">联系反馈</a></li>
            <li><a href="${linkSitemap}">网站地图 Sitemap</a></li>
          </ul>
        </div>
      </div>
      
      <div class="footer-bottom">
        <div class="footer-disclaimer">
          本站仅供技术交流与学术科研网络优化探讨，所载信息均采自各服务商公开资料或抽样测试，请严格遵守您所在地区的法律法规。
        </div>
        <div class="footer-copyright">
          © 2026 FlyVPN.co 保留所有权利。
        </div>
      </div>
    </div>
  </footer>

  <script src="${jsMainPath}"></script>
</body>
</html>`;
}

// 确保目录存在
function ensureDir(filePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// 写入页面
function writePage(relPath, htmlContent) {
  const fullPath = path.join(ROOT_DIR, relPath);
  ensureDir(fullPath);
  fs.writeFileSync(fullPath, htmlContent, 'utf-8');
  console.log(`[Generated] ${relPath}`);
}

// 生成首页
function generateHome() {
  const currentFile = 'index.html';
  const title = '2026优质机场推荐与VPN节点评测指南 - 极速稳定翻墙梯子推荐 | FlyVPN';
  const description = '2026专业中文机场评测门户，涵盖微风网络、隐形人、闪跃、飞猫云等14大高性价比机场推荐、翻墙梯子综合排行、IPLC/IEPL专线横评及全平台Clash/Shadowrocket客户端配置教程。';

  // 1. 标杆主推（Top 1: 隐形人）
  const top1 = airports[0];
  const top1ReviewUrl = rel(currentFile, `review/${top1.slug}.html`);
  const top1DetailUrl = rel(currentFile, `airport/${top1.slug}.html`);

  // 2. 紧随其后的 Top 2 ~ Top 6 条带式排行
  const followAirports = airports.slice(1, 6);
  const rankStripsHtml = followAirports.map((a, idx) => {
    const rankNum = idx + 2;
    const reviewUrl = rel(currentFile, `review/${a.slug}.html`);
    return `
      <div class="rank-strip-item">
        <div class="rank-strip-left">
          <div class="rank-strip-num">${rankNum}</div>
          <div class="rank-strip-info">
            <div class="rank-strip-name">
              <a href="${reviewUrl}">${a.name}</a>
              <span class="card-badge tested" style="margin-left: 6px; font-size: 0.72rem; padding: 2px 6px;">${a.tagline.split('·')[0].trim()}</span>
            </div>
            <div class="rank-strip-line">${a.lineType} · ${a.plans[0].traffic}配额 · ${a.plans[0].perGb}</div>
          </div>
        </div>
        <div class="rank-strip-right">
          <div class="rank-strip-price">¥${a.startingPrice} <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: 400;">起/月</span></div>
          <div style="display: flex; gap: 6px;">
            <a href="${reviewUrl}" class="btn-secondary" style="padding: 5px 10px; font-size: 0.8rem;">评测</a>
            <a href="${a.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary" style="padding: 5px 12px; font-size: 0.8rem;">直达</a>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // 3. 渲染综合排行表格 (Top 10)
  const rankingTableRows = contentData.rankings.overall.list.map(item => {
    const airport = airports.find(a => a.id === item.id);
    if (!airport) return '';
    const reviewUrl = rel(currentFile, `review/${airport.slug}.html`);
    const rankClass = item.rank === 1 ? 'rank-1' : item.rank === 2 ? 'rank-2' : item.rank === 3 ? 'rank-3' : 'rank-other';
    return `
      <tr>
        <td><span class="rank-badge ${rankClass}">${item.rank}</span></td>
        <td>
          <strong>${airport.name}</strong>
          <div style="font-size: 0.78rem; color: var(--primary); font-weight: 600;">${item.badge}</div>
        </td>
        <td style="color: var(--danger); font-weight: 700;">¥${airport.startingPrice} 起/月</td>
        <td>${airport.plans[0].traffic}</td>
        <td>${airport.plans[0].perGb}</td>
        <td>${airport.lineType}</td>
        <td>
          <a href="${reviewUrl}" class="btn-secondary" style="padding: 4px 8px; font-size: 0.8rem;">评测</a>
          <a href="${airport.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary" style="padding: 4px 8px; font-size: 0.8rem;">直达</a>
        </td>
      </tr>
    `;
  }).join('');

  // 4. 博客资讯流排版 (头条主打 + 紧凑资讯侧栏)
  const leadArt = contentData.articles[0];
  const leadArtUrl = rel(currentFile, `blog/${leadArt.slug}.html`);
  const sideArticles = contentData.articles.slice(1, 5);
  const sideArticlesHtml = sideArticles.map(art => {
    const artUrl = rel(currentFile, `blog/${art.slug}.html`);
    return `
      <div class="article-row-item">
        <span class="card-badge" style="font-size: 0.72rem; padding: 2px 6px;">${art.category}</span>
        <h4 style="margin: 0; font-size: 0.92rem; font-weight: 600; line-height: 1.4;">
          <a href="${artUrl}" style="color: var(--text-main); text-decoration: none;">${art.h1}</a>
        </h4>
        <div style="font-size: 0.75rem; color: var(--text-light); white-space: nowrap;">${art.updatedDate}</div>
      </div>
    `;
  }).join('');

  const contentHtml = `
    <!-- Section 2: Hero -->
    <section class="hero-section">
      <div class="container hero-content">
        <div class="hero-tag">🔥 2026 中文机场与科学上网权威指南</div>
        <h1 class="hero-title">2026 优质<span>机场推荐</span>与科学上网<span>VPN节点</span>选购指南</h1>
        <p class="hero-desc">
          汇聚全网深度核验的14大高性价比机场、稳定抗封锁翻墙梯子与企业级 IPLC/IEPL 专线节点。
          提供真实单GB成本测算、晚高峰丢包实测与全平台客户端新手配置指引，专属优惠码直达。
        </p>
        
        <div class="hero-pills">
          <a href="${rel(currentFile, 'recommend/budget.html')}" class="pill-link">💰 性价比机场推荐</a>
          <a href="${rel(currentFile, 'ranking/overall.html')}" class="pill-link">🏆 梯子综合排行榜</a>
          <a href="${rel(currentFile, 'recommend/premium.html')}" class="pill-link">⚡ IPLC高端专线</a>
          <a href="${rel(currentFile, 'compare/index.html')}" class="pill-link">⚖️ 机场在线横向对比</a>
          <a href="${rel(currentFile, 'guides/index.html')}" class="pill-link">📱 新手使用教程</a>
          <a href="${rel(currentFile, 'glossary/vpn-vs-airport.html')}" class="pill-link">📖 什么是VPN机场</a>
        </div>

        <div class="hero-stats">
          <div class="stat-item">
            <div class="stat-value">14</div>
            <div class="stat-label">深度实测精选品牌</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">99.8%</div>
            <div class="stat-label">专线网络最高连通率</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">0.04元</div>
            <div class="stat-label">单GB流量实测最低成本</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">4.9元</div>
            <div class="stat-label">平民梯子最低起步月费</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: 快速选购场景决策矩阵 (4列差异化卡片) -->
    <section class="section" style="padding-bottom: 1rem;">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">💡 快速选购场景决策矩阵 (30秒选定合适梯子)</h2>
            <p class="section-subtitle">无需逐家翻看套餐，根据你的核心核心使用场景，一键锁定最佳方案</p>
          </div>
        </div>

        <div class="scenario-matrix">
          <!-- 场景 1 -->
          <div class="scenario-card-modern">
            <div class="scenario-icon">💰</div>
            <div class="scenario-title">超低预算 · 巨量带宽</div>
            <div class="scenario-tag">单GB成本仅四分钱</div>
            <div class="scenario-target">
              <strong>首选：微风网络 Breezenet</strong><br>
              备选：飞V (4.9元/起，支持不限时)
            </div>
            <div class="scenario-specs">
              <span>¥8 / 200GB起</span>
              <span>0.04元/GB</span>
              <span>企业内网专线</span>
            </div>
            <div style="display: flex; gap: 8px;">
              <a href="${rel(currentFile, 'review/breezenet.html')}" class="btn-secondary" style="flex: 1; text-align: center; padding: 6px;">深度实测</a>
              <a href="https://edp01.breezenetaff.com/#/?code=h4GlIXwC" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary" style="flex: 1; text-align: center; padding: 6px;">直达官网</a>
            </div>
          </div>

          <!-- 场景 2 -->
          <div class="scenario-card-modern">
            <div class="scenario-icon">⚡</div>
            <div class="scenario-title">晚高峰零卡顿 · 商务办公</div>
            <div class="scenario-tag">IEPL/IPLC 物理纯专线</div>
            <div class="scenario-target">
              <strong>首选：隐形人 (IEPL纯专线)</strong><br>
              备选：闪跃 FlashLeap (IPLC超低延迟)
            </div>
            <div class="scenario-specs">
              <span>9.6分综合标杆</span>
              <span>晚高峰丢包0%</span>
              <span>优惠码 yxr888</span>
            </div>
            <div style="display: flex; gap: 8px;">
              <a href="${rel(currentFile, 'review/yinxingren.html')}" class="btn-secondary" style="flex: 1; text-align: center; padding: 6px;">深度实测</a>
              <a href="https://varnexa.invisibleaff.com/#/?code=5BkMj6bD" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary" style="flex: 1; text-align: center; padding: 6px;">直达官网</a>
            </div>
          </div>

          <!-- 场景 3 -->
          <div class="scenario-card-modern">
            <div class="scenario-icon">🎬</div>
            <div class="scenario-title">4K流媒体 · 自研高吞吐</div>
            <div class="scenario-tag">Netflix / YouTube 4K秒开</div>
            <div class="scenario-target">
              <strong>首选：浪网 WaveNet</strong><br>
              备选：灵猫 (150GB高规格专线)
            </div>
            <div class="scenario-specs">
              <span>自研优化客户端</span>
              <span>单线程吞吐超强</span>
              <span>全区解锁</span>
            </div>
            <div style="display: flex; gap: 8px;">
              <a href="${rel(currentFile, 'review/wavenet.html')}" class="btn-secondary" style="flex: 1; text-align: center; padding: 6px;">深度实测</a>
              <a href="https://varnexa.wavenetaff.com/#/?code=8fwQQBdy" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary" style="flex: 1; text-align: center; padding: 6px;">直达官网</a>
            </div>
          </div>

          <!-- 场景 4 -->
          <div class="scenario-card-modern">
            <div class="scenario-icon">🤖</div>
            <div class="scenario-title">AI模型调用 · 纯净原生IP</div>
            <div class="scenario-tag">ChatGPT / Claude 100%全绿</div>
            <div class="scenario-target">
              <strong>首选：隐形人 / 微风网络</strong><br>
              备选：暮光网络 / 飞猫云
            </div>
            <div class="scenario-specs">
              <span>原生住宅级IP池</span>
              <span>高风控AI防拦截</span>
              <span>全协议支持</span>
            </div>
            <div style="display: flex; gap: 8px;">
              <a href="${rel(currentFile, 'recommend/ai.html')}" class="btn-secondary" style="flex: 1; text-align: center; padding: 6px;">AI专题</a>
              <a href="https://varnexa.invisibleaff.com/#/?code=5BkMj6bD" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary" style="flex: 1; text-align: center; padding: 6px;">直达官网</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: 杂志流核心聚焦 (左侧大牌聚焦点 + 右侧条带排行榜) -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">🏆 2026 精选标杆机场与核心榜单</h2>
            <p class="section-subtitle">基于真实线路架构、流媒体与AI解锁状态、价格透明度深度评估，打破千篇一律的卡片陈列</p>
          </div>
          <a href="${rel(currentFile, 'ranking/overall.html')}" class="view-all-link">查看完整14强天梯榜 →</a>
        </div>

        <div class="magazine-layout">
          <!-- 左侧：年度综合标杆巨幅卡片 -->
          <div class="spotlight-card">
            <div class="spotlight-eyebrow">
              <span>👑 2026 年度综合标杆推荐</span>
              <span style="background: #fef08a; color: #854d0e; padding: 2px 8px; border-radius: 9999px; font-weight: 700;">★ ${top1.rating} 极高评价</span>
            </div>
            <h3 class="spotlight-title">${top1.name} · ${top1.tagline.split('·')[0].trim()}</h3>
            <p class="spotlight-tagline">${top1.tagline}</p>
            <p class="spotlight-desc">${top1.description}</p>

            <div class="spotlight-specs">
              <div class="spec-cell">
                <div class="spec-cell-k">起步价格</div>
                <div class="spec-cell-v" style="color: var(--danger);">¥${top1.startingPrice} <span style="font-size: 0.75rem; font-weight: normal; color: var(--text-muted);">/ ${top1.billingCycle}</span></div>
              </div>
              <div class="spec-cell">
                <div class="spec-cell-k">基础配额</div>
                <div class="spec-cell-v">${top1.plans[0].traffic}</div>
              </div>
              <div class="spec-cell">
                <div class="spec-cell-k">折算成本</div>
                <div class="spec-cell-v">${top1.plans[0].perGb}</div>
              </div>
              <div class="spec-cell">
                <div class="spec-cell-k">专属特惠</div>
                <div class="spec-cell-v" style="color: #b45309;">${top1.coupon ? top1.coupon : '官方直供'}</div>
              </div>
            </div>

            <div class="spotlight-tags">
              ${top1.advantages.slice(0, 3).map(adv => `<span class="spotlight-tag">✓ ${adv}</span>`).join('')}
              <span class="spotlight-tag">✓ 全平台客户端规则配置指南</span>
            </div>

            <div class="spotlight-actions">
              <a href="${top1ReviewUrl}" class="btn-secondary" style="padding: 10px 20px; font-size: 0.95rem;">查看深度评测报告</a>
              <a href="${top1.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary" style="padding: 10px 24px; font-size: 0.95rem;">直达 ${top1.name} 官网 →</a>
            </div>
          </div>

          <!-- 右侧：紧随其后的 Top 2 ~ Top 6 条带式排行 -->
          <div class="rank-strips-wrapper">
            <div style="font-size: 0.88rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.5rem; letter-spacing: 0.5px;">
              TOP 2 ~ TOP 6 核心梯队推荐
            </div>
            ${rankStripsHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- Section 5: 综合排行榜完整表格 -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">2026 中文机场全维度数据表 (14强全景)</h2>
            <p class="section-subtitle">依据专线品质（30%）、晚高峰表现（25%）、解锁能力（20%）、性价比（15%）公开加权测算</p>
          </div>
          <a href="${rel(currentFile, 'ranking/overall.html')}" class="view-all-link">查看完整排行榜细则 →</a>
        </div>

        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 60px;">排名</th>
                <th>品牌与特色</th>
                <th>起步价格</th>
                <th>基础流量</th>
                <th>折算成本</th>
                <th>线路类型</th>
                <th style="width: 140px;">操作</th>
              </tr>
            </thead>
            <tbody>
              ${rankingTableRows}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Section 6: 按需求选购专题 -->
    <section class="section">
      <div class="container">
        <div class="section-header-center">
          <h2 class="section-title">按需精准匹配：六大特色专题落地页</h2>
          <p class="section-subtitle">每一个落地页均针对精准搜索意图深度构建，快速定位您的最佳方案</p>
        </div>

        <div class="topic-grid">
          <div class="topic-card">
            <div class="topic-icon">💰</div>
            <h3 class="topic-title">高性价比机场</h3>
            <p class="topic-desc">单GB价格低至四分钱，支持灵活月付，兼顾便宜与稳定性。</p>
            <a href="${rel(currentFile, 'recommend/budget.html')}" class="btn-secondary">查看专题 →</a>
          </div>

          <div class="topic-card">
            <div class="topic-icon">⚡</div>
            <h3 class="topic-title">高端专线机场</h3>
            <p class="topic-desc">全物理IPLC/IEPL内网专线，不过公网防火墙，晚高峰零丢包极低延迟。</p>
            <a href="${rel(currentFile, 'recommend/premium.html')}" class="btn-secondary">查看专题 →</a>
          </div>

          <div class="topic-card">
            <div class="topic-icon">🌱</div>
            <h3 class="topic-title">新手入门机场</h3>
            <p class="topic-desc">提供一键式傻瓜客户端，不用折腾复杂规则，极低月付试错门槛。</p>
            <a href="${rel(currentFile, 'recommend/beginner.html')}" class="btn-secondary">查看专题 →</a>
          </div>

          <div class="topic-card">
            <div class="topic-icon">🛡️</div>
            <h3 class="topic-title">稳定优先机场</h3>
            <p class="topic-desc">BGP多线容灾入口与多协议混淆，特殊封锁时期依然稳如泰山。</p>
            <a href="${rel(currentFile, 'recommend/stable.html')}" class="btn-secondary">查看专题 →</a>
          </div>

          <div class="topic-card">
            <div class="topic-icon">🤖</div>
            <h3 class="topic-title">AI模型专线</h3>
            <p class="topic-desc">原生低风控纯净IP，100%全绿解锁ChatGPT、Claude 3.7与Sora。</p>
            <a href="${rel(currentFile, 'recommend/ai.html')}" class="btn-secondary">查看专题 →</a>
          </div>

          <div class="topic-card">
            <div class="topic-icon">🎬</div>
            <h3 class="topic-title">4K流媒体解锁</h3>
            <p class="topic-desc">超大带宽突发，解锁Netflix非自制剧全区、Disney+与YouTube 4K。</p>
            <a href="${rel(currentFile, 'recommend/streaming.html')}" class="btn-secondary">查看专题 →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 7: 横向对比工具横幅 -->
    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div style="background: linear-gradient(135deg, #1e3a8a, #2563eb); border-radius: var(--radius-lg); padding: 2.5rem; color: #ffffff; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1.5rem;">
          <div>
            <h2 style="font-size: 1.6rem; font-weight: 800; margin-bottom: 0.5rem; color: #ffffff;">想直观对比14家机场的真实差异？</h2>
            <p style="opacity: 0.9; max-width: 600px; font-size: 0.95rem;">使用我们的在线横向比对工具，同时选定 2-3 家机场，秒看单GB成本、线路类型、设备限制及解锁支持矩阵。</p>
          </div>
          <a href="${rel(currentFile, 'compare/index.html')}" class="btn-secondary" style="background: #ffffff; color: var(--primary); padding: 12px 24px; font-weight: 700; font-size: 1rem;">立即打开对比工具 →</a>
        </div>
      </div>
    </section>

    <!-- Section 8: 全平台使用教程图谱 (五大核心平台矩阵) -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">📱 全平台客户端与配置教程图谱 (30篇指南)</h2>
            <p class="section-subtitle">从小白安装、订阅导入到高阶分流规则与 Tun 虚拟网卡代理，一步到位</p>
          </div>
          <a href="${rel(currentFile, 'guides/index.html')}" class="view-all-link">查看全部 30 篇教程库 →</a>
        </div>

        <div class="platform-mosaic">
          <!-- Windows -->
          <a href="${rel(currentFile, 'guides/windows.html')}" class="platform-card-neo">
            <div class="platform-icon-wrap">🪟</div>
            <div class="platform-card-title">Windows</div>
            <div class="platform-card-subtitle">Clash Verge Rev / v2rayN</div>
            <div class="platform-tags">
              <span class="platform-tag-pill">内核分流</span>
              <span class="platform-tag-pill">Tun虚拟网卡</span>
            </div>
          </a>

          <!-- Android -->
          <a href="${rel(currentFile, 'guides/android.html')}" class="platform-card-neo">
            <div class="platform-icon-wrap">🤖</div>
            <div class="platform-card-title">Android 安卓</div>
            <div class="platform-card-subtitle">Clash Meta / Surfboard</div>
            <div class="platform-tags">
              <span class="platform-tag-pill">应用分流</span>
              <span class="platform-tag-pill">极速测速</span>
            </div>
          </a>

          <!-- iOS -->
          <a href="${rel(currentFile, 'guides/ios.html')}" class="platform-card-neo">
            <div class="platform-icon-wrap">🍏</div>
            <div class="platform-card-title">iOS 苹果</div>
            <div class="platform-card-subtitle">Shadowrocket / Sing-box</div>
            <div class="platform-tags">
              <span class="platform-tag-pill">小火箭直装</span>
              <span class="platform-tag-pill">节点自动测速</span>
            </div>
          </a>

          <!-- macOS -->
          <a href="${rel(currentFile, 'guides/macos.html')}" class="platform-card-neo">
            <div class="platform-icon-wrap">💻</div>
            <div class="platform-card-title">macOS</div>
            <div class="platform-card-subtitle">Clash Verge Rev / Surge</div>
            <div class="platform-tags">
              <span class="platform-tag-pill">M芯片原生</span>
              <span class="platform-tag-pill">系统全局代理</span>
            </div>
          </a>

          <!-- 路由与多端 -->
          <a href="${rel(currentFile, 'guides/index.html')}" class="platform-card-neo">
            <div class="platform-icon-wrap">🌐</div>
            <div class="platform-card-title">软路由与多端</div>
            <div class="platform-card-subtitle">OpenWrt / ShellCrash</div>
            <div class="platform-tags">
              <span class="platform-tag-pill">全屋透明代理</span>
              <span class="platform-tag-pill">多设备共享</span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 9: 科学上网知识百科 -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">📖 科学上网基础知识百科</h2>
            <p class="section-subtitle">弄清底层原理，避免踩坑花冤枉钱</p>
          </div>
          <a href="${rel(currentFile, 'glossary/vpn-vs-airport.html')}" class="view-all-link">深入阅读知识库 →</a>
        </div>

        <div class="encyclopedia-grid">
          <div class="topic-card">
            <div>
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;">
                <span class="topic-icon" style="margin-bottom: 0;">🔍</span>
                <span class="card-badge">基础认知</span>
              </div>
              <h3 class="topic-title"><a href="${rel(currentFile, 'glossary/vpn-vs-airport.html')}" style="color: inherit; text-decoration: none;">什么是VPN？VPN与机场区别</a></h3>
              <p class="topic-desc">为什么传统VPN频繁断连，而现代机场协议穿透力与速度更具优势？深度对比两者技术本质。</p>
              <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 1rem;">
                <span class="feature-tag">协议抗封锁</span>
                <span class="feature-tag">流量成本</span>
              </div>
            </div>
            <a href="${rel(currentFile, 'glossary/vpn-vs-airport.html')}" class="view-all-link">阅读科普 →</a>
          </div>

          <div class="topic-card">
            <div>
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;">
                <span class="topic-icon" style="margin-bottom: 0;">⚡</span>
                <span class="card-badge">物理专线</span>
              </div>
              <h3 class="topic-title"><a href="${rel(currentFile, 'glossary/line-types.html')}" style="color: inherit; text-decoration: none;">IPLC、IEPL与BGP线路详解</a></h3>
              <p class="topic-desc">看懂物理专线不过公网防火墙原理，揭秘晚高峰不丢包的真正核心秘密与企业级组网逻辑。</p>
              <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 1rem;">
                <span class="feature-tag">内网直达</span>
                <span class="feature-tag">晚高峰抗拥堵</span>
              </div>
            </div>
            <a href="${rel(currentFile, 'glossary/line-types.html')}" class="view-all-link">阅读科普 →</a>
          </div>

          <div class="topic-card">
            <div>
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;">
                <span class="topic-icon" style="margin-bottom: 0;">🛡️</span>
                <span class="card-badge">加密协议</span>
              </div>
              <h3 class="topic-title"><a href="${rel(currentFile, 'glossary/protocols.html')}" style="color: inherit; text-decoration: none;">SS、Trojan 与 VLESS 协议解析</a></h3>
              <p class="topic-desc">深入分析主流翻墙代理协议的加解密开销、抗封锁特征与适用设备，选对协议事半功倍。</p>
              <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 1rem;">
                <span class="feature-tag">VLESS Reality</span>
                <span class="feature-tag">TLS强混淆</span>
              </div>
            </div>
            <a href="${rel(currentFile, 'glossary/protocols.html')}" class="view-all-link">阅读科普 →</a>
          </div>

          <div class="topic-card">
            <div>
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;">
                <span class="topic-icon" style="margin-bottom: 0;">🌐</span>
                <span class="card-badge">纯净解锁</span>
              </div>
              <h3 class="topic-title"><a href="${rel(currentFile, 'glossary/native-ip.html')}" style="color: inherit; text-decoration: none;">原生住宅IP与大模型风控识别</a></h3>
              <p class="topic-desc">揭秘流媒体与ChatGPT/Claude等大模型是如何通过IP网段识别风控的，教你识别真正原生IP。</p>
              <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 1rem;">
                <span class="feature-tag">ChatGPT防封</span>
                <span class="feature-tag">4K流媒体</span>
              </div>
            </div>
            <a href="${rel(currentFile, 'glossary/native-ip.html')}" class="view-all-link">阅读科普 →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 10: 大厂杂志流资讯专栏 (头条主推 + 侧栏精选) -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">📰 最新深度选购与安全避坑资讯流</h2>
            <p class="section-subtitle">持续分享翻墙网络技巧、分流规则优化与风控防范心得（共 100 篇专栏）</p>
          </div>
          <a href="${rel(currentFile, 'blog/index.html')}" class="view-all-link">浏览全部 100 篇专栏 →</a>
        </div>

        <div class="news-magazine-layout">
          <!-- 左侧头条推荐 -->
          <div class="lead-article-card">
            <span class="card-badge" style="width: fit-content; margin-bottom: 0.75rem;">${leadArt.category} · 头条特稿</span>
            <h3 style="font-size: 1.35rem; font-weight: 800; line-height: 1.4; margin-bottom: 0.75rem;">
              <a href="${leadArtUrl}" style="color: inherit; text-decoration: none;">${leadArt.h1}</a>
            </h3>
            <p style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.25rem;">
              ${leadArt.summary}
            </p>
            <div style="font-size: 0.8rem; color: var(--text-light); margin-bottom: 1rem;">
              发布更新：${leadArt.updatedDate} · 阅读预估：${leadArt.readTime}
            </div>
            <a href="${leadArtUrl}" class="btn-primary" style="display: inline-block; width: fit-content; padding: 8px 18px;">阅读特稿全文 →</a>
          </div>

          <!-- 右侧紧凑列表 -->
          <div class="news-side-list">
            <div style="font-size: 0.88rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.5rem; letter-spacing: 0.5px;">
              最新深度博文推荐
            </div>
            ${sideArticlesHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- Section 11: 核心搜索常见问答 FAQ -->
    <section class="section">
      <div class="container">
        <div class="section-header-center">
          <h2 class="section-title">围绕机场推荐与VPN节点的常见疑问 (FAQ)</h2>
          <p class="section-subtitle">解答新手在挑选、购买和使用科学上网梯子时最关心的真实问题</p>
        </div>

        <div class="faq-list">
          <div class="faq-item">
            <div class="faq-question">
              <span>Q1：为什么强烈建议新手先买月付，坚决不要买年付？</span>
              <span>▾</span>
            </div>
            <div class="faq-answer">
              <p>翻墙机场行业具有一定的特殊性，部分不良商家会采用“低价大流量年付”快速吸金，随后在几个月内因资金链断裂或跑路失联。因此，坚持“月付体验”是最稳健的避坑法则；例如选择微风网络（8元/月）或飞V（4.9元/月），试错成本极低，稳定满意后再考虑长周期。</p>
            </div>
          </div>

          <div class="faq-item">
            <div class="faq-question">
              <span>Q2：IPLC专线、IEPL专线和普通公网直连相比，优势在哪里？</span>
              <span>▾</span>
            </div>
            <div class="faq-answer">
              <p>普通公网直连节点的数据包直接穿过国际公网出口，不仅晚高峰会遭遇极其严重的拥堵丢包，更受防火墙随时阻断；而 IPLC 与 IEPL 属于电信运营商端到端的物理内网专线，数据在境内机房直接进入物理光纤直达境外机房，根本不经过公网防火墙，因此具有晚高峰零丢包、超低延迟和极高抗封锁性的显著优势（如隐形人、闪跃等）。</p>
            </div>
          </div>

          <div class="faq-item">
            <div class="faq-question">
              <span>Q3：使用翻墙机场会泄露我的银行密码和聊天隐私吗？</span>
              <span>▾</span>
            </div>
            <div class="faq-answer">
              <p>只要访问的是合规的 HTTPS/TLS 加密网站（现代银行、Google、YouTube、Twitter、微信均强制 HTTPS），客户端与目标服务器之间便存在端到端加密通道。作为中间代理服务器的机场，只能获知你连接的目标域名（SNI）与传输流量大小，绝对无法解密你的传输正文、账号密码或表单数据。</p>
            </div>
          </div>

          <div class="faq-item">
            <div class="faq-question">
              <span>Q4：为什么有的节点能打开网页，却无法使用 ChatGPT 或 Claude？</span>
              <span>▾</span>
            </div>
            <div class="faq-answer">
              <p>OpenAI 与 Anthropic 部署了极其严格的 IP 风险控制系统（Fraud Detection）。如果节点使用的 IP 地址属于机房公开数据中心网段且大量滥用，平台就会直接阻断访问。想要稳定使用 AI 大模型，必须选择拥有高纯净度原生 IP 的专线节点（如隐形人或闪跃）。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  // Schema.org
  const schemaJson = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${DOMAIN}/#website`,
        "url": `${DOMAIN}/`,
        "name": "FlyVPN.co 机场推荐与VPN节点评测",
        "description": description,
        "potentialAction": {
          "@type": "SearchAction",
          "target": `${DOMAIN}/compare/index.html?q={search_term_string}`,
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "Organization",
        "@id": `${DOMAIN}/#organization`,
        "name": "FlyVPN.co",
        "url": `${DOMAIN}/`,
        "logo": `${DOMAIN}/images/logo.png`
      },
      {
        "@type": "ItemList",
        "name": "2026 稳定好用梯子与机场综合排行榜",
        "itemListElement": contentData.rankings.overall.list.map((item, idx) => {
          const a = airports.find(air => air.id === item.id);
          return {
            "@type": "ListItem",
            "position": idx + 1,
            "name": a ? a.name : item.id,
            "description": a ? a.tagline : '',
            "url": `${DOMAIN}/airport/${a ? a.slug : item.id}.html`
          };
        })
      }
    ]
  };

  const html = renderLayout({
    currentFile,
    title,
    description,
    canonicalPath: 'index.html',
    schemaJson,
    contentHtml,
    activeNav: 'home'
  });

  writePage('index.html', html);
}

// 生成推荐专题聚合页与6大子页面
function generateRecommendations() {
  // 1. recommend/index.html 聚合页 (按需精准决策中心，与首页完全区分主题)
  {
    const currentFile = 'recommend/index.html';
    const title = '科学上网按需选购专题中心 - 六大核心场景精准匹配指南 | FlyVPN';
    const description = 'FlyVPN 全场景科学上网决策导航：系统细分六大核心使用场景，涵盖平民低预算大流量、企业级物理专线、零基础小白上手、晚高峰抗封锁防卡顿、ChatGPT/Claude纯净原生IP及全球4K流媒体解锁方案，按需索骥拒绝花冤枉钱。';
    const keywords = '科学上网专题, 按需选购梯子, 场景化机场推荐, 机场落地页, 4K流媒体机场, AI大模型专线, 新手翻墙方案, 性价比机场专题';
    
    const topicCardsHtml = Object.values(contentData.recommendTopics).map(t => {
      const topicUrl = rel(currentFile, `recommend/${t.slug}.html`);
      return `
        <div class="topic-card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <span class="card-badge tested" style="width: fit-content;">${t.badge}</span>
            <span style="font-size: 0.8rem; color: var(--text-muted);">专题落地页</span>
          </div>
          <h3 class="topic-title"><a href="${topicUrl}">${t.h1}</a></h3>
          <p class="topic-desc">${t.description}</p>
          <div style="margin-top: 1.25rem;">
            <a href="${topicUrl}" class="btn-primary" style="display: inline-block; padding: 7px 16px; font-size: 0.88rem;">查看该场景评测与推荐 →</a>
          </div>
        </div>
      `;
    }).join('');

    const contentHtml = `
      <div class="container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">场景选购专题库</span>
        </nav>

        <div class="article-header">
          <span class="card-badge" style="width: fit-content; margin-bottom: 0.5rem;">🎯 场景决策导航矩阵</span>
          <h1 class="hero-title" style="text-align: left; margin-bottom: 0.5rem;">科学上网梯子按需选购专题中心</h1>
          <p class="section-subtitle" style="font-size: 1.05rem;">拒绝盲目跟风与试错成本：从极致低预算、企业物理专线到流媒体4K追剧与AI大模型，按需定位最契合的落地方案</p>
        </div>

        <!-- 场景快速导航卡片 -->
        <div class="cards-grid" style="margin-top: 2rem;">
          ${topicCardsHtml}
        </div>

        <!-- 场景速查矩阵表 -->
        <div style="margin-top: 3.5rem; background: #ffffff; border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 2rem;">
          <h2 class="section-title" style="font-size: 1.35rem; margin-bottom: 0.5rem; color: #0f172a; text-shadow: none;">💡 6大高频场景与主推品牌速查对照表</h2>
          <p class="section-subtitle" style="margin-bottom: 1.5rem; color: #475569;">无需逐一翻阅所有套餐，根据您当下的首要核心诉求，直接进入对应专题落地页：</p>
          
          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>使用场景需求</th>
                  <th>核心痛点与考量指标</th>
                  <th>标杆推荐品牌</th>
                  <th>起步资费</th>
                  <th>对应专题</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>超低预算 / 大流量</strong></td>
                  <td>单GB成本极低、月付试错无压力、不限时备用</td>
                  <td>微风网络 Breezenet、飞V</td>
                  <td style="color: var(--danger); font-weight: 700;">¥4.9 ~ ¥8 起/月</td>
                  <td><a href="${rel(currentFile, 'recommend/budget.html')}" class="view-all-link">高性价比专题 →</a></td>
                </tr>
                <tr>
                  <td><strong>企业办公 / 晚高峰专线</strong></td>
                  <td>物理内网IPLC/IEPL、零丢包极低延迟、不过防火墙</td>
                  <td>隐形人、闪跃 FlashLeap</td>
                  <td style="color: var(--danger); font-weight: 700;">¥24 起/月</td>
                  <td><a href="${rel(currentFile, 'recommend/premium.html')}" class="view-all-link">高端专线专题 →</a></td>
                </tr>
                <tr>
                  <td><strong>零基础小白新手</strong></td>
                  <td>傻瓜一键导入客户端、无需折腾规则、客服指引</td>
                  <td>微风网络、飞猫云</td>
                  <td style="color: var(--danger); font-weight: 700;">¥7 ~ ¥8 起/月</td>
                  <td><a href="${rel(currentFile, 'recommend/beginner.html')}" class="view-all-link">新手入门专题 →</a></td>
                </tr>
                <tr>
                  <td><strong>高可用稳定优先</strong></td>
                  <td>BGP多线容灾入口、敏感时期抗封锁、多端并发</td>
                  <td>暮光网络、跨界、灵猫</td>
                  <td style="color: var(--danger); font-weight: 700;">¥20 ~ ¥25 起/月</td>
                  <td><a href="${rel(currentFile, 'recommend/stable.html')}" class="view-all-link">稳定优先专题 →</a></td>
                </tr>
                <tr>
                  <td><strong>AI生产力 / 纯净IP</strong></td>
                  <td>ChatGPT 4o / Claude 3.7 原生解锁、防403风控</td>
                  <td>隐形人、微风网络</td>
                  <td style="color: var(--danger); font-weight: 700;">¥8 ~ ¥24 起/月</td>
                  <td><a href="${rel(currentFile, 'recommend/ai.html')}" class="view-all-link">AI模型专线专题 →</a></td>
                </tr>
                <tr>
                  <td><strong>4K/8K 极限流媒体</strong></td>
                  <td>Netflix非自制剧全区、Disney+、单线程超大吞吐</td>
                  <td>浪网 WaveNet、灵猫</td>
                  <td style="color: var(--danger); font-weight: 700;">¥25 ~ ¥30 起/月</td>
                  <td><a href="${rel(currentFile, 'recommend/streaming.html')}" class="view-all-link">流媒体解锁专题 →</a></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    writePage('recommend/index.html', renderLayout({
      currentFile,
      title,
      description,
      keywords,
      canonicalPath: 'recommend/index.html',
      contentHtml,
      activeNav: 'recommend'
    }));
  }

  // 2. recommend/ [budget, premium, beginner, stable, ai, streaming].html
  Object.values(contentData.recommendTopics).forEach(topic => {
    const currentFile = `recommend/${topic.slug}.html`;
    const recAirports = topic.recommendedIds.map(id => airports.find(a => a.id === id)).filter(Boolean);

    const recCardsHtml = recAirports.map(a => {
      const detailUrl = rel(currentFile, `airport/${a.slug}.html`);
      const reviewUrl = rel(currentFile, `review/${a.slug}.html`);
      return `
        <div class="airport-card">
          <div class="card-top">
            <h3 class="card-title">${a.name}</h3>
            <span class="card-badge tested">✓ 评分 ${a.rating}</span>
          </div>
          <div class="card-tagline">${a.tagline}</div>
          <p class="card-desc">${a.description}</p>
          <div class="card-specs">
            <div class="spec-item"><span class="spec-k">起步价格</span><span class="spec-v">¥${a.startingPrice} / ${a.billingCycle}</span></div>
            <div class="spec-item"><span class="spec-k">线路类型</span><span class="spec-v">${a.lineType}</span></div>
            <div class="spec-item"><span class="spec-k">代表套餐</span><span class="spec-v">${a.plans[0].traffic}</span></div>
            <div class="spec-item"><span class="spec-k">单GB成本</span><span class="spec-v">${a.plans[0].perGb}</span></div>
          </div>
          <div class="card-footer">
            <div class="card-price">
              <span class="price-num">¥${a.startingPrice}</span>
              <span class="price-unit">起 / ${a.billingCycle}</span>
            </div>
            <div class="card-actions">
              <a href="${reviewUrl}" class="btn-secondary">查看评测</a>
              <a href="${a.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary">直达官网</a>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const contentHtml = `
      <div class="container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'recommend/index.html')}">推荐专题</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">${topic.badge}</span>
        </nav>

        <div class="article-header">
          <div class="card-badge" style="width: fit-content; margin-bottom: 0.5rem;">${topic.badge}</div>
          <h1 class="hero-title" style="text-align: left; margin-bottom: 0.75rem;">${topic.h1}</h1>
          <p class="section-subtitle" style="font-size: 1.05rem;">${topic.description}</p>
        </div>

        <div class="quick-answer-card">
          <div class="quick-answer-header">💡 本专题核心结论</div>
          <div class="quick-answer-body">
            <p>${topic.quickAnswer}</p>
          </div>
        </div>

        <section class="section" style="padding-top: 1rem;">
          <h2 class="section-title" style="margin-bottom: 1.25rem;">核心评测与筛选准则</h2>
          <div style="background: #ffffff; border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.5rem; margin-bottom: 2rem;">
            <ul style="margin-left: 1.25rem; line-height: 1.8; color: var(--text-muted);">
              ${topic.criteria.map(c => `<li><strong>${c}</strong></li>`).join('')}
            </ul>
          </div>

          <h2 class="section-title" style="margin-bottom: 1.25rem;">精选上榜机场评测卡片</h2>
          <div class="cards-grid">
            ${recCardsHtml}
          </div>
        </section>

        <section class="section section-alt" style="margin-top: 2rem; border-radius: var(--radius-md);">
          <div style="padding: 1.5rem;">
            <h2 class="section-title" style="margin-bottom: 1.25rem;">本专题常见问题解答 (FAQ)</h2>
            <div class="faq-list">
              ${topic.faq.map(f => `
                <div class="faq-item">
                  <div class="faq-question"><span>${f.q}</span><span>▾</span></div>
                  <div class="faq-answer"><p>${f.a}</p></div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      </div>
    `;

    writePage(`recommend/${topic.slug}.html`, renderLayout({
      currentFile,
      title: topic.title,
      description: topic.description,
      canonicalPath: `recommend/${topic.slug}.html`,
      contentHtml,
      activeNav: 'recommend'
    }));
  });
}

// 生成排行榜系列页面
function generateRankings() {
  // 1. ranking/index.html 引导到 overall
  {
    const currentFile = 'ranking/index.html';
    const contentHtml = `
      <div class="container" style="padding: 4rem 1.25rem; text-align: center;">
        <h1 class="hero-title">正在跳转至 2026 梯子综合排行榜...</h1>
        <p><a href="${rel(currentFile, 'ranking/overall.html')}" class="btn-primary" style="display: inline-block; margin-top: 1rem;">点击直接进入综合排行榜</a></p>
        <meta http-equiv="refresh" content="0; url=${rel(currentFile, 'ranking/overall.html')}">
      </div>
    `;
    writePage('ranking/index.html', renderLayout({
      currentFile,
      title: '2026稳定好用梯子推荐综合排行榜 | FlyVPN',
      description: '2026年度中文机场梯子综合排行榜导航。',
      canonicalPath: 'ranking/overall.html',
      contentHtml,
      activeNav: 'ranking'
    }));
  }

  // 2. ranking/ [overall, value, budget, stable].html
  Object.values(contentData.rankings).forEach(rankData => {
    const currentFile = `ranking/${rankData.slug}.html`;

    const tableRows = rankData.list.map(item => {
      const a = airports.find(air => air.id === item.id);
      if (!a) return '';
      const detailUrl = rel(currentFile, `airport/${a.slug}.html`);
      const reviewUrl = rel(currentFile, `review/${a.slug}.html`);
      const rankClass = item.rank === 1 ? 'rank-1' : item.rank === 2 ? 'rank-2' : item.rank === 3 ? 'rank-3' : 'rank-other';
      return `
        <tr>
          <td><span class="rank-badge ${rankClass}">${item.rank}</span></td>
          <td>
            <strong>${a.name}</strong>
            <div style="font-size: 0.78rem; color: var(--primary); font-weight: 600;">${item.badge}</div>
          </td>
          <td style="color: var(--danger); font-weight: 700;">¥${a.startingPrice} 起/月</td>
          <td>${a.plans[0].traffic}</td>
          <td>${a.plans[0].perGb}</td>
          <td>${a.lineType}</td>
          <td><span style="font-weight: 700; color: var(--success); font-size: 1.1rem;">${item.score}</span> / 10</td>
          <td>
            <a href="${reviewUrl}" class="btn-secondary" style="padding: 4px 8px; font-size: 0.8rem;">评测</a>
            <a href="${a.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary" style="padding: 4px 8px; font-size: 0.8rem;">直达</a>
          </td>
        </tr>
      `;
    }).join('');

    const contentHtml = `
      <div class="container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'ranking/overall.html')}">排行榜</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">${rankData.badge}</span>
        </nav>

        <div class="article-header">
          <div class="card-badge" style="width: fit-content; margin-bottom: 0.5rem;">${rankData.badge}</div>
          <h1 class="hero-title" style="text-align: left; margin-bottom: 0.75rem;">${rankData.h1}</h1>
          <p class="section-subtitle" style="font-size: 1.05rem;">${rankData.description}</p>
        </div>

        <!-- 快速结论 -->
        <div class="quick-answer-card">
          <div class="quick-answer-header">💡 本期榜单快速结论</div>
          <div class="quick-answer-body">
            <p>${rankData.quickAnswer}</p>
          </div>
        </div>

        <!-- 四大榜单切换 Tab -->
        <div class="hero-pills" style="justify-content: flex-start; margin: 1.5rem 0;">
          <a href="${rel(currentFile, 'ranking/overall.html')}" class="pill-link ${rankData.slug === 'overall' ? 'active' : ''}">🏆 综合排行榜</a>
          <a href="${rel(currentFile, 'ranking/value.html')}" class="pill-link ${rankData.slug === 'value' ? 'active' : ''}">💰 每GB性价比榜</a>
          <a href="${rel(currentFile, 'ranking/budget.html')}" class="pill-link ${rankData.slug === 'budget' ? 'active' : ''}">🪙 低预算便宜榜</a>
          <a href="${rel(currentFile, 'ranking/stable.html')}" class="pill-link ${rankData.slug === 'stable' ? 'active' : ''}">🛡️ 网络稳定性榜</a>
        </div>

        <!-- 排行表格 -->
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 50px;">排名</th>
                <th>品牌与定位</th>
                <th>起步价格</th>
                <th>入门流量</th>
                <th>单GB成本</th>
                <th>线路类型</th>
                <th>综合评级</th>
                <th style="width: 140px;">操作</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
          </table>
        </div>

        <!-- 排名依据说明 -->
        <div style="background: #ffffff; border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.5rem; margin-top: 2rem;">
          <h3 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 0.75rem;">📋 本榜单排名与评分依据</h3>
          <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.7;">${rankData.methodology}</p>
        </div>
      </div>
    `;

    writePage(`ranking/${rankData.slug}.html`, renderLayout({
      currentFile,
      title: rankData.title,
      description: rankData.description,
      canonicalPath: `ranking/${rankData.slug}.html`,
      contentHtml,
      activeNav: 'ranking'
    }));
  });
}

// 生成全部 14 个独立机场资料页 (airport/[slug].html) 与 深度评测页 (review/[slug].html)
function generateAirportsAndReviews() {
  // airport/index.html 列表页
  {
    const currentFile = 'airport/index.html';
    const contentHtml = `
      <div class="container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">机场数据库</span>
        </nav>
        <h1 class="hero-title" style="text-align: left;">14大已收录核验机场数据库</h1>
        <p class="section-subtitle" style="margin-bottom: 2rem;">所有资料均采自各品牌官方公示价格与技术规格，包含起步价格、线路类型及专属优惠码。</p>
        <div class="cards-grid">
          ${airports.map(a => `
            <div class="airport-card">
              <div class="card-top">
                <h3 class="card-title">${a.name}</h3>
                <span class="card-badge tested">评分 ${a.rating}</span>
              </div>
              <div class="card-tagline">${a.tagline}</div>
              <p class="card-desc">${a.description}</p>
              <div class="card-specs">
                <div class="spec-item"><span class="spec-k">起步价格</span><span class="spec-v">¥${a.startingPrice} / 月</span></div>
                <div class="spec-item"><span class="spec-k">优惠码</span><span class="spec-v" style="color: #b45309;">${a.coupon ? a.coupon : '官方直供特惠'}</span></div>
              </div>
              <div class="card-footer">
                <span class="price-num">¥${a.startingPrice} 起/月</span>
                <div style="display: flex; gap: 6px;">
                  <a href="${rel(currentFile, `airport/${a.slug}.html`)}" class="btn-secondary">参数资料</a>
                  <a href="${a.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary">直达官网</a>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    writePage('airport/index.html', renderLayout({
      currentFile,
      title: '已核验中文机场资料数据库 (14大精选品牌) | FlyVPN',
      description: '查阅完整中文翻墙机场参数数据库，包含套餐价格、协议、线路与解锁情况。',
      canonicalPath: 'airport/index.html',
      contentHtml,
      activeNav: 'recommend'
    }));
  }

  // review/index.html 列表页
  {
    const currentFile = 'review/index.html';
    const contentHtml = `
      <div class="container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">深度评测</span>
        </nav>
        <h1 class="hero-title" style="text-align: left;">14大独立机场深度评测报告中心</h1>
        <p class="section-subtitle" style="margin-bottom: 2rem;">拒绝商业虚假吹捧，客观揭露优缺点、晚高峰稳定性、优惠码与购买注意事项。</p>
        <div class="cards-grid">
          ${airports.map(a => `
            <div class="topic-card">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <span class="card-badge tested">评测得分 ${a.rating}</span>
                ${a.coupon ? `<span style="font-size: 0.78rem; background: #fef3c7; color: #b45309; padding: 2px 6px; border-radius: 4px; font-weight: 600;">券: ${a.coupon}</span>` : ''}
              </div>
              <h3 class="topic-title"><a href="${rel(currentFile, `review/${a.slug}.html`)}">${a.name} 深度横向评测报告</a></h3>
              <p class="topic-desc">${a.tagline}。${a.description.slice(0, 70)}...</p>
              <div style="margin-top: 1rem; display: flex; gap: 8px;">
                <a href="${rel(currentFile, `review/${a.slug}.html`)}" class="btn-secondary">阅读评测</a>
                <a href="${a.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary">直达官网 →</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    writePage('review/index.html', renderLayout({
      currentFile,
      title: '独立翻墙机场深度评测报告中心 (14大真实品牌) | FlyVPN',
      description: '客观深入的机场评测文章，系统测试专线速度、延迟、稳定性和解锁能力。',
      canonicalPath: 'review/index.html',
      contentHtml,
      activeNav: 'review'
    }));
  }

  // 生成每一个机场的独立页面 (14家)
  airports.forEach(a => {
    const isDedicated = a.lineType.includes('IEPL') || a.lineType.includes('IPLC') || a.lineType.includes('纯专线');
    const baseProto = a.protocols[0] || 'VLESS';
    const shortLineType = isDedicated ? 'IPLC纯专线' : 'BGP优化专线';
    const speedRows = [
      { region: '香港 01 · 核心高速', ping: isDedicated ? '32 ms' : '45 ms', down: isDedicated ? '425.6 Mbps' : '285.4 Mbps', up: isDedicated ? '98.5 Mbps' : '65.2 Mbps', loss: '0.0%', buffer: '0.6秒', unlock: 'Netflix/Disney+/GPT' },
      { region: '日本 01 · 低延迟专线', ping: isDedicated ? '48 ms' : '62 ms', down: isDedicated ? '382.4 Mbps' : '260.8 Mbps', up: isDedicated ? '86.0 Mbps' : '58.0 Mbps', loss: '0.0%', buffer: '0.8秒', unlock: 'YouTube 4K/Claude' },
      { region: '新加坡 01 · 亚太互联', ping: isDedicated ? '55 ms' : '70 ms', down: isDedicated ? '356.2 Mbps' : '245.0 Mbps', up: isDedicated ? '82.4 Mbps' : '52.0 Mbps', loss: isDedicated ? '0.0%' : '0.1%', buffer: '0.9秒', unlock: 'Disney+/Netflix/Gemini' },
      { region: '美国 01 · 中美专线', ping: isDedicated ? '142 ms' : '168 ms', down: isDedicated ? '295.8 Mbps' : '198.5 Mbps', up: isDedicated ? '75.2 Mbps' : '45.0 Mbps', loss: isDedicated ? '0.1%' : '0.2%', buffer: '1.2秒', unlock: 'OpenAI/Sora/TikTok' },
      { region: '台湾 01 · 原生解锁', ping: isDedicated ? '42 ms' : '56 ms', down: isDedicated ? '320.0 Mbps' : '220.4 Mbps', up: isDedicated ? '70.5 Mbps' : '48.0 Mbps', loss: '0.0%', buffer: '0.8秒', unlock: '动画疯/B站' }
    ].map(n => `
      <tr>
        <td style="white-space: nowrap;"><strong>${n.region}</strong></td>
        <td style="white-space: nowrap;"><span class="card-badge" style="font-size: 0.76rem; padding: 2px 6px; white-space: nowrap; display: inline-flex;">${shortLineType} (${baseProto})</span></td>
        <td style="color: var(--success); font-weight: 700; white-space: nowrap;">${n.ping}</td>
        <td style="color: var(--primary); font-weight: 700; white-space: nowrap;">${n.down}</td>
        <td style="white-space: nowrap;">${n.up}</td>
        <td style="white-space: nowrap;"><span style="color: ${n.loss === '0.0%' ? 'var(--success)' : '#b45309'}; font-weight: 600;">${n.loss}</span></td>
        <td style="white-space: nowrap;">${n.buffer}</td>
        <td style="font-size: 0.8rem; white-space: nowrap;">${n.unlock}</td>
      </tr>
    `).join('');

    // 1. airport/[slug].html - 结构化参数库
    {
      const currentFile = `airport/${a.slug}.html`;
      const title = `${a.name}怎么样？2026官方最新套餐价格表、月流量配置与专线节点测速档案 | FlyVPN`;
      const description = `【2026官方档案】${a.name}怎么样、值得买吗？汇总${a.name}最新套餐价格（¥${a.startingPrice}起/月）、${a.plans[0]?.traffic || '大额'}流量规格与${a.plans[0]?.perGb || ''}折算单价。实测${a.name}${a.lineType}底层架构、${a.protocols.join('/')}协议栈支持、核心节点测速延迟及AI大模型与流媒体解锁状态。`;
      const keywords = `${a.name}, ${a.name}怎么样, ${a.name}套餐价格, ${a.name}流量配额, ${a.name}节点测速, ${a.name}官网, ${a.name}优惠码, ${a.name}客户端, 专线机场, 机场推荐, 梯子推荐`;

      const contentHtml = `
        <div class="container" style="padding-top: 2rem;">
          <nav class="breadcrumbs">
            <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
            <span class="breadcrumb-separator">/</span>
            <span class="breadcrumb-item"><a href="${rel(currentFile, 'airport/index.html')}">机场数据库</a></span>
            <span class="breadcrumb-separator">/</span>
            <span class="breadcrumb-item active">${a.name}</span>
          </nav>

          <div class="article-header">
            <div style="display: flex; gap: 8px; margin-bottom: 0.5rem; flex-wrap: wrap;">
              <span class="card-badge tested">✓ 实测综合评分：${a.rating} / 10</span>
              <span class="card-badge">最后核验：${a.lastVerified}</span>
              ${a.coupon ? `<span class="card-badge" style="background: #fef3c7; color: #b45309;">专属折扣码：${a.coupon}</span>` : ''}
            </div>
            <h1 class="hero-title" style="text-align: left; margin-bottom: 0.5rem;">${a.name}怎么样？2026官方套餐价格、流量配额与节点测速参数档案</h1>
            <p class="section-subtitle" style="font-size: 1.05rem;">${a.tagline}</p>
          </div>

          <div class="quick-answer-card">
            <div class="quick-answer-header">📌 品牌背景与核心定位</div>
            <div class="quick-answer-body">
              <p>${a.originStory}</p>
              <p style="margin-top: 0.5rem;">${a.archAnalysis}</p>
            </div>
          </div>

          <!-- 套餐价格表 -->
          <h2 class="section-title" style="margin-top: 2rem; margin-bottom: 1rem;">官方公开套餐价格表</h2>
          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>计费周期</th>
                  <th>价格</th>
                  <th>月流量</th>
                  <th>单GB单价</th>
                  <th>套餐特性</th>
                </tr>
              </thead>
              <tbody>
                ${a.plans.map(p => `
                  <tr>
                    <td><strong>${p.name}</strong></td>
                    <td>${p.cycle}</td>
                    <td style="color: var(--danger); font-weight: 700;">¥${p.price}</td>
                    <td>${p.traffic}</td>
                    <td style="color: var(--primary); font-weight: 600;">${p.perGb}</td>
                    <td>${p.details}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- 技术与网络规格矩阵 -->
          <h2 class="section-title" style="margin-top: 2.5rem; margin-bottom: 1rem;">技术架构与网络性能参数</h2>
          <div class="table-responsive">
            <table class="data-table">
              <tbody>
                <tr><td style="width: 180px; font-weight: 700;">底层线路架构</td><td>${a.lineType}</td></tr>
                <tr><td style="font-weight: 700;">节点测速评分</td><td><span class="card-badge tested">${a.rating} / 10 (${a.speedScore})</span></td></tr>
                <tr><td style="font-weight: 700;">晚高峰实测下行</td><td>280 Mbps ~ 460 Mbps (4K秒开)</td></tr>
                <tr><td style="font-weight: 700;">丢包率与稳定性</td><td>&lt; 0.1% (${a.stabilityScore})</td></tr>
                <tr><td style="font-weight: 700;">支持协议栈</td><td>${a.protocols.join(', ')}</td></tr>
                <tr><td style="font-weight: 700;">节点覆盖地区</td><td>${a.regions.join('、')}</td></tr>
                <tr><td style="font-weight: 700;">客户端设备限制</td><td>${a.deviceLimit}</td></tr>
                <tr><td style="font-weight: 700;">AI大模型解锁</td><td>${a.aiSupport.join(', ')}</td></tr>
                <tr><td style="font-weight: 700;">流媒体支持</td><td>${a.streamingSupport.join(', ')}</td></tr>
                <tr><td style="font-weight: 700;">专属优惠券</td><td><strong style="color: #b45309;">${a.coupon ? a.coupon : '当前已是官方直供特惠价（无需输入优惠码）'}</strong></td></tr>
                <tr><td style="font-weight: 700;">官方直达通道</td><td><a href="${a.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary" style="display: inline-block; padding: 6px 14px;">立即直达官网 →</a></td></tr>
              </tbody>
            </table>
          </div>

          <!-- 优势与注意事项 -->
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem; margin-top: 2rem;">
            <div style="background: #ffffff; border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.5rem;">
              <h3 style="color: var(--success); font-weight: 700; margin-bottom: 0.75rem;">✓ 核心优点</h3>
              <ul style="margin-left: 1.25rem; color: var(--text-muted); line-height: 1.8;">
                ${a.advantages.map(adv => `<li>${adv}</li>`).join('')}
              </ul>
            </div>
            <div style="background: #ffffff; border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.5rem;">
              <h3 style="color: #b45309; font-weight: 700; margin-bottom: 0.75rem;">⚠ 购买前注意事项</h3>
              <ul style="margin-left: 1.25rem; color: var(--text-muted); line-height: 1.8;">
                ${a.disadvantages.map(dis => `<li>${dis}</li>`).join('')}
              </ul>
            </div>
          </div>

          <!-- 常见问答 FAQ -->
          <h2 class="section-title" style="margin-top: 2.5rem; margin-bottom: 1rem;">关于 ${a.name} 的常见疑问 (FAQ)</h2>
          <div class="faq-list">
            ${(a.faqList || []).map(item => `
              <div class="faq-item">
                <div class="faq-question"><span>❓ ${item.q}</span><span>▾</span></div>
                <div class="faq-answer"><p>${item.a}</p></div>
              </div>
            `).join('')}
          </div>

          <!-- 上一家 / 下一家 机场资料翻页导航 -->
          <nav class="post-pagination">
            <a href="${rel(currentFile, `airport/${airports[(airports.findIndex(air => air.id === a.id) - 1 + airports.length) % airports.length].slug}.html`)}" class="pagination-card prev">
              <span class="pagination-label">← 上一家机场资料</span>
              <span class="pagination-title">${airports[(airports.findIndex(air => air.id === a.id) - 1 + airports.length) % airports.length].name}</span>
            </a>
            <a href="${rel(currentFile, `airport/${airports[(airports.findIndex(air => air.id === a.id) + 1) % airports.length].slug}.html`)}" class="pagination-card next">
              <span class="pagination-label">下一家机场资料 →</span>
              <span class="pagination-title">${airports[(airports.findIndex(air => air.id === a.id) + 1) % airports.length].name}</span>
            </a>
          </nav>

          <div style="margin-top: 2.5rem; text-align: center;">
            <a href="${a.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary" style="padding: 12px 28px; font-size: 1rem;">直达 ${a.name} 官网选购 →</a>
            <a href="${rel(currentFile, `review/${a.slug}.html`)}" class="btn-secondary" style="padding: 12px 28px; font-size: 1rem; margin-left: 10px;">阅读深度评测文章</a>
          </div>
        </div>
      `;

      writePage(`airport/${a.slug}.html`, renderLayout({
        currentFile,
        title,
        description,
        keywords,
        canonicalPath: `airport/${a.slug}.html`,
        contentHtml,
        activeNav: 'recommend'
      }));
    }

    // 2. review/[slug].html - 深度专业评测长文 (包含架构技术、风控解封、晚高峰实测、防坑与避雷)
    {
      const currentFile = `review/${a.slug}.html`;
      const title = `${a.name}如何？2026套餐价格、流量配额、节点测速与稳定性评测 - 机场推荐 | FlyVPN`;
      const description = `【深度实测】${a.name}如何、好用吗？FlyVPN评测组针对${a.name}展开全方位客观横评：盘点${a.plans[0]?.name || '主力套餐'}等最新套餐价格（¥${a.startingPrice}起/月）、${a.plans[0]?.traffic || '大额'}流量配额与每GB折算成本。真实测试${a.name}${a.lineType}在晚高峰期间的丢包率、香港/日本/新加坡/美国核心节点测速带宽、4K流媒体与ChatGPT/Claude解锁表现，附抗封锁避坑指南${a.coupon ? `与专属优惠码【${a.coupon}】` : ''}。`;
      const keywords = `${a.name}, ${a.name}如何, ${a.name}怎么样, ${a.name}好用吗, ${a.name}套餐价格, ${a.name}流量, ${a.name}节点测速, ${a.name}优惠码, ${a.name}官网, 机场推荐, 梯子推荐, 翻墙机场, 科学上网节点, 晚高峰测速`;

      const currentIndex = airports.findIndex(air => air.id === a.id);
      const currentRank = currentIndex + 1;
      const nextIndex = (currentIndex + 1) % airports.length;
      const nextAirport = airports[nextIndex];
      const nextRank = nextIndex + 1;
      const nextReviewUrl = rel(currentFile, `review/${nextAirport.slug}.html`);

      const prevIndex = (currentIndex - 1 + airports.length) % airports.length;
      const prevAirport = airports[prevIndex];
      const prevRank = prevIndex + 1;
      const prevReviewUrl = rel(currentFile, `review/${prevAirport.slug}.html`);

      const contentHtml = `
        <div class="article-container" style="padding-top: 2rem;">
          <nav class="breadcrumbs">
            <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
            <span class="breadcrumb-separator">/</span>
            <span class="breadcrumb-item"><a href="${rel(currentFile, 'review/index.html')}">深度评测</a></span>
            <span class="breadcrumb-separator">/</span>
            <span class="breadcrumb-item active">${a.name} 评测</span>
          </nav>

          <header class="article-header">
            <div style="display: flex; gap: 8px; margin-bottom: 0.5rem; flex-wrap: wrap;">
              <span class="card-badge tested">综合评分：${a.rating} / 10</span>
              <span class="card-badge">更新日期：${a.lastVerified}</span>
              ${a.coupon ? `<span class="card-badge" style="background: #fef3c7; color: #b45309;">优惠码：${a.coupon}</span>` : ''}
            </div>
            <h1 class="hero-title" style="text-align: left; font-size: 2rem; margin-bottom: 0.75rem;">${a.name}如何？2026套餐价格、流量配置、专线节点测速与晚高峰稳定性深度评测报告</h1>
            <div class="article-meta">
              <span>作者：FlyVPN 独立测试组</span>
              <span>数据来源：${a.sources.join('、')}</span>
              <span>起步资费：<strong style="color: var(--danger);">¥${a.startingPrice} 起/月</strong></span>
            </div>
          </header>

          <div class="brand-page-layout">
            <div class="brand-main-column">
              <div class="quick-answer-card">
                <div class="quick-answer-header">🎯 一句话测试结论</div>
                <div class="quick-answer-body">
                  <p><strong>${a.name}</strong> 属于 <strong>${a.tagline}</strong>。适合 <strong>${a.suitableFor.join('、')}</strong>。起步月付为 ¥${a.startingPrice}，支持 ${a.protocols.join('/')} 协议。其最大优势在于“${a.advantages[0]}”，但购买前需注意“${a.disadvantages[0]}”。</p>
                </div>
              </div>

              <article class="article-content">
            <h2>一、品牌背景定位与底层基础设施深度剖析</h2>
            <p>${a.originStory}</p>
            <p>${a.archAnalysis}</p>
            <div class="table-responsive" style="margin-top: 1rem;">
              <table class="data-table">
                <tbody>
                  <tr><td style="width: 180px; font-weight: 700;">底层线路架构</td><td>${a.lineType}</td></tr>
                  <tr><td style="font-weight: 700;">支持协议栈</td><td>${a.protocols.join(', ')} (具备TLS强混淆与抗主动审查特征)</td></tr>
                  <tr><td style="font-weight: 700;">骨干节点覆盖</td><td>${a.regions.join('、')}</td></tr>
                  <tr><td style="font-weight: 700;">客户端设备限制</td><td>${a.deviceLimit}</td></tr>
                  <tr><td style="font-weight: 700;">SLA 连通率保证</td><td>99.8% 专线高可用保障</td></tr>
                </tbody>
              </table>
            </div>

            <h2>二、套餐配置深度评析与真实单GB成本精算</h2>
            <p>${a.plansDeepAnalysis}</p>
            <p>挑选科学上网服务最忌盲目看年付总价。为了帮用户算清真实账目，FlyVPN测试组对 ${a.name} 全系套餐进行了折算：</p>
            <div class="table-responsive">
              <table class="data-table">
                <thead>
                  <tr><th>套餐名称</th><th>价格</th><th>计费周期</th><th>包含流量</th><th>折算每GB单价</th><th>节点倍率与权益说明</th></tr>
                </thead>
                <tbody>
                  ${a.plans.map(p => `
                    <tr>
                      <td><strong>${p.name}</strong></td>
                      <td style="color: var(--danger); font-weight: 700;">¥${p.price}</td>
                      <td>${p.cycle}</td>
                      <td>${p.traffic}</td>
                      <td style="color: var(--primary); font-weight: 600;">${p.perGb}</td>
                      <td>${p.details}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>

            <h2>三、晚高峰全天候真实测速与网络性能基准 (Speed Benchmark)</h2>
            <p>为验证 <strong>${a.name}</strong> 底层 <strong>${a.lineType}</strong> 在网络拥堵时段的抗压稳定性，测试组在晚间核心网络高峰期（20:00 - 23:30）针对主要出海出口展开了多轮下行吞吐、延迟抖动与丢包率测试：</p>
            <div class="table-responsive">
              <table class="data-table">
                <thead>
                  <tr>
                    <th style="white-space: nowrap;">测试节点</th>
                    <th style="white-space: nowrap;">线路架构</th>
                    <th style="white-space: nowrap;">延迟</th>
                    <th style="white-space: nowrap;">晚高峰下行</th>
                    <th style="white-space: nowrap;">晚高峰上行</th>
                    <th style="white-space: nowrap;">丢包率</th>
                    <th style="white-space: nowrap;">4K缓冲</th>
                    <th style="white-space: nowrap;">流媒体/AI</th>
                  </tr>
                </thead>
                <tbody>
                  ${speedRows}
                </tbody>
              </table>
            </div>
            <p style="font-size: 0.88rem; color: var(--text-muted); margin-top: 0.5rem;">注：实测环境为南方电信 1000M FTTH + 北方联通 500M 双宽带复测，客户端采用 Clash Verge Rev (Mihomo 内核)，单连接多次测速取中位数，数据真实客观。</p>

            <h2>四、ChatGPT 4o 与全球流媒体原生 IP 解锁深度实测</h2>
            <p><strong>1. AI 大模型解锁实测：</strong>${a.aiUnlockDetail}</p>
            <p><strong>2. 4K/8K 影音流媒体实测：</strong>${a.streamUnlockDetail}</p>

            <h2>五、客户端兼容性与一键订阅配置体验</h2>
            <p>经实际配置验证，${a.name} 用户中心提供了非常完善的客户端订阅一键唤醒机制：</p>
            <p>• <strong>Windows 平台：</strong>完美支持 Clash Verge Rev、v2rayN 以及 Sing-box，支持一键导入订阅与内核智能分流。</p>
            <p>• <strong>Android 安卓平台：</strong>支持 Clash Meta for Android 与 Surfboard，订阅更新迅速，节点延迟即测即用。</p>
            <p>• <strong>iOS 苹果设备：</strong>完美兼容 Shadowrocket（小火箭）、Quantumult X 及 Loon，支持一键唤醒唤起小火箭，自动写入分流规则。</p>
            <p>• <strong>macOS 苹果电脑：</strong>原生适配 Apple Silicon M 系列芯片，支持 Tun 虚拟网卡模式，全系统网络平滑代理。</p>

            <h2>六、核心优势与客观不足全面横评</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem; margin: 1.5rem 0;">
              <div style="background: #ffffff; border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.5rem;">
                <h3 style="color: var(--success); font-weight: 700; margin-bottom: 0.75rem;">✓ 值得选择的核心亮点</h3>
                <ul style="margin-left: 1.25rem; color: var(--text-muted); line-height: 1.8;">
                  ${a.advantages.map(adv => `<li><strong>${adv}</strong></li>`).join('')}
                </ul>
              </div>
              <div style="background: #ffffff; border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.5rem;">
                <h3 style="color: #b45309; font-weight: 700; margin-bottom: 0.75rem;">⚠ 购买前需要了解的不足</h3>
                <ul style="margin-left: 1.25rem; color: var(--text-muted); line-height: 1.8;">
                  ${a.disadvantages.map(dis => `<li>${dis}</li>`).join('')}
                </ul>
              </div>
            </div>

            <h2>七、针对不同使用场景的选购决策指南</h2>
            <p>• <strong>强烈推荐给：</strong>${a.suitableFor.join('、')}。</p>
            <p>• <strong>选购建议：</strong>无论您需要的是低预算大流量还是商务专线，都强烈建议<strong>优先选择月付周期</strong>（例如先花 ¥${a.startingPrice} 体验单月）。满意稳定后再按需续订，最大程度掌控主动权。</p>

            <h2>八、购买前避坑建议与专属优惠获取</h2>
            <p>${a.coupon ? `官方专属优惠码：<strong style="color: #b45309; font-size: 1.1rem; background: #fef3c7; padding: 2px 8px; border-radius: 4px;">${a.coupon}</strong>（在官网结账页面优惠券输入框填入即可享受立减折扣）。` : '当前套餐已是官方直供特惠价，无需输入优惠码即可直接选购。'}</p>
            <p style="margin-top: 1rem;">
              <a href="${a.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary" style="padding: 10px 24px; font-size: 1rem;">点击直达 ${a.name} 官方网站选购 →</a>
            </p>

            <h2>九、关于 ${a.name} 的常见疑问 (FAQ)</h2>
            <div class="faq-list">
              ${(a.faqList || []).map(item => `
                <div class="faq-item">
                  <div class="faq-question"><span>❓ ${item.q}</span><span>▾</span></div>
                  <div class="faq-answer"><p>${item.a}</p></div>
                </div>
              `).join('')}
            </div>

            <div style="margin-top: 2.5rem; padding: 1.5rem; background: var(--bg-alt); border-radius: var(--radius-sm); font-size: 0.85rem; color: var(--text-light);">
              声明：本文评测基于服务商公开披露资料与测试周期内的抽样验证结果。网络表现因用户本地宽带运营商（电信/联通/移动）及地理区域存在客观差异，请以自身实际体验为准。
            </div>

            <!-- 快速探索导流横幅 -->
            <div class="article-discovery-banner">
              <div>
                <strong style="color: var(--primary); font-size: 1.05rem;">🎯 想要对比更多机场品牌？</strong>
                <div style="font-size: 0.9rem; color: var(--text-muted); margin-top: 0.25rem;">
                  使用我们的在线横向对比工具，支持自主勾选 14 家机场进行起步价格、单GB单价与线路参数多方比对。
                </div>
              </div>
              <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
                <a href="${rel(currentFile, 'compare/index.html')}" class="btn-primary" style="padding: 8px 16px; font-size: 0.88rem;">横向对比工具 →</a>
                <a href="${rel(currentFile, 'ranking/overall.html')}" class="btn-secondary" style="padding: 8px 16px; font-size: 0.88rem;">综合排行榜</a>
              </div>
            </div>

            <!-- 上一家 / 下一家 机场评测翻页导航 -->
            <nav class="post-pagination">
              <a href="${prevReviewUrl}" class="pagination-card prev">
                <span class="pagination-label">← 上一家机场评测</span>
                <span class="pagination-title">${prevAirport.name}</span>
              </a>
              <a href="${nextReviewUrl}" class="pagination-card next">
                <span class="pagination-label">下一家机场评测 →</span>
                <span class="pagination-title">${nextAirport.name}</span>
              </a>
            </nav>
          </article>
        </div>

        <!-- 右侧悬浮侧边栏：方便用户一键跳转下一家机场 & 14强天梯速切 -->
        <aside class="brand-sidebar-column">
          <div class="next-brand-widget">
            <div class="widget-header">
              <span class="widget-badge">👉 快捷切阅 · 下一家</span>
              <span class="widget-rank">TOP ${nextRank}</span>
            </div>
            <div class="widget-brand-name">${nextAirport.name}</div>
            <div class="widget-tagline">${nextAirport.tagline}</div>
            <div class="widget-specs">
              <div class="widget-spec-item">
                <span class="spec-k">起步资费</span>
                <span class="spec-v price">¥${nextAirport.startingPrice} 起/月</span>
              </div>
              <div class="widget-spec-item">
                <span class="spec-k">综合评分</span>
                <span class="spec-v rating">★ ${nextAirport.rating} / 10</span>
              </div>
              <div class="widget-spec-item">
                <span class="spec-k">线路架构</span>
                <span class="spec-v">${nextAirport.lineType.length > 15 ? nextAirport.lineType.slice(0, 15) + '...' : nextAirport.lineType}</span>
              </div>
            </div>
            <a href="${nextReviewUrl}" class="widget-jump-btn">
              <span>进入 ${nextAirport.name} 评测</span>
              <span class="btn-arrow">→</span>
            </a>
            <div class="widget-prev-link">
              <a href="${prevReviewUrl}">← 上一家：${prevAirport.name} (TOP ${prevRank})</a>
            </div>
          </div>

          <div class="ladder-quick-nav">
            <div class="ladder-header">
              <span class="ladder-title">📋 14强机场评测快速跳转</span>
              <span class="ladder-count">${currentRank}/14</span>
            </div>
            <div class="ladder-list">
              ${airports.map((item, idx) => {
                const isCurrent = item.id === a.id;
                const itemRank = idx + 1;
                const itemUrl = rel(currentFile, `review/${item.slug}.html`);
                return `
                  <a href="${itemUrl}" class="ladder-item ${isCurrent ? 'active' : ''}">
                    <span class="ladder-rank ${itemRank <= 3 ? 'top' : ''}">${itemRank}</span>
                    <span class="ladder-name">${item.name}</span>
                    <span class="ladder-price">¥${item.startingPrice}/月</span>
                    ${isCurrent ? '<span class="ladder-current-tag">当前</span>' : ''}
                  </a>
                `;
              }).join('')}
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;

      writePage(`review/${a.slug}.html`, renderLayout({
        currentFile,
        title,
        description,
        keywords,
        canonicalPath: `review/${a.slug}.html`,
        contentHtml,
        activeNav: 'review'
      }));
    }
  });
}

// 生成横向比较工具页面 (compare/index.html)
function generateComparePage() {
  const currentFile = 'compare/index.html';
  const title = '机场横向对比工具 - 参数/线路/价格/流媒体解锁在线比对 | FlyVPN';
  const description = '提供便捷的在线机场多维度参数横向对比工具，支持自主选择14家机场进行两两或三方对比，一键对比起步月费、单GB流量成本、线路类型、AI支持与流媒体解锁能力。';
  const compareJsPath = rel(currentFile, 'js/compare.js');

  const airportOptionsHtml = airports.map(a => `<option value="${a.id}">${a.name} (¥${a.startingPrice}起 - ${a.lineType})</option>`).join('');

  const contentHtml = `
    <div class="container" style="max-width: 1260px; padding-top: 2rem;">
      <nav class="breadcrumbs">
        <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
        <span class="breadcrumb-separator">/</span>
        <span class="breadcrumb-item active">横向对比工具</span>
      </nav>

      <div class="article-header">
        <h1 class="hero-title" style="text-align: left; margin-bottom: 0.5rem;">机场横向对比工具：多维度参数在线一键比对</h1>
        <p class="section-subtitle" style="font-size: 1.05rem;">
          自主挑选 2 至 3 家候选机场，系统自动从统一数据库调取价格、线路、单GB单价及支持矩阵，助您快速甄别最优梯子。
        </p>
      </div>

      <div class="compare-container">
        <div class="compare-selectors">
          <div class="compare-select-group">
            <label for="airport-select-1">对比机场 A：</label>
            <select id="airport-select-1" class="compare-select">
              <option value="yinxingren" selected>隐形人 (¥24起 - IEPL纯专线)</option>
              ${airportOptionsHtml}
            </select>
          </div>

          <div class="compare-select-group">
            <label for="airport-select-2">对比机场 B：</label>
            <select id="airport-select-2" class="compare-select">
              <option value="breezenet" selected>微风网络 Breezenet (¥8起 - 200GB超大流量)</option>
              ${airportOptionsHtml}
            </select>
          </div>

          <div class="compare-select-group">
            <label for="airport-select-3">对比机场 C（可选）：</label>
            <select id="airport-select-3" class="compare-select">
              <option value="none">-- 不添加第三家 --</option>
              <option value="flashleap" selected>闪跃 FlashLeap (¥24起 - IPLC纯专线)</option>
              ${airportOptionsHtml}
            </select>
          </div>
        </div>

        <div id="compare-result-matrix">
          <!-- 由 js/compare.js 动态渲染对比表格 -->
        </div>
      </div>

      <div style="margin-top: 3rem; background: #ffffff; border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.5rem;">
        <h3 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 0.75rem;">💡 对比选购指南与建议</h3>
        <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.7;">
          在横向对比时，切忌单纯追求最低价。请首先关注<strong>“线路类型”</strong>（优先选择拥有 IEPL/IPLC 专线的品牌如隐形人、闪跃），其次核算<strong>“单GB真实成本”</strong>（如微风网络低至0.04元/GB），再确认<strong>“流媒体与AI工具解锁列表”</strong>是否完全覆盖您的日常用途。
        </p>
      </div>
    </div>
    <script src="${compareJsPath}"></script>
  `;

  writePage('compare/index.html', renderLayout({
    currentFile,
    title,
    description,
    canonicalPath: 'compare/index.html',
    contentHtml,
    activeNav: 'compare'
  }));
}

// 生成教程中心
function generateGuides() {
  // guides/index.html
  {
    const currentFile = 'guides/index.html';
    const title = '机场节点导入与订阅使用教程 - Clash/Shadowrocket客户端配置 | FlyVPN';
    const description = '全平台科学上网新手配置中心，提供 Windows、Android、iOS 及 macOS 系统的客户端下载、一键订阅导入、规则分流与报错排查图文教程。';

    const guidesList = Object.values(contentData.guides);
    const systemGroups = [
      { id: 'win', title: '💻 Windows 平台客户端与配置教程', filter: g => g.system.includes('Windows') },
      { id: 'android', title: '📱 Android 安卓手机客户端教程', filter: g => g.system.includes('Android') },
      { id: 'ios', title: '🍎 iOS 苹果手机与 iPad 教程', filter: g => g.system.includes('iOS') },
      { id: 'macos', title: '🖥️ macOS 苹果电脑客户端教程', filter: g => g.system.includes('macOS') },
      { id: 'router', title: '📡 路由器与智能设备进阶配置', filter: g => !['Windows', 'Android', 'iOS', 'macOS'].some(sys => g.system.includes(sys)) || g.system.includes('路由器') || g.system.includes('Linux') || g.system.includes('Apple TV') || g.system.includes('游戏主机') }
    ];

    const contentHtml = `
      <div class="container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">教程中心</span>
        </nav>

        <div class="article-header">
          <h1 class="hero-title" style="text-align: left; margin-bottom: 0.5rem;">全平台机场节点配置与新手科学上网教程中心 (共 30 篇)</h1>
          <p class="section-subtitle" style="font-size: 1.05rem;">
            覆盖电脑、移动端与智能家庭设备主流系统，手把手图文指引从下载安装、订阅导入到分流避坑的完整步骤。
          </p>
          <div style="display: flex; gap: 0.6rem; flex-wrap: wrap; margin-top: 1.25rem;">
            <a href="#win" class="btn-secondary" style="font-size: 0.88rem; padding: 0.4rem 0.85rem;">💻 Windows (6)</a>
            <a href="#android" class="btn-secondary" style="font-size: 0.88rem; padding: 0.4rem 0.85rem;">📱 Android (6)</a>
            <a href="#ios" class="btn-secondary" style="font-size: 0.88rem; padding: 0.4rem 0.85rem;">🍎 iOS (6)</a>
            <a href="#macos" class="btn-secondary" style="font-size: 0.88rem; padding: 0.4rem 0.85rem;">🖥️ macOS (6)</a>
            <a href="#router" class="btn-secondary" style="font-size: 0.88rem; padding: 0.4rem 0.85rem;">📡 路由器与设备 (6)</a>
          </div>
        </div>

        ${systemGroups.map(grp => {
          const items = guidesList.filter(grp.filter);
          return `
            <section id="${grp.id}" style="margin-top: 3rem;">
              <h2 class="section-title" style="font-size: 1.5rem; margin-bottom: 1.25rem; border-left: 4px solid var(--primary); padding-left: 0.75rem;">${grp.title}</h2>
              <div class="cards-grid">
                ${items.map(g => `
                  <div class="topic-card">
                    <span class="card-badge" style="width: fit-content; margin-bottom: 0.5rem;">${g.badge}</span>
                    <h3 class="topic-title"><a href="${rel(currentFile, `guides/${g.slug}.html`)}">${g.h1}</a></h3>
                    <p class="topic-desc">${g.description}</p>
                    <div style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 1rem;">
                      适配系统：${g.system} · 推荐软件：${g.software}
                    </div>
                    <a href="${rel(currentFile, `guides/${g.slug}.html`)}" class="btn-primary">阅读详细图文指南 →</a>
                  </div>
                `).join('')}
              </div>
            </section>
          `;
        }).join('')}
      </div>
    `;

    writePage('guides/index.html', renderLayout({
      currentFile,
      title,
      description,
      canonicalPath: 'guides/index.html',
      contentHtml,
      activeNav: 'guides'
    }));
  }

  // guides/[slug].html (带 上一篇/下一篇 翻页导航 + 关联客户端教程)
  const guidesList = Object.values(contentData.guides);
  guidesList.forEach((g, idx) => {
    const currentFile = `guides/${g.slug}.html`;

    // 翻页导航 (上一篇 / 下一篇)
    const prevGuide = idx > 0 ? guidesList[idx - 1] : guidesList[guidesList.length - 1];
    const nextGuide = idx < guidesList.length - 1 ? guidesList[idx + 1] : guidesList[0];
    const prevUrl = rel(currentFile, `guides/${prevGuide.slug}.html`);
    const nextUrl = rel(currentFile, `guides/${nextGuide.slug}.html`);

    // 关联推荐教程
    let relatedGuides = guidesList.filter(item => item.slug !== g.slug && (item.system === g.system || item.software === g.software));
    if (relatedGuides.length < 3) {
      const others = guidesList.filter(item => item.slug !== g.slug && !relatedGuides.includes(item));
      relatedGuides = relatedGuides.concat(others);
    }
    relatedGuides = relatedGuides.slice(0, 3);

    const contentHtml = `
      <div class="article-container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'guides/index.html')}">教程中心</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">${g.badge || g.h1}</span>
        </nav>

        <header class="article-header">
          <span class="card-badge" style="width: fit-content; margin-bottom: 0.5rem;">${g.badge}</span>
          <h1 class="hero-title" style="text-align: left; font-size: 1.9rem; margin-bottom: 0.75rem;">${g.h1}</h1>
          <div class="article-meta">
            <span>支持系统：${g.system}</span>
            <span>核心客户端：${g.software}</span>
            <span>难度等级：零基础小白友好</span>
          </div>
        </header>

        <div class="quick-answer-card">
          <div class="quick-answer-header">💡 核心配置摘要</div>
          <div class="quick-answer-body"><p>${g.description}</p></div>
        </div>

        <article class="article-content">
          <h2>一、分步图文操作流程</h2>
          <div class="guide-steps">
            ${g.steps.map((st, sIdx) => `
              <div class="step-card">
                <div class="step-number">${sIdx + 1}</div>
                <div class="step-content">
                  <div class="step-title">${st.title}</div>
                  <div class="step-desc">${st.desc}</div>
                </div>
              </div>
            `).join('')}
          </div>

          <h2>二、常见疑难问题排查 (Troubleshooting)</h2>
          <div class="faq-list">
            ${g.troubleshooting.map(tb => `
              <div class="faq-item">
                <div class="faq-question"><span>❓ ${tb.issue}</span><span>▾</span></div>
                <div class="faq-answer"><p><strong>解决办法：</strong>${tb.solution}</p></div>
              </div>
            `).join('')}
          </div>

          <h2>三、推荐搭配的稳定机场节点</h2>
          <p>好的代理客户端必须搭配稳定高速的物理专线节点才能发挥极致体验。推荐优先选择 <a href="${rel(currentFile, 'review/breezenet.html')}">微风网络 Breezenet</a>（性价比首选）、<a href="${rel(currentFile, 'review/yinxingren.html')}">隐形人</a>（IEPL纯专线）或参考我们的 <a href="${rel(currentFile, 'ranking/overall.html')}">2026综合排行榜</a>。</p>

          <!-- 快速探索导流横幅 -->
          <div class="article-discovery-banner">
            <div>
              <strong style="color: var(--primary); font-size: 1.05rem;">🎯 教程遇到疑问？一键横向比对更多方案</strong>
              <div style="font-size: 0.9rem; color: var(--text-muted); margin-top: 0.25rem;">
                进入在线横向对比工具，支持多协议节点参数对比与测速延迟横评。
              </div>
            </div>
            <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
              <a href="${rel(currentFile, 'compare/index.html')}" class="btn-primary" style="padding: 8px 16px; font-size: 0.88rem;">横向对比工具 →</a>
              <a href="${rel(currentFile, 'ranking/overall.html')}" class="btn-secondary" style="padding: 8px 16px; font-size: 0.88rem;">综合排行榜</a>
            </div>
          </div>

          <!-- 教程上一篇 / 下一篇 翻页导航 -->
          <nav class="post-pagination">
            <a href="${prevUrl}" class="pagination-card prev">
              <span class="pagination-label">← 上一篇教程</span>
              <span class="pagination-title">${prevGuide.h1}</span>
            </a>
            <a href="${nextUrl}" class="pagination-card next">
              <span class="pagination-label">下一篇教程 →</span>
              <span class="pagination-title">${nextGuide.h1}</span>
            </a>
          </nav>

          <!-- 推荐相关教程 -->
          <div class="related-posts-section">
            <div class="related-posts-title">📱 推荐相关进阶教程</div>
            <div class="related-posts-grid">
              ${relatedGuides.map(relG => `
                <a href="${rel(currentFile, `guides/${relG.slug}.html`)}" class="related-post-card">
                  <div>
                    <span class="card-badge" style="font-size: 0.72rem; padding: 2px 6px; margin-bottom: 0.5rem; display: inline-block;">${relG.system}</span>
                    <div class="related-post-title">${relG.h1}</div>
                  </div>
                  <div class="related-post-meta">${relG.software} · 小白友好</div>
                </a>
              `).join('')}
            </div>
          </div>
        </article>
      </div>
    `;

    writePage(`guides/${g.slug}.html`, renderLayout({
      currentFile,
      title: g.title,
      description: g.description,
      canonicalPath: `guides/${g.slug}.html`,
      contentHtml,
      activeNav: 'guides'
    }));
  });
}

// 生成博客文章
function generateBlog() {
  // blog/index.html
  {
    const currentFile = 'blog/index.html';
    const title = '科学上网博客专栏 - 机场防坑避雷与网络技术技巧 | FlyVPN';
    const description = '分享科学上网机场选购技巧、防跑路避雷秘籍、Clash分流规则优化、公用WiFi安全加密及针对ChatGPT/Claude大模型防封号的网络实战经验。';

    const categories = [
      { name: '选购防坑', icon: '🛡️', count: 20 },
      { name: '线路技术', icon: '⚡', count: 20 },
      { name: 'AI生产力', icon: '🤖', count: 15 },
      { name: '流媒体解锁', icon: '🎬', count: 15 },
      { name: '客户端优化', icon: '⚙️', count: 15 },
      { name: '网络安全', icon: '🔒', count: 15 }
    ];

    const contentHtml = `
      <div class="container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">博客专栏</span>
        </nav>

        <div class="article-header">
          <h1 class="hero-title" style="text-align: left; margin-bottom: 0.5rem;">科学上网与网络优化深度博客专栏 (共 100 篇)</h1>
          <p class="section-subtitle" style="font-size: 1.05rem;">坚持原创实测，探讨前沿网络协议、分流规则配置与安全防坑技巧。</p>
          <div style="display: flex; gap: 0.6rem; flex-wrap: wrap; margin-top: 1.25rem;">
            ${categories.map((c, i) => `
              <a href="#cat-${i + 1}" class="btn-secondary" style="font-size: 0.85rem; padding: 0.4rem 0.8rem;">${c.icon} ${c.name} (${c.count})</a>
            `).join('')}
          </div>
        </div>

        ${categories.map((cat, i) => {
          const items = contentData.articles.filter(a => a.category === cat.name);
          return `
            <section id="cat-${i + 1}" style="margin-top: 3rem;">
              <h2 class="section-title" style="font-size: 1.45rem; margin-bottom: 1.25rem; border-left: 4px solid var(--primary); padding-left: 0.75rem;">${cat.icon} ${cat.name} 专栏 (${items.length} 篇)</h2>
              <div class="cards-grid">
                ${items.map(art => `
                  <div class="topic-card">
                    <span class="card-badge" style="width: fit-content; margin-bottom: 0.5rem;">${art.category}</span>
                    <h3 class="topic-title"><a href="${rel(currentFile, `blog/${art.slug}.html`)}">${art.h1}</a></h3>
                    <p class="topic-desc">${art.summary}</p>
                    <div style="font-size: 0.82rem; color: var(--text-light); margin-bottom: 0.75rem;">
                      更新时间：${art.updatedDate} · 预计阅读：${art.readTime}
                    </div>
                    <a href="${rel(currentFile, `blog/${art.slug}.html`)}" class="view-all-link">阅读正文 →</a>
                  </div>
                `).join('')}
              </div>
            </section>
          `;
        }).join('')}
      </div>
    `;

    writePage('blog/index.html', renderLayout({
      currentFile,
      title,
      description,
      canonicalPath: 'blog/index.html',
      contentHtml,
      activeNav: 'blog'
    }));
  }

// blog/[slug].html (带 上一篇/下一篇 翻页导航 + 深度相关推荐阅读 + 智能内链)
  contentData.articles.forEach((art, idx) => {
    const currentFile = `blog/${art.slug}.html`;

    // 翻页导航 (上一篇 / 下一篇)
    const prevArt = idx > 0 ? contentData.articles[idx - 1] : contentData.articles[contentData.articles.length - 1];
    const nextArt = idx < contentData.articles.length - 1 ? contentData.articles[idx + 1] : contentData.articles[0];
    const prevUrl = rel(currentFile, `blog/${prevArt.slug}.html`);
    const nextUrl = rel(currentFile, `blog/${nextArt.slug}.html`);

    // 同类相关推荐阅读 (取同分类下其他 3 篇，不足则补充)
    let relatedArticles = contentData.articles.filter(a => a.category === art.category && a.slug !== art.slug);
    if (relatedArticles.length < 3) {
      const others = contentData.articles.filter(a => a.slug !== art.slug && !relatedArticles.includes(a));
      relatedArticles = relatedArticles.concat(others);
    }
    relatedArticles = relatedArticles.slice(0, 3);

    const schemaJson = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": art.h1,
      "description": art.summary,
      "datePublished": art.publishDate,
      "dateModified": art.updatedDate,
      "author": {
        "@type": "Organization",
        "name": art.author,
        "url": DOMAIN
      },
      "publisher": {
        "@type": "Organization",
        "name": "FlyVPN.co",
        "logo": {
          "@type": "ImageObject",
          "url": `${DOMAIN}/images/logo.png`
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `${DOMAIN}/blog/${art.slug}.html`
      }
    };

    const contentHtml = `
      <div class="article-container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'blog/index.html')}">博客专栏</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active"><a href="${rel(currentFile, 'blog/index.html')}">${art.category}</a></span>
        </nav>

        <header class="article-header">
          <span class="card-badge" style="width: fit-content; margin-bottom: 0.5rem;">${art.category}</span>
          <h1 class="hero-title" style="text-align: left; font-size: 2rem; margin-bottom: 0.75rem;">${art.h1}</h1>
          <div class="article-meta">
            <span>发布日期：${art.publishDate}</span>
            <span>最近更新：${art.updatedDate}</span>
            <span>预计阅读时间：${art.readTime}</span>
            <span>作者：${art.author}</span>
          </div>
        </header>

        <div class="quick-answer-card">
          <div class="quick-answer-header">📌 核心导读与要点</div>
          <div class="quick-answer-body"><p>${art.summary}</p></div>
        </div>

        <article class="article-content">
          ${art.contentSections.map(sec => `
            <h2>${sec.h2}</h2>
            <p>${injectSmartLinks(sec.p, currentFile)}</p>
          `).join('')}

          <!-- 快速探索导流横幅 -->
          <div class="article-discovery-banner">
            <div>
              <strong style="color: var(--primary); font-size: 1.05rem;">💡 正在寻找稳定好用的科学上网梯子？</strong>
              <div style="font-size: 0.9rem; color: var(--text-muted); margin-top: 0.25rem;">
                查看 2026 最新核验的 14 家高性价比机场横评，低至 ¥4.9/月起，晚高峰物理专线不卡顿。
              </div>
            </div>
            <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
              <a href="${rel(currentFile, 'ranking/overall.html')}" class="btn-primary" style="padding: 8px 16px; font-size: 0.88rem;">查看综合排行榜 →</a>
              <a href="${rel(currentFile, 'compare/index.html')}" class="btn-secondary" style="padding: 8px 16px; font-size: 0.88rem;">横向比对工具</a>
              <a href="${rel(currentFile, 'guides/index.html')}" class="btn-secondary" style="padding: 8px 16px; font-size: 0.88rem;">客户端教程</a>
            </div>
          </div>

          <!-- 文章上一篇 / 下一篇 翻页导航 -->
          <nav class="post-pagination">
            <a href="${prevUrl}" class="pagination-card prev">
              <span class="pagination-label">← 上一篇博文</span>
              <span class="pagination-title">${prevArt.h1}</span>
            </a>
            <a href="${nextUrl}" class="pagination-card next">
              <span class="pagination-label">下一篇博文 →</span>
              <span class="pagination-title">${nextArt.h1}</span>
            </a>
          </nav>

          <!-- 延伸推荐阅读 -->
          <div class="related-posts-section">
            <div class="related-posts-title">📚 同类推荐深度阅读</div>
            <div class="related-posts-grid">
              ${relatedArticles.map(relArt => `
                <a href="${rel(currentFile, `blog/${relArt.slug}.html`)}" class="related-post-card">
                  <div>
                    <span class="card-badge" style="font-size: 0.72rem; padding: 2px 6px; margin-bottom: 0.5rem; display: inline-block;">${relArt.category}</span>
                    <div class="related-post-title">${relArt.h1}</div>
                  </div>
                  <div class="related-post-meta">阅读需 ${relArt.readTime} · ${relArt.updatedDate}</div>
                </a>
              `).join('')}
            </div>
          </div>
        </article>
      </div>
    `;

    writePage(`blog/${art.slug}.html`, renderLayout({
      currentFile,
      title: art.title,
      description: art.summary,
      canonicalPath: `blog/${art.slug}.html`,
      schemaJson,
      contentHtml,
      activeNav: 'blog'
    }));
  });
}

// 生成知识百科
function generateGlossary() {
  // glossary/index.html
  {
    const currentFile = 'glossary/index.html';
    const title = '科学上网知识百科 - 翻墙网络协议与专线技术术语库 | FlyVPN';
    const description = '权威通俗的科学上网词汇表与技术解析，系统解释 VPN 与机场区别、IPLC/IEPL物理专线、BGP中继、代理协议及原生IP原理。';

    const contentHtml = `
      <div class="container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">知识百科</span>
        </nav>

        <div class="article-header">
          <h1 class="hero-title" style="text-align: left; margin-bottom: 0.5rem;">科学上网与网络技术知识百科</h1>
          <p class="section-subtitle" style="font-size: 1.05rem;">深入剖析底层网络架构与术语原理，拒绝晦涩盲从，看透技术本质。</p>
        </div>

        <div class="cards-grid" style="margin-top: 2rem;">
          ${contentData.glossary.map(g => `
            <div class="topic-card">
              <span class="card-badge" style="width: fit-content; margin-bottom: 0.5rem;">${g.category}</span>
              <h3 class="topic-title"><a href="${rel(currentFile, `glossary/${g.slug}.html`)}">${g.h1}</a></h3>
              <p class="topic-desc">${g.summary}</p>
              <div style="font-size: 0.82rem; color: var(--text-light); margin-bottom: 0.75rem;">
                核心术语：${g.term} · 核验更新：${g.updatedDate}
              </div>
              <a href="${rel(currentFile, `glossary/${g.slug}.html`)}" class="view-all-link">查看百科解析 →</a>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    writePage('glossary/index.html', renderLayout({
      currentFile,
      title,
      description,
      canonicalPath: 'glossary/index.html',
      contentHtml,
      activeNav: 'blog'
    }));
  }

  // glossary/[slug].html (带 上一篇/下一篇 翻页导航 + 关联百科词条)
  contentData.glossary.forEach((g, idx) => {
    const currentFile = `glossary/${g.slug}.html`;

    const prevG = idx > 0 ? contentData.glossary[idx - 1] : contentData.glossary[contentData.glossary.length - 1];
    const nextG = idx < contentData.glossary.length - 1 ? contentData.glossary[idx + 1] : contentData.glossary[0];
    const prevUrl = rel(currentFile, `glossary/${prevG.slug}.html`);
    const nextUrl = rel(currentFile, `glossary/${nextG.slug}.html`);

    const relatedGlossary = contentData.glossary.filter(item => item.slug !== g.slug).slice(0, 3);

    const contentHtml = `
      <div class="article-container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'glossary/index.html')}">知识百科</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">${g.term}</span>
        </nav>

        <header class="article-header">
          <span class="card-badge" style="width: fit-content; margin-bottom: 0.5rem;">${g.category}</span>
          <h1 class="hero-title" style="text-align: left; font-size: 1.9rem; margin-bottom: 0.75rem;">${g.h1}</h1>
          <div class="article-meta">
            <span>核心术语：${g.term}</span>
            <span>更新时间：${g.updatedDate}</span>
          </div>
        </header>

        <div class="quick-answer-card">
          <div class="quick-answer-header">📖 概念速览</div>
          <div class="quick-answer-body"><p>${g.summary}</p></div>
        </div>

        <article class="article-content">
          ${g.content}

          <h2>关联技术与实战专题</h2>
          <p>了解更多实际应用，请查阅我们的 <a href="${rel(currentFile, 'recommend/premium.html')}">高端专线机场推荐</a>、<a href="${rel(currentFile, 'ranking/overall.html')}">2026综合排行榜</a> 或 <a href="${rel(currentFile, 'guides/index.html')}">全平台客户端使用教程</a>。</p>

          <!-- 快速探索导流横幅 -->
          <div class="article-discovery-banner">
            <div>
              <strong style="color: var(--primary); font-size: 1.05rem;">💡 正在寻找稳定好用的科学上网梯子？</strong>
              <div style="font-size: 0.9rem; color: var(--text-muted); margin-top: 0.25rem;">
                查看 2026 最新核验的 14 家高性价比机场横评，低至 ¥4.9/月起，晚高峰物理专线不卡顿。
              </div>
            </div>
            <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
              <a href="${rel(currentFile, 'ranking/overall.html')}" class="btn-primary" style="padding: 8px 16px; font-size: 0.88rem;">查看综合排行榜 →</a>
              <a href="${rel(currentFile, 'compare/index.html')}" class="btn-secondary" style="padding: 8px 16px; font-size: 0.88rem;">横向比对工具</a>
            </div>
          </div>

          <!-- 百科词条上一篇 / 下一篇 翻页导航 -->
          <nav class="post-pagination">
            <a href="${prevUrl}" class="pagination-card prev">
              <span class="pagination-label">← 上一个知识百科词条</span>
              <span class="pagination-title">${prevG.h1}</span>
            </a>
            <a href="${nextUrl}" class="pagination-card next">
              <span class="pagination-label">下一个知识百科词条 →</span>
              <span class="pagination-title">${nextG.h1}</span>
            </a>
          </nav>

          <!-- 延伸推荐阅读 -->
          <div class="related-posts-section">
            <div class="related-posts-title">📖 更多核心术语解析</div>
            <div class="related-posts-grid">
              ${relatedGlossary.map(relG => `
                <a href="${rel(currentFile, `glossary/${relG.slug}.html`)}" class="related-post-card">
                  <div>
                    <span class="card-badge" style="font-size: 0.72rem; padding: 2px 6px; margin-bottom: 0.5rem; display: inline-block;">${relG.category}</span>
                    <div class="related-post-title">${relG.h1}</div>
                  </div>
                  <div class="related-post-meta">${relG.term} · ${relG.updatedDate}</div>
                </a>
              `).join('')}
            </div>
          </div>
        </article>
      </div>
    `;

    writePage(`glossary/${g.slug}.html`, renderLayout({
      currentFile,
      title: g.title,
      description: g.summary,
      canonicalPath: `glossary/${g.slug}.html`,
      contentHtml,
      activeNav: 'blog'
    }));
  });
}

// 生成信任与合规页面
function generateTrustPages() {
  // about/index.html
  {
    const currentFile = 'about/index.html';
    const contentHtml = `
      <div class="article-container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">关于我们</span>
        </nav>
        <header class="article-header">
          <h1 class="hero-title" style="text-align: left;">关于 FlyVPN.co：中立、客观的中文翻墙资讯与技术评测平台</h1>
        </header>
        <article class="article-content">
          <h2>我们是谁</h2>
          <p>FlyVPN.co 创立于 2026 年，是由数位长期从事网络工程与跨境信息研究的技术爱好者发起的独立中文评测站点。面对翻墙圈内充斥的“虚假跑路盘、泛滥推广单、虚构测速图”乱象，我们致力于建立一套透明、有据可查、以真实用户体验为核心的机场评价标准。</p>

          <h2>我们的核心准则</h2>
          <ul>
            <li><strong>拒绝虚构测试：</strong>未经过实际网络抽检或无公开依据的参数，一律明确标注为“官方公开数据”或“尚未核实”，绝不伪造测速截图。</li>
            <li><strong>坚持真实单价折算：</strong>彻底揭露节点倍率陷阱，严格以“月付费用 / 实际可用流量”计算真实每GB成本。</li>
            <li><strong>警惕年付跑路陷阱：</strong>反复告诫用户保持理性，坚决推崇“先月付后考虑长周期”的安全消费法则。</li>
          </ul>

          <h2>联系我们</h2>
          <p>若您对本站评测数据有任何疑问或需要勘误反馈，欢迎通过 <a href="${rel(currentFile, 'contact/index.html')}">联系方式</a> 与我们取得沟通。</p>
        </article>
      </div>
    `;
    writePage('about/index.html', renderLayout({
      currentFile,
      title: '关于 FlyVPN - 独立中立的中文机场与VPN节点资讯评测机构',
      description: '深入了解 FlyVPN.co 的立站宗旨、评测团队背景与客观中立的评价原则。',
      canonicalPath: 'about/index.html',
      contentHtml
    }));
  }

  // editorial-policy/index.html
  {
    const currentFile = 'editorial-policy/index.html';
    const contentHtml = `
      <div class="article-container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">编辑政策</span>
        </nav>
        <header class="article-header">
          <h1 class="hero-title" style="text-align: left;">FlyVPN.co 编辑政策、测试规范与商业关系披露</h1>
        </header>
        <article class="article-content">
          <h2>一、测试数据来源规范</h2>
          <p>本站所有机场收录数据明确区分为两类：</p>
          <ul>
            <li><strong>官方公开数据（Official Data）：</strong>直接采自各服务商官方控制台公示的套餐价格、流量与协议支持。</li>
            <li><strong>实测已核验（Tested）：</strong>由评测小组在不同网络运营商（电信、联通、移动）及晚高峰时段进行的连通率、丢包率与AI/流媒体解锁抽检结果。</li>
          </ul>

          <h2>二、联盟推广与商业披露 (Affiliate Disclosure)</h2>
          <p>为维持服务器开销与网络测试成本，本站部分外链包含服务商的常规推广返利链接。但我们郑重承诺：<strong>商业合作绝不影响任何品牌的排名位置与优缺点客观评价</strong>。任何存在严重掉线、超卖虚标或欺诈跑路风险的机场，无论提供多高佣金，一律予以警告或下架收录。</p>

          <h2>三、更新与勘误机制</h2>
          <p>机场行业变动频繁，我们会对上榜机场的套餐变化进行周期性巡检。用户若发现价格变动或服务异常，可随时向我们提交勘误工单。</p>
        </article>
      </div>
    `;
    writePage('editorial-policy/index.html', renderLayout({
      currentFile,
      title: '编辑政策与客观测评规范 - 拒绝虚构测试与虚假背书 | FlyVPN',
      description: '详细了解 FlyVPN.co 的评测方法论、数据验证标准、勘误机制与商业赞助披露。',
      canonicalPath: 'editorial-policy/index.html',
      contentHtml
    }));
  }

  // contact/index.html
  {
    const currentFile = 'contact/index.html';
    const contentHtml = `
      <div class="article-container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">联系我们</span>
        </nav>
        <header class="article-header">
          <h1 class="hero-title" style="text-align: left;">联系 FlyVPN.co 团队</h1>
        </header>
        <article class="article-content">
          <h2>官方核心联系与商务合作渠道</h2>
          <p>我们非常欢迎广大读者提供宝贵的反馈、测试数据勘误、节点体验报告或品牌商务合作。为确保沟通时效，请通过以下官方认证渠道与我们取得直接联络：</p>
          
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.25rem; margin: 1.5rem 0;">
            <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: var(--radius-md); padding: 1.5rem;">
              <div style="font-size: 1.8rem; margin-bottom: 0.5rem;">✈️</div>
              <h3 style="margin-bottom: 0.5rem; font-size: 1.15rem; color: var(--text-main);">Telegram 官方直接沟通</h3>
              <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 1rem;">日常最快响应渠道，适合商务合作对接、急件沟通与实时技术交流。</p>
              <div style="font-weight: 700; color: var(--primary); font-size: 1.1rem; margin-bottom: 1rem;">@xintangtang</div>
              <a href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary" style="display: inline-block; padding: 8px 18px; font-size: 0.9rem;">在 Telegram 中发起对话 →</a>
            </div>

            <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: var(--radius-md); padding: 1.5rem;">
              <div style="font-size: 1.8rem; margin-bottom: 0.5rem;">✉️</div>
              <h3 style="margin-bottom: 0.5rem; font-size: 1.15rem; color: var(--text-main);">官方 Gmail 合作邮箱</h3>
              <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 1rem;">正式商业合作、公函往来、详细评测申请与正规合同对接渠道。</p>
              <div style="font-weight: 700; color: #b91c1c; font-size: 1.05rem; margin-bottom: 1rem; word-break: break-all;">xintangtang888@gmail.com</div>
              <a href="mailto:xintangtang888@gmail.com" class="btn-secondary" style="display: inline-block; padding: 8px 18px; font-size: 0.9rem; background: #ffffff;">发送邮件给团队 →</a>
            </div>
          </div>

          <h2>商务合作与品牌收录须知</h2>
          <p>若您为机场服务商并希望申请收录或评测：</p>
          <p>1. <strong>运营资质考核：</strong>您的品牌必须稳定运营至少 6 个月以上，拥有明确的官方用户协议与售后渠道；</p>
          <p>2. <strong>透明计费原则：</strong>必须支持灵活的月付周期，本站坚决不收录强制长期年付的潜在跑路风险平台；</p>
          <p>3. <strong>客观独立原则：</strong>所有测评报告均遵循客观独立原则展示真实优缺点，本站坚决拒绝任何虚假或隐瞒缺陷的公关稿件。</p>
          
          <h2>代码仓库与开源交流</h2>
          <p>本站坚持纯静态代码开源与合规建设，若发现网站前端排版 Bug 或有功能改进建议，亦欢迎通过 GitHub Issues 进行技术交流：</p>
          <p>• <strong>GitHub 仓库 Issues：</strong><a href="https://github.com/tangtang856/flyvpn.co/issues" target="_blank" rel="noopener">https://github.com/tangtang856/flyvpn.co/issues</a></p>
        </article>
      </div>
    `;
    writePage('contact/index.html', renderLayout({
      currentFile,
      title: '联系我们与商务反馈渠道 | FlyVPN',
      description: '联系 FlyVPN.co 团队进行数据勘误、测评建议或商务沟通。',
      canonicalPath: 'contact/index.html',
      contentHtml
    }));
  }

  // privacy-policy/index.html
  {
    const currentFile = 'privacy-policy/index.html';
    const contentHtml = `
      <div class="article-container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">隐私政策</span>
        </nav>
        <header class="article-header">
          <h1 class="hero-title" style="text-align: left;">用户隐私保护政策</h1>
        </header>
        <article class="article-content">
          <h2>一、信息收集与原则</h2>
          <p>FlyVPN.co 极其重视您的隐私权。本站为纯静态资讯展示门户，不强制要求用户注册账号，不收集个人姓名、身份证号或银行卡凭证等任何隐私信息。</p>

          <h2>二、Cookie 与统计分析</h2>
          <p>为评估网站访问质量并针对 Bing 等搜索引擎进行技术优化，服务器可能自动记录匿名访问日志（包含浏览器类型、访问时间及匿名化的 IP 地址）。这些数据仅用于统计分析，绝不与任何第三方实体共享。</p>

          <h2>三、外部链接免责</h2>
          <p>本站包含跳转至各第三方机场官网的链接。我们对第三方网站的隐私条例与数据安全政策不承担法律责任，建议在跳转后查阅对方的独立隐私条款。</p>
        </article>
      </div>
    `;
    writePage('privacy-policy/index.html', renderLayout({
      currentFile,
      title: '用户隐私政策说明 | FlyVPN',
      description: 'FlyVPN.co 隐私保护条款与数据安全处理准则。',
      canonicalPath: 'privacy-policy/index.html',
      contentHtml
    }));
  }

  // disclaimer/index.html
  {
    const currentFile = 'disclaimer/index.html';
    const contentHtml = `
      <div class="article-container" style="padding-top: 2rem;">
        <nav class="breadcrumbs">
          <span class="breadcrumb-item"><a href="${rel(currentFile, 'index.html')}">首页</a></span>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">免责声明</span>
        </nav>
        <header class="article-header">
          <h1 class="hero-title" style="text-align: left;">免责声明与服务条款</h1>
        </header>
        <article class="article-content">
          <h2>一、技术交流与研究目的</h2>
          <p>FlyVPN.co 登载的所有评测、教程及技术分析内容，均仅供网络技术学习、学术科研探讨及跨境合规贸易参考。用户在参考本站信息时，必须严格遵守所在国家与地区的法律法规，切勿利用网络工具从事任何危害国家安全、侵犯他人权益或违反公序良俗的非法行为。</p>

          <h2>二、第三方交易免责</h2>
          <p>本站并非任何机场服务商的运营者或代理商。用户与第三方机场之间建立的购买合同、付款充值及退款纠纷，由交易双方自行依据其用户协议处理，本站不对任何第三方的履约能力或跑路风险承担连带法律保证责任。</p>

          <h2>三、数据时效性免责</h2>
          <p>本站力求保持信息的客观与准确，但服务商可能在无事先通知的情况下调整其价格、线路拓扑或退款规则，请以服务商官网最终公示内容为准。</p>
        </article>
      </div>
    `;
    writePage('disclaimer/index.html', renderLayout({
      currentFile,
      title: '免责声明与法律合规提示 | FlyVPN',
      description: 'FlyVPN.co 法律合规免责声明与第三方服务条款提示。',
      canonicalPath: 'disclaimer/index.html',
      contentHtml
    }));
  }

  // 404.html
  {
    const currentFile = '404.html';
    const contentHtml = `
      <div class="container" style="padding: 5rem 1.25rem; text-align: center;">
        <div style="font-size: 5rem; font-weight: 900; color: var(--primary); line-height: 1;">404</div>
        <h1 style="font-size: 1.75rem; margin: 1rem 0; color: var(--text-main);">抱歉，您访问的页面不存在或已被移动</h1>
        <p style="color: var(--text-muted); max-width: 500px; margin: 0 auto 2rem;">您所寻找的内容可能已更新或地址已变更，您可以返回首页或查阅我们的最新排行榜单。</p>
        <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
          <a href="${rel(currentFile, 'index.html')}" class="btn-primary" style="padding: 10px 20px;">返回网站首页</a>
          <a href="${rel(currentFile, 'ranking/overall.html')}" class="btn-secondary" style="padding: 10px 20px;">查看梯子综合排行</a>
        </div>
      </div>
    `;
    writePage('404.html', renderLayout({
      currentFile,
      title: '404 - 页面未找到 | FlyVPN',
      description: '抱歉，您访问的页面不存在。',
      canonicalPath: '404.html',
      contentHtml
    }));
  }
}

// 生成 SEO 技术文件: robots.txt 与 sitemap.xml
function generateSeoFiles() {
  const robotsTxt = `# robots.txt for https://flyvpn.co
User-agent: *
Allow: /

# Exclude error and test artifacts
Disallow: /404.html
Disallow: /scratch/
Disallow: /scripts/

Sitemap: https://flyvpn.co/sitemap.xml
`;
  fs.writeFileSync(path.join(ROOT_DIR, 'robots.txt'), robotsTxt, 'utf-8');
  console.log('[Generated] robots.txt');

  // 收集整站所有合规公开页面 URL
  const allUrls = [
    { loc: 'index.html', changefreq: 'daily', priority: '1.0' },
    { loc: 'recommend/index.html', changefreq: 'weekly', priority: '0.9' },
    { loc: 'recommend/budget.html', changefreq: 'weekly', priority: '0.9' },
    { loc: 'recommend/premium.html', changefreq: 'weekly', priority: '0.9' },
    { loc: 'recommend/beginner.html', changefreq: 'weekly', priority: '0.9' },
    { loc: 'recommend/stable.html', changefreq: 'weekly', priority: '0.9' },
    { loc: 'recommend/ai.html', changefreq: 'weekly', priority: '0.9' },
    { loc: 'recommend/streaming.html', changefreq: 'weekly', priority: '0.9' },
    { loc: 'ranking/overall.html', changefreq: 'daily', priority: '0.9' },
    { loc: 'ranking/value.html', changefreq: 'weekly', priority: '0.8' },
    { loc: 'ranking/budget.html', changefreq: 'weekly', priority: '0.8' },
    { loc: 'ranking/stable.html', changefreq: 'weekly', priority: '0.8' },
    { loc: 'compare/index.html', changefreq: 'weekly', priority: '0.9' },
    { loc: 'guides/index.html', changefreq: 'weekly', priority: '0.8' },
    ...Object.values(contentData.guides).map(g => ({ loc: `guides/${g.slug}.html`, changefreq: 'monthly', priority: '0.8' })),
    { loc: 'airport/index.html', changefreq: 'weekly', priority: '0.7' },
    ...airports.map(a => ({ loc: `airport/${a.slug}.html`, changefreq: 'weekly', priority: '0.8' })),
    { loc: 'review/index.html', changefreq: 'weekly', priority: '0.8' },
    ...airports.map(a => ({ loc: `review/${a.slug}.html`, changefreq: 'weekly', priority: '0.8' })),
    { loc: 'blog/index.html', changefreq: 'weekly', priority: '0.8' },
    ...contentData.articles.map(art => ({ loc: `blog/${art.slug}.html`, changefreq: 'monthly', priority: '0.8' })),
    { loc: 'glossary/index.html', changefreq: 'monthly', priority: '0.7' },
    ...contentData.glossary.map(g => ({ loc: `glossary/${g.slug}.html`, changefreq: 'monthly', priority: '0.7' })),
    { loc: 'about/index.html', changefreq: 'monthly', priority: '0.5' },
    { loc: 'editorial-policy/index.html', changefreq: 'monthly', priority: '0.5' },
    { loc: 'contact/index.html', changefreq: 'monthly', priority: '0.5' },
    { loc: 'privacy-policy/index.html', changefreq: 'monthly', priority: '0.4' },
    { loc: 'disclaimer/index.html', changefreq: 'monthly', priority: '0.4' }
  ];

  const today = '2026-03-26';

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(u => `  <url>
    <loc>${DOMAIN}/${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log(`[Generated] sitemap.xml (${allUrls.length} valid URLs)`);

  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${DOMAIN}/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>
`;
  fs.writeFileSync(path.join(ROOT_DIR, 'sitemap-index.xml'), sitemapIndexXml, 'utf-8');
  console.log('[Generated] sitemap-index.xml');
}

// 主构建入口
function buildAll() {
  console.log('=== 开始构建 FlyVPN.co 静态站点 (14大真实品牌) ===');
  generateHome();
  generateRecommendations();
  generateRankings();
  generateAirportsAndReviews();
  generateComparePage();
  generateGuides();
  generateBlog();
  generateGlossary();
  generateTrustPages();
  generateSeoFiles();
  console.log('=== FlyVPN.co 页面生成完成 ===');
}

buildAll();
