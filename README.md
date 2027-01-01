# 韬的博客 · TAO OS

Astro 静态站点。首次访问时，约两秒的红色预警在 99% 处破碎，露出雨夜城市。从首页点击「进入房间」，再点显示器上的「接入电脑」打开桌面。项目和书架等直链仍可在确认后直达对应内容。系统启用「减少动态效果」时直接显示入口。

## 本机开发

在项目目录使用 Node.js 24 和 npm。首次安装运行 `npm.cmd ci`，开发运行 `npm.cmd run dev`。发布前用 `npm.cmd run build` 构建，再用 `npm.cmd run preview` 预览。构建产物位于 `dist/`，无需提交。

## 访问和交互

- 桌面主窗口展示晶胞。我的书架和学习记录分别使用 #books 和 #study 入口。底部可进入像素房间、模拟终端、GitHub 主页和剧情日志。按 Esc 返回上一级。开场期间按 Esc 无效。
- 打开项目后，点击文件夹、左右滑动、使用滚轮或左右方向键浏览目录，点击文件阅读。进度按已打开的文件数计算，保存在当前浏览器的 localStorage 中。确认状态按标签页保存在 sessionStorage 中。
- `/projects/jingbao/` 保留为晶胞直链。访问提示是展示效果，所有静态内容均公开。
- 终端内输入 `help` 查看命令。命令只用于站内导航和显示预设内容，无法执行本机命令。Error.log 使用本地时间模拟入侵剧情。
- 界面文件名中的 .exe 和 .log 是展示名称。仅将可公开的资料放入工程。

## 修改站点

| 位置 | 用途 |
| --- | --- |
| `src/data.ts` | 项目摘要和仓库链接 |
| `src/shelves.ts` 和 `src/components/Shelves.astro` | 书架、对读笔记和学习主题 |
| `src/components/Study.astro` 和 `src/pages/study/` | 学习入口和独立页面。高代知识库在 `src/scripts/algebra.js`，统计笔记和插图在 `src/statistics.ts`、`public/stats/` |
| `src/notes/water.md` 和 `src/pages/projects/jingbao/water.astro` | 开发随笔《看不见的水》，独立阅读，不参与十二份技术档案的进度统计 |
| `src/components/City.astro` 和 `src/components/Terrain.astro` | 城市背景和动态像素峡谷 |
| `src/archive.ts` | 项目的文件夹、文件标题和正文 |
| `src/components/EntryGate.astro` 和 `Intrusion.astro` | 确认画面、开场警告 |
| `src/scripts/entry.ts` 和 `fracture.ts` | 开场时间轴、碎片绘制 |
| `src/components/Room.astro` 和 `NightScene.astro` | 室内场景、显示器位置和雨景 |
| `src/components/Desktop.astro` 和 `AppGlyph.astro` | 桌面、图标和应用入口 |
| `src/components/Archive.astro`、`src/scripts/archive.ts` 和 `src/styles/archive.css` | 文件浏览、进度和视觉效果 |
| `src/components/Utilities.astro` 和 `src/scripts/system.ts` | 应用界面、导航和终端命令 |
| `public/avatar.jpg` | 保留原头像文件的访问路径 |

## GitHub Pages

站点沿用 https://taoaow.github.io/ 。推送至远端 `main` 时，GitHub Actions 工作流 `.github/workflows/pages.yml` 会构建并发布 `dist/`。预览分支仅用来测试。合并前先检查本地效果和待公开文件。

像素字体使用 Fusion Pixel Font，图标使用 Lucide，许可文本在 `public/` 下。项目封面为概念插画，游戏实际界面以项目为准。
