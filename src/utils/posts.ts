import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection("posts", ({ data }) =>
		import.meta.env.PROD ? !data.draft : true,
	);
	return posts.sort(
		(a, b) => b.data.published.getTime() - a.data.published.getTime(),
	);
}

export function postUrl(post: Post): string {
	return `/posts/${post.id}/`;
}

export function formatDate(date: Date): string {
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, "0");
	const d = String(date.getDate()).padStart(2, "0");
	return `${y}-${m}-${d}`;
}

export function groupByYear(posts: Post[]): Array<{
	year: number;
	posts: Post[];
}> {
	const map = new Map<number, Post[]>();
	for (const post of posts) {
		const year = post.data.published.getFullYear();
		const list = map.get(year) ?? [];
		list.push(post);
		map.set(year, list);
	}
	return [...map.entries()]
		.sort((a, b) => b[0] - a[0])
		.map(([year, list]) => ({ year, posts: list }));
}

export function collectTags(posts: Post[]): Array<{
	name: string;
	count: number;
}> {
	const map = new Map<string, number>();
	for (const post of posts) {
		for (const tag of post.data.tags) {
			map.set(tag, (map.get(tag) ?? 0) + 1);
		}
	}
	return [...map.entries()]
		.map(([name, count]) => ({ name, count }))
		.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function collectCategories(posts: Post[]): Array<{
	name: string;
	count: number;
}> {
	const map = new Map<string, number>();
	for (const post of posts) {
		map.set(post.data.category, (map.get(post.data.category) ?? 0) + 1);
	}
	return [...map.entries()]
		.map(([name, count]) => ({ name, count }))
		.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** 粗略统计正文字数（中文按字、英文按词） */
export function countWords(posts: Post[]): number {
	let total = 0;
	for (const post of posts) {
		const body = (post.body ?? "").replace(/\s+/g, " ");
		const cjk = (body.match(/[\u4e00-\u9fa5]/g) ?? []).length;
		const words = (body.match(/[a-zA-Z0-9]+/g) ?? []).length;
		total += cjk + words;
	}
	return total;
}

export function formatWords(n: number): string {
	if (n >= 10000) return `${(n / 10000).toFixed(1)} 万`;
	return String(n);
}
