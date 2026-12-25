// Qiita returns ISO 8601 timestamps. Show the publication date in Japan
// regardless of the visitor's time zone or the time zone of the build machine.
const japanDate = new Intl.DateTimeFormat("sv-SE", {
	timeZone: "Asia/Tokyo",
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
});

export function articleList(items) {
	if (!Array.isArray(items)) return [];
	const articles = new Map();
	for (const item of items) {
		if (
			!item ||
			item.private === true ||
			typeof item.id !== "string" ||
			!/^[0-9a-f]{20}$/.test(item.id) ||
			typeof item.title !== "string" ||
			!item.title.trim() ||
			typeof item.created_at !== "string" ||
			!Number.isFinite(Date.parse(item.created_at))
		)
			continue;
		const tags = (Array.isArray(item.tags) ? item.tags : [])
			.map((tag) => tag?.name)
			.filter((name) => typeof name === "string" && name.trim())
			.map((name) => name.trim());
		articles.set(item.id, {
			id: item.id,
			title: item.title.trim(),
			date: japanDate.format(new Date(item.created_at)),
			tags: [...new Set(tags)],
			likes:
				Number.isSafeInteger(item.likes_count) && item.likes_count >= 0
					? item.likes_count
					: undefined,
		});
	}
	return [...articles.values()].sort((a, b) => b.date.localeCompare(a.date));
}

// Save only the public metadata needed to keep links available during an outage.
export function articleSnapshot(items) {
	return articleList(items).map(({ id, title, date, tags }) => ({
		id,
		title,
		date,
		tags,
	}));
}
