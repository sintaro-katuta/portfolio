export const github = "https://github.com/sintaro-katuta";
export const qiita = "https://qiita.com/sintaro-katuta";

export const categories = ["Webサービス", "アプリ", "ゲーム"] as const;
export type Category = (typeof categories)[number];

export interface Work {
	name: string;
	category: Category;
	description: string;
	image: string;
	repo: string;
	technologies: string[];
	link?: { url: string; label: string };
}

export const works: Work[] = [
	{
		name: "ながら放送",
		category: "Webサービス",
		description:
			"家事や散歩のお供に聴けるWebラジオ。曜日ごとに違う番組を楽しめます。",
		image: "nagara-radio.webp",
		repo: "nagara-broadcast",
		technologies: ["JavaScript", "Cloudflare Workers"],
		link: {
			url: "https://nagara-broadcast.sintaro-katuta.com",
			label: "番組を聴く",
		},
	},
	{
		name: "MyTimes",
		category: "アプリ",
		description:
			"作業メモをチャット感覚で書き、手元にMarkdownで残せる分報アプリです。",
		image: "mytimes.webp",
		repo: "MyTimes",
		technologies: ["Tauri", "Vue.js", "Rust"],
		link: { url: `${github}/MyTimes/releases/latest`, label: "配布ページ" },
	},
	{
		name: "月影機関",
		category: "ゲーム",
		description:
			"月夜の城を舞台に、ドット絵の演出と玉の動きを楽しむブラウザパチンコです。",
		image: "tsukikage.webp",
		repo: "silverball-chronicles",
		technologies: ["JavaScript", "PixiJS"],
		link: {
			url: "https://silverball-chronicles.sintaro-katuta.com",
			label: "ゲームを遊ぶ",
		},
	},
	{
		name: "わたわた",
		category: "ゲーム",
		description:
			"ふたりでふわふわの綿を集めて、わた玉に加工。少しずつ工房を育てるブラウザゲームです。",
		image: "watawata.webp",
		repo: "watawata-play",
		link: {
			url: "https://sintaro-katuta.github.io/watawata-play/",
			label: "ゲームを遊ぶ",
		},
		technologies: ["JavaScript"],
	},
	{
		name: "Tsuzuri",
		category: "Webサービス",
		description:
			"旅の予定と旅先で撮った写真を、ひとつのタイムラインに。同行者と一緒に旅の記録を綴れます。",
		image: "travel.webp",
		repo: "Tsuzuri",
		technologies: ["Next.js", "TypeScript", "Supabase"],
	},
	{
		name: "Somio",
		category: "アプリ",
		description:
			"明日だけ起きる時間を変えたり、アラームを休んだりできるiPhoneアプリの試作です。",
		image: "somio.webp",
		repo: "somio",
		technologies: ["SwiftUI"],
	},
	{
		name: "FlowGrid",
		category: "Webサービス",
		description:
			"プロジェクト別に、優先度と作業の進み具合を見渡せるタスク管理アプリです。",
		image: "flowgrid.svg",
		repo: "FlowGrid",
		technologies: ["Svelte", "Go", "MySQL"],
	},
];
