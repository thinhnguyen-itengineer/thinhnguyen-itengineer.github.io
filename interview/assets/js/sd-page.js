(() => {
  // Sync theme with main app (works in standalone tab and inside iframe)
  const syncTheme = () => {
    try {
      const th = localStorage.getItem("hub.theme");
      if (th) document.documentElement.dataset.theme = th;
    } catch {}
  };
  syncTheme();
  window.addEventListener("storage", syncTheme);

  const inFrame = window.parent && window.parent !== window;

  // Render Lucide icons if loaded in standalone / iframe mode
  const paint = () => {
    if (window.lucide) window.lucide.createIcons({ attrs: { "aria-hidden": "true" } });
  };

  // Auto-build sleek Left Sticky Sidebar TOC for every study page
  const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
  const buildToc = () => {
    const root = document.querySelector("main.sd-doc");
    if (!root || root.querySelector(".sd-toc")) return;
    const secs = [...root.querySelectorAll("section.sd-sec")];
    let items = [];
    if (secs.length >= 2) {
      items = secs.map((el, i) => {
        if (!el.id) el.id = "sec-" + (i + 1);
        const h2 = el.querySelector(".sd-sec-hd h2, h2");
        const numEl = h2?.querySelector(".sd-num");
        const rawNum = numEl ? numEl.textContent.trim() : "";
        const tag = rawNum ? rawNum.replace(/^Nhóm\s*/i, "").replace(/^Bước\s*/i, "B").replace(/^Phần\s*/i, "P") : String(i + 1).padStart(2, "0");
        let title = h2 ? h2.textContent.trim() : "";
        if (rawNum && title.startsWith(rawNum)) title = title.slice(rawNum.length).trim();
        return { el, id: el.id, tag, title: title || ("Mục " + (i + 1)) };
      });
    } else {
      const qas = [...root.querySelectorAll("details.qa-item")];
      if (qas.length >= 3) {
        items = qas.map((el, i) => {
          if (!el.id) el.id = "qa-" + (i + 1);
          const tag = el.querySelector(".qa-no")?.textContent.trim() || ("Q" + String(i + 1).padStart(2, "0"));
          const title = el.querySelector(".qa-q")?.textContent.trim() || ("Câu " + (i + 1));
          return { el, id: el.id, tag, title };
        });
      }
    }
    if (items.length < 2) return;

    const anchor = root.querySelector(".sd-hero") || root.querySelector(".sd-bar");
    const toMove = [];
    let cur = anchor ? anchor.nextElementSibling : root.firstElementChild;
    while (cur) { const nxt = cur.nextElementSibling; toMove.push(cur); cur = nxt; }
    if (!toMove.length) return;

    const layout = document.createElement("div");
    layout.className = "sd-layout";
    const aside = document.createElement("aside");
    aside.className = "sd-toc";
    aside.setAttribute("aria-label", "Mục lục trang");
    aside.innerHTML = `<div class="sd-toc-hd"><span>Mục lục</span><span class="sd-toc-count">${items.length}</span></div>
      <nav class="sd-toc-list">${items.map((it, i) =>
        `<a class="sd-toc-link${i===0?" active":""}" href="#${esc(it.id)}" data-toc-id="${esc(it.id)}"><span class="sd-toc-tag">${esc(it.tag)}</span><span class="sd-toc-tx">${esc(it.title)}</span></a>`
      ).join("")}</nav>`;
    const mainCol = document.createElement("div");
    mainCol.className = "sd-main";
    toMove.forEach(n => mainCol.appendChild(n));
    layout.append(aside, mainCol);
    if (anchor) anchor.insertAdjacentElement("afterend", layout);
    else root.prepend(layout);
    root.classList.add("sd-has-toc");

    const tocHd = aside.querySelector(".sd-toc-hd");
    tocHd?.addEventListener("click", () => {
      if (window.innerWidth <= 1024) aside.classList.toggle("mob-open");
    });

    const links = [...aside.querySelectorAll(".sd-toc-link")];
    const setActive = id => links.forEach(a => a.classList.toggle("active", a.dataset.tocId === id));
    links.forEach(a => {
      a.addEventListener("click", e => {
        e.preventDefault();
        const target = document.getElementById(a.dataset.tocId);
        if (!target) return;
        if (target.tagName === "DETAILS") target.open = true;
        aside.classList.remove("mob-open");
        setActive(a.dataset.tocId);
        if (inFrame) {
          requestAnimationFrame(() => {
            try { window.parent.postMessage({ type: "sd-scroll", offsetTop: target.getBoundingClientRect().top }, "*"); } catch {}
          });
        } else {
          target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
        }
      });
    });
    if (!inFrame && window.IntersectionObserver) {
      const obs = new IntersectionObserver(entries => {
        const vis = entries.filter(en => en.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis.length) setActive(vis[0].target.id);
      }, { rootMargin: "-88px 0px -65% 0px", threshold: 0 });
      items.forEach(it => obs.observe(it.el));
    }

    if (inFrame) {
      aside.style.position = "relative";
      aside.style.top = "0";
      aside.style.willChange = "transform";
      window.addEventListener("message", ev => {
        const d = ev.data;
        if (!d || d.type !== "sd-parent-scroll") return;
        if (window.innerWidth <= 1024) {
          aside.style.transform = "";
          aside.style.maxHeight = "";
          return;
        }
        const maxH = Math.max(240, (d.viewH || 760) - 104);
        aside.style.maxHeight = maxH + "px";
        const layoutTop = layout.getBoundingClientRect().top;
        const maxShift = Math.max(0, layout.offsetHeight - aside.offsetHeight);
        const shift = Math.min(maxShift, Math.max(0, (d.pinY || 0) - layoutTop));
        aside.style.transform = `translate3d(0, ${Math.round(shift)}px, 0)`;

        // Live ScrollSpy inside iframe mode
        const probeY = (d.pinY || 0) + 36;
        let curId = items[0].id;
        for (const it of items) {
          if (it.el.getBoundingClientRect().top <= probeY) curId = it.id;
        }
        setActive(curId);
      });
    }
  };

  const init = () => { buildToc(); paint(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // Seamless iframe communication with parent index.html (fixes file:// CORS fallback)
  if (inFrame) {
    document.body.classList.add("in-iframe");
    let lastH = 0;
    const measureContent = () => {
      const docEl = document.querySelector("main.sd-doc");
      if (docEl) return Math.ceil(docEl.getBoundingClientRect().height + 24);
      return Math.ceil(document.body.getBoundingClientRect().height);
    };
    const postHeight = () => {
      const h = Math.max(measureContent(), 680);
      if (Math.abs(h - lastH) <= 2) return;
      lastH = h;
      try { window.parent.postMessage({ type: "sd-resize", height: h }, "*"); } catch {}
    };
    window.addEventListener("load", () => { init(); postHeight(); setTimeout(postHeight, 200); });
    window.addEventListener("resize", postHeight, { passive: true });
    const target = document.querySelector("main.sd-doc") || document.body;
    if (window.ResizeObserver && target) new ResizeObserver(postHeight).observe(target);

    document.addEventListener("click", e => {
      const back = e.target.closest("[data-sd-back]");
      if (back) {
        e.preventDefault();
        try { window.parent.postMessage({ type: "sd-back" }, "*"); } catch {}
        return;
      }
      const pg = e.target.closest("[data-page]");
      if (pg) {
        e.preventDefault();
        try { window.parent.postMessage({ type: "page-nav", url: pg.dataset.page, view: pg.dataset.view || "system-design" }, "*"); } catch {
          if (pg.getAttribute("href")) location.href = pg.getAttribute("href");
        }
        return;
      }
      const nav = e.target.closest("[data-sd]");
      if (nav) {
        e.preventDefault();
        try { window.parent.postMessage({ type: "sd-nav", page: nav.dataset.sd }, "*"); } catch {
          if (nav.getAttribute("href")) location.href = nav.getAttribute("href");
        }
      }
    });
  }
})();
