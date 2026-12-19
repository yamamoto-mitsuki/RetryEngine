import { execFileSync } from "node:child_process";
import { repoConfig } from "../diary.config";
import { toJstDate } from "./diary-date";

export type Commit = {
	hash: string;
	shortHash: string;
	date: string; // 日本時間の YYYY-MM-DD
	time: string; // 日本時間の HH:mm
	subject: string;
	filesChanged: number;
	insertions: number;
	deletions: number;
	url: string;
};

let cache: Commit[] | null = null;

/**
 * ビルド時に git log を読んで、コミット一覧を返す。
 * GitHub Actions では checkout の fetch-depth: 0（全履歴）が必要。
 * まだコミットが無い・git が無い場合は空配列。
 */
export function getCommits(): Commit[] {
	if (cache) return cache;
	try {
		const root = execFileSync("git", ["rev-parse", "--show-toplevel"], {
			encoding: "utf8",
		}).trim();
		const out = execFileSync(
			"git",
			[
				"-C",
				root,
				"log",
				"--no-merges",
				"--shortstat",
				"--format=%x1e%H%x1f%h%x1f%aI%x1f%s",
			],
			{ encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] },
		);
		cache = out
			.split("\x1e")
			.map((rec) => rec.trim())
			.filter(Boolean)
			.map((rec) => {
				const [head, ...rest] = rec.split("\n");
				const [hash, shortHash, iso, subject] = head.split("\x1f");
				const stat = rest.join(" ");
				const num = (re: RegExp) => Number(stat.match(re)?.[1] ?? 0);
				const d = new Date(iso);
				return {
					hash,
					shortHash,
					date: toJstDate(d),
					time: d.toLocaleTimeString("ja-JP", {
						timeZone: "Asia/Tokyo",
						hour: "2-digit",
						minute: "2-digit",
					}),
					subject,
					filesChanged: num(/(\d+) files? changed/),
					insertions: num(/(\d+) insertions?/),
					deletions: num(/(\d+) deletions?/),
					url: `https://github.com/${repoConfig.owner}/${repoConfig.name}/commit/${hash}`,
				};
			});
	} catch {
		cache = [];
	}
	return cache;
}
