# 黑猫主题（Kuroneko）定制说明

本站基于 [Firefly](https://github.com/CuteLeaf/Firefly) 模板二次定制，把原本清亮的「流萤」配色改造成以《我的妹妹哪有这么可爱！》中 **黑猫（五更琉璃）** 为原型的深色主题：

- **底色**取自她的黑发，是带紫调的近黑，而非纯黑；
- **强调色**取自她的紫瞳，用于按钮、链接、标签、目录高亮；
- **氛围**来自「夜魔女王」的夜色：页面底色上有紫色月晕，横幅是一幅紫月、城市剪影与萤火的夜景。

![黑猫主题首页（暗色）](docs/kuroneko/home-dark.png)

| 番剧板块 | 亮色（昼） | 移动端 |
| --- | --- | --- |
| ![番剧板块](docs/kuroneko/anime-dark.png) | ![亮色番剧](docs/kuroneko/anime-light.png) | ![移动端](docs/kuroneko/mobile-dark.png) |


## 配色

| 用途 | 暗色（默认） | 亮色（昼） |
| --- | --- | --- |
| 页面底色 | `#0b0912` | `#f6f2fd` |
| 卡片底色 | `#171320` | `#ffffff` |
| 主色 / 紫瞳 | `#b18cff` | `#8a5cf7` |
| 按钮文字 | `#cdb2ff` | `#6a3fd0` |
| 正文次要信息 | `rgba(216,206,240,.64)` | `rgba(46,30,74,.68)` |
| 代码块 | `#0a0811` | `#14101f` |

暗色的 `--hue` 为 `295`，与紫瞳同调；`siteConfig.themeColor.defaultMode` 设为 `dark`，首次访问直接进入夜色。

## 改动位置

| 文件 | 作用 |
| --- | --- |
| `src/config/siteConfig.ts` | 主题色相 `295`、默认暗色、站点标题 / 描述 / 关键词、导航栏标题与 Logo、站点图标、卡片细边框 |
| `src/styles/variables.styl` | 全部主题变量（暗色 + 亮色）重写为黑猫配色 |
| `src/styles/kuroneko-theme.css` | 夜色月晕、横幅标题柔光、卡片悬浮紫边、页脚签名等氛围层 |
| `src/config/backgroundWallpaper.ts` | 换成紫月夜景横幅、关闭背景视频、微调遮罩 |
| `src/config/profileConfig.ts` | 侧栏头像与「黑猫 / 五更琉璃 · 夜魔女王 · 猫耳协会会长」署名 |
| `src/config/expressiveCodeConfig.ts` | 代码块暗色主题换成紫色的 Dracula |
| `src/config/announcementConfig.ts` | 公告文案 |
| `src/config/FooterConfig.html` | 页脚「吾乃夜魔女王，黑猫。」签名 |
| `src/content/spec/about.md` | 关于页改为黑猫主题的介绍 |
| `src/components/layout/Navbar.astro` | 给导航栏标题加 `navbar-title` 类，供悬浮高光使用 |
| `src/assets/images/logo/kuroneko-*.png` | 导航栏 Logo（亮 / 暗两版） |
| `src/assets/images/kuroneko-avatar.webp` | 侧栏头像（黑猫同人插画） |
| `src/assets/images/kuroneko-banner-*.png` | 横幅夜景插画（桌面 / 移动） |
| `public/favicon/kuroneko-*.png` | 站点图标 |
| `src/pages/anime.astro` | 番剧板块页面 `/anime/` |
| `src/config/animeConfig.ts` | 番剧条目数据（在看 / 看完 / 想看 / 搁置） |
| `src/config/navBarConfig.ts` | 导航栏新增「番剧」入口 |
| `src/components/layout/PostPage.astro` | 无文章时的空状态提示 |
| `docs/写作与维护.md` | 写文章、维护番剧的操作说明 |

插画与图标由 `src/assets/images/**/*.svg` 与 `public/favicon/kuroneko.svg` 用脚本栅格化而来，源文件保留在 `scripts/kuroneko/` 旁边，可用 `node scripts/kuroneko/make-assets.mjs` 重新生成。

## 番剧板块

`/anime/` 是一个纯本地的番剧清单，不依赖外部 API：只要编辑 `src/config/animeConfig.ts` 的 `items`，填 `title`、`year`、`episodes`、`status`（`watching` / `completed` / `planned` / `paused`）、`rating`、`tags`、`comment`，页面会按状态自动分组。`cover` 可省略，省略时用标题首字生成紫色占位图。

## 继续调整

- 想换回别的色相：改 `siteConfig.themeColor.hue`，或直接改 `variables.styl` 里的十六进制色值。
- 想换回亮色默认：把 `defaultMode` 改成 `light` 或 `system`。
- 想使用自己的照片作为壁纸：把 `backgroundWallpaper.src.desktop/mobile` 指向 `assets/images/…` 下的图片即可。
- 导航栏右上角的主题切换按钮仍然可用，亮色模式保留了一套薰衣草白的「昼」配色。

> 黑猫（五更琉璃）出自《我的妹妹哪有这么可爱！》。本站配色与文案为非商业性的同人主题演示。
