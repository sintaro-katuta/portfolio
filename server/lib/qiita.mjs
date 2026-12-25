const endpoint = "https://qiita.com/api/v2/users/sintaro-katuta/items";

export async function fetchArticles(token, request = fetch) {
	const response = await request(endpoint, {
		headers: token ? { Authorization: `Bearer ${token}` } : {},
		// Reject all redirects via response.ok below. Workers predating
		// 2026-12-22 do not support redirect: "error".
		redirect: "manual",
		signal: AbortSignal.timeout(8000),
	});
	if (!response.ok) throw new Error("Qiita unavailable");
	const items = await response.json();
	return items
		.filter((item) => item.private === false)
		.map(
			({
				id,
				title,
				url,
				description,
				tags,
				user,
				likes_count,
				created_at,
			}) => ({
				id,
				title,
				url,
				description,
				tags: tags.map(({ name }) => ({ name })),
				user: {
					id: user.id,
					name: user.name,
					profile_image_url: user.profile_image_url,
				},
				likes_count,
				created_at,
			}),
		);
}
