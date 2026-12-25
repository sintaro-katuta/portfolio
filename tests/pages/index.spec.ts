import { expect, test } from "@playwright/test";
import { works } from "../../data/works";

test.beforeEach(async ({ page }) => {
	await page.route("**/api/articles", (route) => route.fulfill({ json: [] }));
});

test("トップから全作品・記事・プロフィールへ移動できる", async ({ page }) => {
	await page.goto("/");
	await expect(page.getByRole("heading", { level: 1 })).toHaveText(
		"Sintaro Katuta",
	);
	await expect(
		page.getByRole("navigation").getByRole("link", { name: "Home" }),
	).toHaveAttribute("aria-current", "page");
	await expect(page.locator(".work-card")).toHaveCount(3);
	await expect(page.locator(".work-directory .app-link")).toHaveCount(
		works.length - 3,
	);
	await expect(page.locator(".article")).toHaveCount(3);
	for (const [name, path] of [
		["作品を種類別に見る", "/works"],
		["記事をすべて見る", "/blog"],
		["詳しく見る", "/profile"],
	]) {
		await expect(page.getByRole("link", { name })).toHaveAttribute(
			"href",
			path,
		);
	}
});

test("スマホのナビゲーションをキーボードで開閉し、作品一覧に遷移できる", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/", { waitUntil: "networkidle" });
	const toggle = page.getByRole("button", { name: /メニュー/ });
	const nav = page.getByRole("navigation", { name: "メイン" });
	await expect(nav).toBeHidden();
	await toggle.press("Enter");
	await expect(nav).toBeVisible();
	await page.keyboard.press("Tab");
	await page.keyboard.press("Escape");
	await expect(nav).toBeHidden();
	await expect(toggle).toBeFocused();
	await toggle.click();
	await nav.getByRole("link", { name: "Works" }).click();
	await expect(page).toHaveURL(/\/works$/);
	await expect(nav).toBeHidden();
	await expect(page.getByRole("heading", { level: 1 })).toContainText("Works");
});

test("夜景への切り替えが再読み込み後も維持される", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/", { waitUntil: "networkidle" });
	await page.getByRole("button", { name: "ダークモードに切り替える" }).click();
	await expect(page.locator(".hero-art")).toHaveCSS(
		"background-image",
		/osaka-mobile-night\.webp/,
	);
	await page.reload({ waitUntil: "networkidle" });
	await expect(page.locator("html")).toHaveAttribute("data-theme", "night");
	await page.setViewportSize({ width: 1280, height: 860 });
	await expect(page.locator(".hero-art")).toHaveCSS(
		"background-image",
		/osaka-night\.webp/,
	);
	await page.getByRole("button", { name: "ライトモードに切り替える" }).click();
	await expect(page.locator("html")).toHaveAttribute("data-theme", "day");
});

test("画面を狭めても各ページが横にはみ出さない", async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 640 });
	for (const path of ["/", "/works", "/blog", "/profile"]) {
		await page.goto(path);
		await page.evaluate(() => document.fonts.ready);
		expect(
			await page.evaluate(
				() => document.documentElement.scrollWidth - innerWidth,
			),
			path,
		).toBe(0);
	}
});

test.describe("JavaScriptを無効にした場合", () => {
	test.use({ javaScriptEnabled: false });
	test("全作品とQiitaへのリンクに直接アクセスできる", async ({ page }) => {
		await page.goto("/");
		await expect(page.locator(".work-link, .app-link")).toHaveCount(
			works.length,
		);
		await expect(page.locator(".work-link").first()).toHaveAttribute(
			"href",
			/^https:\/\//,
		);
		await expect(page.locator(".article").first()).toHaveAttribute(
			"href",
			/^https:\/\/qiita\.com\/sintaro-katuta\/items\//,
		);
		await page.getByRole("link", { name: "作品を種類別に見る" }).click();
		await expect(page.locator(".work-card")).toHaveCount(works.length);
		await expect(page.locator(".work-link").last()).toBeVisible();
	});
});
