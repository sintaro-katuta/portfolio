import { defineConfig, devices } from "@playwright/test";

const external = process.env.PLAYWRIGHT_BASE_URL;
const built = !!process.env.CI;
const baseURL = external || `http://127.0.0.1:${built ? 8787 : 3000}`;

export default defineConfig({
	testDir: "./tests/pages",
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 2 : 0,
	workers: process.env.CI ? 1 : undefined,
	reporter: [["html", { open: "never" }]],
	use: {
		baseURL,
		trace: "on-first-retry",
		locale: "ja-JP",
		reducedMotion: "reduce",
	},
	projects: [
		{ name: "chromium", use: devices["Desktop Chrome"] },
		{ name: "firefox", use: devices["Desktop Firefox"] },
		{ name: "webkit", use: devices["Desktop Safari"] },
	],
	webServer: external
		? undefined
		: {
				command: built
					? "npm run cf:preview"
					: "npm run dev -- --host 127.0.0.1 --port 3000",
				url: baseURL,
				reuseExistingServer: !process.env.CI,
				timeout: 120000,
			},
});
