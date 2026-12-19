// 日付まわりの計算（ブラウザ側とビルド側の両方で使う）。すべて日本時間。

const pad = (n: number) => String(n).padStart(2, "0");

/** Date を日本時間の YYYY-MM-DD にする */
export function toJstDate(d: Date): string {
	const jst = new Date(d.getTime() + 9 * 60 * 60 * 1000);
	return `${jst.getUTCFullYear()}-${pad(jst.getUTCMonth() + 1)}-${pad(jst.getUTCDate())}`;
}

export function todayJst(): string {
	return toJstDate(new Date());
}

/** YYYY-MM-DD を UTC の 0 時の Date として扱う（曜日・週の計算用） */
function ymd(date: string): Date {
	const [y, m, d] = date.split("-").map(Number);
	return new Date(Date.UTC(y, m - 1, d));
}

function fmt(d: Date): string {
	return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

export function addDays(date: string, days: number): string {
	const d = ymd(date);
	d.setUTCDate(d.getUTCDate() + days);
	return fmt(d);
}

/** ISO 週番号のキー（例: 2026-W51）。週は月曜はじまり */
export function weekKey(date: string): string {
	const d = ymd(date);
	const dow = d.getUTCDay() || 7; // 月=1 … 日=7
	d.setUTCDate(d.getUTCDate() + 4 - dow); // その週の木曜
	const year = d.getUTCFullYear();
	const jan1 = new Date(Date.UTC(year, 0, 1));
	const week = Math.ceil(((d.getTime() - jan1.getTime()) / 86400000 + 1) / 7);
	return `${year}-W${pad(week)}`;
}

/** 週キーからその週の月曜〜日曜 */
export function weekRange(key: string): { start: string; end: string } {
	const [y, w] = key.split("-W").map(Number);
	const jan4 = new Date(Date.UTC(y, 0, 4));
	const dow = jan4.getUTCDay() || 7;
	const monday = new Date(jan4);
	monday.setUTCDate(jan4.getUTCDate() - dow + 1 + (w - 1) * 7);
	const start = fmt(monday);
	return { start, end: addDays(start, 6) };
}

export function monthKey(date: string): string {
	return date.slice(0, 7);
}

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

export function weekday(date: string): string {
	return WEEKDAYS[ymd(date).getUTCDay()];
}

/** 2026-12-20 → 12/20（日） */
export function shortLabel(date: string): string {
	const [, m, d] = date.split("-").map(Number);
	return `${m}/${d}（${weekday(date)}）`;
}

/** 2026-12-20 → 2026年12月20日（日） */
export function longLabel(date: string): string {
	const [y, m, d] = date.split("-").map(Number);
	return `${y}年${m}月${d}日（${weekday(date)}）`;
}

/** 2026-W51 → 2026年 第51週 */
export function weekLabel(key: string): string {
	const [y, w] = key.split("-W");
	return `${y}年 第${Number(w)}週`;
}

/** 2026-W51 → 12/14〜12/20 */
export function weekRangeLabel(key: string): string {
	const { start, end } = weekRange(key);
	const s = start.split("-").map(Number);
	const e = end.split("-").map(Number);
	return `${s[1]}/${s[2]}〜${e[1]}/${e[2]}`;
}

/** 2026-12 → 2026年12月 */
export function monthLabel(key: string): string {
	const [y, m] = key.split("-").map(Number);
	return `${y}年${m}月`;
}
