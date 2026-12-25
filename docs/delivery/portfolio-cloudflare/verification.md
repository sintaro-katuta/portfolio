# ポートフォリオの検証記録

## 2026年12月25日　全作品の表示と人物の更新（条件1・2・4）

[トップ](../../../tests/screenshot/home.webp) · [スマホのグリッド](../../../tests/screenshot/works-grid.webp) · [スマホの夜景](../../../tests/screenshot/mobile-night.webp) · [プロフィール](../../../tests/screenshot/profile-content.png)

- 本人の公開リポジトリ22件のうち、プロフィール1件と環境設定4件を除く17作品を掲載。Foopの旧公開先はHTTP 503のため、ソースコードへ案内する。
- [トップ](../../../tests/pages/index.spec.ts)と[一覧](../../../tests/pages/work.spec.ts)で全作品へのリンク、キーボード操作、4列表示、再読み込み後の表示形式、絞り込みを検証した。[自己紹介](../../../tests/pages/profile.spec.ts)では本文と共有用の説明に地域の強調が残っていないことを確認した。
- ローカルのビルドをPlaywrightで開き、Chromium・Firefox・WebKitの合計45件が成功。Chromiumでは幅320〜1920pxの33段階でトップ、作品一覧、グリッドを確認した。横方向のはみ出しはなく、グリッドの全作品名が2行以内に収まった。実機での確認は行っていない。
- Node.js 24で単体テスト10件、ビルド、Wranglerのドライランが成功。Biomeの検査はエラーなし。Vueのテンプレートで参照する変数などに未使用の警告が16件ある。

## 2026年12月25日　Qiitaの認証処理を削除（条件3）

- [記事の取得](../../../server/lib/qiita.mjs)を認証なしで実行し、Qiitaから公開記事14件を取得した。本文や非公開フラグは返却データに含まれない。
- 一時環境で旧設定にダミー値を指定し、[記事API](../../../server/api/articles.get.ts)と[保存用データの更新](../../../scripts/refresh-articles.mjs)の送信内容を検査した。認証ヘッダーとCookieはなく、非公開記事は除外された。Qiitaの429応答を再現すると記事APIは502を返し、保存済みの一覧は更新されなかった。
- Node.js 24.22.1で `npm test` は[認証情報を送らないテスト](../../../tests/qiita.test.mjs)を含め10件成功。`npm run ci:quality` はエラーなし。既存のVueファイルに警告14件が残る。`.env.local` がない環境でも `docker compose config --quiet` が成功した。
- `npm run build` とWrangler 4.168.0の `deploy --dry-run --config wrangler.jsonc` が成功した。クライアントとサーバーのビルドに旧環境変数名が含まれないことを確認した。この検証では本番にデプロイしていない。

## 2026年12月25日　CIとCloudflareのプレビュー

