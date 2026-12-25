<script setup lang="ts">
defineProps<{
	name:
		| "arrow"
		| "up"
		| "external"
		| "github"
		| "moon"
		| "sun"
		| "heart"
		| "menu"
		| "close"
		| "code"
		| "cards"
		| "grid"
		| "back";
}>();
</script>

<template>
  <svg aria-hidden="true" focusable="false" class="site-icon" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path v-if="name === 'arrow'" d="M4 12h16m-7-7 7 7-7 7" />
    <path v-else-if="name === 'up'" d="M12 20V4m-7 7 7-7 7 7" />
    <path v-else-if="name === 'back'" d="M20 12H4m7 7-7-7 7-7" />
    <path v-else-if="name === 'external'" d="M5.5 18.5l13-13M6.5 5.5h12v12" />
    <path v-else-if="name === 'moon'" d="M20.8 13.1A9 9 0 0 1 10.9 3.2a9 9 0 1 0 9.9 9.9Z" />
    <g v-else-if="name === 'sun'">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
    </g>
    <path v-else-if="name === 'heart'" d="M12 21C10 19 2 14 2 8.4A5.4 5.4 0 0 1 12 5.5 5.4 5.4 0 0 1 22 8.4C22 14 14 19 12 21Z" />
    <path v-else-if="name === 'menu'" d="M3 5h18M3 12h18M3 19h18" />
    <path v-else-if="name === 'close'" d="m5 5 14 14M5 19 19 5" />
    <g v-else-if="name === 'cards'" fill="currentColor" stroke="none">
      <rect x="2" y="3" width="8.5" height="12" rx="2"/><rect x="13.5" y="3" width="8.5" height="12" rx="2"/>
      <rect x="2" y="17.5" width="8.5" height="2.5" rx="1.25"/><rect x="13.5" y="17.5" width="8.5" height="2.5" rx="1.25"/>
    </g>
    <g v-else-if="name === 'grid'" fill="currentColor" stroke="none">
      <rect v-for="n in 9" :key="n" :x="2 + ((n - 1) % 3) * 7.5" :y="2 + Math.floor((n - 1) / 3) * 7.5" width="5" height="5" rx="1.3"/>
    </g>
    <path v-else-if="name === 'code'" d="m7 6-6 6 6 6m10 0 6-6-6-6M14 3l-4 18" />
    <path v-else-if="name === 'github'" fill="currentColor" stroke="none" d="M12 .3a12 12 0 0 0-3.8 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.41-4.04-1.41-.54-1.38-1.33-1.75-1.33-1.75-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.31-.53-1.53.12-3.18 0 0 1.01-.32 3.31 1.23a11.5 11.5 0 0 1 6.02 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.23v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 .3Z"/>
  </svg>
</template>
