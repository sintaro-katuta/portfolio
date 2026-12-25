<script setup lang="ts">
const description =
	"Webエンジニア、勝田紳太郎のポートフォリオ。これまでにつくったWebサービス、アプリ、ゲームやツールと、Qiitaの記事を紹介しています。";
useSeoMeta({
	description,
	ogTitle: "Sintaro Katuta — 勝田 紳太郎",
	ogDescription: description,
});
</script>

<template>
  <div>
    <section class="hero" aria-labelledby="title">
      <div class="hero-art" aria-hidden="true" />
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <p class="role" lang="en"><SiteIcon name="code" /> Web Developer</p>
          <h1 id="title" lang="en">Sintaro Katuta<span aria-hidden="true" /></h1>
          <p class="introduction">勝田 紳太郎です。<br />個人でWebアプリやゲームをつくっています。</p>
          <SocialLinks />
        </div>
      </div>
    </section>

    <section class="wrap home-section" aria-labelledby="works">
      <WorksGallery />
    </section>

    <section class="wrap home-section" aria-labelledby="blog">
      <SectionHeading section="blog">
        <NuxtLink class="text-link" to="/blog" aria-label="記事をすべて見る">すべて見る <SiteIcon name="arrow" /></NuxtLink>
      </SectionHeading>
      <ArticleList :limit="3" />
    </section>

    <section class="wrap home-section" aria-labelledby="profile">
      <SectionHeading section="profile">
        <NuxtLink class="text-link" to="/profile">詳しく見る <SiteIcon name="arrow" /></NuxtLink>
      </SectionHeading>
      <ProfileSummary />
    </section>
  </div>
</template>
