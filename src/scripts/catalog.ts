// Course tabs (direction filter) and the payment switch shared by the catalogue and the price block.
// Without scripting: tabs and switches stay hidden, every course and the monthly figures are visible.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Payment switch: one state on <html data-pay>, every switch in sync.
const root = document.documentElement;
root.dataset.pay = "monthly";
const toggles = document.querySelectorAll<HTMLFieldSetElement>("[data-pay-toggle]");
toggles.forEach((fs) => {
  fs.hidden = false;
  fs.addEventListener("change", (e) => {
    const value = (e.target as HTMLInputElement).value;
    root.dataset.pay = value;
    toggles.forEach((other) => {
      const input = other.querySelector<HTMLInputElement>(`input[value="${value}"]`);
      if (input) input.checked = true;
    });
  });
});

// Direction tabs.
const tablist = document.querySelector<HTMLElement>("[data-tabs]");
const list = document.querySelector<HTMLElement>("[data-course-list]");
if (tablist && list) {
  tablist.hidden = false;
  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const items = Array.from(list.querySelectorAll<HTMLElement>("[data-dir]"));
  const select = (tab: HTMLButtonElement, focus = false) => {
    const filter = tab.dataset.filter;
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    if (focus) tab.focus();
    items.forEach((el) => {
      const show = filter === "all" || el.dataset.dir === filter;
      el.classList.toggle("is-hidden", !show);
      el.classList.remove("is-entering");
      if (show && !reduce) {
        void el.offsetWidth; // restart the entrance animation
        el.classList.add("is-entering");
      }
    });
    list.setAttribute("aria-label", `Курси: ${tab.firstChild?.textContent?.trim() ?? ""}`);
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (e) => {
      let next = -1;
      if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      if (next >= 0) { e.preventDefault(); select(tabs[next], true); }
    });
  });
}
