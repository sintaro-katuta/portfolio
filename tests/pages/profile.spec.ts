import { expect, test } from "@playwright/test";

test("ヘッダーと自己紹介で同じプロフィール画像が読み込まれる", async ({
	page,
}) => {
	await page.route("**/api/articles", (route) => route.fulfill({ json: [] }));
	for (const path of ["/", "/profile"]) {
		await page.goto(path);
		const avatar = page.getByRole("img", {
			name: "勝田紳太郎のプロフィールアイコン",
		});
		await expect(avatar).toBeVisible();
		const source = await avatar.getAttribute("src");
		expect(source).toBeTruthy();
		await expect(page.locator(".brand img")).toHaveAttribute(
			"src",
			source ?? "",
		);
		await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
			"href",
			/^\/favicon\.ico\?v=.+/,
		);
		await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
			"href",
			/^\/icon\.png\?v=.+/,
		);
		await expect
			.poll(() =>
				avatar.evaluate((element) => {
					return (
						element instanceof HTMLImageElement &&
						element.naturalWidth > 0 &&
						element.naturalWidth === element.naturalHeight
					);
				}),
			)
			.toBe(true);
	}
});

test("トップとプロフィールは地域を強調せず、名前と活動を紹介する", async ({
	page,
}) => {
	for (const path of ["/", "/profile"]) {
		await page.goto(path);
		await expect(page.getByRole("main")).not.toContainText("大阪");
		for (const selector of [
			'meta[name="description"]',
			'meta[property="og:description"]',
			'meta[property="og:image:alt"]',
		]) {
			await expect(page.locator(selector)).toHaveAttribute(
				"content",
				/^(?!.*大阪).+/,
			);
		}
	}
});

test("プロフィールに名前、趣味と技術を掲載する", async ({ page }) => {
	await page.goto("/profile");
	const main = page.getByRole("main");
	await expect(main.getByRole("heading", { level: 2 })).toContainText(
		"勝田 紳太郎",
	);
	for (const term of ["趣味", "ガジェット", "得意な言語", "Python"]) {
		await expect(main).toContainText(term);
	}
	await expect(
		main.getByRole("link", { name: "つくったものを見る" }),
	).toHaveAttribute("href", "/works");
});

test("プロフィールから本人のGitHubとQiitaを別タブで開ける", async ({
	page,
}) => {
	await page.goto("/profile");
	for (const host of ["github", "qiita"]) {
		const link = page
			.getByRole("main")
			.getByRole("link", { name: new RegExp(host, "i") });
		await expect(link).toHaveAttribute(
			"href",
			`https://${host}.com/sintaro-katuta`,
		);
		await expect(link).toHaveAttribute("target", "_blank");
		await expect(link).toHaveAttribute("rel", /noopener/);
	}
});
