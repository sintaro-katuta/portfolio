import { expect, test } from "@playwright/test";

test("公開サービスとソースコードのリンクを区別する", async ({ page }) => {
	await page.goto("/works");
	const cards = page.getByRole("article");
	expect(await cards.count()).toBeGreaterThanOrEqual(7);
	const radio = cards.filter({ hasText: "ながら放送" });
	await expect(radio.getByRole("link", { name: /番組を聴く/ })).toHaveAttribute(
		"href",
		"https://nagara-broadcast.sintaro-katuta.com",
	);
	await expect(radio.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
		"href",
		"https://github.com/sintaro-katuta/nagara-broadcast",
	);
	// The illustration shares the primary link's hit area. The repository
	// icon must remain independently clickable despite that overlay.
	await radio.scrollIntoViewIfNeeded();
	const destinations = await radio.evaluate((element) => {
		return ["img", ".repo-link"].map((selector) => {
			const box = element.querySelector(selector)?.getBoundingClientRect();
			if (!box) return null;
			return document
				.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)
				?.closest("a")
				?.getAttribute("href");
		});
	});
	expect(destinations).toEqual([
		"https://nagara-broadcast.sintaro-katuta.com",
		"https://github.com/sintaro-katuta/nagara-broadcast",
	]);
	await expect(
		cards.filter({ hasText: "MyTimes" }).locator(".work-link"),
	).toHaveAttribute("href", /\/releases\/latest$/);
	for (const card of await cards.all()) {
		await expect(card.getByRole("heading", { level: 2 })).not.toBeEmpty();
		await expect(card.locator("p")).not.toBeEmpty();
		await expect(card.locator(".work-link")).toHaveAttribute(
			"href",
			/^https:\/\//,
		);
		await card.locator("img").scrollIntoViewIfNeeded();
		await expect
			.poll(() => card.locator("img").evaluate((img) => img.naturalWidth))
			.toBeGreaterThan(0);
	}
});

test("作品の種類を切り替えて一覧を元に戻せる", async ({ page }) => {
	await page.goto("/works", { waitUntil: "networkidle" });
	const cards = page.getByRole("article");
	const all = await cards.count();
	for (const [category, expected, excluded] of [
		["ゲーム", "月影機関", "MyTimes"],
		["アプリ", "MyTimes", "ながら放送"],
		["Webサービス", "ながら放送", "わたわた"],
	]) {
		const button = page.getByRole("button", { name: category, exact: true });
		await button.click();
		await expect(button).toHaveAttribute("aria-pressed", "true");
		await expect(cards.filter({ hasText: expected })).toBeVisible();
		await expect(cards.filter({ hasText: excluded })).toHaveCount(0);
	}
	await page.getByRole("button", { name: "すべて", exact: true }).click();
	await expect(cards).toHaveCount(all);
});
