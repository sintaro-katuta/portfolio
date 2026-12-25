<script setup lang="ts">
const route = useRoute();
const origin = "https://portfolio.sintaro-katuta.com";
const title = "Sintaro Katuta — 勝田 紳太郎";
useHead(() => ({
	titleTemplate: (page) => (page ? `${page} | ${title}` : title),
	link: [{ rel: "canonical", href: origin + route.path }],
}));
useSeoMeta({
	ogType: "website",
	ogSiteName: title,
	ogLocale: "ja_JP",
	ogUrl: () => origin + route.path,
	ogImage: `${origin}/images/portfolio.jpg?v=20261225`,
	ogImageType: "image/jpeg",
	ogImageWidth: 1200,
	ogImageHeight: 630,
	ogImageAlt:
		"Sintaro Katuta（勝田 紳太郎）。川辺でノートパソコンを開く丸眼鏡の開発者と白い猫",
	twitterCard: "summary_large_image",
});
</script>

<template>
  <div id="top">
    <a class="skip" href="#main">本文へ移動</a>
    <NuxtRouteAnnouncer />
    <Header />
    <main id="main" tabindex="-1">
      <NuxtPage />
    </main>
    <footer class="site-footer">
      <div class="wrap footer-inner">
        <small lang="en">© {{ new Date().getFullYear() }} Sintaro Katuta</small>
        <a class="text-link" href="#top">ページ上部へ <SiteIcon name="up" /></a>
      </div>
    </footer>
  </div>
</template>
