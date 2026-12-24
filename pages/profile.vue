<script setup lang="ts">
const description =
	"大阪でWebサービスやアプリをつくっている勝田紳太郎のプロフィールです。";
useSeoMeta({
	title: "Profile",
	ogTitle: "Profile | Sintaro Katuta",
	description,
	ogDescription: description,
});
</script>

<template>
  <div class="wrap subpage narrow">
    <SectionHeading section="profile" page />
    <ProfileSummary page />
    <dl class="profile-info">
      <div><dt>拠点</dt><dd>大阪、日本</dd></div>
      <div><dt>生年月日</dt><dd><time datetime="2002-08-25">2002年8月25日</time></dd></div>
      <div><dt>得意な言語</dt><dd>JavaScript、TypeScript、Python</dd></div>
      <div><dt>趣味</dt><dd>コレクション、ゲーム、ガジェット</dd></div>
    </dl>
    <NuxtLink class="text-link" to="/works">つくったものを見る <SiteIcon name="arrow" /></NuxtLink>
  </div>
</template>
