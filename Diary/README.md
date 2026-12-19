# RetryEngine 開発日記サイト

RetryEngineの開発記録を GitHub Pagesで公開するサイトです。
テーマ [Fuwari](https://github.com/saicaca/fuwari)（MIT ライセンス、`LICENSE` を参照）を元に作っています。

## 日記の書き方

1日1ファイル、`src/content/diary/YYYY-MM-DD.md` に書きます。

- **フォームで書く（おすすめ）**: [Pages CMS](https://app.pagescms.org) に GitHub でログイン → RetryEngine を開く → 「日記」→ New entry。設定はリポジトリ直下の `.pages.yml`
- **サイトから書く**: 右上の「書く」ボタン → Pages CMS の新規作成画面（今日の日記があるときは日記の一覧）が開く
- **手元で書く**: `pnpm new-day` で今日のファイルができる（`pnpm new-day 2026-12-21` で日付指定）

項目は `---` の間に書きます。空の項目は `[]` のままで OK です。

```yaml
タイトル: ウィンドウの作成
分野: [エンジン機能]            # DirectX / シェーダー / ライティング / 影 / エンジン機能 / その他
タグ: [ウィンドウ, ボーダーレス]
AI:
  方法を教えてもらった:
    - ボーダーレスウィンドウの作り方
  コードを教えてもらった: []
  エラーの原因を質問した: []
自分:
  学習したこと: []
  コードに書いたこと:
    - ウィンドウの作成
  行ったこと: []
  発生したバグ: []
  学校の資料: []
```

`---` の下には、自由に日記本文を書けます。

## 週間目標

`src/content/goals/YYYY-Www.md`（例: `2026-W51.md`）に書きます。週ページの「この週の目標を書く」ボタン、または `pnpm new-day goal` で作れます。
状態は `未着手 / 進行中 / 達成 / 未達` のどれかです。

## 設定

- 分野・項目名・GitHub のユーザー名: `src/diary.config.ts`
- サイト名・プロフィール・色: `src/config.ts`
- 公開 URL: `astro.config.mjs` の `site` と `base`

## 手元で確認

```sh
pnpm install
pnpm dev      # http://localhost:4321/RetryEngine/
pnpm build    # dist/ に出力
```

公開は、`master` に push すると `.github/workflows/diary.yml` が自動で行います。
