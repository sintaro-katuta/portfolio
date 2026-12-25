import assert from "node:assert/strict";
import test from "node:test";
import { articleList, articleSnapshot } from "../data/articles.mjs";

const item = {
	id: "23456789012345678abc",
	title: "  記事のタイトル  ",
	created_at: "2026-12-01T15:00:00Z",
	tags: [{ name: "Vue" }, { name: "Vue" }, { name: " " }, null],
	likes_count: 0,
};

test("記事日付は日本時間とし、新しい記事が上に来る", () => {
	const older = {
		...item,
		id: "11111111111111111111",
		created_at: "2026-12-01T14:59:59Z",
	};
	const result = articleList([older, item]);
	assert.deepEqual(
		result.map((article) => article.date),
		["2026-12-02", "2026-12-01"],
	);
	assert.deepEqual(result[0].tags, ["Vue"]);
	assert.equal(result[0].likes, 0);
});

test("不正な記事、非公開記事、重複したIDを除外する", () => {
	for (const data of [undefined, {}, null, "bad"])
		assert.deepEqual(articleList(data), []);
	assert.deepEqual(
		articleList([
			null,
			{ ...item, id: "https://example.org" },
			{ ...item, private: true },
			{ ...item, title: " " },
			{ ...item, created_at: "bad date" },
		]),
		[],
	);
	const result = articleList([item, { ...item, tags: null, likes_count: -1 }]);
	assert.equal(result.length, 1);
	assert.deepEqual(result[0].tags, []);
	assert.equal(result[0].likes, undefined);
});

test("障害時の一覧にはリンク、公開日、タイトルとタグに必要な値だけを残す", () => {
	assert.deepEqual(
		articleSnapshot([
			{
				...item,
				body: "text",
				user: { id: "author" },
				url: "https://example.org",
			},
		]),
		[
			{
				id: item.id,
				title: "記事のタイトル",
				date: "2026-12-02",
				tags: ["Vue"],
			},
		],
	);
});
