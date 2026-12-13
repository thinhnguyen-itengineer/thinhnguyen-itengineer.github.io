(() => {
  const LS_KEY = "hub.ai_skills.sqlite_b64_v1";
  const SQLJS_CDN = "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3";

  const FALLBACK_SKILLS = [
    {
      id: 1,
      name: "UI UX Pro Max",
      author: "nextlevelbuilder",
      category: "UI / UX",
      stars: "Hot · Top UI Skill",
      summary: "Bộ Design Intelligence toàn diện cho AI Coding Agent: chứa hàng chục phong cách UI (Glassmorphism, Bento Grid, Minimalism...), bảng màu theo ngành, cặp Google Font chuẩn, nguyên tắc UX và hướng dẫn cho React, Next.js, Tailwind, shadcn/ui, Flutter.",
      when_to_use: "Dùng khi xây dựng giao diện mới, redesign landing page/dashboard, chọn bảng màu + typography chuẩn thẩm mỹ hoặc kiểm tra lỗi UX anti-patterns trước khi ship.",
      download_url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
      install_cmd: "npx skills add nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max",
      tags: "UI/UX,Design System,Tailwind,React,Frontend",
      is_recommended: 0
    },
    {
      id: 2,
      name: "Graphify",
      author: "Graphify-Labs",
      category: "Codebase Graph",
      stars: "Hot · AST Graph",
      summary: "Chuyển toàn bộ source code, docs, SQL schema và file config thành Local Knowledge Graph (dùng tree-sitter AST chạy local) giúp AI truy vết dependencies, callers và phạm vi ảnh hưởng (blast radius) thay vì grep mù từng file.",
      when_to_use: "Dùng khi mới nhận dự án codebase lớn, cần hiểu nhanh luồng gọi hàm giữa nhiều module, hoặc đánh giá rủi ro trước khi refactor/sửa code cốt lõi.",
      download_url: "https://github.com/Graphify-Labs/graphify",
      install_cmd: "uv tool install graphifyy && graphify install",
      tags: "Knowledge Graph,AST,Refactor,Architecture,Codebase",
      is_recommended: 0
    },
    {
      id: 3,
      name: "Addy Osmani Agent Skills",
      author: "addyosmani",
      category: "Workflow",
      stars: "Top · Google Eng Lead",
      summary: "Bộ skill chuẩn hóa quy trình kỹ sư Senior do Addy Osmani (Engineering Lead tại Google) xây dựng: chia rõ vòng đời Define → Plan → Build → Verify → Review → Ship kèm các tiêu chuẩn performance, refactor và bảo mật.",
      when_to_use: "Dùng khi làm tính năng production quan trọng cần AI lập kế hoạch chặt chẽ, kiểm tra chất lượng code, audit Web Performance và tránh viết code cẩu thả.",
      download_url: "https://github.com/addyosmani/agent-skills",
      install_cmd: "npx skills add addyosmani/agent-skills",
      tags: "Senior Workflow,Performance,Code Quality,Review,SDLC",
      is_recommended: 0
    },
    {
      id: 4,
      name: "Superpowers",
      author: "obra (Jesse Vincent)",
      category: "Workflow",
      stars: "Top · Viral Framework",
      summary: "Framework kỷ luật phần mềm nổi tiếng cho AI Agent: ép AI tuân thủ Brainstorming trước khi code, Test-Driven Development (TDD Red-Green-Refactor), Systematic Debugging tìm tận gốc nguyên nhân và Subagent Code Review.",
      when_to_use: "Dùng khi muốn AI không nhảy vào code vội mà phải thiết kế kỹ, viết test trước khi implement, hoặc debug những bug phức tạp khó tái hiện.",
      download_url: "https://github.com/obra/superpowers",
      install_cmd: "git clone https://github.com/obra/superpowers.git",
      tags: "TDD,Debugging,Brainstorming,Agent Framework,Claude Code",
      is_recommended: 0
    },
    {
      id: 10,
      name: "Diagram Design",
      author: "cathrynlavery",
      category: "UI / UX",
      stars: "Hot · Editorial SVG",
      summary: "Skill tạo sơ đồ kỹ thuật chuẩn biên tập (54 loại: System Architecture, Sequence, Flowchart, ER, K8s, Sankey, Wardley...) xuất trực tiếp ra file HTML + inline SVG sắc nét, căn lưới 4px, chuẩn WCAG AA — loại bỏ hoàn toàn kiểu \"Mermaid slop\" lộn xộn.",
      when_to_use: "Dùng khi cần vẽ sơ đồ kiến trúc hệ thống (System Design), tài liệu kỹ thuật, slide thuyết trình hoặc vẽ lại sơ đồ từ Mermaid / draw.io / Excalidraw / PlantUML sang dạng SVG chuyên nghiệp đồng bộ màu thương hiệu.",
      download_url: "https://github.com/cathrynlavery/diagram-design",
      install_cmd: "npx skills add cathrynlavery/diagram-design",
      tags: "Diagram,SVG,Architecture,System Design,Mermaid",
      is_recommended: 0
    },
    {
      id: 5,
      name: "Anthropic Official Skills",
      author: "anthropics",
      category: "Tổng hợp",
      stars: "Official · Very High ★",
      summary: "Kho Skill chính chủ của Anthropic theo chuẩn mở SKILL.md: gồm các skill xử lý tài liệu chuyên nghiệp (PDF, DOCX, XLSX, PPTX), tạo MCP Server, thiết kế frontend và hướng dẫn tạo skill chuẩn.",
      when_to_use: "Dùng khi cần AI tạo/đọc/chỉnh sửa file Office (Word, Excel, PowerPoint, PDF), xây dựng MCP Server hoặc tham khảo chuẩn cấu trúc SKILL.md chính gốc.",
      download_url: "https://github.com/anthropics/skills",
      install_cmd: "npx skills add anthropics/skills",
      tags: "Official,SKILL.md,PDF,Excel,MCP,Anthropic",
      is_recommended: 1
    },
    {
      id: 6,
      name: "Vercel Agent Skills",
      author: "vercel-labs",
      category: "UI / UX",
      stars: "Official · High ★",
      summary: "Bộ skill chính chủ từ Vercel Labs (tác giả Next.js & CLI npx skills): cung cấp React/Next.js Best Practices, Web Design Guidelines, tối ưu Core Web Vitals và quy trình deploy chuẩn.",
      when_to_use: "Dùng khi phát triển ứng dụng React / Next.js cần tối ưu tốc độ tải trang (LCP, INP, CLS), cấu trúc Server Components và review kiến trúc Frontend.",
      download_url: "https://github.com/vercel-labs/agent-skills",
      install_cmd: "npx skills add vercel-labs/agent-skills",
      tags: "React,Next.js,Web Vitals,Vercel,Frontend",
      is_recommended: 1
    },
    {
      id: 7,
      name: "Supabase Agent Skills",
      author: "supabase",
      category: "Backend / DB",
      stars: "Official · High ★",
      summary: "Bộ skill PostgreSQL & Supabase chính chủ: dạy AI tối ưu truy vấn PostgreSQL, thiết kế schema, viết Row Level Security (RLS) an toàn, quản lý migration và kiểm tra health của Database.",
      when_to_use: "Dùng khi làm việc với PostgreSQL (kể cả tự host VPS hay Supabase), cần viết migration an toàn, tối ưu index/query hoặc cấu hình phân quyền DB.",
      download_url: "https://github.com/supabase/agent-skills",
      install_cmd: "npx skills add supabase/agent-skills",
      tags: "PostgreSQL,Database,RLS,Migration,Backend",
      is_recommended: 1
    },
    {
      id: 8,
      name: "Trail of Bits Security Skills",
      author: "trailofbits",
      category: "Security",
      stars: "Security Leader · High ★",
      summary: "Bộ skill kiểm toán bảo mật chuyên sâu từ hãng bảo mật nổi tiếng Trail of Bits: quét lỗ hổng code, phân tích tĩnh (Static Analysis), review thay đổi PR theo góc nhìn bảo mật và audit GitHub Actions CI/CD.",
      when_to_use: "Dùng trước khi release tính năng nhạy cảm (Auth, Payment, API public) hoặc khi cần AI rà soát lỗ hổng bảo mật trong source code và pipeline CI/CD.",
      download_url: "https://github.com/trailofbits/skills",
      install_cmd: "npx skills add trailofbits/skills",
      tags: "Security,Audit,DevSecOps,CI/CD,Code Review",
      is_recommended: 1
    },
    {
      id: 9,
      name: "Awesome Agent Skills",
      author: "VoltAgent",
      category: "Tổng hợp",
      stars: "Curated · Very High ★",
      summary: "Danh mục tổng hợp có chọn lọc hàng trăm AI Agent Skills chất lượng cao (từ chính chủ lẫn cộng đồng) tương thích Claude Code, Cursor, Codex, Antigravity theo chuẩn SKILL.md.",
      when_to_use: "Dùng khi muốn khám phá thêm skill mới theo từng ngôn ngữ/framework (.NET, Docker, K8s, Testing, DevOps) để bổ sung vào bộ công cụ làm việc.",
      download_url: "https://github.com/VoltAgent/awesome-agent-skills",
      install_cmd: "https://github.com/VoltAgent/awesome-agent-skills",
      tags: "Directory,Awesome,SKILL.md,Community,Multi-Agent",
      is_recommended: 1
    }
  ];

  const CREATE_TABLE_SQL = `
    CREATE TABLE IF NOT EXISTS skills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      author TEXT DEFAULT '',
      category TEXT DEFAULT 'Workflow',
      stars TEXT DEFAULT '',
      summary TEXT NOT NULL,
      when_to_use TEXT NOT NULL,
      download_url TEXT NOT NULL,
      install_cmd TEXT DEFAULT '',
      tags TEXT DEFAULT '',
      is_recommended INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );
  `;

  let sqlEnginePromise = null;
  let sqliteDb = null;
  let memoryFallback = null;
  let dbSourceLabel = "Đang tải SQLite...";

  const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function bytesToBase64(bytes) {
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function loadSqlJs() {
    if (sqlEnginePromise) return sqlEnginePromise;
    sqlEnginePromise = new Promise((resolve, reject) => {
      if (window.initSqlJs) {
        window.initSqlJs({ locateFile: f => `${SQLJS_CDN}/${f}` }).then(resolve, reject);
        return;
      }
      const s = document.createElement("script");
      s.src = `${SQLJS_CDN}/sql-wasm.js`;
      s.async = true;
      s.onload = () => {
        if (!window.initSqlJs) return reject(new Error("sql.js failed to register"));
        window.initSqlJs({ locateFile: f => `${SQLJS_CDN}/${f}` }).then(resolve, reject);
      };
      s.onerror = () => reject(new Error("Cannot load sql-wasm.js from CDN"));
      document.head.appendChild(s);
    });
    return sqlEnginePromise;
  }

  function getDbUrl() {
    const isStandalone = /\/pages\/ai-skills\//.test(location.pathname);
    return isStandalone ? "../../data/ai-skills.sqlite" : "data/ai-skills.sqlite";
  }

  function persistLocal() {
    if (!sqliteDb) return;
    try {
      const bytes = sqliteDb.export();
      localStorage.setItem(LS_KEY, bytesToBase64(bytes));
    } catch (e) {
      console.warn("Could not persist SQLite to localStorage", e);
    }
  }

  function seedSqlite(db) {
    db.run(CREATE_TABLE_SQL);
    const stmt = db.prepare(`
      INSERT INTO skills (name, author, category, stars, summary, when_to_use, download_url, install_cmd, tags, is_recommended)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const r of FALLBACK_SKILLS) {
      stmt.run([r.name, r.author, r.category, r.stars, r.summary, r.when_to_use, r.download_url, r.install_cmd, r.tags, r.is_recommended]);
    }
    stmt.free();
  }

  async function ensureDb(forceReloadFromFile = false) {
    if (sqliteDb && !forceReloadFromFile) return sqliteDb;
    try {
      const SQL = await loadSqlJs();
      if (!forceReloadFromFile) {
        const savedB64 = localStorage.getItem(LS_KEY);
        if (savedB64) {
          sqliteDb = new SQL.Database(base64ToBytes(savedB64));
          sqliteDb.run(CREATE_TABLE_SQL);
          dbSourceLabel = "SQLite (Đã đồng bộ cục bộ)";
          return sqliteDb;
        }
      }
      try {
        const res = await fetch(getDbUrl() + "?t=" + Date.now());
        if (!res.ok) throw new Error("HTTP " + res.status);
        const buf = new Uint8Array(await res.arrayBuffer());
        sqliteDb = new SQL.Database(buf);
        sqliteDb.run(CREATE_TABLE_SQL);
        dbSourceLabel = "SQLite (interview/data/ai-skills.sqlite)";
        if (forceReloadFromFile) localStorage.removeItem(LS_KEY);
        return sqliteDb;
      } catch (fetchErr) {
        sqliteDb = new SQL.Database();
        seedSqlite(sqliteDb);
        dbSourceLabel = "SQLite (Khởi tạo mới)";
        return sqliteDb;
      }
    } catch (err) {
      console.warn("SQLite WASM unavailable, using fallback storage:", err);
      if (!memoryFallback) {
        try {
          const saved = JSON.parse(localStorage.getItem(LS_KEY + "_json") || "null");
          memoryFallback = Array.isArray(saved) ? saved : FALLBACK_SKILLS.map(x => ({ ...x }));
        } catch {
          memoryFallback = FALLBACK_SKILLS.map(x => ({ ...x }));
        }
      }
      dbSourceLabel = "Offline Fallback (localStorage)";
      return null;
    }
  }

  function queryAllSkills() {
    if (sqliteDb) {
      const res = sqliteDb.exec(`
        SELECT id, name, author, category, stars, summary, when_to_use, download_url, install_cmd, tags, is_recommended
        FROM skills
        ORDER BY is_recommended ASC, id ASC
      `);
      if (!res.length) return [];
      const cols = res[0].columns;
      return res[0].values.map(row => {
        const obj = {};
        cols.forEach((c, i) => { obj[c] = row[i]; });
        return obj;
      });
    }
    return memoryFallback ? [...memoryFallback] : [];
  }

  function saveSkillRecord(rec) {
    if (sqliteDb) {
      if (rec.id) {
        sqliteDb.run(
          `UPDATE skills
           SET name=?, author=?, category=?, stars=?, summary=?, when_to_use=?, download_url=?, install_cmd=?, tags=?, updated_at=datetime('now')
           WHERE id=?`,
          [rec.name, rec.author, rec.category, rec.stars, rec.summary, rec.when_to_use, rec.download_url, rec.install_cmd, rec.tags, rec.id]
        );
      } else {
        sqliteDb.run(
          `INSERT INTO skills (name, author, category, stars, summary, when_to_use, download_url, install_cmd, tags, is_recommended)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0)`,
          [rec.name, rec.author, rec.category, rec.stars, rec.summary, rec.when_to_use, rec.download_url, rec.install_cmd, rec.tags]
        );
      }
      persistLocal();
      dbSourceLabel = "SQLite (Có thay đổi chưa xuất file)";
    } else if (memoryFallback) {
      if (rec.id) {
        const idx = memoryFallback.findIndex(x => x.id === rec.id);
        if (idx >= 0) memoryFallback[idx] = { ...memoryFallback[idx], ...rec };
      } else {
        const nextId = memoryFallback.reduce((m, x) => Math.max(m, x.id || 0), 0) + 1;
        memoryFallback.push({ ...rec, id: nextId, is_recommended: 0 });
      }
      localStorage.setItem(LS_KEY + "_json", JSON.stringify(memoryFallback));
    }
  }

  function deleteSkillRecord(id) {
    if (sqliteDb) {
      sqliteDb.run("DELETE FROM skills WHERE id = ?", [id]);
      persistLocal();
      dbSourceLabel = "SQLite (Có thay đổi chưa xuất file)";
    } else if (memoryFallback) {
      memoryFallback = memoryFallback.filter(x => x.id !== id);
      localStorage.setItem(LS_KEY + "_json", JSON.stringify(memoryFallback));
    }
  }

  async function saveSqliteFile(notify) {
    if (!sqliteDb) {
      notify("Trình duyệt đang chạy chế độ Offline Fallback, không có file SQLite nhị phân.");
      return;
    }
    const bytes = sqliteDb.export();
    if (window.showSaveFilePicker) {
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: "ai-skills.sqlite",
          types: [{ description: "SQLite Database", accept: { "application/x-sqlite3": [".sqlite", ".db"] } }]
        });
        const writable = await handle.createWritable();
        await writable.write(bytes);
        await writable.close();
        dbSourceLabel = "SQLite (Đã lưu trực tiếp ra file .sqlite)";
        notify("Đã lưu file ai-skills.sqlite trực tiếp thành công!");
        return;
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    const blob = new Blob([bytes], { type: "application/x-sqlite3" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ai-skills.sqlite";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    notify("Đã tải xuống ai-skills.sqlite — chép đè vào interview/data/ai-skills.sqlite để commit vào dự án!");
  }

  const CAT_THEME = {
    "UI / UX": { icon: "palette", color: "#7c3aed" },
    "Codebase Graph": { icon: "git-fork", color: "#059669" },
    "Workflow": { icon: "workflow", color: "#0066cc" },
    "Backend / DB": { icon: "database", color: "#d97706" },
    "Security": { icon: "shield-check", color: "#e11d48" },
    "Testing": { icon: "flask-conical", color: "#0891b2" },
    "Tổng hợp": { icon: "layers", color: "#4f46e5" }
  };

  function paintIcons() {
    if (window.lucide) window.lucide.createIcons({ attrs: { "aria-hidden": "true" } });
  }

  async function initAiSkillsPage(rootEl) {
    const root = rootEl || document.querySelector("#aiSkillsApp") || document;
    const app = root.querySelector ? (root.querySelector("#aiSkillsApp") || root) : document.querySelector("#aiSkillsApp");
    if (!app || app.dataset.askWired === "1") return;
    app.dataset.askWired = "1";

    const listEl = app.querySelector("#askList");
    const countEl = app.querySelector("#askCount");
    const statusEl = app.querySelector("#askDbStatus");
    const searchEl = app.querySelector("#askSearch");
    const catWrap = app.querySelector("#askCats");
    const formWrap = app.querySelector("#askFormWrap");
    const formEl = app.querySelector("#askForm");
    const formTitleEl = app.querySelector("#askFormTitle");
    const toggleFormBtn = app.querySelector("#askToggleFormBtn");
    const cancelFormBtn = app.querySelector("#askCancelBtn");
    const cancelFormBtn2 = app.querySelector("#askCancelBtn2");
    const saveFileBtn = app.querySelector("#askSaveSqliteBtn");
    const uploadBtn = app.querySelector("#askUploadSqliteBtn");
    const uploadInput = app.querySelector("#askUploadInput");
    const reloadBtn = app.querySelector("#askReloadBtn");
    const toastEl = app.querySelector("#askToast");

    let activeCat = "ALL";
    let searchTerm = "";
    let toastTimer = 0;

    function notify(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
    }

    function resetForm() {
      formEl.reset();
      formEl.querySelector("#askId").value = "";
      formTitleEl.textContent = "Thêm AI Skill mới vào SQLite";
    }

    function openForm(skill) {
      formWrap.hidden = false;
      if (skill) {
        formTitleEl.textContent = `Chỉnh sửa: ${skill.name}`;
        formEl.querySelector("#askId").value = skill.id;
        formEl.querySelector("#askName").value = skill.name || "";
        formEl.querySelector("#askAuthor").value = skill.author || "";
        formEl.querySelector("#askCategory").value = skill.category || "Workflow";
        formEl.querySelector("#askStars").value = skill.stars || "";
        formEl.querySelector("#askUrl").value = skill.download_url || "";
        formEl.querySelector("#askCmd").value = skill.install_cmd || "";
        formEl.querySelector("#askSummary").value = skill.summary || "";
        formEl.querySelector("#askWhen").value = skill.when_to_use || "";
        formEl.querySelector("#askTags").value = skill.tags || "";
      } else {
        resetForm();
      }
      formWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
      formEl.querySelector("#askName").focus();
    }

    function render() {
      const all = queryAllSkills();
      if (statusEl) statusEl.textContent = dbSourceLabel;

      const cats = ["ALL", ...new Set(all.map(x => x.category || "Workflow"))];
      if (!cats.includes(activeCat)) activeCat = "ALL";
      if (catWrap) {
        catWrap.innerHTML = cats.map(c => {
          const cnt = c === "ALL" ? all.length : all.filter(x => (x.category || "Workflow") === c).length;
          return `<button type="button" class="ask-cat${c === activeCat ? " active" : ""}" data-cat="${esc(c)}">${c === "ALL" ? "Tất cả" : esc(c)} <span>${cnt}</span></button>`;
        }).join("");
      }

      const q = searchTerm.trim().toLowerCase();
      const filtered = all.filter(item => {
        if (activeCat !== "ALL" && (item.category || "Workflow") !== activeCat) return false;
        if (!q) return true;
        const hay = `${item.name} ${item.author} ${item.category} ${item.summary} ${item.when_to_use} ${item.tags}`.toLowerCase();
        return hay.includes(q);
      });

      if (countEl) countEl.textContent = `${filtered.length} / ${all.length} skills`;

      if (!filtered.length) {
        listEl.innerHTML = `<div class="ask-empty">Không tìm thấy skill phù hợp. Hãy bấm <b>"+ Thêm Skill"</b> để lưu skill mới vào SQLite!</div>`;
        return;
      }

      listEl.innerHTML = filtered.map(s => {
        const tags = (s.tags || "").split(",").map(t => t.trim()).filter(Boolean).slice(0, 4);
        const isRec = Number(s.is_recommended) === 1;
        const theme = CAT_THEME[s.category] || { icon: "puzzle", color: "#0066cc" };
        const hasCmd = Boolean(s.install_cmd && !/^https?:\/\//i.test(s.install_cmd));
        return `
          <article class="ask-card" data-id="${s.id}" style="--ask-c:${theme.color}">
            <div class="ask-card-top">
              <div class="ask-av" aria-hidden="true">
                <i data-lucide="${theme.icon}" class="i"></i>
              </div>
              <div class="ask-title-wrap">
                <h3 class="ask-card-title">${esc(s.name)}</h3>
                <div class="ask-sub-meta">
                  ${s.author ? `<span class="ask-author">@${esc(s.author)}</span>` : ""}
                  <span class="ask-dot" aria-hidden="true">·</span>
                  <span class="ask-cat-txt">${esc(s.category || "Workflow")}</span>
                  ${isRec ? `<span class="ask-rec-badge">Đề xuất</span>` : ""}
                </div>
              </div>
              <div class="ask-card-ops">
                <button type="button" class="ask-icon-btn" data-edit="${s.id}" title="Chỉnh sửa" aria-label="Chỉnh sửa"><i data-lucide="pencil" class="i"></i></button>
                <button type="button" class="ask-icon-btn danger" data-del="${s.id}" title="Xóa skill" aria-label="Xóa skill"><i data-lucide="trash-2" class="i"></i></button>
              </div>
            </div>

            <p class="ask-card-desc">${esc(s.summary)}</p>

            <details class="ask-when">
              <summary>
                <i data-lucide="compass" class="i"></i>
                <span>Khi nào nên dùng?</span>
                ${s.stars ? `<span class="ask-star-tag"><i data-lucide="star" class="i"></i>${esc(s.stars)}</span>` : ""}
                <i data-lucide="chevron-down" class="ask-when-chev"></i>
              </summary>
              <div class="ask-when-body">
                <p>${esc(s.when_to_use)}</p>
                ${hasCmd ? `<div class="ask-cmd-row"><code>${esc(s.install_cmd)}</code><button type="button" class="ask-copy-btn" data-copy="${esc(s.install_cmd)}" aria-label="Copy lệnh cài"><i data-lucide="copy" class="i"></i></button></div>` : ""}
              </div>
            </details>

            <div class="ask-card-ft">
              <div class="ask-tags">
                ${tags.map(t => `<span class="ask-tag">#${esc(t)}</span>`).join("")}
              </div>
              <div class="ask-card-actions">
                ${hasCmd ? `<button type="button" class="ask-act-btn" data-copy="${esc(s.install_cmd)}" title="Sao chép lệnh cài đặt"><i data-lucide="terminal" class="i"></i><span>Copy lệnh</span></button>` : ""}
                <a href="${esc(s.download_url)}" target="_blank" rel="noopener noreferrer" class="ask-act-btn link">
                  <span>Link tải</span>
                  <i data-lucide="arrow-up-right" class="i"></i>
                </a>
              </div>
            </div>
          </article>
        `;
      }).join("");

      paintIcons();
    }

    // Wire events
    searchEl?.addEventListener("input", e => {
      searchTerm = e.target.value || "";
      render();
    });

    catWrap?.addEventListener("click", e => {
      const btn = e.target.closest(".ask-cat");
      if (!btn) return;
      activeCat = btn.dataset.cat || "ALL";
      render();
    });

    toggleFormBtn?.addEventListener("click", () => {
      if (formWrap.hidden) openForm(null);
      else formWrap.hidden = true;
    });

    const closeForm = () => { resetForm(); formWrap.hidden = true; };
    cancelFormBtn?.addEventListener("click", closeForm);
    cancelFormBtn2?.addEventListener("click", closeForm);

    formEl?.addEventListener("submit", e => {
      e.preventDefault();
      const idVal = formEl.querySelector("#askId").value;
      const rec = {
        id: idVal ? Number(idVal) : null,
        name: formEl.querySelector("#askName").value.trim(),
        author: formEl.querySelector("#askAuthor").value.trim(),
        category: formEl.querySelector("#askCategory").value.trim() || "Workflow",
        stars: formEl.querySelector("#askStars").value.trim(),
        download_url: formEl.querySelector("#askUrl").value.trim(),
        install_cmd: formEl.querySelector("#askCmd").value.trim(),
        summary: formEl.querySelector("#askSummary").value.trim(),
        when_to_use: formEl.querySelector("#askWhen").value.trim(),
        tags: formEl.querySelector("#askTags").value.trim()
      };
      if (!rec.name || !rec.summary || !rec.when_to_use || !rec.download_url) {
        notify("Vui lòng điền đủ Tên skill, Mô tả, Khi nào sử dụng và Link tải!");
        return;
      }
      saveSkillRecord(rec);
      resetForm();
      formWrap.hidden = true;
      render();
      notify(rec.id ? `Đã cập nhật "${rec.name}" trong SQLite!` : `Đã thêm "${rec.name}" vào SQLite!`);
    });

    listEl?.addEventListener("click", async e => {
      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        try {
          await navigator.clipboard.writeText(copyBtn.dataset.copy);
          notify("Đã copy lệnh cài đặt!");
        } catch {
          notify("Không thể copy tự động — hãy bôi đen lệnh để copy.");
        }
        return;
      }
      const editBtn = e.target.closest("[data-edit]");
      if (editBtn) {
        const id = Number(editBtn.dataset.edit);
        const found = queryAllSkills().find(x => x.id === id);
        if (found) openForm(found);
        return;
      }
      const delBtn = e.target.closest("[data-del]");
      if (delBtn) {
        const id = Number(delBtn.dataset.del);
        const found = queryAllSkills().find(x => x.id === id);
        if (found && confirm(`Xóa skill "${found.name}" khỏi SQLite?`)) {
          deleteSkillRecord(id);
          render();
          notify(`Đã xóa "${found.name}".`);
        }
      }
    });

    saveFileBtn?.addEventListener("click", async () => {
      await saveSqliteFile(notify);
      if (statusEl) statusEl.textContent = dbSourceLabel;
    });

    uploadBtn?.addEventListener("click", () => uploadInput?.click());
    uploadInput?.addEventListener("change", async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const SQL = await loadSqlJs();
        const buf = new Uint8Array(await file.arrayBuffer());
        const nextDb = new SQL.Database(buf);
        nextDb.run(CREATE_TABLE_SQL);
        // Quick validation query
        nextDb.exec("SELECT COUNT(*) FROM skills");
        if (sqliteDb) sqliteDb.close();
        sqliteDb = nextDb;
        persistLocal();
        dbSourceLabel = `SQLite (Đã nạp từ ${file.name})`;
        render();
        notify(`Đã nạp thành công file ${file.name}!`);
      } catch (err) {
        notify("File tải lên không phải SQLite hợp lệ hoặc thiếu bảng skills.");
      } finally {
        uploadInput.value = "";
      }
    });

    reloadBtn?.addEventListener("click", async () => {
      if (!confirm("Tải lại dữ liệu gốc từ file interview/data/ai-skills.sqlite trong dự án? (Các thay đổi cục bộ chưa xuất file sẽ bị ghi đè)")) return;
      if (sqliteDb) { sqliteDb.close(); sqliteDb = null; }
      await ensureDb(true);
      render();
      notify("Đã đồng bộ lại từ interview/data/ai-skills.sqlite!");
    });

    await ensureDb(false);
    render();
  }

  window.initAiSkillsPage = initAiSkillsPage;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      if (document.querySelector("#aiSkillsApp")) initAiSkillsPage(document);
    });
  } else if (document.querySelector("#aiSkillsApp")) {
    initAiSkillsPage(document);
  }
})();
