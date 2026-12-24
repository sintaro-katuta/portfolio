<script setup lang="ts">
import { type Category, categories, github, works } from "~/data/works";

const description =
	"個人で開発したWebサービス、デスクトップ・モバイルアプリ、ブラウザゲームの一覧です。";
useSeoMeta({
	title: "Works",
	ogTitle: "Works | Sintaro Katuta",
	description,
	ogDescription: description,
});

const filter = ref<Category | "すべて">("すべて");
const visibleWorks = computed(() =>
	works.filter(
		(item) => filter.value === "すべて" || item.category === filter.value,
	),
);
</script>

<template>
  <div class="wrap subpage">
    <SectionHeading section="works" page />
    <div class="filters" role="group" aria-label="作品の種類">
      <button v-for="option in ['すべて', ...categories] as const" :key="option" type="button"
        :aria-pressed="filter === option" @click="filter = option">
        {{ option }}
      </button>
    </div>
    <span class="sr-only" role="status">{{ visibleWorks.length }}件の作品</span>
    <WorkGrid :items="visibleWorks" page />
    <p class="more">
      <a :href="github + '?tab=repositories'" target="_blank" rel="noopener noreferrer" class="text-link">
        <SiteIcon name="github" /> GitHubで他のプロジェクトを見る <SiteIcon name="external" />
      </a>
    </p>
  </div>
</template>
