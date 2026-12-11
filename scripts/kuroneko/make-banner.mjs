import sharp from "sharp";
import fs from "node:fs";

function mulberry32(a) {
	return function () {
		a |= 0;
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

function skyline({ width, height, horizon, seed }) {
	const rand = mulberry32(seed);
	const parts = [];
	let x = 0;
	while (x < width) {
		const w = 60 + rand() * 160;
		const h = 60 + rand() * 240;
		const top = horizon - h;
		parts.push(
			`<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${w.toFixed(1)}" height="${(h + 4).toFixed(1)}" fill="#0e0a1b"/>`,
		);
		// 零星亮着的窗
		const cols = Math.max(1, Math.floor(w / 26));
		const rows = Math.max(1, Math.floor(h / 34));
		for (let c = 0; c < cols; c++) {
			for (let r = 0; r < rows; r++) {
				if (rand() > 0.12) continue;
				const wx = x + 8 + c * 26 + rand() * 4;
				const wy = top + 12 + r * 34 + rand() * 4;
				parts.push(
					`<rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="5" height="7" rx="1" fill="#c9aaff" opacity="${(0.18 + rand() * 0.5).toFixed(2)}"/>`,
				);
			}
		}
		x += w + rand() * 30;
	}
	return parts.join("");
}

function stars({ width, height, seed, count = 240 }) {
	const rand = mulberry32(seed);
	const parts = [];
	for (let i = 0; i < count; i++) {
		const x = rand() * width;
		const y = rand() * height * 0.72;
		const r = 0.7 + rand() * 2.1;
		const o = 0.2 + rand() * 0.7;
		parts.push(
			`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="#efe6ff" opacity="${o.toFixed(2)}"/>`,
		);
		if (rand() > 0.9) {
			parts.push(
				`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 3.4).toFixed(2)}" fill="#b18cff" opacity="0.12"/>`,
			);
		}
	}
	return parts.join("");
}

function fireflies({ width, height, horizon, seed, count = 18 }) {
	const rand = mulberry32(seed);
	const parts = [];
	for (let i = 0; i < count; i++) {
		const x = rand() * width;
		const y = horizon - 220 + rand() * 320;
		const r = 2 + rand() * 2.4;
		parts.push(
			`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 6).toFixed(1)}" fill="#d6b26a" opacity="0.07"/>`,
			`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 2.4).toFixed(1)}" fill="#ecd9a0" opacity="0.14"/>`,
			`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff2c9" opacity="${(0.55 + rand() * 0.4).toFixed(2)}"/>`,
		);
	}
	return parts.join("");
}

function catOnRoof({ x, y, s, flip = 1 }) {
	// 坐在屋顶上的黑猫剪影，x/y 为猫脚底中心
	const g = [
		// 尾巴
		`<path d="M${x - 42 * s} ${y - 18 * s} c ${-58 * s} ${-6 * s} ${-64 * s} ${-58 * s} ${-26 * s} ${-70 * s}" fill="none" stroke="#050409" stroke-width="${18 * s}" stroke-linecap="round"/>`,
		// 身体
		`<path d="M${x - 44 * s} ${y} c ${-6 * s} ${-52 * s} ${8 * s} ${-96 * s} ${44 * s} ${-96 * s} c ${36 * s} 0 ${50 * s} ${44 * s} ${44 * s} ${96 * s} Z" fill="#050409" stroke="#8a5cf7" stroke-opacity="0.35" stroke-width="${2.4 * s}"/>`,
		// 耳朵
		`<path d="M${x - 34 * s} ${y - 150 * s} l ${6 * s} ${-26 * s} l ${18 * s} ${16 * s} Z" fill="#050409"/>`,
		`<path d="M${x + 34 * s} ${y - 150 * s} l ${-6 * s} ${-26 * s} l ${-18 * s} ${16 * s} Z" fill="#050409"/>`,
		// 头
		`<circle cx="${x}" cy="${y - 138 * s}" r="${34 * s}" fill="#050409" stroke="#8a5cf7" stroke-opacity="0.4" stroke-width="${2.4 * s}"/>`,
		// 眼睛
		`<ellipse cx="${x - 13 * s * flip}" cy="${y - 140 * s}" rx="${4.6 * s}" ry="${5.6 * s}" fill="#c9aaff"/>`,
		`<ellipse cx="${x + 13 * s * flip}" cy="${y - 140 * s}" rx="${4.6 * s}" ry="${5.6 * s}" fill="#c9aaff"/>`,
	];
	return g.join("");
}

function makeSvg({ width, height, horizon, moon, seed, cat }) {
	const w = width;
	const h = height;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Kuroneko"><title>黑猫 · 夜色横幅</title>
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0" stop-color="#070510"/>
      <stop offset="0.38" stop-color="#100b20"/>
      <stop offset="0.72" stop-color="#1d1436"/>
      <stop offset="1" stop-color="#2b1d4c"/>
    </linearGradient>
    <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#c9aaff" stop-opacity="0.5"/>
      <stop offset="0.45" stop-color="#8a5cf7" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#8a5cf7" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="moonFill" cx="0.38" cy="0.32" r="0.72">
      <stop offset="0" stop-color="#fbf6ff"/>
      <stop offset="0.55" stop-color="#e2d0ff"/>
      <stop offset="1" stop-color="#b18cff"/>
    </radialGradient>
    <linearGradient id="horizonMist" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6d4bd0" stop-opacity="0"/>
      <stop offset="0.65" stop-color="#6d4bd0" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#2b1d4c" stop-opacity="0"/>
    </linearGradient>
    <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="26"/>
    </filter>
    <filter id="verySoft" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="70"/>
    </filter>
  </defs>

  <rect width="${w}" height="${h}" fill="url(#sky)"/>
  ${stars({ width: w, height: h, seed })}

  <circle cx="${moon.x}" cy="${moon.y}" r="${moon.r * 2.6}" fill="url(#halo)" filter="url(#verySoft)"/>
  <circle cx="${moon.x}" cy="${moon.y}" r="${moon.r}" fill="url(#moonFill)"/>
  <circle cx="${moon.x - moon.r * 0.3}" cy="${moon.y - moon.r * 0.3}" r="${moon.r * 0.16}" fill="#cdb4ee" opacity="0.35"/><circle cx="${moon.x + moon.r * 0.24}" cy="${moon.y + moon.r * 0.06}" r="${moon.r * 0.1}" fill="#c3a5e8" opacity="0.3"/><circle cx="${moon.x - moon.r * 0.05}" cy="${moon.y + moon.r * 0.4}" r="${moon.r * 0.12}" fill="#c3a5e8" opacity="0.22"/>
  <circle cx="${moon.x}" cy="${moon.y}" r="${moon.r * 1.22}" fill="none" stroke="#c9aaff" stroke-width="1.4" opacity="0.22"/>

  <ellipse cx="${w * 0.3}" cy="${horizon - 30}" rx="${w * 0.42}" ry="120" fill="#7a52d8" opacity="0.1" filter="url(#soft)"/>
  <ellipse cx="${w * 0.78}" cy="${horizon - 60}" rx="${w * 0.34}" ry="100" fill="#b06ad8" opacity="0.07" filter="url(#soft)"/>

  <g opacity="0.9">${skyline({ width: w, height: h, horizon, seed: seed + 1 })}</g>
  <rect x="0" y="${horizon}" width="${w}" height="${h - horizon}" fill="#0a0812"/>
  <ellipse cx="${w * 0.5}" cy="${horizon}" rx="${w * 0.62}" ry="170" fill="url(#horizonMist)"/>

  <path d="M0 ${h} L0 ${horizon + 150} L${w * 0.18} ${horizon + 120} L${w * 0.42} ${horizon + 168} L${w * 0.63} ${horizon + 128} L${w * 0.82} ${horizon + 176} L${w} ${horizon + 132} L${w} ${h} Z" fill="#080611"/>


  ${fireflies({ width: w, height: h, horizon, seed: seed + 2 })}

  <rect width="${w}" height="${h}" fill="none" stroke="#000" stroke-opacity="0.35" stroke-width="2"/>
</svg>`;
}

const desktop = makeSvg({
	width: 2560,
	height: 1440,
	horizon: 1040,
	moon: { x: 1960, y: 380, r: 158 },
	seed: 20260711,
	cat: { x: 2036, y: 1000, s: 1.5, flip: 1 },
});

const mobile = makeSvg({
	width: 1080,
	height: 1920,
	horizon: 1360,
	moon: { x: 760, y: 470, r: 142 },
	seed: 987654,
	cat: { x: 800, y: 1300, s: 1.35, flip: 1 },
});

fs.writeFileSync("src/assets/images/kuroneko-banner-desktop.svg", desktop);
fs.writeFileSync("src/assets/images/kuroneko-banner-mobile.svg", mobile);

for (const job of [
	{
		src: "src/assets/images/kuroneko-banner-desktop.svg",
		out: "src/assets/images/kuroneko-banner-desktop.png",
		w: 2560,
		h: 1440,
	},
	{
		src: "src/assets/images/kuroneko-banner-mobile.svg",
		out: "src/assets/images/kuroneko-banner-mobile.png",
		w: 1080,
		h: 1920,
	},
]) {
	await sharp(job.src, { density: 96 })
		.resize(job.w, job.h)
		.png({ compressionLevel: 9 })
		.toFile(job.out);
	console.log("wrote", job.out);
}
