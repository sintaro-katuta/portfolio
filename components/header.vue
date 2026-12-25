<script setup lang="ts">
const links = [
	{ name: "Home", path: "/" },
	{ name: "Works", path: "/works" },
	{ name: "Articles", path: "/blog" },
	{ name: "Profile", path: "/profile" },
];
const route = useRoute();
const menuOpen = ref(false);
const menuButton = ref<HTMLButtonElement>();
const night = ref(false);

onMounted(() => {
	night.value = document.documentElement.dataset.theme === "night";
});

function toggleTheme() {
	night.value = !night.value;
	const theme = night.value ? "night" : "day";
	document.documentElement.dataset.theme = theme;
	try {
		localStorage.setItem("theme", theme);
	} catch {
		// The setting still applies to this visit if storage is disabled.
	}
}

function closeOnBlur(event: FocusEvent) {
	const header = event.currentTarget;
	if (
		header instanceof HTMLElement &&
		!header.contains(event.relatedTarget as Node | null)
	) {
		menuOpen.value = false;
	}
}

function dismissMenu() {
	if (!menuOpen.value) return;
	menuOpen.value = false;
	menuButton.value?.focus();
}

watch(
	() => route.fullPath,
	() => {
		menuOpen.value = false;
	},
);
</script>

<template>
  <header class="site-header" @keydown.esc="dismissMenu" @focusout="closeOnBlur">
    <div class="wrap header-inner">
      <NuxtLink class="brand" to="/" aria-label="Sintaro Katuta ホーム" @click="menuOpen = false">
        <ProfileAvatar :size="38" />
        <span>sintaro-katuta</span>
      </NuxtLink>
      <button type="button" class="icon-button theme-switch" :aria-label="night ? 'ライトモードに切り替える' : 'ダークモードに切り替える'" @click="toggleTheme">
        <SiteIcon class="moon-icon" name="moon" />
        <SiteIcon class="sun-icon" name="sun" />
      </button>
      <button ref="menuButton" type="button" class="icon-button menu-switch" :aria-expanded="menuOpen" aria-controls="main-nav" :aria-label="menuOpen ? 'メニューを閉じる' : 'メニューを開く'" @click="menuOpen = !menuOpen">
        <SiteIcon :name="menuOpen ? 'close' : 'menu'" />
      </button>
      <nav id="main-nav" aria-label="メイン" :class="{ 'is-open': menuOpen }">
        <NuxtLink v-for="link in links" :key="link.path" :to="link.path" @click="menuOpen = false">
          {{ link.name }}
        </NuxtLink>
      </nav>
    </div>
    <div v-if="menuOpen" class="menu-backdrop" aria-hidden="true" @click="dismissMenu" />
  </header>
</template>
