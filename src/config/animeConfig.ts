/**
 * 番剧板块配置
 *
 * 想增删条目，只改这个文件即可：
 * - 复制一条 { ... } 加到 items 里
 * - status 只能是 "watching" | "completed" | "planned" | "paused"
 * - cover 是封面图：把图片放到 public/assets/images/anime/，这里写 /assets/images/anime/xxx.webp
 * - link 是点击卡片跳转的地址，填对应的 Bangumi 条目页，例如 https://bgm.tv/subject/5436
 */
export type AnimeStatus = "watching" | "completed" | "planned" | "paused";

export interface AnimeItem {
	/** 中文标题（必填） */
	title: string;
	/** 原名，可省略 */
	originalTitle?: string;
	/** 封面图地址（必填，放 public/assets/images/anime/ 下） */
	cover?: string;
	/** 年份 */
	year?: number;
	/** 集数说明，例如 "全 12 话" */
	episodes?: string;
	/** 观看状态 */
	status: AnimeStatus;
	/** 评分，0-10，可省略 */
	rating?: number;
	/** 制作公司，可省略 */
	studio?: string;
	/** 标签 */
	tags?: string[];
	/** 一句话短评，可省略 */
	comment?: string;
	/** Bangumi 条目地址，点击卡片跳转 */
	link?: string;
}

export interface AnimeSection {
	status: AnimeStatus;
	title: string;
	description?: string;
}

export const animePageConfig: {
	title: string;
	subtitle: string;
	sections: AnimeSection[];
	items: AnimeItem[];
} = {
	title: "番剧",
	subtitle: "夜色里的剧场 —— 在看、看完与想看的动画",
	sections: [
		{ status: "watching", title: "正在追", description: "每周等更新的那些" },
		{
			status: "completed",
			title: "已看完",
			description: "看完之后还留在心里的",
		},
		{ status: "planned", title: "想看", description: "排进补番清单的" },
		{ status: "paused", title: "搁置", description: "暂时放在一边的" },
	],
	items: [
		{
			title: "我的妹妹哪有这么可爱！",
			originalTitle: "俺の妹がこんなに可愛いわけがない",
			cover: "/assets/images/anime/onii-chan-s1.webp",
			year: 2010,
			episodes: "全 12 话",
			status: "completed",
			rating: 9.0,
			studio: "AIC Build",
			tags: ["日常", "喜剧", "中二病"],
			comment:
				"黑猫第一次登场：紫瞳、猫耳与中二病的开始，也是这个博客主题的原点。",
			link: "https://bgm.tv/subject/5436",
		},
		{
			title: "我的妹妹哪有这么可爱。",
			originalTitle: "俺の妹がこんなに可愛いわけがない。",
			cover: "/assets/images/anime/onii-chan-s2.webp",
			year: 2013,
			episodes: "全 13 话",
			status: "completed",
			rating: 8.8,
			studio: "AIC Build",
			tags: ["日常", "喜剧", "中二病"],
			comment: "第二季，黑猫的剧场全开。比起结局，更喜欢她站在舞台上的样子。",
			link: "https://bgm.tv/subject/37898",
		},
		{
			title: "魔法少女小圆",
			originalTitle: "魔法少女まどか☆マギカ",
			cover: "/assets/images/anime/madoka.webp",
			year: 2011,
			episodes: "全 12 话",
			status: "planned",
			rating: 8.6,
			studio: "SHAFT",
			tags: ["奇幻", "致郁", "经典"],
			comment: "据说看完会改变对「魔法少女」四个字的理解，紫瞳与夜色很配。",
			link: "https://bgm.tv/subject/9717",
		},
		{
			title: "命运石之门",
			originalTitle: "STEINS;GATE",
			cover: "/assets/images/anime/steins-gate.webp",
			year: 2011,
			episodes: "全 24 话",
			status: "planned",
			rating: 8.8,
			studio: "White Fox",
			tags: ["科幻", "悬疑", "经典"],
			comment: "时间线收束的浪漫，留到某个安静的深夜一口气看完。",
			link: "https://bgm.tv/subject/10380",
		},
	],
};
