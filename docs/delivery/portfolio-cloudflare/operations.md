# 公開と運用

## 公開先と設定

[本番サイト](https://portfolio.sintaro-katuta.com/) はCloudflare Workersの `sintaro-katuta-portfolio` に紐付く。設定は [wrangler.jsonc](../../../wrangler.jsonc) と [nuxt.config.ts](../../../nuxt.config.ts) に含めた。公開先は [カスタムドメイン](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) で管理する。ルートのDNSレコード、他のサブドメイン、メール、レジストラは変更しない。

## 自動公開の初期設定

1. [CloudflareのAPIトークン](https://dash.cloudflare.com/profile/api-tokens) で、対象アカウントの「Workers Scripts を編集」に限定したトークンを用意する。ルートのDNS編集は不要。
2. [GitHubのActions secrets](https://github.com/sintaro-katuta/portfolio/settings/secrets/actions) に `CLOUDFLARE_API_TOKEN` と対象の `CLOUDFLARE_ACCOUNT_ID` をリポジトリのシークレットとして登録する。値はファイル、ログ、PR本文に書かない。
3. [Actions](https://github.com/sintaro-katuta/portfolio/actions/workflows/portfolio.yml) で `quality` と `test` に続き `publish` が成功することを確認する。認証情報がない場合は公開ジョブが失敗する。登録後に最新の実行を再実行できる。成果物は3日間保存する。期限が過ぎた場合はすべてのジョブを再実行する。

本番の `workers_dev` は無効のまま、`preview_urls` を有効にしておく。この設定でPRと[バージョン別のURL](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/)が利用できる。どちらもアクセス制限はない。公開可能な情報だけを配信する。初回はWorkerの設定にも反映が必要で、CIのバージョン配信ではドメイン設定を変更しない。

PR番号が30の場合、URLは `https://pr-30-sintaro-katuta-portfolio.sintaro-katuta.workers.dev/` で、`node scripts/verify-site.mjs --pr 30` で確認できる。PR終了時に `cleanup` がそのプレビューだけを削除する。削除エラー時はPRが閉じていることを確認し、対象番号を指定して `npx --yes wrangler@4.168.0 preview delete --name pr-30` を実行する。

`master` の更新で本番を配信する。手動実行時も本番公開は最新の `master` に限る。配信後のエラーは自動で切り戻さないため、下記の手順で公開状況とWorkerのバージョンを確認する。[VercelのGit設定](https://vercel.com/docs/project-configuration/git-configuration) は [vercel.json](../../../vercel.json) で無効化する。設定ファイルを含まない旧ブランチは対象外。

## ローカルと手動公開の準備

Node.js 24、Yarn Classic 1.22.22、npmを使う。下記のコマンドはすべてプロジェクトのルートで実行する。Wranglerは `package.json` とワークフローでバージョンをそろえる。

```sh
yarn install --frozen-lockfile
npx --yes wrangler@4.168.0 whoami
```

未認証なら `npx --yes wrangler@4.168.0 login` で、対象ゾーンにWorkerを公開できるアカウントを使用する。初めて別のホスト名に移す場合は、既存サイト、DNS、Workersのルートとカスタムドメインを先に確認する。`yarn cf:domain` は未使用のホスト名を調べるためのコマンドで、現在の本番ドメインではDNSレコードを見つけて停止する。

## Qiitaの公開記事

記事APIと保存用データの更新は、ローカル・本番ともに認証なしで公開記事を取得する。Docker Composeも `.env.local` なしで起動できる。以前の設定が残っている場合は `.env.local` から `QIITA_ACCESS_TOKEN` の行を削除し、開発サーバーを再起動する。ほかに利用先がないトークンは[Qiitaのアプリケーション設定](https://qiita.com/settings/applications)で失効させる。

`yarn articles:refresh` は現在取得できる公開記事のID、タイトル、日付、タグのみを保存する。記事の非公開化や削除後には保存データも更新し、再ビルドする。APIが空のときは既存のファイルを維持するため、すべて削除した場合は手動で内容を確認する。

## 更新と公開

```sh
yarn test
yarn ci:quality
yarn build
yarn cf:check
yarn cf:preview
```

プレビューは [127.0.0.1:8787](http://127.0.0.1:8787/) で確認する。別のターミナルで次を実行できる。

```sh
node scripts/verify-site.mjs --local
yarn playwright install
PLAYWRIGHT_BASE_URL=http://127.0.0.1:8787 yarn e2e
```

手動公開が必要な場合のみ、プレビューを終了し、対象のWorker名とホスト名を確認してから同じビルドを反映する。`cf:deploy` は手元の `.output` を使い、カスタムドメインの設定も反映する。変更した場合は `yarn build` からやり直す。

```sh
yarn cf:deploy
node scripts/verify-site.mjs --release
```

## 異常時の確認

- [公開確認スクリプト](../../../scripts/verify-site.mjs) は4ページの200応答と正規URL、記事の件数、昼夜の背景と共有画像、サイトマップ、robots.txt、存在しないURLの404応答を調べる。
- 直後にだけ失敗した場合は、再度 `yarn cf:verify` で確認する。継続する場合はCloudflareダッシュボードでドメインの紐付けとデプロイ履歴を調べ、`npx --yes wrangler@4.168.0 tail sintaro-katuta-portfolio` でエラーを確認する。ログを共有する際は秘密情報と個人情報を除く。
- `/api/articles` だけが502ならQiitaの稼働状況と[APIの利用制限](https://qiita.com/api/v2/docs)を確認する。Qiitaが429を返す場合は制限の解除を待つ。記事一覧は保存済みのリンクを表示し続ける。ローカルでだけ失敗する場合は端末のDNSと外部へのHTTPS接続を確認する。
- 通常のリンク・正規URLにはHTTPSを使う。ほかのサービスに影響するゾーン共通の設定は変更しない。

## 切り戻し

[Cloudflareのロールバック手順](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) に従い、同じWorkerで正常動作を確認済みのバージョンを選び、変数 `VERSION_ID` にIDを入れる。データ移行はない。旧ホスティングへのDNS切り替えは不要。

```sh
npx --yes wrangler@4.168.0 deployments list --config wrangler.jsonc
npx --yes wrangler@4.168.0 rollback "$VERSION_ID" --config wrangler.jsonc
yarn cf:verify
```

初回リリースのうち、記事取得を修正して検証済みのバージョンIDは [検証記録](verification.md) を参照。切り戻し後は手元の原因も修正してから次の更新を行う。
