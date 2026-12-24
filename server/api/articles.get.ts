import { fetchArticles } from "../lib/qiita.mjs";

export default defineCachedEventHandler(
	async () => {
		try {
			return await fetchArticles();
		} catch {
			// Keep upstream error details out of the public response.
			throw createError({
				statusCode: 502,
				statusMessage: "Qiita unavailable",
			});
		}
	},
	{ maxAge: 300, getKey: () => "public-articles" },
);
