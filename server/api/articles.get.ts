import { fetchArticles } from "../lib/qiita.mjs";

export default defineCachedEventHandler(
	async () => {
		try {
			return await fetchArticles(process.env.QIITA_ACCESS_TOKEN);
		} catch {
			// Never include upstream request details or authorization headers.
			throw createError({
				statusCode: 502,
				statusMessage: "Qiita unavailable",
			});
		}
	},
	{ maxAge: 300, getKey: () => "public-articles" },
);
