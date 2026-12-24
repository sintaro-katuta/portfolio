<script setup lang="ts">
import { qiita } from "~/data/works";

const description =
	"勝田紳太郎がQiitaに書いた、個人開発やWeb技術に関する記事です。";
useSeoMeta({
	title: "Articles",
	ogTitle: "Articles | Sintaro Katuta",
	description,
	ogDescription: description,
});
</script>

<template>
  <div class="wrap subpage narrow">
    <SectionHeading section="blog" page />
    <ArticleList />
    <p class="more">
      <a :href="qiita" target="_blank" rel="noopener noreferrer" class="text-link">
        Qiitaですべての記事を見る <SiteIcon name="external" />
      </a>
    </p>
  </div>
</template>
