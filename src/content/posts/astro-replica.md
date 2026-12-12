---
title: 用 Astro 复刻 ginb：从 Next.js 到纯静态
description: 参考 ChrAlpha 的 ginb 版式，用 Astro + Markdown 重新实现的一套极简博客，顺便记录一下取舍。
published: 2026-12-12
category: 技术
tags: [Astro, 折腾, 前端]
image: /covers/replica.svg
---

[ginb](https://github.com/ChrAlpha/ginb) 是 ChrAlpha 写的一个博客模板：**GitHub Issues 当 CMS，Next.js 当渲染层**。版式很克制——白底黑字、细边框、5:2 的封面、没有多余装饰。第一次看到就觉得很适合当作「把博客删掉重来」的参考。

不过我不打算再跑一个 Node 服务，于是用 Astro 把它重写成了纯静态版本。

## 保留了哪些

- 顶部吸顶导航，白底 + 毛玻璃，滚动时始终在
- 文章卡片：5:2 封面、`text-2xl` 标题、灰色摘要、日期 · 分类
- 文章详情页：标题、元信息、标签、正文、右侧目录
- 归档 / 标签 / 分类 / 搜索 / 友链 / RSS
- 黑白双色 + 跟随系统的暗色模式

## 和原版不同的地方

| 部分 | ginb | 这里 |
| --- | --- | --- |
| 框架 | Next.js App Router | Astro 静态生成 |
| 内容源 | GitHub Issues | 本地 Markdown |
| 部署 | Vercel | GitHub Pages |
| 样式 | Tailwind CSS | 手写 CSS 变量 |

内容从 Issues 换成 Markdown，意味着写作要经过 Git，但也意味着构建完全静态：没有 API 调用、没有 token、没有服务端渲染，GitHub Pages 就能跑。

## 主题切换

暗色模式不依赖任何框架，只是一个 `data-theme` 属性和几组 CSS 变量：

```css
:root {
  --bg: #ffffff;
  --fg: #0a0a0a;
}

:root[data-theme="dark"] {
  --bg: #000000;
  --fg: #ffffff;
}
```

首屏之前用一段内联脚本从 `localStorage` 读出偏好，避免刷新时闪白。按钮在「跟随系统 → 亮色 → 暗色」之间循环。

## 之后的打算

先把内容写起来，再慢慢补：文章内的代码高亮已经由 Astro 内置的 Shiki 处理，RSS 和 sitemap 也都在构建时生成。剩下想加的只有阅读进度条和一点点页面过渡。

如果你也想换掉自己的旧主题，[ginb](https://github.com/ChrAlpha/ginb) 是个很好的起点；不想碰 Node 的话，可以直接抄这里。
