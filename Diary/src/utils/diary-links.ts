// GitHub 上の編集画面へのリンク（ブラウザ側でも使えるよう astro:content を読まない）
import { repoConfig } from "../diary.config";

const base = () => {
	const { owner, name, branch, siteDir } = repoConfig;
	return `https://github.com/${owner}/${name}/edit/${branch}/${siteDir}/src/content`;
};

export const editDiaryUrl = (date: string) => `${base()}/diary/${date}.md`;
export const editGoalUrl = (week: string) => `${base()}/goals/${week}.md`;
