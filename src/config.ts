export const siteConfig = {
	title: "黑猫的秘密基地",
	description:
		"五更琉璃的夜色博客：动画、代码与猫耳。记录折腾、番剧与一些没什么用但很开心的事。",
	author: "黑猫",
	bio: "五更琉璃 / 夜魔女王 / 猫耳协会会长",
	url: "https://blog.heimao.ing",
	nav: [
		{ label: "首页", href: "/" },
		{ label: "归档", href: "/archives/" },
		{ label: "标签", href: "/tags/" },
		{ label: "分类", href: "/categories/" },
		{ label: "友链", href: "/friends/" },
		{ label: "番剧", href: "/anime/" },
	],
	handles: [
		{ label: "GitHub", href: "https://github.com/kononeko520" },
		{ label: "RSS", href: "/rss.xml" },
	],
	footer: {
		since: 2026,
		license: "CC BY-NC-SA 4.0",
	},
};

export type NavItem = (typeof siteConfig.nav)[number];
