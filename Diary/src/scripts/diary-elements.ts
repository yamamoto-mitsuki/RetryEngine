// ページ専用のカスタム要素をまとめて定義する。
// Navbar（全ページ共通）から読み込むので、swup でページを切り替えて来たときも必ず動く。

// ページ切り替え（swup）後も動くよう、カスタム要素で作る
class DiaryFilter extends HTMLElement {
    private cards: HTMLElement[] = [];

    connectedCallback() {
        const results = this.querySelector<HTMLElement>("[data-results]")!;
        this.cards = [...results.querySelectorAll<HTMLElement>(".day-card")];

        // URL の ?area= ?field= ?ai= を初期値にする
        const params = new URLSearchParams(location.search);
        for (const name of ["area", "field", "ai"]) {
            for (const v of params.getAll(name)) {
                const input = this.querySelector<HTMLInputElement>(`input[name="${name}"][value="${CSS.escape(v)}"]`);
                if (input) input.checked = true;
            }
        }
        for (const name of ["group", "order"]) {
            const v = params.get(name);
            const input = v && this.querySelector<HTMLInputElement>(`input[name="${name}"][value="${CSS.escape(v)}"]`);
            if (input) input.checked = true;
        }

        this.addEventListener("change", () => this.update(true));
        this.querySelector("[data-reset]")!.addEventListener("click", () => {
            this.querySelectorAll<HTMLInputElement>("input[type=checkbox]").forEach((i) => (i.checked = false));
            this.querySelector<HTMLInputElement>('input[name="group"][value="none"]')!.checked = true;
            this.querySelector<HTMLInputElement>('input[name="order"][value="desc"]')!.checked = true;
            this.update(true);
        });
        this.update(false);
    }

    private values(name: string): string[] {
        return [...this.querySelectorAll<HTMLInputElement>(`input[name="${name}"]:checked`)].map((i) => i.value);
    }

    private update(writeUrl: boolean) {
        const areas = this.values("area");
        const fields = this.values("field");
        const ai = this.values("ai");
        const diaryOnly = this.values("diaryOnly").length > 0;
        const group = this.values("group")[0] ?? "none";
        const order = this.values("order")[0] ?? "desc";

        const hit = this.cards.filter((c) => {
            const d = c.dataset;
            if (diaryOnly && d.hasDiary !== "1") return false;
            if (areas.length && !areas.some((a) => (d.areas ?? "").split("|").includes(a))) return false;
            if (fields.length && !fields.some((f) => (d.fields ?? "").split(" ").includes(f))) return false;
            if (ai.length && (d.hasDiary !== "1" || !ai.includes(d.ai ?? ""))) return false;
            return true;
        });
        hit.sort((a, b) => {
            const x = a.dataset.date!, y = b.dataset.date!;
            return order === "asc" ? (x < y ? -1 : 1) : (x < y ? 1 : -1);
        });

        const results = this.querySelector<HTMLElement>("[data-results]")!;
        const frag = document.createDocumentFragment();
        let current = "";
        for (const c of hit) {
            if (group !== "none") {
                const key = group === "week" ? c.dataset.week! : c.dataset.month!;
                if (key !== current) {
                    current = key;
                    const h = document.createElement("div");
                    h.className = "group-header";
                    h.textContent = group === "week" ? c.dataset.weekLabel! : c.dataset.monthLabel!;
                    frag.appendChild(h);
                }
            }
            frag.appendChild(c);
        }
        results.replaceChildren(frag);
        this.querySelector("[data-count]")!.textContent = String(hit.length);
        this.querySelector("[data-empty]")!.classList.toggle("hidden", hit.length > 0);

        if (writeUrl) {
            const p = new URLSearchParams();
            areas.forEach((v) => p.append("area", v));
            fields.forEach((v) => p.append("field", v));
            ai.forEach((v) => p.append("ai", v));
            if (group !== "none") p.set("group", group);
            if (order !== "desc") p.set("order", order);
            const qs = p.toString();
            history.replaceState(history.state, "", location.pathname + (qs ? `?${qs}` : ""));
        }
    }
}
if (!customElements.get("diary-filter")) customElements.define("diary-filter", DiaryFilter);

// 活動カレンダー: 最新の週が見えるよう、右端までスクロールしておく
class HeatmapScroll extends HTMLElement {
    connectedCallback() {
        requestAnimationFrame(() => { this.scrollLeft = this.scrollWidth; });
    }
}
if (!customElements.get("heatmap-scroll")) customElements.define("heatmap-scroll", HeatmapScroll);
