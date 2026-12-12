export type AnimeStatus = "watching" | "completed" | "planned" | "paused";

export interface AnimeItem {
	title: string;
	originalTitle?: string;
	cover: string;
	link: string;
	year?: number;
	episodes?: string;
	status: AnimeStatus;
	rating?: number;
	studio?: string;
	tags?: string[];
	comment?: string;
}

export const animeStatusLabels: Record<AnimeStatus, string> = {
	watching: "在看",
	completed: "看完",
	planned: "想看",
	paused: "搁置",
};

export const animeSections: Array<{
	status: AnimeStatus;
	title: string;
	description: string;
}> = [
	{ status: "watching", title: "正在追", description: "每周等更新的那些" },
	{ status: "completed", title: "已看完", description: "看完之后还留在心里的" },
	{ status: "planned", title: "想看", description: "排进补番清单的" },
	{ status: "paused", title: "搁置", description: "暂时放在一边的" },
];

export const animeList: AnimeItem[] = [
	{
		title: "我的妹妹哪有这么可爱！",
		originalTitle: "俺の妹がこんなに可愛いわけがない",
		cover: "/anime/onii-chan-s1.webp",
		link: "https://bgm.tv/subject/5436",
		year: 2010,
		episodes: "全 12 话",
		status: "completed",
		rating: 9.0,
		studio: "AIC Build",
		tags: ["日常", "喜剧"],
		comment: "黑猫第一次登场：紫瞳、猫耳与中二病的开始。",
	},
	{
		title: "我的妹妹哪有这么可爱。",
		originalTitle: "俺の妹がこんなに可愛いわけがない。",
		cover: "/anime/onii-chan-s2.webp",
		link: "https://bgm.tv/subject/37898",
		year: 2013,
		episodes: "全 13 话",
		status: "completed",
		rating: 8.8,
		studio: "AIC Build",
		tags: ["日常", "喜剧"],
		comment: "第二季，黑猫的剧场全开。",
	},
	{
		title: "魔法少女小圆",
		originalTitle: "魔法少女まどか☆マギカ",
		cover: "/anime/madoka.webp",
		link: "https://bgm.tv/subject/9717",
		year: 2011,
		episodes: "全 12 话",
		status: "planned",
		rating: 8.6,
		studio: "SHAFT",
		tags: ["奇幻", "经典"],
		comment: "据说看完会改变对「魔法少女」四个字的理解。",
	},
	{
		title: "命运石之门",
		originalTitle: "STEINS;GATE",
		cover: "/anime/steins-gate.webp",
		link: "https://bgm.tv/subject/10380",
		year: 2011,
		episodes: "全 24 话",
		status: "planned",
		rating: 8.8,
		studio: "White Fox",
		tags: ["科幻", "悬疑"],
		comment: "时间线收束的浪漫，留到某个深夜一口气看完。",
	},
];
