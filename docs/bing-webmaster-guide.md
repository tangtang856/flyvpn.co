# Bing Webmaster Tools (必应站长平台) 完整实操指南

本文档指导站长在网站部署上线后，完成 Bing 官方站长平台的验证、Sitemap 提交、IndexNow 推送与收录监控。

---

## 一、人工登录与站点所有权验证 (必须人工操作)

1. **登录 Bing Webmaster Tools**：
   - 访问：[https://www.bing.com/webmasters](https://www.bing.com/webmasters)
   - 使用 Microsoft 账号、Google 账号或 GitHub 账号登录。

2. **添加站点**：
   - 输入正式站点 URL：`https://flyvpn.co`
   - 若之前在 Google Search Console (GSC) 验证过，可直接点击 **"Import from GSC"（从 GSC 一键导入）**。
   - 若手动验证，推荐选择 **"HTML Meta Tag"** 或 **"XML 文件验证"**：
     - 若选择 Meta 标签：将 Bing 给出的 `<meta name="msvalidate.01" content="YOUR_CODE" />` 添加至 `scripts/build.js` 的 `renderLayout` 中并重新运行 `node scripts/build.js`；
     - 若选择 XML 文件：下载 Bing 提供的 `BingSiteAuth.xml` 放置于网站根目录即可。

---

## 二、Sitemap (网站地图) 提交

1. 在 Bing 站长后台左侧导航栏点击 **"Sitemaps" (站点地图)**。
2. 在右上角点击 **"Submit sitemap" (提交站点地图)**。
3. 输入站点地图完整 URL：
   `https://flyvpn.co/sitemap.xml`
4. 点击 **Submit** 提交。
5. 系统通常会在 24-48 小时内完成初次抓取，状态将由 Processing 变为 Success。

---

## 三、IndexNow 自动推送与验证

本站已完整集成 IndexNow 协议：
- **Key 验证文件**：`https://flyvpn.co/24c96924b17e4bb08f658097d7ee4a1f.txt`
- **Key 密钥**：`24c96924b17e4bb08f658097d7ee4a1f`

### 日常推送命令：
- 推送核心最新落地页：
  ```bash
  npm run indexnow
  ```
- 推送单个指定页面：
  ```bash
  node scripts/indexnow.js --url https://flyvpn.co/recommend/budget.html
  ```
- 全量推送（仅重大更新使用）：
  ```bash
  node scripts/indexnow.js --all
  ```

在 Bing 站长平台的 **"IndexNow"** 选项卡下，可以直接看到历史推送记录与搜索引擎处理状态。

---

## 四、URL Inspection (网址检查)

1. 点击左侧 **"URL Inspection"**。
2. 输入要检查的 URL（例如 `https://flyvpn.co/recommend/budget.html`）。
3. Bing 会实时显示：
   - 是否已被索引 (Indexed)
   - 抓取状态 (Crawl Status)
   - 页面标记与结构化数据检测 (Schema JSON-LD)
   - 移动设备可用性
4. 若页面尚未被收录，可点击 **"Request Indexing" (请求收录)** 提交优先抓取队列。

---

## 五、Search Performance 与 Crawl Issues 监控

- **Search Performance (搜索表现)**：监控主攻关键词（`机场推荐`、`性价比机场`、`梯子推荐` 等）的展示量 (Impressions)、点击量 (Clicks)、平均排名 (CTR & Position)。
- **Crawl Issues (抓取问题)**：定期检查是否存在 404 错误或 DNS/服务器延迟。
