import { expect, test } from "@playwright/test";

test("自サイトのAPIから記事を表示し、ブラウザからQiita APIを直接呼ばない", async ({
	page,
}) => {
	const origin = "http://localhost:3000";
	const title = "公開記事のテスト";
	let directCalls = 0;
	await page.route("https://qiita.com/api/**", (route) => {
		directCalls++;
		return route.abort();
	});
	await page.route(`${origin}/api/articles`, (route) =>
		route.fulfill({
			json: [
				{
					id: "0123456789abcdefabcd",
					title,
					created_at: "2026-12-01T12:00:00+09:00",
					user: {
						id: "example",
						name: "Example",
						profile_image_url: "/favicon.ico",
					},
					tags: [{ name: "Web" }],
					likes_count: 3,
					url: "https://qiita.com/example/items/0123456789abcdefabcd",
				},
			],
		}),
	);
	// Enter through the client router so the fixture also covers SSR-enabled pages.
	await page.goto(origin, { waitUntil: "networkidle" });
	await page.locator('a[href="/blog"]:visible').first().click();
	await expect(page).toHaveURL(`${origin}/blog`);
	await expect(page.locator(".article")).toHaveCount(1);
	await expect(page.locator(".article .title, .article h3")).toHaveText(title);
	expect(directCalls).toBe(0);
});
