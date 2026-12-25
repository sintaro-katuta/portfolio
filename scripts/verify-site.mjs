import { appendFile, readFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { articleList } from "../data/articles.mjs";

const config = JSON.parse(
	await readFile(new URL("../wrangler.jsonc", import.meta.url)),
);
const origin = `https://${config.routes[0].pattern}`;
const local = process.argv.includes("--local");
const release = process.argv.includes("--release");
const preview = process.argv.includes("--pr");
const number = process.argv[process.argv.indexOf("--pr") + 1];
if (preview && (local || !/^[1-9]\d*$/.test(number)))
	throw new Error("--pr requires a positive PR number without --local");
const target = preview
	? `https://pr-${number}-${config.name}.sintaro-katuta.workers.dev`
	: local
		? "http://127.0.0.1:8787"
		: origin;
const pages = ["/", "/works", "/blog", "/profile"];
const manifest = "/_nuxt/builds/latest.json";
const build = release
	? JSON.parse(await readFile(`.output/public${manifest}`, "utf8")).id
	: null;
if (release && !build) throw new Error("missing Nuxt build ID");

async function check(path) {
	const response = await fetch(target + path, {
		redirect: "manual",
		headers: {
			Accept:
				path === "/api/articles" || path === manifest
					? "application/json"
					: "text/html",
		},
		signal: AbortSignal.timeout(20000),
	});
	const status = response.status;
	const expected = path === "/page-not-found-check" ? 404 : 200;
	if (status !== expected)
		throw new Error(`HTTP ${status} (expected ${expected})`);
	if (
		path.startsWith("/images/") ||
		path === "/icon.png" ||
		path === "/favicon.ico"
	) {
		if (
			!response.headers.get("content-type")?.startsWith("image/") ||
			(await response.arrayBuffer()).byteLength < 500
		) {
			throw new Error("invalid image");
		}
		return status;
	}
	const body = await response.text();
	if (path === manifest) {
		if (JSON.parse(body).id !== build) throw new Error("stale Nuxt build");
		return `${status} (build ${build})`;
	}
	if (/QIITA_ACCESS_TOKEN|Bearer [a-z0-9-_]{12}/i.test(body))
		throw new Error("credential reference in response");
	if (pages.includes(path)) {
		if (preview && !response.headers.get("x-robots-tag")?.includes("noindex"))
			throw new Error("missing noindex on preview");
		if (
			!body.includes(`<link rel="canonical" href="${origin + path}">`) ||
			!body.includes("<h1") ||
			!body.includes("Sintaro Katuta")
		) {
			throw new Error("missing prerendered content or canonical URL");
		}
		if (!body.includes('lang="ja"')) throw new Error("missing language");
	}
	if (
		path === "/sitemap.xml" &&
		!pages.every((url) => body.includes(`<loc>${origin + url}</loc>`))
	) {
		throw new Error("incomplete sitemap");
	}
	if (path === "/robots.txt" && !body.includes(`${origin}/sitemap.xml`))
		throw new Error("missing sitemap URL");
	if (
		path === "/page-not-found-check" &&
		!body.includes("ページが見つかりません")
	)
		throw new Error("missing error page");
	if (path === "/api/articles") {
		const data = JSON.parse(body);
		const articles = articleList(data);
		if (
			!articles.length ||
			articles.length !== data.length ||
			data.some(
				(item) =>
					"body" in item || "rendered_body" in item || "private" in item,
			)
		) {
			throw new Error("unexpected article metadata");
		}
		return `${status} (${articles.length} articles)`;
	}
	return status;
}

console.log(target);
async function verify(path) {
	for (let attempt = 1; ; attempt++) {
		try {
			console.log(path, await check(path));
			return;
		} catch (error) {
			console.error(path, error.cause?.code ?? error.message);
			if (!release || attempt >= 6) {
				process.exitCode = 1;
				return;
			}
			await delay(5000);
		}
	}
}

// Wait for the new deployment before validating the other responses.
if (release) await verify(manifest);
if (!process.exitCode) {
	const paths = [
		...pages,
		"/sitemap.xml",
		"/robots.txt",
		"/api/articles",
		"/page-not-found-check",
		"/images/scene/osaka-day.webp",
		"/images/scene/osaka-night.webp",
		"/images/scene/osaka-mobile-day.webp",
		"/images/scene/osaka-mobile-night.webp",
		"/images/portfolio.jpg",
		"/favicon.ico",
		"/icon.png",
	];
	await Promise.all(paths.map(verify));
}
if (!process.exitCode && process.env.GITHUB_OUTPUT) {
	await appendFile(process.env.GITHUB_OUTPUT, `url=${target}/\n`);
}
