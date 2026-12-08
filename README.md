# Surge-Studio（Surge 分流工坊）

Surge iOS / iPadOS / macOS 可视化策略组开关、每日自动更新规则集组装与私密 GitHub Gist 一键托管同步工坊（零密钥上云，iPhone / iPad / Mac 三端通用）。

## 更新日志

### 2026-12-08

- **v2**：改为零 Node / `npx` 依赖的纯 `git` + `gh` 自动开启 GitHub Pages 一键部署（自动兼容未安装本地 Node.js 的 Mac 环境），并移除半成品「美国家宽」占位项，精简为 22 个内置策略组。
- **v1**：首发上线。内置完整策略组（含默认保留待命的 `Disney+`、`Paramount+`，以及支持直接单选任意节点的 `漏网之鱼`），集成 HotKids + Sukka + Loyalsoldier 每日自动更新规则集、Surge 官方配置语法校验接口与私密 GitHub Gist 固定 Raw 托管热更新。

## 文件说明

| 文件 | 说明 |
| :--- | :--- |
| `index.html` | 零构建单页 PWA 主程序（默认深色液态玻璃，支持 iOS 主屏幕独立运行） |
| `manifest.json` | iOS / iPadOS / 桌面端 Web App 清单 |
| `sw.js` | Service Worker（`surge-studio-v1`，导航网络优先 + 离线回退） |
| `apple-touch-icon.png` / `icon-*.png` | 主屏幕不透明高清圆角图标 |