- [PR #30の初回実行](https://github.com/sintaro-katuta/portfolio/actions/runs/51620274043) で、Biome、単体テスト9件、Nuxtビルド、WranglerのドライランとPlaywrightの36件が成功した。CI成果物のサイトアイコン2種はリポジトリのものと一致し、公開ファイルに認証情報の参照はなかった。
- 初回の公開ジョブはトークンが未設定のためCloudflareへの送信前に停止した。同じコミットに対するVercelの新規デプロイはなかった。
- 手元から作ったプレビューは当初URLが無効だった。Workerの `workers_dev` を無効に保ち、`preview_urls` を有効にした。`node scripts/verify-site.mjs --release --pr 30` でビルドIDの一致、4ページの正規URLと検索除外、アイコンと画像、サイトマップ、記事APIの14件、404応答を確認した。
- 最新の実行結果は [GitHub Actions](https://github.com/sintaro-katuta/portfolio/actions/workflows/portfolio.yml) と[デプロイ履歴](https://github.com/sintaro-katuta/portfolio/deployments) で確認できる。

## 2026年12月24日　初回の公開

[本番](https://portfolio.sintaro-katuta.com/) はCloudflare Workersの `sintaro-katuta-portfolio` で配信。アイコン更新後の検証済みバージョンは `44acae3c-8c08-4db8-a873-63b6119acf85`。直前の検証済みバージョンは `37dfc06b-7e58-4b76-b0f5-b47944563ac1`。

## アイコンの更新

- 2025年4月のプロフィール画像を、GitHubとQiitaで共通の2026年6月の画像に差し替えた。本番のヘッダー・自己紹介・404画面で参照するJPEGは、両サービスから取得した画像とバイト単位で一致。タブ用ICOとホーム画面用PNGも本番で照合済み。
- [プロフィールの回帰テスト](../../../tests/pages/profile.spec.ts) を追加。画像差し替え後の12シナリオを3ブラウザーで実行し36件成功。見出しを名札に調整したあと、アイコンの参照を含むプロフィールの3シナリオを再実行し9件成功。
- 変更は手動でCloudflareに反映した。GitHub上の [Code quality](https://github.com/sintaro-katuta/portfolio/actions/runs/51530965443) と [Playwright Tests](https://github.com/sintaro-katuta/portfolio/actions/runs/51530965472) の実行記録は、別途マージされた [PR #29](https://github.com/sintaro-katuta/portfolio/pull/29) のmasterへのpushに対応する。

## 初回公開時の受け入れ条件と結果

| 条件 | 確認内容 | 結果 |
| --- | --- | --- |
| 1 | [作品データ](../../../data/works.ts) と [作品テスト](../../../tests/pages/work.spec.ts) | トップ3件、一覧7件。7リポジトリ、公開中の3サービスとMyTimes配布先へのリンクを確認。画像とGitHubアイコンを押し分けられる。 |
| 2 | [トップ](../../../tests/pages/index.spec.ts)・[作品](../../../tests/pages/work.spec.ts)・[プロフィール](../../../tests/pages/profile.spec.ts) | 各ページの直リンク、絞り込み、モバイルナビ、GitHub・Qiitaへのリンクを確認。 |
| 3 | [公開範囲](../../../tests/qiita.test.mjs)・[記事整形](../../../tests/articles.test.mjs)・[記事ページ](../../../tests/pages/blog.spec.ts) | 本番APIと保存済みデータの公開記事14件が一致。本文・非公開情報を除外。取得失敗時も記事を開ける。 |
| 4 | [画面テスト](../../../tests/pages/index.spec.ts) と目視確認 | Chromiumで幅320、360、390、600、720、721、820、1024、1280、1440、1920pxを確認。画像の欠落と横方向のはみ出しは0件。メニューのEscape操作と昼夜の設定保持も確認。 |
| 5 | [配信テスト](../../../tests/portfolio.test.mjs) と [公開確認](../../../scripts/verify-site.mjs) | カスタムドメインの紐付けを確認。HTTPSで4ページとAPIが200、存在しないURLは404。全41個の静的ファイルがローカルビルドと一致。 |

## 実行した確認

- Node.js 24.22.1、Nuxt 4.7.1。`npm test` は9件成功。`npm run build` は4ページと4件のペイロードの生成に成功。Viteが依存パッケージの `css.devSourcemap` の非推奨を通知した。
- Biome 2.3.2 の `biome ci ./pages ./components ./tests` はエラー0件。Vueのテンプレートから参照している変数とインポートに未使用警告が14件残る。`git diff --check` は成功。
- [Playwright設定](../../../playwright.config.ts) で初回に11シナリオを各3ブラウザーで実行し、33件成功。ホストのブラウザー起動に制約があったため、外部通信を切ったDockerのPlaywright 1.57.0で、公開ビルドの静的ファイルと公開記事のデータを使用した。記事取得成功・障害はテスト内でも再現した。プロジェクト側のPlaywright 1.66.1では `playwright test --list` で追加後の36件の検出まで確認。実機でのテストは未実施。
- Wrangler 4.168.0 の `deploy --dry-run`、`dev --local`、`deploy` を使用。ローカルでは静的ページ、画像、404を確認。端末のDNS解決が失敗し、ローカルのworkerdからQiitaへの通信は502。直接のAPI取得と本番Workerからの取得はともに成功した。
- 公開前に `node scripts/check-domain.mjs` とCloudflareの管理APIで、ホスト名・ルート・カスタムドメイン・Worker名の競合がないことを確認。公開後は対象のカスタムドメインとWorkerの紐付けを確認した。既存のルートドメイン、他のサブドメイン、メール、Vercelの設定は変更していない。
- 配信直後の一時的な500応答は再確認で解消。記事取得の502は [Workersのリダイレクト仕様](https://developers.cloudflare.com/workers/runtime-apis/request/) とローカルでの再現結果に基づき、転送を追跡せず3xxを拒否する実装に修正した。修正版を再公開し、`node scripts/verify-site.mjs` と全ファイルの照合に成功。300秒以上経過後も公開記事14件を確認した。
- 公開HTMLの正規URL、共有画像、サイトマップ、robots.txt、セキュリティヘッダーを確認。公開ファイルにローカルのトークン値やクライアント用のトークン設定は含まれていない。本番Workerにトークンは登録していない。HTTPSで公開し、HTTPからの強制転送は設定していない。

運用時の確認方法と復旧手順は [operations.md](operations.md) を参照。
