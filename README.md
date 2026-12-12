# 黑猫的秘密基地

参考 [ChrAlpha 的 ginb](https://github.com/ChrAlpha/ginb) 版式，用 **Astro + Markdown** 重新实现的极简黑白博客。

- 线上地址：<https://blog.heimao.ing>
- 技术栈：Astro 7 · 手写 CSS 变量 · Shiki 代码高亮 · @astrojs/rss · @astrojs/sitemap
- 部署：GitHub Pages（GitHub Actions 自动构建）

## 本地开发

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # 构建到 dist/
pnpm preview    # 预览构建结果
```

需要 Node.js 22+ 和 pnpm。

## 写文章

在 `src/content/posts/` 新建 Markdown 文件，文件名就是网址：

```markdown
---
title: 文章标题
description: 一句话摘要，会显示在列表里
published: 2026-12-13
category: 随笔
tags: [日常, 中二病]
image: /covers/hello.svg   # 可选，5:2 封面
draft: false               # true 则只在开发环境显示
---

正文……
```

保存后 `pnpm dev` 预览，`git push` 后 Actions 会自动构建部署（约 1–2 分钟）。

## 目录结构

```text
src/
  components/      Header、Footer、PostCard、Sidebar、Pagination
  content/posts/   文章 Markdown
  data/            friends.ts（友链）、anime.ts（番剧）
  layouts/         BaseLayout.astro
  pages/           路由：首页、文章、归档、标签、分类、搜索、友链、番剧、RSS
  styles/          global.css（全部样式）
  config.ts        站点标题、导航、作者信息
public/
  anime/           番剧封面
  covers/          文章封面
  favicon/         站点图标
```

## 番剧

`src/data/anime.ts` 里维护，`cover` 放 `public/anime/`，`link` 填对应 Bangumi 条目。详见 [使用指南](docs/使用指南.md)。

## 致谢

版式灵感来自 [ChrAlpha's Blog](https://blog.ichr.me/) 与 [ginb](https://github.com/ChrAlpha/ginb)。黑猫（五更琉璃）出自《我的妹妹哪有这么可爱！》，本站为非商业性的同人站。
