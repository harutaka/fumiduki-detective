# fumiduki-detective

文月探偵事務所

## 開発コマンド

これはTypeScript、TailwindCSS、Oxlint（リント）、Oxfmt（フォーマット）を使用するNext.jsプロジェクトです。

Bunは`package.json`の`packageManager`で指定したバージョンを使います。Next.jsの実行にはNode.js LTSが必要です。

- `bun install --frozen-lockfile` - `bun.lock`に従って依存関係をインストール
- `bun run dev` - Turbopackで開発サーバーを起動
- `bun run build` - Turbopackでビルドし、静的サイトを`out/`に出力
- `bun run check` - Oxfmtのフォーマットチェック（書き込みなし）とOxlintを実行
- `bun run lint` - Oxlintでリント
- `bun run lint:fix` - Oxlintで安全な自動修正を適用
- `bun run fmt` - Oxfmtでリポジトリ全体をフォーマット
- `bun run fmt:check` - Oxfmtでフォーマット差分の有無を確認（書き込みなし）

**重要**: 変更後は`bun run fmt`でフォーマットし、`bun run check`が成功することを確認してください。

## アーキテクチャ概要

これはNext.js 16 App Routerアーキテクチャで構築された日本の探偵事務所ウェブサイトです：

### プロジェクト構造

```
src/
├── app/           # Next.js App Routerページ
│   ├── layout.tsx # 日本語ロケールとSEOメタデータを含むルートレイアウト
│   ├── page.tsx   # ホームページ
│   ├── contact/   # お問い合わせページ
│   ├── fee/       # 料金情報
│   ├── information/ # 情報記事（i00, i01）
│   ├── policy/    # プライバシーポリシー
│   ├── seminar/   # セミナーページ（s00, s01, s02）
│   ├── service/   # サービス概要
│   └── staff/     # スタッフ情報
├── components/    # 再利用可能なReactコンポーネント
└── shared/        # 共有データとユーティリティ
    ├── topicInformation.ts
    └── seminarInformation.ts
```

### 主要技術

- **Next.js 16** with App Router and Turbopack
- **React 19** with TypeScript 7
- **TailwindCSS 4** for styling with PostCSS
- **Oxlint** for linting（React / Next.js / jsx-a11y プラグイン有効）
- **Oxfmt** for formatting
- **Swiper** for carousel/slider components

### コード規約

- TypeScriptでstrictモード有効
- Oxlint／Oxfmtは公式の推奨設定（デフォルト）を使用（Oxfmtは100文字行幅、ダブルクォート、スペースインデント）
- インポートパスエイリアス `@/*` は `./src/*` にマップ
- 日本語コンテンツ（ルートレイアウトでlang="ja"）
- Open Graphメタデータを使用したSEO最適化

### コンポーネントアーキテクチャ

コードベースは`/src/components/`の再利用可能なコンポーネントを使用したコンポーネントベースアーキテクチャを採用：

- `SeminarPage.tsx` - セミナー詳細ページのテンプレート
- `PageHeader.tsx` - 共通ページヘッダーコンポーネント
- `Slider.tsx` - Swiperを使用したカルーセルコンポーネント
- `Feature.tsx`, `ServiceItem.tsx`, `StaffMember.tsx` - コンテンツ表示コンポーネント
- `CheckListItem.tsx`, `QaItem.tsx` - インタラクティブリストコンポーネント

### データ管理

共有データは`/src/shared/`に集約：

- `seminarInformation.ts` - セミナーコンテンツとメタデータ
- `topicInformation.ts` - トピック/記事情報

このサイトは外部API依存なしで静的生成され、探偵事務所のサービス紹介に焦点を当てます。

### デプロイ

GitHub Pages（https://harutaka.github.io/fumiduki-detective/ ）で公開しています。

- `main`ブランチへのpushで`.github/workflows/deploy.yml`が実行され、`out/`がデプロイされる
- `next.config.ts`で`output: "export"`と`basePath: "/fumiduki-detective"`を設定している
- `public/`の画像は文字列パス（`"/img/xxx.jpg"`）ではなく`import`して使う（basePathが付与されないため）
