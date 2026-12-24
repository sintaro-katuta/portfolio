// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2024-11-01",
	srcDir: ".",
	devtools: { enabled: false },
	modules: ["@nuxt/ui"],
	ui: { fonts: false },
	css: ["~/assets/css/main.css"],
});
