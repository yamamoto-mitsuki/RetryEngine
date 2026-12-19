import { repoConfig } from "./diary.config";
import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";


const repoUrl = `https://github.com/${repoConfig.owner}/${repoConfig.name}`;

export const siteConfig: SiteConfig = {
	title: "RetryEngine 開発日記",
	subtitle: "AIを使った範囲の記録",
	lang: "ja",
	themeColor: {
		hue: 345, // テーマの色（0〜360）。ピンク: 345 / 水色: 200 / 青: 250
		fixed: false, // true にすると、見る人が色を変えるボタンを隠す
	},
	banner: {
		enable: false,
		src: "",
		position: "center",
		credit: {
			enable: false,
			text: "",
			url: "",
		},
	},
	toc: {
		enable: false,
		depth: 2,
	},
	favicon: [],
};

export const navBarConfig: NavBarConfig = {
	links: [
		{ name: "ホーム", url: "/" },
		{ name: "一覧", url: "/list/" },
		{ name: "週", url: "/weeks/" },
		{ name: "目標", url: "/goals/" },
		{ name: "月", url: "/months/" },
		{ name: "概要", url: "/about/" },
		// GitHub へのリンクは左のプロフィール欄にある（ナビが横にはみ出すので外した）
	],
};

export const profileConfig: ProfileConfig = {
	// avatar: "assets/images/avatar.png", // アイコン画像を置いたら有効にする（src からの相対パス）
	name: "山本光輝", 
	bio: "DirectX 12で自作エンジンを開発中。AIを使った範囲、日々の記録をこのサイトで保存しています。",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: repoUrl,
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: false,
	name: "",
	url: "",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	theme: "github-dark",
};
