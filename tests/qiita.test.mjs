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
	const articles = await fetchArticles("test-token", async (url, options) => {
		assert.equal(url, "https://qiita.com/api/v2/users/sintaro-katuta/items");
		assert.equal(options.headers.Authorization, "Bearer test-token");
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

test("no authorization header is sent without a token", async () => {
	const articles = await fetchArticles(undefined, async (_, options) => {
		assert.deepEqual(options.headers, {});
		return Response.json([]);
	});
	assert.deepEqual(articles, []);
});

test("an upstream redirect is rejected without following its location", async () => {
	let requests = 0;
	await assert.rejects(
		fetchArticles("test-token", async (_, options) => {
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
		fetchArticles(
			"test-token",
			async () => new Response("private", { status: 401 }),
		),
		{ message: "Qiita unavailable" },
	);
});
