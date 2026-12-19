import { defineCollection, z } from "astro:content";
import { AREAS, GOAL_STATUSES } from "../diary.config";

/** 空欄（null）や 1 行だけの文字列も、文字列の配列として受け取る */
const list = z.preprocess((v) => {
	if (v === null || v === undefined || v === "") return [];
	if (typeof v === "string") return [v];
	return v;
}, z.array(z.coerce.string()));

/**
 * 日記（1 日 1 ファイル: src/content/diary/YYYY-MM-DD.md）
 * 日付はファイル名から決まる。項目名は日本語のまま書ける。
 */
const diaryCollection = defineCollection({
	schema: z
		.object({
			タイトル: z.string().nullable().optional(),
			分野: z.preprocess(
				(v) => (v === null || v === undefined ? [] : typeof v === "string" ? [v] : v),
				z.array(z.enum(AREAS)),
			),
			タグ: list,
			AI: z
				.object({
					方法を教えてもらった: list,
					コードを教えてもらった: list,
					エラーの原因を質問した: list,
				})
				.partial()
				.nullable()
				.optional(),
			自分: z
				.object({
					学習したこと: list,
					コードに書いたこと: list,
					行ったこと: list,
					発生したバグ: list,
					学校の資料: list,
				})
				.partial()
				.nullable()
				.optional(),
			下書き: z.boolean().nullable().optional(),
		})
		.transform((d) => ({
			title: d.タイトル ?? "",
			areas: d.分野,
			tags: d.タグ,
			ai: {
				method: d.AI?.方法を教えてもらった ?? [],
				code: d.AI?.コードを教えてもらった ?? [],
				error: d.AI?.エラーの原因を質問した ?? [],
			},
			self: {
				learned: d.自分?.学習したこと ?? [],
				coded: d.自分?.コードに書いたこと ?? [],
				did: d.自分?.行ったこと ?? [],
				bugs: d.自分?.発生したバグ ?? [],
				school: d.自分?.学校の資料 ?? [],
			},
			draft: d.下書き ?? false,
		})),
});

/** 週間目標（1 週 1 ファイル: src/content/goals/YYYY-Www.md 例: 2026-W51.md） */
const goalsCollection = defineCollection({
	schema: z
		.object({
			目標: z
				.array(
					z.object({
						内容: z.string(),
						状態: z.enum(GOAL_STATUSES).optional().default("未着手"),
					}),
				)
				.nullable()
				.optional(),
			振り返り: z.string().nullable().optional(),
		})
		.transform((g) => ({
			goals: (g.目標 ?? []).map((x) => ({ text: x.内容, status: x.状態 })),
			reflection: g.振り返り ?? "",
		})),
});

const specCollection = defineCollection({
	schema: z.object({}),
});

export const collections = {
	diary: diaryCollection,
	goals: goalsCollection,
	spec: specCollection,
};
