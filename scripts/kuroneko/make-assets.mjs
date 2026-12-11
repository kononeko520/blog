import sharp from "sharp";

const jobs = [
	{
		src: "public/favicon/kuroneko.svg",
		out: "public/favicon/kuroneko-32.png",
		size: 32,
	},
	{
		src: "public/favicon/kuroneko.svg",
		out: "public/favicon/kuroneko-128.png",
		size: 128,
	},
	{
		src: "public/favicon/kuroneko.svg",
		out: "public/favicon/kuroneko-180.png",
		size: 180,
	},
	{
		src: "public/favicon/kuroneko.svg",
		out: "public/favicon/kuroneko-192.png",
		size: 192,
	},
	{
		src: "src/assets/images/kuroneko-avatar.svg",
		out: "src/assets/images/kuroneko-avatar.png",
		size: 720,
	},
	{
		src: "src/assets/images/logo/kuroneko-light.svg",
		out: "src/assets/images/logo/kuroneko-light.png",
		size: 192,
	},
	{
		src: "src/assets/images/logo/kuroneko-dark.svg",
		out: "src/assets/images/logo/kuroneko-dark.png",
		size: 192,
	},
];

for (const job of jobs) {
	const svg = await sharp(job.src, { density: 512 }).resize(job.size, job.size, {
		fit: "contain",
		background: { r: 0, g: 0, b: 0, alpha: 0 },
	});
	await svg.png({ compressionLevel: 9 }).toFile(job.out);
	const meta = await sharp(job.out).metadata();
	console.log(`${job.out} ${meta.width}x${meta.height}`);
}
