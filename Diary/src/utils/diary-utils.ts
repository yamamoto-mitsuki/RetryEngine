import { type CollectionEntry, getCollection } from "astro:content";
import {
	AI_FIELDS,
	AREAS,
	type Area,
	repoConfig,
	SELF_FIELDS,
} from "../diary.config";
import { type Commit, getCommits } from "./commits";
import { monthKey, weekKey } from "./diary-date";
import { url } from "./url-utils";

export type DiaryEntry = CollectionEntry<"diary">;
export type DiaryData = DiaryEntry["data"];

/** AI の使い方の強さ。code: コードを教えてもらった / ask: 質問だけ / none: 使っていない */
export type AiLevel = "code" | "ask" | "none";

export const AI_LEVEL_LABEL: Record<AiLevel, string> = {
	code: "コードあり",
	ask: "質問のみ",
	none: "AIなし",
};

export type Day = {
	date: string;
	week: string;
	month: string;
	entry?: DiaryEntry;
	data?: DiaryData;
	commits: Commit[];
	aiLevel: AiLevel;
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const WEEK_RE = /^\d{4}-W\d{2}$/;

/** ファイルの場所（例 2026/12/2026-12-20.md）からファイル名部分だけを取る。フォルダは整理用 */
const baseName = (id: string) => (id.split(/[\\/]/).pop() ?? id).replace(/\.mdx?$/, "");

export function aiLevelOf(data?: DiaryData): AiLevel {
	if (!data) return "none";
	if (data.ai.code.length > 0) return "code";
	if (data.ai.method.length > 0 || data.ai.error.length > 0) return "ask";
	return "none";
}

let daysCache: Day[] | null = null;

/** 日記とコミットを日付ごとにまとめた一覧（新しい順） */
export async function getDays(): Promise<Day[]> {
	if (daysCache) return daysCache;
	const entries = await getCollection("diary", ({ id, data }) => {
		if (!DATE_RE.test(baseName(id))) return false;
		return import.meta.env.PROD ? !data.draft : true;
	});
	const commits = getCommits();

	const map = new Map<string, Day>();
	const get = (date: string) => {
		let d = map.get(date);
		if (!d) {
			d = {
				date,
				week: weekKey(date),
				month: monthKey(date),
				commits: [],
				aiLevel: "none",
			};
			map.set(date, d);
		}
		return d;
	};
	for (const e of entries) {
		const d = get(baseName(e.id));
		d.entry = e;
		d.data = e.data;
		d.aiLevel = aiLevelOf(e.data);
	}
	for (const c of commits) get(c.date).commits.push(c);

	daysCache = [...map.values()].sort((a, b) => (a.date < b.date ? 1 : -1));
	return daysCache;
}

export type GoalEntry = CollectionEntry<"goals">;

export async function getGoalsMap(): Promise<Map<string, GoalEntry>> {
	// slug は小文字になる（2026-w51）ので、ファイル名から週キーを取る
	const key = (id: string) => baseName(id).toUpperCase();
	const goals = await getCollection("goals", ({ id }) => WEEK_RE.test(key(id)));
	return new Map(goals.map((g) => [key(g.id), g]));
}

/** 週キー・月キーの一覧（新しい順） */
export async function getWeekKeys(): Promise<string[]> {
	const days = await getDays();
	const goals = await getGoalsMap();
	const set = new Set<string>([...days.map((d) => d.week), ...goals.keys()]);
	return [...set].sort().reverse();
}

export async function getMonthKeys(): Promise<string[]> {
	const days = await getDays();
	return [...new Set(days.map((d) => d.month))].sort().reverse();
}

/** いくつかの日をまとめた集計 */
export function summarize(days: Day[]) {
	const withDiary = days.filter((d) => d.data);
	const sum = (f: (d: Day) => number) => days.reduce((s, d) => s + f(d), 0);
	return {
		diaryDays: withDiary.length,
		commits: sum((d) => d.commits.length),
		ai: Object.fromEntries(
			AI_FIELDS.map((f) => [f.key, sum((d) => d.data?.ai[f.key].length ?? 0)]),
		) as Record<(typeof AI_FIELDS)[number]["key"], number>,
		self: Object.fromEntries(
			SELF_FIELDS.map((f) => [
				f.key,
				sum((d) => d.data?.self[f.key].length ?? 0),
			]),
		) as Record<(typeof SELF_FIELDS)[number]["key"], number>,
		levels: {
			code: withDiary.filter((d) => d.aiLevel === "code").length,
			ask: withDiary.filter((d) => d.aiLevel === "ask").length,
			none: withDiary.filter((d) => d.aiLevel === "none").length,
		},
	};
}

/** 分野ごとの AI 利用度（その分野に取り組んだ日を、AI の使い方で数える） */
export function areaUsage(days: Day[]) {
	return AREAS.map((area: Area) => {
		const ds = days.filter((d) => d.data?.areas.includes(area));
		return {
			area,
			total: ds.length,
			code: ds.filter((d) => d.aiLevel === "code").length,
			ask: ds.filter((d) => d.aiLevel === "ask").length,
			none: ds.filter((d) => d.aiLevel === "none").length,
		};
	});
}

// ---- URL ----
export const dayUrl = (date: string) => url(`/days/${date}/`);
export const weekUrl = (key: string) => url(`/weeks/${key}/`);
export const monthUrl = (key: string) => url(`/months/${key}/`);

export { editDiaryUrl, editGoalUrl } from "./diary-links";
