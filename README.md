# Sintaro Katuta | 勝田 紳太郎

[ポートフォリオ](https://portfolio.sintaro-katuta.com/) · [作品](https://portfolio.sintaro-katuta.com/works) · [Qiitaの記事](https://portfolio.sintaro-katuta.com/blog) · [自己紹介](https://portfolio.sintaro-katuta.com/profile)

Nuxt 4とVue 3で作ったポートフォリオです。トップと作品一覧のどちらでも、Worksの右端でカードと[グリッド](tests/screenshot/works-grid.webp)を切り替えられます。ヘッダーの月と太陽で昼景と夜景が切り替わります。Cloudflare Workersの静的アセットで4ページを配信し、記事一覧はサーバーから取得します。

## 作品・記事・プロフィールを更新する

- [data/works.ts](data/works.ts) の `works` に作品を追加します。トップと作品一覧の両方に全件が並び、トップのカード表示では先頭3件を大きく紹介します。公開先や配布先がある場合は `link` にURLとボタン名を入れます。省略するとGitHubを案内します。
- [作品アイコン](public/images/icons)を用意し、`icon` に `/images/icons/ファイル名` を指定します。16対9のカバー画像があれば [public/images/works](public/images/works) に置き、`image` にファイル名を入れます。省略すると作品アイコンと `tone` の背景色を使います。
- 記事一覧はローカルでも本番でも [Qiita](https://qiita.com/sintaro-katuta) の公開記事を認証なしで取得します。記事の追加や削除後に `yarn articles:refresh` を実行し、初期表示と取得失敗時に使う [data/articles.json](data/articles.json) の差分も確認します。
- 自己紹介は [ProfileSummary.vue](components/ProfileSummary.vue) と [profile.vue](pages/profile.vue)、トップの一言は [index.vue](pages/index.vue) にあります。画面の配色とサイズは [main.css](assets/css/main.css) で調整できます。
- アイコンは [assets/images/avatar.jpg](assets/images/avatar.jpg) をヘッダーと自己紹介で共用しています。差し替えるときは [タブ用](public/favicon.ico) と [ホーム画面用](public/icon.png) も再出力し、[nuxt.config.ts](nuxt.config.ts) のアイコンURLのバージョンを更新します。

## ローカルで確認する

Node.js 24とYarn Classic 1.22.22を使います。依存関係は `yarn.lock` で固定しています。

```sh
yarn install --frozen-lockfile
yarn dev
```

開発サーバーは [localhost:3000](http://localhost:3000) です。テスト用ブラウザーは初回にインストールします。

```sh
yarn test
yarn ci:quality
yarn playwright install
yarn e2e
```

## CIとデプロイ

[GitHub Actions](https://github.com/sintaro-katuta/portfolio/actions/workflows/portfolio.yml) の [設定](.github/workflows/portfolio.yml) で、Biome、単体テスト、Nuxtビルド、Wranglerのドライラン、3ブラウザーのPlaywrightを実行します。

- `master` 向けのPRはチェック成功後にCloudflareのプレビューを更新します。URLは[デプロイ履歴](https://github.com/sintaro-katuta/portfolio/deployments)で確認できます。PRを閉じると削除します。フォークとDependabotのPRは検査のみです。
- `master` にマージすると再検査し、合格したビルドを本番へ公開します。配信されたビルドID、サイト、記事APIまで確認します。
- 初期設定にはGitHub ActionsのSecretsが2件必要です。[運用手順](docs/delivery/portfolio-cloudflare/operations.md) を参照してください。[vercel.json](vercel.json) でこの設定を含むブランチのVercel自動デプロイを無効化します。

## 手元でCloudflareの動作を確認する

対象は [wrangler.jsonc](wrangler.jsonc) に書いた `portfolio.sintaro-katuta.com` のみです。初回の認証、エラー時の確認と切り戻しは [運用手順](docs/delivery/portfolio-cloudflare/operations.md) にあります。

```sh
yarn build
yarn cf:check
yarn cf:preview
```

[127.0.0.1:8787](http://127.0.0.1:8787/) で確認し、プレビューを終了します。次のコマンドはビルド済みの内容を本番に反映し、公開URLを検査します。

```sh
yarn cf:deploy
yarn cf:verify
```

[要件](docs/delivery/portfolio-cloudflare/requirements.md) · [画面と配信の設計](docs/delivery/portfolio-cloudflare/design.md) · [素材と生成プロンプト](docs/delivery/portfolio-cloudflare/artwork.md) · [検証記録](docs/delivery/portfolio-cloudflare/verification.md)
