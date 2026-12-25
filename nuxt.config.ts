export default defineNuxtConfig({
	compatibilityDate: "2026-11-30",
	srcDir: ".",
	devtools: { enabled: false },
	css: ["~/assets/css/main.css"],
	app: {
		head: {
			htmlAttrs: { lang: "ja" },
			link: [
				{
					rel: "icon",
					type: "image/x-icon",
					sizes: "16x16 32x32 48x48",
					href: "/favicon.ico?v=202606",
				},
				{
					rel: "apple-touch-icon",
					sizes: "180x180",
					href: "/icon.png?v=202606",
				},
				{
					rel: "preload",
					href: "/fonts/plus-jakarta-sans.ttf",
					as: "font",
					type: "font/ttf",
					crossorigin: "anonymous",
				},
			],
			script: [
				{
					innerHTML:
						"try{if(localStorage.getItem('theme')==='night')document.documentElement.dataset.theme='night'}catch{}",
				},
			],
		},
	},
	nitro: {
		preset: "cloudflare-module",
		prerender: { routes: ["/", "/works", "/blog", "/profile"] },
	},
});
