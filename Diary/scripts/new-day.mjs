// 今日の日記ファイル（または今週の目標ファイル）を、ひな形から作る。
//   pnpm new-day             → src/content/diary/今日の日付.md
//   pnpm new-day 2026-12-21  → 指定した日付
//   pnpm new-day goal        → src/content/goals/今週.md
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { diaryTemplate, goalTemplate } from "../src/diary-template.ts";
import { todayJst, weekKey } from "../src/utils/diary-date.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const arg = process.argv[2];

let file;
let content;
if (arg === "goal") {
	file = join(root, "src/content/goals", `${weekKey(todayJst())}.md`);
	content = goalTemplate();
} else {
	const date = arg ?? todayJst();
	if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
		console.error(`日付は YYYY-MM-DD の形で指定してください: ${date}`);
		process.exit(1);
	}
	file = join(root, "src/content/diary", `${date}.md`);
	content = diaryTemplate();
}

if (existsSync(file)) {
	console.log(`もうあります: ${file}`);
	process.exit(0);
}
mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, content, "utf8");
console.log(`作成しました: ${file}`);
