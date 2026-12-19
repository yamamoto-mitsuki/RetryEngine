// =====================================================================
// 開発日記サイトの設定
// ここを書き換えれば、分野・項目名・リポジトリ情報を変えられます。
// =====================================================================

/** GitHub リポジトリの情報（「書く」「編集」ボタンとコミットへのリンクに使う） */
export const repoConfig = {
	owner: "yamamoto-mitsuki", // ← GitHub のユーザー名に合わせて変更
	name: "RetryEngine", // ← リポジトリ名
	branch: "master",
	/** リポジトリのルートから見た、このサイトのフォルダ */
	siteDir: "Diary",
};

/** 分野（日記の「分野」にはこの中から選ぶ。増やしたいときはここに足す） */
export const AREAS = [
	"DirectX",
	"シェーダー",
	"ライティング",
	"影",
	"エンジン機能",
	"その他",
] as const;
export type Area = (typeof AREAS)[number];

/** 項目の定義。key は内部用、label は日記ファイルに書く名前 */
export const AI_FIELDS = [
	{ key: "method", label: "方法を教えてもらった", icon: "material-symbols:lightbulb-outline-rounded" },
	{ key: "code", label: "コードを教えてもらった", icon: "material-symbols:code-rounded" },
	{ key: "error", label: "エラーの原因を質問した", icon: "material-symbols:bug-report-outline-rounded" },
] as const;

export const SELF_FIELDS = [
	{ key: "learned", label: "学習したこと", icon: "material-symbols:school-outline-rounded" },
	{ key: "coded", label: "コードに書いたこと", icon: "material-symbols:edit-note-rounded" },
	{ key: "did", label: "行ったこと", icon: "material-symbols:task-alt-rounded" },
	{ key: "bugs", label: "発生したバグ", icon: "material-symbols:pest-control-rounded" },
	{ key: "school", label: "学校の資料", icon: "material-symbols:menu-book-outline-rounded" },
] as const;

export type AiKey = (typeof AI_FIELDS)[number]["key"];
export type SelfKey = (typeof SELF_FIELDS)[number]["key"];

/** 週間目標の状態 */
export const GOAL_STATUSES = ["未着手", "進行中", "達成", "未達"] as const;
export type GoalStatus = (typeof GOAL_STATUSES)[number];

/** 日付はすべて日本時間で扱う */
export const TIME_ZONE = "Asia/Tokyo";
