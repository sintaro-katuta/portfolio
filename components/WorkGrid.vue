<script setup lang="ts">
import { github, type Work } from "~/data/works";

defineProps<{ items: Work[]; page?: boolean }>();
</script>

<template>
  <div class="work-grid">
    <article v-for="(work, index) in items" :key="work.repo" class="work-card">
      <div v-if="work.image" class="work-art">
        <img :src="'/images/works/' + work.image" alt="" width="960" height="540"
          :loading="index < 3 ? 'eager' : 'lazy'" />
      </div>
      <div v-else class="work-art artwork-icon" :data-tone="work.tone">
        <WorkIcon :work="work" />
      </div>
      <div class="work-content">
        <div class="work-title">
          <component :is="page ? 'h2' : 'h3'" class="work-name">
            <a :href="work.link?.url || github + '/' + work.repo" class="work-link" target="_blank" rel="noopener noreferrer">
              {{ work.name }}
              <span class="sr-only">{{ work.link?.label || "GitHubで見る" }}（別タブ）</span>
            </a>
          </component>
          <a v-if="work.link" class="repo-link icon-button" :href="github + '/' + work.repo"
            target="_blank" rel="noopener noreferrer" :aria-label="work.name + ' のGitHub（別タブ）'" title="GitHub">
            <SiteIcon name="github" />
          </a>
        </div>
        <p>{{ work.description }}</p>
        <ul class="tags" aria-label="使用技術">
          <li v-for="tech in work.technologies" :key="tech">{{ tech }}</li>
        </ul>
        <span class="visit" aria-hidden="true">{{ work.link?.label || "GitHubで見る" }} <SiteIcon name="external" /></span>
      </div>
    </article>
  </div>
</template>
