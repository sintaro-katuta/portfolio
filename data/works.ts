export const github = "https://github.com/sintaro-katuta";
export const qiita = "https://qiita.com/sintaro-katuta";

export const categories = [
	"Webサービス",
	"アプリ",
	"ゲーム",
	"ツール",
] as const;
export type Category = (typeof categories)[number];

export interface Work {
	name: string;
	category: Category;
	description: string;
	icon: string;
	image?: string;
	tone?: "sky" | "lilac" | "mint" | "peach" | "midnight";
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
		icon: "/images/icons/nagara.svg",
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
		icon: "/images/icons/mytimes.svg",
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
		icon: "/images/icons/tsukikage.webp",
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
		icon: "/images/icons/watawata.webp",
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
		icon: "/images/icons/tsuzuri.webp",
		repo: "Tsuzuri",
		technologies: ["Next.js", "TypeScript", "Supabase"],
		link: { url: "https://tsuzuri.vercel.app/", label: "旅の計画を立てる" },
	},
	{
		name: "トレーニングノート",
		category: "Webサービス",
		description:
			"筋トレのメニューや測定結果を記録して、カレンダーでトレーニングの履歴を振り返れます。",
		icon: "/images/icons/training.webp",
		tone: "mint",
		repo: "training-note",
		technologies: ["Remix", "TypeScript", "Prisma"],
		link: { url: "https://training-note.vercel.app/", label: "ノートを開く" },
	},
	{
		name: "Somio",
		category: "アプリ",
		description:
			"明日だけ起きる時間を変えたり、アラームを休んだりできるiPhoneアプリの試作です。",
		image: "somio.webp",
		icon: "/images/icons/somio.webp",
		repo: "somio",
		technologies: ["SwiftUI"],
	},
	{
		name: "FlowGrid",
		category: "Webサービス",
		description:
			"プロジェクト別に、優先度と作業の進み具合を見渡せるタスク管理アプリです。",
		icon: "/images/works/flowgrid.svg",
		tone: "sky",
		repo: "FlowGrid",
		technologies: ["Svelte", "Go", "MySQL"],
	},
	{
		name: "OVERTIME",
		category: "ゲーム",
		description:
			"持ち時間は30秒。敵を倒して残り時間を稼ぎ、ステージ突破を目指す一人称視点のゲームの試作です。",
		icon: "/images/icons/overtime.svg",
		tone: "midnight",
		repo: "OVERTIME",
		technologies: ["Godot", "GDScript"],
	},
	{
		name: "Foop",
		category: "Webサービス",
		description:
			"統合型リゾート（IR）での体験を写真と一緒に投稿し、思い出をアルバムで共有するSNSです。",
		icon: "/images/icons/gy.webp",
		tone: "peach",
		repo: "GY_project",
		technologies: ["Next.js", "TypeScript", "Firebase"],
	},
	{
		name: "Pulse",
		category: "Webサービス",
		description:
			"プロジェクトごとにチケットを作り、やることを整理するタスク管理サービスです。",
		icon: "/images/icons/pulse.webp",
		tone: "lilac",
		repo: "pulse",
		technologies: ["Nuxt", "Express", "Prisma"],
	},
	{
		name: "Time Extension",
		category: "ツール",
		description:
			"ブラウザからさっと使えるタイマー拡張機能。分単位のボタンと秒数の入力で時間を決められます。",
		icon: "/images/icons/timer.webp",
		tone: "sky",
		repo: "time-extension",
		technologies: ["JavaScript", "HTML", "CSS"],
	},
	{
		name: "ガチャクリエイター",
		category: "Webサービス",
		description:
			"自分だけのオリジナルガチャを作って回せる、ハッカソンで制作したWebアプリです。",
		icon: "/images/icons/gacha.webp",
		tone: "mint",
		repo: "SIC_GATYA",
		technologies: ["Python", "Flask", "JavaScript"],
	},
	{
		name: "anasis",
		category: "Webサービス",
		description:
			"気になる企業の情報と自己分析のメモを一緒に整理できる、チームで制作した就職活動支援サイトです。",
		icon: "/images/icons/anasis.svg",
		tone: "peach",
		repo: "pajaman",
		technologies: ["Python", "Django", "SCSS"],
	},
	{
		name: "タイピング記録",
		category: "ツール",
		description:
			"タイピング速度の測定結果をGoogleスプレッドシートに記録するためのスクリプトです。",
		icon: "/images/icons/typing.svg",
		tone: "lilac",
		repo: "taisoku_script",
		technologies: ["Go", "Google Sheets"],
	},
	{
		name: "WebSocketチャット",
		category: "Webサービス",
		description:
			"ブラウザ同士でリアルタイムにメッセージをやり取りする仕組みを試したチャットアプリです。",
		icon: "/images/icons/chat.svg",
		tone: "sky",
		repo: "webSocketTest",
		technologies: ["React", "Node.js", "Socket.IO"],
	},
	{
		name: "ポートフォリオ",
		category: "Webサービス",
		description:
			"制作したサービスやゲーム、Qiitaの記事を集めたこのサイト。昼と夜で川辺の景色が変わります。",
		icon: "/icon.png",
		tone: "lilac",
		repo: "portfolio",
		technologies: ["Nuxt", "Vue.js", "Cloudflare Workers"],
	},
];
