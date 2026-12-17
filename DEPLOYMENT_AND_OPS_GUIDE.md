# 外贸皮包 ODM 静态独立站 — 部署、配置与运维手册

> **线上站点名称**：ATELIER VÉRA — Leather Bag ODM & Private Label  
> **线上主站地址**：[https://leather-odm-site.pages.dev](https://leather-odm-site.pages.dev)  
> **技术栈**：Astro 5（纯静态 SSG）+ Tailwind CSS v4 + 原生 i18n（EN / DE / FR）+ Cloudflare Pages  
> **创建日期**：2026-12-17

---

## 1. 核心地址与资产清单

| 项目 | 名称 / 地址 |
| :--- | :--- |
| **线上站点名称** | **ATELIER VÉRA**（Cloudflare Pages 项目名：`leather-odm-site`） |
| **线上主站（英文默认）** | [https://leather-odm-site.pages.dev](https://leather-odm-site.pages.dev) |
| **线上德语站（DE）** | [https://leather-odm-site.pages.dev/de](https://leather-odm-site.pages.dev/de) |
| **线上法语站（FR）** | [https://leather-odm-site.pages.dev/fr](https://leather-odm-site.pages.dev/fr) |
| **站点地图（Sitemap）** | [https://leather-odm-site.pages.dev/sitemap-index.xml](https://leather-odm-site.pages.dev/sitemap-index.xml) |
| **GitHub 仓库** | [jesse9137/leather-odm-site](https://github.com/jesse9137/leather-odm-site) |
| **Cloudflare 控制台** | [Cloudflare Pages (`leather-odm-site`)](https://dash.cloudflare.com/) |
| **本地源码目录** | `h:\JC\leather-odm-site` |

---

## 2. 技术架构与静态 SEO 特性

- **纯静态输出（`output: 'static'`）**：所有页面在构建时预渲染为纯 HTML，部署在 Cloudflare 全球边缘 CDN，欧美访客打开速度极快、零服务器运维成本。
- **原生多语言（i18n）**：
  - 默认英文无前缀：`/`、`/collections`、`/products/[slug]`、`/odm-process`、`/about`、`/contact`
  - 德语：`/de/...`；法语：`/fr/...`
  - 导航栏与页脚内置无刷新语言切换器，自动保持当前页面路径。
- **技术 SEO 全套内置**：
  - 自动生成 `canonical` 与多语言 `hreflang`（`en-US`、`de-DE`、`fr-FR`、`x-default`）。
  - 自动输出 Open Graph、Twitter Card 与 JSON-LD 结构化数据（`Organization`、`WebSite`、`Product`、`FAQPage`）。
  - 构建时自动生成 `sitemap-index.xml`，配合 `public/robots.txt` 与 `public/_headers`（安全响应头 + 静态资源强缓存）。
- **图片优化**：`src/assets/images/` 中的产品图通过 Astro `<Image />` 自动压缩为响应式 WebP 格式。

---

## 3. 上线运营前必改清单（替换为真实品牌信息）

只需修改以下 4 处文件即可完成从模板到真实品牌的切换：

1. **品牌与联系方式** — `src/data/site.ts`
   - 修改 `brandName`（品牌名）、`email`（外贸询盘邮箱）、`whatsappNumber` & `whatsappDisplay`（WhatsApp 号码）、`address`（工厂/展厅地址）、`metrics`（年限、MOQ、打样周期、月产能）及 `certifications`（认证列表）。
2. **正式域名同步** — 绑定自有域名后同步更新以下 3 处：
   - `astro.config.mjs` 中的 `site`
   - `src/data/site.ts` 中的 `domain`
   - `public/robots.txt` 中的 `Sitemap` URL
   - *注：若暂用默认域名，也可先将上述 3 处更新为 `https://leather-odm-site.pages.dev`。*
3. **产品目录与实拍图** — `src/data/products.ts` & `src/assets/images/`
   - 将真实皮包实拍图（推荐 4:5 竖图、浅米/暖灰背景）放入 `src/assets/images/`。
   - 在 `src/data/products.ts` 中维护款号（SKU）、起订量（MOQ）、打样/大货周期、尺寸、颜色色卡以及 EN/DE/FR 三语卖点。
4. **多语言文案与扩展新语种**：
   - 修改现有三语翻译：`src/i18n/translations.ts`。
   - 新增语种（如西语 `es` 或日语 `ja`）：
     1. 在 `astro.config.mjs` 的 `i18n.locales` 和 `sitemap.i18n.locales` 中添加语种代码；
     2. 在 `src/i18n/config.ts` 的 `LOCALES` 和 `LOCALE_LABELS` 中注册；
     3. 在 `src/i18n/translations.ts` 和 `src/data/products.ts` 补齐对应语种文案即可自动生成全套静态路由。

---

## 4. 询盘表单邮件接收配置（免费，二选一）

前端表单（`src/components/InquiryForm.astro`）自带防垃圾 Honeypot，并支持三种投递模式：

### 方案 A：Web3Forms（最简单，零配置后端，免费 250 封/月）
1. 打开 https://web3forms.com/ 输入你的外贸收件邮箱，免费获取 `Access Key`。
2. 打开 `src/data/site.ts`，填入 `web3FormsAccessKey: '你的Key'`，提交推送即可生效。

### 方案 B：Cloudflare Pages Functions + Resend（免费 3,000 封/月）
项目已内置无服务器接口 `functions/api/inquiry.ts`，只需在 Cloudflare 后台配置环境变量：
1. 注册 https://resend.com/ 获取 `RESEND_API_KEY`。
2. 进入 **Cloudflare Dashboard → Workers & Pages → `leather-odm-site` → Settings → Variables and Secrets**，添加：
   - `RESEND_API_KEY`：你的 Resend API Key
   - `INQUIRY_TO_EMAIL`：接收客户询盘的外贸邮箱
   - `INQUIRY_FROM_EMAIL`：发件人地址（可选，未绑定域名时默认 `onboarding@resend.dev`）
3. 保存后触发一次重新部署即可。

> **兜底机制**：未配置上述任一方案时，客户提交表单会自动唤起本地邮件客户端（`mailto:`）并预填全部询盘信息；同时全站右下角常驻 **WhatsApp** 直连按钮。

---

## 5. Cloudflare Pages 部署参数备份与域名绑定

### 当前已生效的构建配置
- **Git 仓库**：`jesse9137/leather-odm-site`
- **生产分支**：`main`
- **Framework preset**：`Astro`
- **Build command**：`npm run build`
- **Build output directory**：`dist`
- **环境变量**：`NODE_VERSION = 22`（同时项目根目录 `.nvmrc` 已锁定为 `22`）

### 绑定自定义外贸域名步骤
1. 进入 **Cloudflare Dashboard → Workers & Pages → `leather-odm-site` → Custom domains**。
2. 点击 **Set up a custom domain**，输入你的域名（如 `www.yourdomain.com`）。
3. 若域名 DNS 已托管在 Cloudflare，系统会自动添加 CNAME 并签发免费 SSL 证书；若在其他域名商处，按提示添加 CNAME 指向 `leather-odm-site.pages.dev` 即可。

---

## 6. 日常本地开发与自动发布流程

> **注意**：本地需使用 Node.js >= 20（本机已通过 `nvm` 安装 `v22.14.0`）。

```powershell
# 1. 进入项目目录并切换到 Node 22
cd h:\JC\leather-odm-site
nvm use 22

# 2. 首次安装依赖（如有网络波动可使用 pnpm）
pnpm install

# 3. 本地实时预览（http://localhost:4321）
pnpm run dev

# 4. 本地验证静态构建（产物输出至 dist/）
pnpm run build

# 5. 提交并推送至 GitHub（推送后 Cloudflare Pages 约 1-2 分钟自动上线）
git add -A
git commit -m "update: refresh products and brand info"
git push origin main
```

---

## 7. 上线后 SEO 与转化追踪建议

1. **Google Search Console**：验证正式域名后，提交 `https://你的域名/sitemap-index.xml`，加速谷歌收录英/德/法三语产品页。
2. **访问与行为分析**：在 `src/layouts/BaseLayout.astro` 的 `<head>` 中加入 **Google Analytics 4 (GA4)** 与 **Microsoft Clarity**（免费热力图与访客录屏），观察欧美买家在产品页与询盘表单的停留与转化情况。
3. **持续内容获客**：后续可新增 `/journal`（博客栏目），围绕头层牛皮保养、LWG 环保皮革标准、欧美手袋 ODM 起订量与采购指南发布英文长尾文章，持续获取免费 B2B 自然搜索流量。
