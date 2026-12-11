import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	// 公告标题，留空则走i18n默认标题
	title: "",

	// 公告内容
	content:
		"「欢迎来到妾身的城堡喵～」这里是黑猫（五更琉璃）的夜色博客，随手记录猫耳、动画与代码。",

	// 是否允许用户关闭公告
	closable: true,

	link: {
		// 启用链接
		enable: true,
		// 链接文本
		text: "关于黑猫",
		// 链接 URL
		url: "/about/",
		// 内部链接
		external: false,
	},
};
