<script setup lang="ts">
import { github, qiita } from "~/data/works";
</script>

<template>
  <div class="social-links">
    <a :href="github" target="_blank" rel="noopener noreferrer" aria-label="GitHub（別タブ）">
      <SiteIcon name="github" /> GitHub <SiteIcon name="external" />
    </a>
    <a :href="qiita" target="_blank" rel="noopener noreferrer" aria-label="Qiita（別タブ）">
      <img src="/images/qiita-icon.png" alt="" width="21" height="21" /> Qiita <SiteIcon name="external" />
    </a>
  </div>
</template>
