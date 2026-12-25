<script setup lang="ts">
import type { Work } from "~/data/works";

defineProps<{ work: Work }>();
</script>

<template>
  <span class="app-icon" :data-repo="work.repo">
    <img :src="work.icon" alt="" width="128" height="128" loading="lazy" />
  </span>
</template>
