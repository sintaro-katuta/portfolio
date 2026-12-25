import { expect, test } from "@playwright/test";

test("自サイトのAPIから記事を表示し、ブラウザからQiita APIを直接呼ばない", async ({
	page,
}) => {
	const title = "公開記事のテスト";
	let directCalls = 0;
	await page.route("https://qiita.com/api/**", (route) => {
		directCalls++;
		return route.abort();
	});
	await page.route("**/api/articles", (route) =>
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
	await page.goto("/", { waitUntil: "networkidle" });
	await page.locator('a[href="/blog"]:visible').first().click();
	await expect(page).toHaveURL(/\/blog$/);
	await expect(page.locator(".article")).toHaveCount(1);
	await expect(page.locator(".article-title")).toHaveText(title);
	await expect(page.locator(".article")).toHaveAttribute(
		"href",
		"https://qiita.com/sintaro-katuta/items/0123456789abcdefabcd",
	);
	await expect(page.locator(".article .likes")).toContainText("3");
	await expect(page.locator(".article time")).toHaveAttribute(
		"datetime",
		"2026-12-01",
	);
	expect(directCalls).toBe(0);
});

test("API障害時も保存済みの記事からQiitaへ移動できる", async ({ page }) => {
	await page.route("**/api/articles", (route) =>
		route.fulfill({ status: 502, json: { message: "Qiita unavailable" } }),
	);
	await page.goto("/blog");
	await expect(
		page.getByRole("status").filter({ hasText: "保存済み" }),
	).toBeVisible();
	const articles = page.locator("a.article");
	expect(await articles.count()).toBeGreaterThan(0);
	await expect(articles.first()).toHaveAttribute(
		"href",
		/^https:\/\/qiita\.com\/sintaro-katuta\/items\/[a-f0-9]{20}$/,
	);
});
