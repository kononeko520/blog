import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { siteConfig } from "../config";
import { getPosts, postUrl } from "../utils/posts";

export async function GET(context: APIContext) {
	const posts = await getPosts();
	return rss({
		title: siteConfig.title,
		description: siteConfig.description,
		site: context.site ?? siteConfig.url,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.published,
			link: postUrl(post),
			categories: [post.data.category, ...post.data.tags],
		})),
		customData: "<language>zh-cn</language>",
	});
}
