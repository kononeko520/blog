import type { ProfileConfig } from "../types/profileConfig";

export const profileConfig: ProfileConfig = {
	// 头像
	// 图片路径支持三种格式：
	// 1. public 目录（以 "/" 开头，不优化）："/assets/images/avatar.webp"
	// 2. src 目录（不以 "/" 开头，自动优化但会增加构建时间，推荐）："assets/images/avatar.webp"
	// 3. 远程 URL："https://example.com/avatar.jpg"
	avatar: "assets/images/kuroneko-avatar.webp",

	// 名字
	name: "黑猫",

	// 个人签名
	bio: "五更琉璃 · 夜魔女王 · 猫耳协会会长",

	// 链接配置
	// 黑猫主题只保留头像与签名，社交按钮已移除；需要时可在这里加回
	links: [],
};
