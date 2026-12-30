# 韬的博客

用 Astro 生成静态页面。首页保留晶胞、异形工厂两个项目。所有字体、封面、头像都在构建时打包到本站。

## 在本机预览

在项目目录打开 PowerShell，使用 Node.js 24 和 npm。首次安装或依赖变化时运行 `npm.cmd ci`。开发时运行 `npm.cmd run dev`，打开终端显示的本地链接，保存修改后页面会刷新。按 Ctrl+C 可以停止服务。

发布前运行 `npm.cmd run build`，然后用 `npm.cmd run preview` 查看生成的站点。构建产物位于 `dist/`，无需提交。

## 施工提示

首次打开首页或项目页时，访客需要点击「确认进入」。当前标签页通过 sessionStorage 记住确认状态，刷新或在项目间切换时不再弹窗。要重新查看提示，可以新开空白标签页并粘贴网址。

## 修改站点

| 位置 | 用途 |
| --- | --- |
| `src/data.ts` | GitHub 主页、项目摘要和仓库链接 |
| `src/pages/index.astro` | 首页、施工提示、小狐狸互动 |
| `src/pages/projects/[id].astro` | 项目详情 |
| `src/components/EntryGate.astro` | 入口警示界面与确认逻辑 |
| `src/layouts/Site.astro` | 导航、主题与页脚 |
| `src/styles/site.css` | 配色和响应式排版 |
| `public/avatar.jpg` | 成员墙引用的头像，保留原路径 |

## GitHub Pages

网址沿用 https://taoaow.github.io/ 。首次切换时，在仓库的 Settings → Pages → Build and deployment 中将 Source 改为 GitHub Actions，再把确认后的新版合入远端 `main`。工作流 `.github/workflows/pages.yml` 会安装锁定的依赖、构建网站并只发布 `dist/`。此后推送到 `main` 即可触发新部署。

如需回退，可以切回原静态版本的提交并恢复原来的分支发布方式。旧版最后一次本地提交为 `47e68d6`。

像素字体使用 Fusion Pixel Font，图标使用 Lucide，许可文本在 `public/` 下。项目封面为原创概念插画，游戏实际界面以项目为准。
