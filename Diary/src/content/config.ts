import { defineCollection, z } from "astro:content";
import { AREAS, GOAL_STATUSES } from "../diary.config";

/** 空欄（null）や 1 行だけの文字列も、文字列の配列として受け取る */
const list = z.preprocess((v) => {
	if (v === null || v === undefined || v === "") return [];
	if (typeof v === "string") return [v];
	return v;
}, z.array(z.coerce.string()));

// ---- 英語の項目名（Pages CMS が書く形）を日本語の項目名にそろえる ----
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj =>
	typeof v === "object" && v !== null && !Array.isArray(v);

/** obj のキーを map に従って付け替える（日本語のキーが既にあればそちらを優先） */
function renameKeys(obj: unknown, map: Record<string, string>): unknown {
	if (!isObj(obj)) return obj;
	const out: Obj = { ...obj };
	for (const [en, ja] of Object.entries(map)) {
		if (en in out) {
			if (!(ja in out)) out[ja] = out[en];
			delete out[en];
		}
	}
	return out;
}

/** .pages.yml の分野スイッチの名前 → 分野名 */
const AREA_FLAG_KEYS: Record<string, (typeof AREAS)[number]> = {
	directx: "DirectX",
	shader: "シェーダー",
	lighting: "ライティング",
	shadow: "影",
	engine: "エンジン機能",
	other: "その他",
};

function normalizeDiary(raw: unknown): unknown {
	const d = renameKeys(raw, {
		title: "タイトル",
		areas: "分野",
		tags: "タグ",
		ai: "AI",
		self: "自分",
		draft: "下書き",
	}) as Obj;
	if (!isObj(d)) return d;
	// Pages CMS の分野スイッチ（area.directx: true など）を分野の配列にする
	if (isObj(d.area)) {
		const flags = d.area;
		const fromFlags = Object.entries(AREA_FLAG_KEYS)
			.filter(([key]) => flags[key] === true)
			.map(([, area]) => area);
		const current = Array.isArray(d.分野) ? d.分野 : d.分野 ? [d.分野] : [];
		d.分野 = [...new Set([...current, ...fromFlags])];
		delete d.area;
	}
	d.AI = renameKeys(d.AI, {
		method: "方法を教えてもらった",
		code: "コードを教えてもらった",
		error: "エラーの原因を質問した",
	});
	d.自分 = renameKeys(d.自分, {
		learned: "学習したこと",
		coded: "コードに書いたこと",
		did: "行ったこと",
		bugs: "発生したバグ",
		school: "学校の資料",
	});
	return d;
}

function normalizeGoals(raw: unknown): unknown {
	const g = renameKeys(raw, {
		goals: "目標",
		reflection: "振り返り",
	}) as Obj;
	if (isObj(g) && Array.isArray(g.目標)) {
		g.目標 = g.目標.map((x) => renameKeys(x, { text: "内容", status: "状態" }));
	}
	return g;
}

/**
 * 日記（1 日 1 ファイル: src/content/diary/YYYY-MM-DD.md）
 * 日付はファイル名から決まる。項目名は日本語でも英語（Pages CMS）でも書ける。
 */
const diaryCollection = defineCollection({
	schema: z.preprocess(normalizeDiary, z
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
		}))),
});

/** 週間目標（1 週 1 ファイル: src/content/goals/YYYY-Www.md 例: 2026-W51.md） */
const goalsCollection = defineCollection({
	schema: z.preprocess(normalizeGoals, z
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
			// 1 行の文章でも、「- 」で始まる箇条書きでも書ける
			振り返り: list.optional(),
		})
		.transform((g) => ({
			goals: (g.目標 ?? []).map((x) => ({ text: x.内容, status: x.状態 })),
			reflection: (g.振り返り ?? []).filter((x) => x.trim() !== ""),
		}))),
});

const specCollection = defineCollection({
	schema: z.object({}),
});

export const collections = {
	diary: diaryCollection,
	goals: goalsCollection,
	spec: specCollection,
};
