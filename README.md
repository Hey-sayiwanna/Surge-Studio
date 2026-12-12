# Surge-Studio（Surge 分流工坊）

Surge iOS / iPadOS / macOS 可视化策略组开关、每日自动更新规则集组装与私密 GitHub Gist 一键托管同步工坊（零密钥上云，iPhone / iPad / Mac 三端通用）。

## 更新日志

### 2026-12-12

- **v14**：补齐 `Muse AI` 防送中完整域名（`metaaivm.com`、`meta.ai`、`museai.com`、`meta.com`、Meta OHTTP 中继、`facebook` / `fbcdn` 等）与 Meta 官方 `IP-ASN,32934,no-resolve`；全面排查并补齐 `Economist`（`eu.amplitude.com`、`permutive.app`、`asnapieu.com` 等）、`YouTube`（双语字幕微软翻译 `edge.microsoft.com` 等）、`SOOP`（`ext-sooplive.co.kr`）、`Instagram`（Threads 域名并前置优先级）、`Twitter-X`（`x.ai`、`grok.com`、`AS13414`）、`ChatGPT`（`featuregates.org`、`statsigapi.net` 等）、`Gemini`（`labs.google`、`ai.google.dev` 等）、`TikTok`（`ttwstatic.com`、`tiktokv.eu` 等）、`Telegram`（`fragment.com`、`cdn-telegram.org` 等）及 `Disney+` / `Paramount+` 的漏网域名；置顶补充规则新增 `IP-ASN` / `IP-CIDR6` 类型（自动带 `no-resolve`），打开网页或从云端拉取旧存档时自动无损增量补齐新域名，保留原有全部开关与排序。

### 2026-12-09

- **v13**：网站搬到 Vercel 独立地址 https://orbit-surge-mocha.vercel.app/ （旧 GitHub 地址打开会自动跳过去），iOS 阅读列表等不再和同域名下的其他网站共用图标；自带的 Claude / Instagram / Apple 策略组图标改为跟随当前网站地址，从云端拉取旧存档时自动改过来；新网址第一次使用必须先「从云端拉取」才能保存，防止空白状态覆盖云端存档；配置里新增 `orbit-surge-mocha.vercel.app` 走代理，图标才拉得到。
- **v12**：主屏幕图标左右、上下留白改为真正相等（把蓝色胶囊半透明的玻璃边和右下的影子也算进去，左右各 103、上下各 70），四根胶囊整体放大一些；图标改用新文件名 `touch-icon-v12.png`，绕开 iPhone 对旧图标的缓存。
- **v10**：校准主屏幕图标左右深色实体与光学重心（剔除右侧浅蓝玻璃高光与投影造成的左倾偏差，左右深色核心留白对齐至 `26.8%` / `21.1%` 光学等距居中）；新增独立 `1200×630` 横版封面 `og-cover-v10.png`（居中内嵌 `1:1` 安全区），解决 iOS Safari「阅读列表」因同域名 `hey-sayiwanna.github.io` 根级 Touch Icon 缓存而误显示「不背成语」缩略图的问题。
- **v9**：将主屏幕图标四边留白、纵向高度占比与纯白底色严格对齐官方 Surge 图标（上下 `18.0%`、左右 `23.8%` 完全对称居中并消除右下角背景灰影）；补齐 `og:image`、`favicon.ico` 与 `apple-touch-icon-precomposed.png`（控制在 WebKit `<1MB` 图标缓存上限内），确保 Safari 阅读列表、书签、分享卡片与主屏幕统一显示同一枚图标。
- **v8**：优化主屏幕渐变波纹胶囊图标——纵向拉长胶囊比例以对齐原生 App 视觉重心，去除雾化磨砂感改为高锐度通透水晶边缘，并将 `apple-touch-icon.png` 由 `180px` 升级至原生 `1024x1024` 超清分辨率彻底消除桌面放大发糊。
- **v7**：去除顶栏与卡片内部分隔线提升全屏沉浸感；左上角角标更换为 Surge 官方图标；首屏概览卡改为不背成语同款暖赭石暗红渐变配色，并升级全新主屏幕高清液态玻璃分流图标。

### 2026-12-08

- **v6**：置顶规则默认内置 `DOMAIN,omgid.qq.com,REJECT-NO-DROP`（自动迁移已有本地缓存，亦可在「补充规则」页随时开关），0ms 秒断腾讯埋点黑洞域名，消除日志连接超时红字。
- **v5**：托管配置与引用名精简更名为 `Orbit.conf`（`#!include Orbit.conf`），同步云端时自动复用原私密 Gist 并清理旧版 `SurgeCustomRouting.conf` 文件。
- **v4**：在 `[Rule]` 顶部内联置顶 `githubusercontent.com`、`github.com`、`github.io`、`skk.moe` 走主代理，根治首次拉取外部规则集时还没缓存导致掉进 `GEOIP,CN` 报 `-1001` 请求超时的问题。
- **v3**：修复 `Apple`、`Instagram`、`Claude` 透明底/失效图标（改用仓库同源 512px 超采样圆角官方图标并消除文字透底），并去掉多余的假节点/家宽过滤正则（默认 `全部节点` 直接输出纯净 `include-all-proxies=1`）。
- **v2**：改为零 Node / `npx` 依赖的纯 `git` + `gh` 自动开启 GitHub Pages 一键部署（自动兼容未安装本地 Node.js 的 Mac 环境），并移除半成品「美国家宽」占位项，精简为 22 个内置策略组。
- **v1**：首发上线。内置完整策略组（含默认保留待命的 `Disney+`、`Paramount+`，以及支持直接单选任意节点的 `漏网之鱼`），集成 HotKids + Sukka + Loyalsoldier 每日自动更新规则集、Surge 官方配置语法校验接口与私密 GitHub Gist 固定 Raw 托管热更新。

## 文件说明

| 文件 | 说明 |
| :--- | :--- |
| `index.html` | 零构建单页 PWA 主程序（默认深色液态玻璃，支持 iOS 主屏幕独立运行） |
| `manifest.json` | iOS / iPadOS / 桌面端 Web App 清单 |
| `sw.js` | Service Worker（`surge-studio-v14`，导航网络优先 + 离线回退） |
| `apple-touch-icon.png` / `icon-*.png` | 主屏幕不透明高清圆角图标 |
