// 今日の日記ファイル（または今週の目標ファイル）を、ひな形から作る。
//   pnpm new-day             → src/content/diary/年/月/今日の日付.md
//   pnpm new-day 2026-12-21  → 指定した日付
//   pnpm new-day goal        → src/content/goals/年/月/今週.md
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { diaryTemplate, goalTemplate } from "../src/diary-template.ts";
import { todayJst, weekKey, weekRange } from "../src/utils/diary-date.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const arg = process.argv[2];

let file;
let content;
if (arg === "goal") {
	const week = weekKey(todayJst());
	const monday = weekRange(week).start; // 週の月曜日の年・月のフォルダに置く
	file = join(root, "src/content/goals", monday.slice(0, 4), monday.slice(5, 7), `${week}.md`);
	content = goalTemplate(week);
} else {
	const date = arg ?? todayJst();
	if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
		console.error(`日付は YYYY-MM-DD の形で指定してください: ${date}`);
		process.exit(1);
	}
	file = join(root, "src/content/diary", date.slice(0, 4), date.slice(5, 7), `${date}.md`);
	content = diaryTemplate(date);
}

if (existsSync(file)) {
	console.log(`もうあります: ${file}`);
	process.exit(0);
}
mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, content, "utf8");
console.log(`作成しました: ${file}`);
