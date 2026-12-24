import assert from "node:assert/strict";
import test from "node:test";
import { fetchArticles } from "../server/lib/qiita.mjs";

test("only public article fields reach the blog", async () => {
	const article = {
		id: "public",
		private: false,
		body: "not needed",
		title: "Public article",
		user: { id: "author", other: "hidden" },
		tags: [{ name: "Nuxt", other: "hidden" }],
	};
	const articles = await fetchArticles(async (url, options) => {
		assert.equal(url, "https://qiita.com/api/v2/users/sintaro-katuta/items");
		assert.equal(options.redirect, "manual");
		return Response.json([
			article,
			{ ...article, id: "private", private: true },
			{ ...article, id: "unknown", private: undefined },
		]);
	});
	assert.deepEqual(JSON.parse(JSON.stringify(articles)), [
		{
			id: "public",
			title: "Public article",
			user: { id: "author" },
			tags: [{ name: "Nuxt" }],
		},
	]);
});

test("public article requests omit credentials and accept an empty list", async () => {
	const articles = await fetchArticles(async (url, options) => {
		const { headers } = new Request(url, options);
		assert.equal(headers.has("Authorization"), false);
		assert.equal(headers.has("Cookie"), false);
		return Response.json([]);
	});
	assert.deepEqual(articles, []);
});

test("rate limits are reported as an upstream failure", async () => {
	await assert.rejects(
		fetchArticles(async () => new Response(null, { status: 429 })),
		{ message: "Qiita unavailable" },
	);
});

test("an upstream redirect is rejected without following its location", async () => {
	let requests = 0;
	await assert.rejects(
		fetchArticles(async (_, options) => {
			requests++;
			assert.equal(options.redirect, "manual");
			return Response.redirect("https://example.org/", 302);
		}),
		{ message: "Qiita unavailable" },
	);
	assert.equal(requests, 1);
});

test("errors do not echo upstream response data", async () => {
	await assert.rejects(
		fetchArticles(async () => new Response("private", { status: 500 })),
		{ message: "Qiita unavailable" },
	);
});
