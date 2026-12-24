<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();
const title =
	props.error.statusCode === 404
		? "ページが見つかりません"
		: "ページを表示できませんでした";
useSeoMeta({ title, robots: "noindex" });
</script>

<template>
  <main class="error-page">
    <ProfileAvatar :size="80" />
    <p>{{ error.statusCode }}</p>
    <h1>{{ title }}</h1>
    <a href="/" class="text-link"><SiteIcon name="back" /> ホームに戻る</a>
  </main>
</template>
