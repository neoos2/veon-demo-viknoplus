// Page behaviour: menu, catalog tabs, lamination switch (recolours every frame), dealer filter.
// Everything is local: nothing is sent anywhere. Content is complete without this script.
const root = document.documentElement;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const restart = (el: Element, cls: string) => {
  el.classList.remove(cls);
  void (el as HTMLElement).offsetWidth;
  el.classList.add(cls);
};

/* ---- hero sash: mark as opened after the first run ---- */
const heroFrame = document.querySelector<HTMLElement>(".hero__frame");
const heroPic = heroFrame?.querySelector("picture");
if (heroFrame && heroPic) {
  const done = () => heroFrame.classList.add("is-open");
  if (reduce || !heroPic.getAnimations().length) done();
  else heroPic.addEventListener("animationend", done, { once: true });
}

/* ---- mobile menu (a <details>): close after a jump or on Escape ---- */
const menu = document.querySelector<HTMLDetailsElement>("details.menu");
if (menu) {
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) menu.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
}

/* ---- catalog tabs (ARIA tabs, roving tabindex) ---- */
const tabsRoot = document.querySelector<HTMLElement>("[data-tabs]");
if (tabsRoot) {
  const tabs = Array.from(tabsRoot.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls") || "") as HTMLElement);
  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (!reduce) restart(panels[i], "is-entering");
    if (focus) tabs[i].focus();
  };
  panels.forEach((p, j) => { p.hidden = j !== 0; });
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      const n = tabs.length;
      const map: Record<string, number> = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 };
      if (e.key in map) {
        e.preventDefault();
        select((map[e.key] + n) % n, true);
      }
    });
  });
}

/* ---- lamination: every frame on the page takes the chosen colour ---- */
const swatches = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-lam]"));
const texs = Array.from(document.querySelectorAll<HTMLElement>("[data-tex]"));
const lamName = document.querySelector<HTMLElement>("[data-lam-name]");
let current = "";
const showTex = (key: string) => texs.forEach((t) => t.classList.toggle("is-on", t.dataset.tex === key));
const initial = swatches.find((s) => s.getAttribute("aria-pressed") === "true");
if (initial) showTex(initial.dataset.lam || "");
swatches.forEach((s) => {
  s.addEventListener("click", () => {
    const key = s.dataset.lam || "";
    if (!key || key === current) return;
    const prev = current ? `var(--lam-${current})` : "";
    if (prev) root.style.setProperty("--frame-user-prev", prev);
    else root.style.removeProperty("--frame-user-prev");
    root.style.setProperty("--frame-user", `var(--lam-${key})`);
    current = key;
    swatches.forEach((o) => o.setAttribute("aria-pressed", String(o === s)));
    showTex(key);
    if (lamName) lamName.textContent = s.dataset.name || "";
    if (!reduce) restart(root, "is-repaint");
  });
});

/* ---- dealer filter ---- */
const box = document.querySelector<HTMLElement>("[data-dealers]");
if (box) {
  const names: Record<string, string> = JSON.parse(box.dataset.names || "{}");
  const items = Array.from(box.querySelectorAll<HTMLLIElement>(".dealer"));
  const buttons = Array.from(box.querySelectorAll<HTMLButtonElement>(".region"));
  const selects = Array.from(document.querySelectorAll<HTMLSelectElement>("[data-region-select]"));
  const status = box.querySelector<HTMLElement>("[data-status]");
  const empty = box.querySelector<HTMLElement>("[data-empty]");
  const emptyName = box.querySelector<HTMLElement>("[data-empty-name]");
  const word = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? "адреса" : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? "адреси" : "адрес");

  const apply = (key: string, animate = true) => {
    let shown = 0;
    items.forEach((li) => {
      const on = key === "all" || li.dataset.region === key;
      li.hidden = !on;
      li.classList.remove("is-in");
      if (on) {
        li.style.setProperty("--i", String(Math.min(shown, 7)));
        shown += 1;
      }
    });
    if (animate && !reduce) {
      void box.offsetWidth;
      items.forEach((li) => { if (!li.hidden) li.classList.add("is-in"); });
    }
    box.classList.toggle("is-all", key === "all");
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.region === key)));
    selects.forEach((s) => { if (s.id === "dealer-region") s.value = key; });
    const name = key === "all" ? "Усі області" : names[key] || "";
    if (empty) empty.hidden = shown > 0;
    if (emptyName) emptyName.textContent = `${name}:`;
    if (status) status.textContent = shown ? `${name}: ${shown} ${word(shown)}` : `${name}: представника ще немає`;
  };

  buttons.forEach((b) => b.addEventListener("click", () => apply(b.dataset.region || "all")));
  const own = document.getElementById("dealer-region") as HTMLSelectElement | null;
  own?.addEventListener("change", () => apply(own.value || "all"));

  // The first screen: the chosen oblast travels to the filter, the button jumps to the list.
  const heroSelect = document.getElementById("hero-region") as HTMLSelectElement | null;
  heroSelect?.addEventListener("change", () => { if (heroSelect.value) apply(heroSelect.value, false); });
  document.querySelectorAll<HTMLAnchorElement>("[data-find]").forEach((a) => {
    a.addEventListener("click", () => {
      if (heroSelect?.value) apply(heroSelect.value);
    });
  });

  apply("khm", false);
}

export {};
