export interface FriendItem {
	name: string;
	url: string;
	description: string;
}

export const friends: FriendItem[] = [
	{
		name: "ChrAlpha's Blog",
		url: "https://blog.ichr.me/",
		description: "版式参考来源，GitHub Issues + Next.js 的极简博客",
	},
	{
		name: "Astro",
		url: "https://astro.build/",
		description: "本站使用的静态站点框架",
	},
	{
		name: "Bangumi 番组计划",
		url: "https://bgm.tv/",
		description: "番剧页面的条目与封面来源",
	},
];
