# FlyVPN.co 部署与上线操作指南

本项目基于纯静态 HTML + 原生 CSS 构建，所有站内链接均采用严格标准的相对路径，完美适配 **Cloudflare Pages**、**GitHub Pages** 以及任何静态主机环境，同时也支持本地双击直接无痛离线预览。

---

## 一、方案推荐：Cloudflare Pages 一键托管 (全球 Anycast CDN + 免费 SSL)

Cloudflare Pages 是本系统最推荐的生产部署环境，享有全球顶级 CDN 节点加速与免费自动化 SSL 证书。

### 操作步骤：

1. **登录 Cloudflare 控制台**：
   - 访问：[https://dash.cloudflare.com/](https://dash.cloudflare.com/)
2. **进入 Pages 管理**：
   - 在左侧菜单点击 **Workers & Pages** -> **Create application** -> **Pages**。
3. **连接 GitHub 仓库**：
   - 点击 **Connect to Git**；
   - 授权并选择目标仓库：`tangtang856/flyvpn.co`；
   - 选择生产分支：`main`。
4. **构建配置 (Build Settings)**：
   - **Framework preset (框架预设)**：选择 `None` (或者留空)；
   - **Build command (构建命令)**：`npm run build`
   - **Build output directory (输出目录)**：填写根目录 `.` （或者留空/直接输出当前目录，因为构建脚本直接在根目录下产出 `index.html` 等静态页面）；
5. **部署完成**：
   - 点击 **Save and Deploy**，Cloudflare 将在 30 秒内完成全球分发。
6. **绑定自定义域名**：
   - 在 Pages 项目面板中点击 **Custom domains**；
   - 添加 `flyvpn.co` 与 `www.flyvpn.co`；
   - 按照提示配置 DNS CNAME 解析即可。

---

## 二、方案二：GitHub Pages 托管

1. 在 GitHub 仓库 `https://github.com/tangtang856/flyvpn.co` 页面进入 **Settings** -> **Pages**。
2. 在 **Branch** 下选择 `main` 分支，路径选择 `/ (root)`。
3. 点击 **Save**。
4. 在 **Custom domain** 填入 `flyvpn.co` 并勾选 **Enforce HTTPS**。

---

## 三、方案三：本地离线预览 (零环境依赖)

由于整站严格遵循了相对路径规范，您可以直接进入项目目录：
- 双击 `index.html` 即可在本地浏览器中（`file:///.../index.html`）直接完整浏览所有页面、排行榜、深度评测与比对工具；
- 所有 CSS 样式、JS 交互及站内跳转均完美加载。
