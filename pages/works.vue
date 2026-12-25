<script setup lang="ts">
const description =
	"これまでにつくったWebサービス、デスクトップ・モバイルアプリ、ゲーム、ツールの一覧です。";
useSeoMeta({
	title: "Works",
	ogTitle: "Works | Sintaro Katuta",
	description,
	ogDescription: description,
});
</script>

<template>
  <div class="wrap subpage">
    <WorksGallery page />
  </div>
</template>
