// 新しい日記・週間目標のひな形（scripts/new-day.mjs で使う）。
// 項目名は Pages CMS（リポジトリ直下の .pages.yml）と同じ英語にそろえる。
// 対応: title=タイトル / area=分野 / tags=タグ / ai.method=方法を教えてもらった / ai.code=コードを教えてもらった
//       ai.error=エラーの原因を質問した / self.learned=学習したこと / self.coded=コードに書いたこと
//       self.did=行ったこと / self.bugs=発生したバグ / self.school=学校の資料 / draft=下書き

export function diaryTemplate(date: string): string {
	return `---
date: ${date}
title:
# 分野: 当てはまるものを true にする
area:
  directx: false
  shader: false
  lighting: false
  shadow: false
  engine: false
  other: false
tags: []
ai:
  method: []
  code: []
  error: []
self:
  learned: []
  coded: []
  did: []
  bugs: []
  school: []
draft: false
---

今日の日記をここに書く。
`;
}

export function goalTemplate(week: string): string {
	return `---
week: ${week}
# status: 未着手 / 進行中 / 達成 / 未達
goals:
  - text:
    status: 未着手
reflection:
---
`;
}
