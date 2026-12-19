# RetryEngine 開発日記サイト

RetryEngineの開発記録を GitHub Pagesで公開するサイトです。
テーマ [Fuwari](https://github.com/saicaca/fuwari)（MIT ライセンス、`LICENSE` を参照）を元に作っています。

## 日記の書き方

1日1ファイル、`src/content/diary/年/月/YYYY-MM-DD.md`（例 `2026/12/2026-12-20.md`）に書きます。フォルダは整理用で、日付はファイル名で決まります。

- **フォームで書く（おすすめ）**: [Pages CMS](https://app.pagescms.org) に GitHub でログイン → RetryEngine を開く → 「日記」→ New entry。設定はリポジトリ直下の `.pages.yml`
- **サイトから書く**: 右上の「書く」ボタン → Pages CMS の新規作成画面（今日の日記があるときは日記の一覧）が開く
- **手元で書く**: `pnpm new-day` で今日のファイルができる（`pnpm new-day 2026-12-21` で日付指定）

項目は `---` の間に書きます。空の項目は `[]` のままで OK です。
項目名は Pages CMS（`.pages.yml`）と同じ英語です。日本語の項目名でも読めますが、**その日記は Pages CMS で開くと白紙になる**ので英語にそろえてください。

```yaml
date: 2026-12-20
title: ウィンドウの作成            # タイトル
area:                              # 分野（当てはまるものを true）
  directx: false                   # DirectX
  shader: false                    # シェーダー
  lighting: false                  # ライティング
  shadow: false                    # 影
  engine: true                     # エンジン機能
  other: false                     # その他
tags:                              # タグ
  - ウィンドウ
ai:
  method:                          # 方法を教えてもらった
    - ボーダーレスウィンドウの作り方
  code: []                         # コードを教えてもらった
  error: []                        # エラーの原因を質問した
self:
  learned: []                      # 学習したこと
  coded:                           # コードに書いたこと
    - ウィンドウの作成
  did: []                          # 行ったこと
  bugs: []                         # 発生したバグ
  school: []                       # 学校の資料
draft: false                       # 下書き（true なら公開しない）
```

`---` の下には、自由に日記本文を書けます。

## 週間目標

`src/content/goals/年/月/YYYY-Www.md`（例: `2026/12/2026-W51.md`）に書きます。週ページの「この週の目標を書く」ボタン、または `pnpm new-day goal` で作れます。
項目は `week`（週）・`goals`（目標。`text`＝内容、`status`＝状態）・`reflection`（振り返り）です。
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
