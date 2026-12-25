<script setup lang="ts">
import featuredArticles from "~/data/articles.json";
import { articleList } from "~/data/articles.mjs";
import { qiita } from "~/data/works";

const props = defineProps<{ limit?: number }>();
const { data, status } = useFetch("/api/articles", {
	server: false,
	transform: articleList,
});
const articles = computed(() =>
	(data.value?.length ? data.value : featuredArticles).slice(0, props.limit),
);
</script>

<template>
  <div>
    <p v-if="!limit && (status === 'error' || (status === 'success' && !data?.length))" class="notice" role="status">
      保存済みの一覧を表示しています。<a :href="qiita" target="_blank" rel="noopener noreferrer">最新の記事をQiitaで見る</a>
    </p>
    <ul class="article-list">
      <li v-for="article in articles" :key="article.id">
        <a :href="qiita + '/items/' + article.id" target="_blank" rel="noopener noreferrer" class="article">
          <time :datetime="article.date">{{ article.date.replaceAll('-', '.') }}</time>
          <div class="article-body">
            <component :is="limit ? 'h3' : 'h2'" class="article-title">{{ article.title }}</component>
            <div class="article-meta">
              <span v-for="tag in article.tags" :key="tag">#{{ tag }}</span>
              <span v-if="'likes' in article && article.likes != null" class="likes">
                <SiteIcon name="heart" /> {{ article.likes }}<span class="sr-only">いいね</span>
              </span>
            </div>
          </div>
          <SiteIcon name="external" /><span class="sr-only">Qiitaで読む（別タブ）</span>
        </a>
      </li>
    </ul>
  </div>
</template>
