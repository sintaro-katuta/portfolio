<script setup lang="ts">
defineProps<{
	section: "works" | "blog" | "profile";
	page?: boolean;
}>();

const labels = {
	works: ["Works", "つくったもの"],
	blog: ["Articles", "Qiitaの記事"],
	profile: ["Profile", "自己紹介"],
};
</script>

<template>
  <div class="section-heading">
    <component :is="page ? 'h1' : 'h2'" :id="section" class="section-title">
      <svg v-if="section === 'works'" viewBox="0 0 24 22" aria-hidden="true" shape-rendering="crispEdges">
        <path fill="#654023" d="M1 3h1V2h8v1h2v1h9v1h1v4h2v5h-1v4h-1v2H1v-1H0V4h1z"/>
        <path fill="#ffa52c" d="M2 3h8v1h1v1h10v10H1V4h1z"/>
        <path fill="#fff7d6" d="M4 7h16v6H4z"/>
        <path fill="#854a21" d="M3 9h20v4h-1v4h-1v2H1v-3h1v-4h1z"/>
        <path fill="#ffcb42" d="M4 10h19v3h-1v4h-1v2H2v-3h1v-4h1z"/>
        <path fill="#fff19a" d="M4 10h18v1H4zm-1 3h1v3H3z"/>
        <path fill="#f99920" d="M2 18h19v1H2z"/>
      </svg>
      <svg v-else-if="section === 'blog'" viewBox="0 0 24 22" aria-hidden="true" shape-rendering="crispEdges">
        <path fill="#15394a" d="M4 1h16v20H3V2h1z"/>
        <path fill="#34b585" d="M4 2h15v15H4z"/>
        <path fill="#8ef2c1" d="M5 2h2v15H5z"/>
        <path fill="#fff" d="M4 18h15v2H4zm5-13h8v4H9z"/>
        <path fill="#15394a" d="M10 6h6v1h-6z"/>
      </svg>
      <svg v-else viewBox="0 0 24 22" aria-hidden="true" shape-rendering="crispEdges">
        <path fill="#25335c" d="M2 4h20v1h1v1h1v12h-1v1h-1v1H2v-1H1v-1H0V6h1V5h1z"/>
        <path fill="#91b9ff" d="M2 5h20v1h1v12h-1v1H2v-1H1V6h1z"/>
        <path fill="#f5f9ff" d="M2 8h20v10H2z"/>
        <path fill="#3972d8" d="M6 9h3v1h1v3H9v1H6v-1H5v-3h1zm-1 6h5v1h1v2H4v-2h1z"/>
        <path fill="#52638c" d="M13 10h7v2h-7zm0 4h5v1h-5z"/>
        <path fill="#25335c" d="M9 1h6v6H9z"/>
        <path fill="#ffe48a" d="M10 2h4v4h-4z"/>
      </svg>
      <span lang="en">{{ labels[section][0] }}</span>
      <span class="section-label">{{ labels[section][1] }}</span>
    </component>
    <slot />
  </div>
</template>
