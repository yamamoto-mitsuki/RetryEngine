// 「書く」「編集」ボタンの行き先（Pages CMS）。ブラウザ側でも使えるよう astro:content を読まない。
import { repoConfig } from "../diary.config";

const cms = (collection: "diary" | "goals") => {
	const { owner, name, branch } = repoConfig;
	return `https://app.pagescms.org/github/${owner}/${name}/${branch}/collection/${collection}`;
};

/** 日記を新しく書く画面 */
export const newDiaryUrl = () => `${cms("diary")}/new`;
/** 週間目標を新しく書く画面 */
export const newGoalUrl = () => `${cms("goals")}/new`;

/** 既存の日記・目標の編集: Pages CMS の一覧を開く（そこから日付・週を選ぶ） */
export const editDiaryUrl = (_date: string) => cms("diary");
export const editGoalUrl = (_week: string) => cms("goals");
