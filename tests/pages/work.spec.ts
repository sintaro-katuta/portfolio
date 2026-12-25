import { expect, test } from "@playwright/test";
import { github, works } from "../../data/works";

test("公開サービスとソースコードのリンクを区別する", async ({ page }) => {
	await page.goto("/works");
	const cards = page.getByRole("article");
	await expect(cards).toHaveCount(works.length);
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
		["ツール", "タイピング記録", "月影機関"],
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

test("スマホで全作品をアイコンと名前だけの4列に切り替え、一覧と再読み込みでも選択を保つ", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.route("**/api/articles", (route) => route.fulfill({ json: [] }));
	await page.goto("/", { waitUntil: "networkidle" });
	const grid = page.getByRole("button", { name: "グリッド表示" });
	const cards = page.getByRole("button", { name: "カード表示" });
	const links = page.locator(".app-grid .app-link");
	const destinations = works.map(
		(work) => work.link?.url || `${github}/${work.repo}`,
	);
	await expect(cards).toHaveAttribute("aria-pressed", "true");
	expect(
		await page
			.locator(".work-link, .app-link")
			.evaluateAll((items) => items.map((item) => item.getAttribute("href"))),
	).toEqual(destinations);
	await grid.press("Enter");
	await expect(grid).toHaveAttribute("aria-pressed", "true");
	await expect(cards).toHaveAttribute("aria-pressed", "false");
	await expect(page.locator(".work-card, .work-directory")).toHaveCount(0);
	await expect(links).toHaveText(works.map((work) => work.name));
	await expect(links.locator(".app-icon img")).toHaveCount(works.length);
	expect(
		await links.evaluateAll((items) =>
			items.map((item) => item.getAttribute("href")),
		),
	).toEqual(destinations);
	for (const width of [390, 320]) {
		await page.setViewportSize({ width, height: 844 });
		const columns = await page
			.locator(".app-grid")
			.evaluate(
				(el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
			);
		expect(columns).toBe(4);
		expect(
			await page.evaluate(() => document.documentElement.scrollWidth),
		).toBe(width);
	}
	await page.getByRole("link", { name: "作品を種類別に見る" }).click();
	await expect(page).toHaveURL(/\/works$/);
	await expect(links).toHaveCount(works.length);
	await page.reload({ waitUntil: "networkidle" });
	await expect(grid).toHaveAttribute("aria-pressed", "true");
	await expect(links).toHaveCount(works.length);
	await cards.click();
	await expect(page.locator(".work-card")).toHaveCount(works.length);
	await expect(links).toHaveCount(0);
});

test("グリッドとカードの切り替えで作品の絞り込みを維持する", async ({
	page,
}) => {
	await page.goto("/works", { waitUntil: "networkidle" });
	const games = works.filter((work) => work.category === "ゲーム");
	const filter = page.getByRole("button", { name: "ゲーム" });
	await filter.click();
	await page.getByRole("button", { name: "グリッド表示" }).click();
	await expect(page.locator(".app-grid .app-link")).toHaveText(
		games.map((work) => work.name),
	);
	await expect(filter).toHaveAttribute("aria-pressed", "true");
	await page.getByRole("button", { name: "カード表示" }).click();
	await expect(page.getByRole("article")).toHaveCount(games.length);
	await expect(filter).toHaveAttribute("aria-pressed", "true");
});
