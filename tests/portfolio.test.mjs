import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { categories, works } from "../data/works.ts";

test("作品ごとに名前、リポジトリ、紹介文と表示用の画像がある", async () => {
	assert.ok(works.length >= 17);
	assert.equal(new Set(works.map((work) => work.name)).size, works.length);
	assert.equal(new Set(works.map((work) => work.repo)).size, works.length);
	assert.deepEqual(
		new Set(works.map((work) => work.category)),
		new Set(categories),
	);
	for (const work of works) {
		assert.match(work.repo, /^[\w.-]+$/);
		assert.ok(work.name && work.description && work.technologies.length);
		const images = [work.icon];
		if (work.image) images.push(`/images/works/${work.image}`);
		for (const path of images) {
			assert.match(path, /^\/[\w/-]+\.(png|webp|svg|jpg)$/);
			const file = new URL(`../public${path}`, import.meta.url);
			assert.ok((await readFile(file)).length > 0, path);
		}
		if (work.link) assert.equal(new URL(work.link.url).protocol, "https:");
	}
});

test("Cloudflareの配信先と公開ページのURLが一致する", async () => {
	const config = JSON.parse(
		await readFile(new URL("../wrangler.jsonc", import.meta.url), "utf8"),
	);
	assert.deepEqual(config.routes, [
		{ pattern: "portfolio.sintaro-katuta.com", custom_domain: true },
	]);
	assert.equal(config.workers_dev, false);
	assert.equal(config.preview_urls, true);
	assert.deepEqual(config.previews, {});
	const vercel = JSON.parse(
		await readFile(new URL("../vercel.json", import.meta.url), "utf8"),
	);
	assert.equal(vercel.git.deploymentEnabled, false);
	const base = `https://${config.routes[0].pattern}`;
	const sitemap = await readFile(
		new URL("../public/sitemap.xml", import.meta.url),
		"utf8",
	);
	const robots = await readFile(
		new URL("../public/robots.txt", import.meta.url),
		"utf8",
	);
	for (const page of ["/", "/blog", "/works", "/profile"]) {
		assert.ok(sitemap.includes(`<loc>${base}${page}</loc>`));
	}
	assert.ok(robots.includes(`${base}/sitemap.xml`));
});
