# haru-yoshi-5.github.io

吉本 覇人（よしもと はると）のポートフォリオサイトです。

**公開URL** — https://haru-yoshi-5.github.io/

## 構成

```
index.html              トップページ（1ページ完結）
404.html                存在しないURLにアクセスされた時のページ
assets/
  css/style.css         スタイル全体
  js/theme.js           配色テーマの切替
  img/sonare-day.jpg    「空と灯りのソナーレ」のプレイ画面
  img/favicon.svg       ファビコン
```

## 方針

- **ビルド不要・依存ゼロ** — 素の HTML / CSS / JavaScript のみで構成し、`index.html` をブラウザで開けばそのまま動きます
- **ライト / ダーク対応** — 閲覧者のOS設定に追従し、右上のボタンで手動切替もできます。選択は `localStorage` に保存されます
- **レスポンシブ** — スマートフォン幅（約400px）まで崩れません
- **セマンティックHTML** — `header` / `nav` / `main` / `section` / `article` / `dl` を用途通りに使い、スキップリンクと `prefers-reduced-motion` にも対応しています

## ローカルでの確認

ビルド手順はありません。ファイルを直接開くだけです。

```bash
# Windows
start index.html
```

配色テーマの初期化スクリプトだけは、描画前に実行してちらつきを防ぐ必要があるため、`index.html` 内にインラインで置いています。切替の処理は `assets/js/theme.js` にあります。

## デプロイ

`main` ブランチへのプッシュで GitHub Pages が自動的に再ビルドします。
