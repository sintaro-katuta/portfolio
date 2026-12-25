<script setup lang="ts">
import { type Category, categories, github, works } from "~/data/works";

const props = defineProps<{ page?: boolean }>();
const layouts = [
	{ id: "cards", label: "カード表示" },
	{ id: "grid", label: "グリッド表示" },
] as const;
type Layout = (typeof layouts)[number]["id"];
const layout = useState<Layout>("work-layout", () => "cards");
const filter = ref<Category | "すべて">("すべて");
const visibleWorks = computed(() =>
	works.filter(
		(item) => filter.value === "すべて" || item.category === filter.value,
	),
);
// The home page leads with three large cards. Every other work stays available below.
const cardCount = computed(() => {
	if (layout.value === "grid") return 0;
	return props.page ? visibleWorks.value.length : 3;
});
const cards = computed(() => visibleWorks.value.slice(0, cardCount.value));
const links = computed(() => visibleWorks.value.slice(cardCount.value));

// Keep Japanese compound words together when the icon label needs two lines.
function nameParts(name: string) {
	return name.split(/(?=ノート$|クリエイター$|チャット$|記録$|フォリオ$)/);
}

onMounted(() => {
	try {
		if (localStorage.getItem("work-layout") === "grid") layout.value = "grid";
	} catch {
		// The in-memory preference also works without browser storage.
	}
});

function selectLayout(id: Layout) {
	layout.value = id;
	try {
		localStorage.setItem("work-layout", id);
	} catch {
		// Keep the selection for this visit.
	}
}
</script>

<template>
  <SectionHeading section="works" :page="page">
    <div class="layout-switch" role="group" aria-label="作品の表示形式">
      <button v-for="item in layouts" :key="item.id" type="button" :title="item.label"
        :aria-label="item.label" :aria-pressed="layout === item.id" @click="selectLayout(item.id)">
        <SiteIcon :name="item.id" />
      </button>
    </div>
  </SectionHeading>
  <div v-if="page" class="filters" role="group" aria-label="作品の種類">
    <button v-for="option in ['すべて', ...categories] as const" :key="option" type="button"
      :aria-pressed="filter === option" @click="filter = option">
      {{ option }}
    </button>
  </div>
  <span class="sr-only" role="status">{{ visibleWorks.length }}件の作品</span>
  <WorkGrid v-if="cards.length" :items="cards" :page="page" />
  <ul v-if="links.length" :class="layout === 'grid' ? 'app-grid' : 'work-directory'">
    <li v-for="work in links" :key="work.repo">
      <a class="app-link" :href="work.link?.url || github + '/' + work.repo" target="_blank" rel="noopener noreferrer"
        :aria-label="work.name + ' ' + (work.link?.label || 'GitHubで見る') + '（別タブ）'">
        <WorkIcon :work="work" />
        <span class="app-name"><span v-for="part in nameParts(work.name)" :key="part">{{ part }}</span></span>
        <span v-if="layout === 'cards'" class="app-category">{{ work.category }}</span>
        <SiteIcon v-if="layout === 'cards'" name="external" />
      </a>
    </li>
  </ul>
  <p class="more">
    <a v-if="page" :href="github + '?tab=repositories'" target="_blank" rel="noopener noreferrer" class="text-link">
      <SiteIcon name="github" /> GitHubでリポジトリを見る <SiteIcon name="external" />
    </a>
    <NuxtLink v-else class="text-link" to="/works">作品を種類別に見る <SiteIcon name="arrow" /></NuxtLink>
  </p>
</template>
