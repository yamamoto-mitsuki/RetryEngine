// 新しい日記・週間目標のひな形。「書く」ボタンと scripts/new-day.js の両方で使う。
import { AREAS, repoConfig } from "./diary.config.ts";

export function diaryTemplate(): string {
	return `---
タイトル:
# 分野: ${AREAS.join(" / ")} から選ぶ（複数可）
分野: []
タグ: []
AI:
  方法を教えてもらった: []
  コードを教えてもらった: []
  エラーの原因を質問した: []
自分:
  学習したこと: []
  コードに書いたこと: []
  行ったこと: []
  発生したバグ: []
  学校の資料: []
---

今日の日記をここに書く。
`;
}

export function goalTemplate(): string {
	return `---
# 状態: 未着手 / 進行中 / 達成 / 未達
目標:
  - 内容:
    状態: 未着手
振り返り:
---
`;
}

/** GitHub の「新しいファイルを作る」画面を、ファイル名と中身を入れた状態で開く URL */
export function githubNewFileUrl(
	folder: "diary" | "goals",
	fileName: string,
	value: string,
): string {
	const { owner, name, branch, siteDir } = repoConfig;
	const params = new URLSearchParams({ filename: fileName, value });
	return `https://github.com/${owner}/${name}/new/${branch}/${siteDir}/src/content/${folder}?${params.toString()}`;
}
