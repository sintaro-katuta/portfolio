import { writeFile } from "node:fs/promises";
import { articleSnapshot } from "../data/articles.mjs";
import { fetchArticles } from "../server/lib/qiita.mjs";

const articles = articleSnapshot(await fetchArticles());
if (articles.length === 0)
	throw new Error("公開記事が見つからないため、保存を中止しました。");

await writeFile(
	new URL("../data/articles.json", import.meta.url),
	`${JSON.stringify(articles, null, "\t")}\n`,
);
console.log(`公開記事を${articles.length}件保存しました。`);
