---
title: 番剧清单搬进新站
description: 新站保留了番剧板块：封面、评分、状态和 Bangumi 链接都还在，顺手记录一下怎么维护。
published: 2026-12-11
category: 动画
tags: [番剧, Bangumi]
image: /covers/anime.svg
---

换主题的时候最舍不得的就是番剧页，所以这次把它一起搬了过来。

## 现在长什么样

[番剧页](/anime/)按「正在追 / 已看完 / 想看 / 搁置」分组，一行两部。每张卡片是一张封面、标题、原名、年份集数、评分和一句短评，整张卡片都可以点，跳到对应的 Bangumi 条目。

封面直接存在仓库里，不依赖外部图床；条目链接就是 `bgm.tv/subject/` 后面的数字。想看详细评价的话，点进去就是 Bangumi 的页面，评论、收藏、讨论都在那里。

## 加一部新番

编辑 `src/data/anime.ts`，往 `animeList` 里加一条：

```ts
{
  title: "孤独摇滚！",
  originalTitle: "ぼっち・ざ・ろっく！",
  cover: "/anime/bocchi.webp",
  link: "https://bgm.tv/subject/349641",
  year: 2022,
  episodes: "全 12 话",
  status: "completed",
  rating: 9.1,
  studio: "CloverWorks",
  tags: ["音乐", "日常"],
  comment: "社恐少女的乐队日记。",
},
```

封面图放到 `public/anime/`，建议 2:3 竖图、宽 300～400px，转成 webp 再提交。

`status` 只能是 `watching`、`completed`、`planned`、`paused` 四个值，页面会按它自动分组。

## 为什么要手动维护

没有接 Bangumi API，是因为不想让构建依赖外部服务：API 一挂、限流或者改字段，站点就跟着坏。手动维护虽然麻烦一点，但一个季度也就加几部，稳定得多。

以后如果看得多了，也许会写个小脚本，从 Bangumi 导出 JSON 再生成这个文件——不过那就是另一个折腾故事了。
