<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>No-Panic Planner — Dynamic Study Timetable</title>
  <style>
    :root {
      color-scheme: light;
      --bg: #f4f6fa;
      --card: #ffffff;
      --head-bg: #f8fafc;
      --lane-bg: #fcfcfd;
      --border: #e2e8f0;
      --text: #0f172a;
      --muted: #64748b;
      --primary: #1d4ed8;
      --primary-soft: #eff6ff;
      --danger: #dc2626;
      --danger-soft: #fef2f2;
      --green: #16a34a;
      --green-soft: #f0fdf4;
      --warn-soft: #fffbeb;
      --seg-bg: #f1f5f9;
      --lec-border: #edf2f7;
    }
    html[data-theme="dark"] {
      color-scheme: dark;
      --bg: #0b1120;
      --card: #111827;
      --head-bg: #0f172a;
      --lane-bg: #0d1526;
      --border: #1e293b;
      --text: #f1f5f9;
      --muted: #94a3b8;
      --primary: #3b82f6;
      --primary-soft: rgba(59, 130, 246, 0.18);
      --danger: #f87171;
      --danger-soft: rgba(239, 68, 68, 0.18);
      --green: #22c55e;
      --green-soft: rgba(34, 197, 94, 0.16);
      --warn-soft: rgba(245, 158, 11, 0.16);
      --seg-bg: #1e293b;
      --lec-border: #1e293b;
    }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; background: var(--bg); color: var(--text); }
    .topbar { background: var(--card); border-bottom: 1px solid var(--border); padding: 14px 24px; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 20; }
    .brand { display: flex; align-items: center; gap: 12px; }
    .logo { width: 36px; height: 36px; border-radius: 10px; background: var(--primary); color: #fff; display: grid; place-items: center; font-weight: 700; }
    .badge { font-size: 12px; background: var(--primary-soft); color: var(--primary); padding: 3px 8px; border-radius: 999px; font-weight: 600; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; }
    button { border: 1px solid var(--border); background: var(--card); color: var(--text); padding: 8px 12px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; }
    button.primary { background: var(--primary); color: #fff; border-color: var(--primary); }
    button.danger { color: var(--danger); border-color: rgba(220,38,38,.35); background: var(--danger-soft); }
    .container { max-width: 1280px; margin: 20px auto; padding: 0 20px 72px; }
    .kpis { display: grid; grid-template-columns: repeat(5, minmax(160px, 1fr)); gap: 12px; margin-bottom: 14px; }
    .kpi { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; }
    .kpi .label { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: .04em; }
    .kpi .val { font-size: 24px; font-weight: 800; margin-top: 6px; }
    .kpi .sub { font-size: 12px; color: var(--muted); margin-top: 4px; }
    .controls { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; display: grid; grid-template-columns: repeat(7, minmax(125px, 1fr)); gap: 10px; align-items: end; margin-bottom: 12px; }
    .field label { display: block; font-size: 11px; font-weight: 700; color: var(--muted); margin-bottom: 6px; }
    .field input[type="date"], .field input[type="text"], .field input[type="number"], .field select, .field textarea { width: 100%; border: 1px solid var(--border); border-radius: 8px; padding: 7px 9px; font-size: 13px; background: var(--head-bg); color: var(--text); }
    .seg { display: flex; background: var(--seg-bg); padding: 3px; border-radius: 8px; gap: 3px; }
    .seg button { flex: 1; border: 0; background: transparent; color: var(--muted); padding: 6px 6px; font-size: 11px; }
    .seg button.active { background: var(--card); color: var(--primary); box-shadow: 0 1px 2px rgba(0,0,0,.2); }
    .notice { background: var(--warn-soft); border: 1px solid rgba(245,158,11,.45); color: #92400e; border-radius: 10px; padding: 10px 14px; font-size: 13px; margin-bottom: 14px; display: none; }
    html[data-theme="dark"] .notice { color: #fbbf24; }
    .notice.overrun { background: var(--danger-soft); border-color: rgba(220,38,38,.4); color: var(--danger); }
    .tabs-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 14px; }
    .tabs { display: flex; gap: 6px; }
    .tab { padding: 8px 14px; border-radius: 9px; border: 1px solid var(--border); background: var(--card); color: var(--text); font-weight: 600; font-size: 13px; }
    .tab.active { background: var(--primary); color: #fff; border-color: var(--primary); }
    .filters { display: flex; gap: 6px; flex-wrap: wrap; }
    .pill { padding: 6px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; border: 1px solid var(--border); background: var(--card); color: var(--text); }
    .pill.active { background: var(--primary-soft); color: var(--primary); border-color: rgba(59,130,246,.45); }
    .day-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; margin-bottom: 14px; overflow: hidden; }
    .day-head { padding: 12px 16px; background: var(--head-bg); border-bottom: 1px solid var(--border); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; }
    .day-title { font-weight: 800; font-size: 15px; display: flex; align-items: center; gap: 8px; }
    .spill-tag { font-size: 11px; background: var(--danger-soft); color: var(--danger); border: 1px solid rgba(220,38,38,.35); padding: 2px 8px; border-radius: 999px; font-weight: 700; }
    .today-tag { font-size: 11px; background: var(--primary-soft); color: var(--primary); border: 1px solid rgba(59,130,246,.4); padding: 2px 8px; border-radius: 999px; font-weight: 700; }
    .day-meta { display: flex; align-items: center; gap: 12px; font-size: 12px; color: var(--muted); }
    .bar { width: 150px; height: 7px; background: var(--border); border-radius: 999px; overflow: hidden; }
    .bar > i { display: block; height: 100%; background: var(--primary); }
    .bar.over > i { background: var(--danger); }
    .lanes { display: grid; gap: 12px; padding: 14px; }
    .lane { border: 1px solid var(--border); border-radius: 10px; padding: 10px; background: var(--lane-bg); min-height: 80px; }
    .lane-head { font-size: 11px; font-weight: 800; text-transform: uppercase; margin-bottom: 8px; color: var(--primary); }
    .lec { display: flex; align-items: flex-start; gap: 8px; padding: 8px; border-radius: 8px; background: var(--card); border: 1px solid var(--lec-border); margin-bottom: 8px; font-size: 13px; cursor: pointer; }
    .lec.done { background: var(--green-soft); border-color: rgba(34,197,94,.4); }
    .lec.done .lec-title { color: var(--green); text-decoration: line-through; }
    .check-box { width: 18px; height: 18px; min-width: 18px; border-radius: 5px; border: 2px solid var(--muted); display: grid; place-items: center; background: var(--card); color: #fff; font-size: 12px; font-weight: 900; }
    .lec.done .check-box { background: var(--green); border-color: var(--green); }
    .lec-dur { margin-left: auto; font-size: 11px; font-weight: 700; color: var(--muted); white-space: nowrap; }
    table { width: 100%; border-collapse: collapse; background: var(--card); border-radius: 12px; overflow: hidden; border: 1px solid var(--border); }
    th, td { padding: 10px 12px; border-bottom: 1px solid var(--border); font-size: 13px; text-align: left; }
    th { background: var(--head-bg); color: var(--muted); font-size: 11px; text-transform: uppercase; }
    .fab { position: fixed; right: 22px; bottom: 22px; background: var(--primary); color: #fff; border: 0; border-radius: 999px; padding: 12px 18px; font-weight: 700; box-shadow: 0 10px 25px rgba(15,23,42,.35); z-index: 40; }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(2,6,23,.72); display: none; align-items: center; justify-content: center; padding: 16px; z-index: 99999; }
    .modal-backdrop.open { display: flex !important; }
    .modal { background: var(--card); color: var(--text); border: 1px solid var(--border); border-radius: 14px; max-width: 640px; width: 100%; padding: 20px; max-height: 90vh; overflow: auto; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
    .chip { font-size: 12px; background: var(--primary-soft); color: var(--primary); padding: 4px 10px; border-radius: 999px; display: inline-flex; gap: 6px; align-items: center; }
    @media (max-width: 1080px) { .controls { grid-template-columns: repeat(3, 1fr); } }
    @media (max-width: 760px) { .kpis, .controls { grid-template-columns: repeat(2, 1fr); } }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="brand">
      <div class="logo">NP</div>
      <div>
        <div style="font-weight:800;font-size:17px;">No-Panic Planner <span class="badge">Dynamic Study Timetable</span></div>
        <div style="font-size:12px;color:var(--muted);">Open Ask Gemini to upload your timetable PDF/photo &amp; instructions first—or add custom lectures.</div>
      </div>
    </div>
    <div class="actions">
      <button type="button" id="themeToggleBtn">🌙 Dark Mode</button>
      <button type="button" class="primary" id="openAddBtn">+ Add Custom Lecture</button>
      <button type="button" class="danger" id="resetBtn">Reset / Clear</button>
    </div>
  </header>

  <main class="container">
    <section class="kpis">
      <div class="kpi"><div class="label">Lectures Completed</div><div class="val" id="kpiDone">0 / 0</div><div class="sub" id="kpiPct">Waiting for upload</div></div>
      <div class="kpi"><div class="label">Remaining Hours</div><div class="val" id="kpiRemHrs">0h 0m</div><div class="sub" id="kpiModeSub">Speed-adjusted total</div></div>
      <div class="kpi"><div class="label">Days Left</div><div class="val" id="kpiDaysLeft">-</div><div class="sub" id="kpiDateRange">Set in Ask Gemini or above</div></div>
      <div class="kpi"><div class="label">Revised Daily Target</div><div class="val" id="kpiTarget">-</div><div class="sub">Required avg. to meet deadline</div></div>
      <div class="kpi"><div class="label">Projected Finish</div><div class="val" id="kpiFinish">-</div><div class="sub" id="kpiSpillSub">No schedule yet</div></div>
    </section>

    <section class="controls">
      <div class="field"><label>Current Start Date</label><input type="date" id="startDate" /></div>
      <div class="field"><label>Target Deadline</label><input type="date" id="targetDate" /></div>
      <div class="field">
        <label>Max Daily Study Hours: <span id="capVal">6.5</span> hrs/day</label>
        <input type="range" id="capSlider" min="3" max="14" step="0.5" value="6.5" />
      </div>
      <div class="field">
        <label>Duration Mode</label>
        <div class="seg" id="modeSeg">
          <button type="button" data-mode="speed" class="active">Speed-Adj</button>
          <button type="button" data-mode="raw">Raw Time</button>
        </div>
      </div>
      <div class="field">
        <label>Scheduling Strategy</label>
        <div class="seg" id="stratSeg">
          <button type="button" data-strat="balanced" class="active">Balanced Mix</button>
          <button type="button" data-strat="sequential">Sequential</button>
        </div>
      </div>
      <div class="field">
        <label>Subject Speed</label>
        <button type="button" id="openSpeedBtn" style="width:100%;">Edit (+/- mins)</button>
      </div>
      <div class="field">
        <label>AI Parser</label>
        <button type="button" class="primary" id="openAiTopBtn" style="width:100%;">Ask Gemini</button>
      </div>
    </section>

    <div class="notice" id="scheduleNotice"></div>

    <div class="tabs-bar">
      <div class="tabs">
        <button type="button" class="tab active" data-tab="timetable">Dynamic Timetable</button>
        <button type="button" class="tab" data-tab="all">All Lectures</button>
        <button type="button" class="tab" data-tab="analytics">Analytics</button>
      </div>
      <div class="filters" id="subjectFilters"></div>
    </div>

    <div id="viewContainer"></div>
  </main>

  <button type="button" class="fab" id="openAiBtn">Ask Gemini</button>

  <div class="modal-backdrop" id="speedModal">
    <div class="modal">
      <h3 style="margin-top:0;">Subject Speed Adjustments (per lecture)</h3>
      <div id="speedFields"></div>
      <div class="actions" style="justify-content:space-between;margin-top:12px;">
        <button type="button" id="zeroSpeedBtn">Set All 0</button>
        <div class="actions">
          <button type="button" id="closeSpeedBtn">Cancel</button>
          <button type="button" class="primary" id="saveSpeedBtn">Save &amp; Rebuild</button>
        </div>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="addModal">
    <div class="modal">
      <h3 style="margin-top:0;">Add Custom Lecture</h3>
      <div class="field" style="margin-bottom:10px;">
        <label>Subject</label>
        <input type="text" id="newSub" list="subjectList" placeholder="Enter subject name" />
        <datalist id="subjectList"></datalist>
      </div>
      <div class="field" style="margin-bottom:10px;"><label>Lecture Title</label><input type="text" id="newTitle" placeholder="e.g., Chapter 1 - Basics" /></div>
      <div class="field" style="margin-bottom:14px;"><label>Raw Duration (minutes)</label><input type="number" id="newDur" value="90" min="10" max="360" /></div>
      <div class="actions" style="justify-content:flex-end;">
        <button type="button" id="closeAddBtn">Cancel</button>
        <button type="button" class="primary" id="saveAddBtn">Add Lecture</button>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="aiModal">
    <div class="modal">
      <h3 style="margin-top:0;">Ask Gemini — PDFs, Photos &amp; Hinglish Instructions</h3>
      <div class="field" style="margin-bottom:10px;">
        <label>Upload Files (PDF / Images, multiple allowed)</label>
        <input type="file" id="aiFiles" accept=".pdf,image/*" multiple />
        <div class="chips" id="aiFileChips"></div>
      </div>
      <div class="field" style="margin-bottom:10px;">
        <label>Instruction / Backlog Text</label>
        <textarea id="aiPrompt" rows="4" placeholder="e.g., 1 dec se 15 dec backlog, 25 dec deadline, 8 hrs/day"></textarea>
      </div>
      <div class="field" style="margin-bottom:12px;">
        <label><input type="checkbox" id="replaceExisting" checked /> Replace current lectures with parsed list</label>
      </div>
      <div id="aiStatus" style="font-size:13px;color:var(--muted);margin-bottom:10px;"></div>
      <div class="actions" style="justify-content:flex-end;">
        <button type="button" id="closeAiBtn">Close</button>
        <button type="button" class="primary" id="runAiBtn">Parse &amp; Rebuild Timetable</button>
      </div>
    </div>
  </div>

  <script>
    (function () {
      const KEY = "no_panic_planner_clean_v1";
      const THEME_KEY = "no_panic_theme_v1";
      const todayISO = new Date().toISOString().slice(0, 10);
      const plusDaysISO = (n) => {
        const d = new Date(todayISO + "T00:00:00");
        d.setDate(d.getDate() + n);
        return d.toISOString().slice(0, 10);
      };

      function applyTheme(theme) {
        const mode = theme === "dark" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", mode);
        document.documentElement.style.colorScheme = mode;
        try { localStorage.setItem(THEME_KEY, mode); } catch (_) {}
        const btn = document.getElementById("themeToggleBtn");
        if (btn) btn.textContent = mode === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
      }
      function openModal(id) { document.getElementById(id)?.classList.add("open"); }
      function closeModal(id) { document.getElementById(id)?.classList.remove("open"); }

      document.getElementById("themeToggleBtn").addEventListener("click", () => {
        applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
      });
      ["openAiBtn", "openAiTopBtn"].forEach((id) => document.getElementById(id).addEventListener("click", () => openModal("aiModal")));
      document.getElementById("closeAiBtn").addEventListener("click", () => closeModal("aiModal"));
      document.getElementById("openAddBtn").addEventListener("click", () => openModal("addModal"));
      document.getElementById("closeAddBtn").addEventListener("click", () => closeModal("addModal"));
      document.getElementById("closeSpeedBtn").addEventListener("click", () => closeModal("speedModal"));
      document.querySelectorAll(".modal-backdrop").forEach((bd) => bd.addEventListener("click", (e) => { if (e.target === bd) bd.classList.remove("open"); }));

      let state = null;
      try { state = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (_) {}
      if (!state || typeof state !== "object") {
        state = { startDate: todayISO, targetDate: plusDaysISO(14), capHours: 6.5, mode: "speed", strategy: "balanced", speedAdj: {}, subjects: {}, activeTab: "timetable", lectures: [] };
      }
      let aiQueue = [];

      function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {} }
      function getSubjects() {
        return Array.from(new Set([...Object.keys(state.subjects || {}), ...Object.keys(state.speedAdj || {}), ...state.lectures.map((l) => l.subject).filter(Boolean)]));
      }
      function effMins(lec) {
        const base = Number(lec.rawMins || 60);
        if (state.mode === "raw") return Math.max(10, base);
        return Math.max(15, base + Number(state.speedAdj?.[lec.subject] || 0));
      }
      function fmtHM(mins) {
        const m = Math.max(0, Math.round(mins));
        return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`;
      }

      function renderFilters() {
        const subs = getSubjects();
        const wrap = document.getElementById("subjectFilters");
        wrap.innerHTML = subs.map((s) => `<button type="button" class="pill ${state.subjects[s] !== false ? "active" : ""}" data-sub="${s}">${state.subjects[s] !== false ? "● " : "○ "}${s}</button>`).join("");
        wrap.querySelectorAll(".pill").forEach((b) => b.onclick = () => { state.subjects[b.dataset.sub] = state.subjects[b.dataset.sub] === false ? true : false; render(); });
        document.getElementById("subjectList").innerHTML = subs.map((s) => `<option value="${s}"></option>`).join("");
      }

      function buildDays() {
        const capMins = Math.max(60, Number(state.capHours) * 60);
        const subs = getSubjects().filter((s) => state.subjects[s] !== false);
        const pending = state.lectures.filter((l) => !l.done && state.subjects[l.subject] !== false);
        const start = new Date((state.startDate || todayISO) + "T00:00:00");
        const target = new Date((state.targetDate || plusDaysISO(14)) + "T00:00:00");
        const totalDays = Math.max(1, Math.round((target - start) / 86400000) + 1);

        let ordered = [...pending];
        if (state.strategy === "balanced" && subs.length > 1) {
          const buckets = Object.fromEntries(subs.map((s) => [s, pending.filter((x) => x.subject === s)]));
          const out = [];
          let added = true;
          while (added) { added = false; for (const s of subs) if (buckets[s].length) { out.push(buckets[s].shift()); added = true; } }
          ordered = out;
        }
        const days = [];
        let cur = [], curMins = 0;
        for (const lec of ordered) {
          const d = effMins(lec);
          if (cur.length && curMins + d > capMins) { days.push({ items: cur, mins: curMins }); cur = [lec]; curMins = d; }
          else { cur.push(lec); curMins += d; }
        }
        if (cur.length) days.push({ items: cur, mins: curMins });
        return { days, totalDays, capMins, activeSubs: subs };
      }

      function render() {
        save(); renderFilters();
        document.getElementById("startDate").value = state.startDate;
        document.getElementById("targetDate").value = state.targetDate;
        document.getElementById("capSlider").value = state.capHours;
        document.getElementById("capVal").textContent = state.capHours;
        document.querySelectorAll("#modeSeg button").forEach((b) => b.classList.toggle("active", b.dataset.mode === state.mode));
        document.querySelectorAll("#stratSeg button").forEach((b) => b.classList.toggle("active", b.dataset.strat === state.strategy));
        document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === state.activeTab));

        const view = document.getElementById("viewContainer");
        if (!state.lectures.length) {
          document.getElementById("kpiDone").textContent = "0 / 0";
          document.getElementById("kpiPct").textContent = "Waiting for upload";
          document.getElementById("kpiRemHrs").textContent = "0h 0m";
          document.getElementById("kpiDaysLeft").textContent = "-";
          document.getElementById("kpiTarget").textContent = "-";
          document.getElementById("kpiFinish").textContent = "-";
          document.getElementById("kpiSpillSub").textContent = "No schedule yet";
          document.getElementById("scheduleNotice").style.display = "none";
          view.innerHTML = `<div class="day-card" style="padding:32px;text-align:center;"><h3 style="margin:0 0 8px;">No timetable loaded yet</h3><p style="margin:0 0 16px;color:var(--muted);">Click <b>Ask Gemini</b> to upload your timetable PDF/photo or add custom lectures.</p><button type="button" class="primary" id="emptyAiBtn">Ask Gemini</button></div>`;
          document.getElementById("emptyAiBtn")?.addEventListener("click", () => openModal("aiModal"));
          return;
        }

        const { days, totalDays, capMins, activeSubs } = buildDays();
        const totalLec = state.lectures.length;
        const doneLec = state.lectures.filter((x) => x.done).length;
        const remMins = state.lectures.filter((x) => !x.done).reduce((a, b) => a + effMins(b), 0);
        const spillover = Math.max(0, days.length - totalDays);
        const start = new Date((state.startDate || todayISO) + "T00:00:00");
        const finish = new Date(start); finish.setDate(start.getDate() + Math.max(0, days.length - 1));

        document.getElementById("kpiDone").textContent = `${doneLec} / ${totalLec}`;
        document.getElementById("kpiPct").textContent = `${Math.round((doneLec / totalLec) * 100)}% done`;
        document.getElementById("kpiRemHrs").textContent = fmtHM(remMins);
        document.getElementById("kpiDaysLeft").textContent = `${totalDays} days`;
        document.getElementById("kpiDateRange").textContent = `${state.startDate} → ${state.targetDate}`;
        document.getElementById("kpiTarget").textContent = `${(remMins / 60 / totalDays).toFixed(1)} hrs`;
        document.getElementById("kpiFinish").textContent = days.length ? finish.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }) : "Done";
        document.getElementById("kpiSpillSub").textContent = spillover ? `+${spillover} spillover day(s)` : "On track";

        const notice = document.getElementById("scheduleNotice");
        notice.style.display = spillover ? "block" : "none";
        notice.className = "notice overrun";
        notice.textContent = `Schedule Notice: Extends ${spillover} day(s) past ${state.targetDate}.`;

        if (state.activeTab === "timetable") {
          const cols = Math.max(1, Math.min(3, activeSubs.length || 1));
          view.innerHTML = days.map((d, idx) => {
            const dt = new Date(start); dt.setDate(start.getDate() + idx);
            const pct = Math.min(100, Math.round((d.mins / capMins) * 100));
            const lanesHtml = (activeSubs.length ? activeSubs : ["Lectures"]).map((sub) => {
              const items = activeSubs.length ? d.items.filter((x) => x.subject === sub) : d.items;
              return `<div class="lane"><div class="lane-head">${sub} (${items.length})</div>` + items.map((l) => `<div class="lec ${l.done ? "done" : ""}" data-toggle="${l.id}"><div class="check-box">${l.done ? "✓" : ""}</div><div class="lec-title">${l.title}</div><div class="lec-dur">${fmtHM(effMins(l))}</div></div>`).join("") + `</div>`;
            }).join("");
            return `<div class="day-card"><div class="day-head"><div class="day-title">${dt.toLocaleDateString("en-GB", { day: "2-digit", month: "short" })} ${idx >= totalDays ? `<span class="spill-tag">Spillover</span>` : ""}</div><div class="day-meta"><span><b>${fmtHM(d.mins)}</b> / ${state.capHours}h</span><div class="bar ${idx >= totalDays ? "over" : ""}"><i style="width:${pct}%"></i></div></div></div><div class="lanes" style="grid-template-columns:repeat(${cols},minmax(0,1fr));">${lanesHtml}</div></div>`;
          }).join("");
          view.querySelectorAll("[data-toggle]").forEach((el) => el.onclick = () => { const item = state.lectures.find((x) => x.id === el.dataset.toggle); if (item) { item.done = !item.done; render(); } });
        } else if (state.activeTab === "all") {
          view.innerHTML = `<table><thead><tr><th>Done</th><th>Subject</th><th>Lecture</th><th>Raw</th><th>Effective</th></tr></thead><tbody>${state.lectures.map((l) => `<tr><td><input type="checkbox" data-id="${l.id}" ${l.done ? "checked" : ""} /></td><td>${l.subject}</td><td>${l.title}</td><td>${l.rawMins}m</td><td>${effMins(l)}m</td></tr>`).join("")}</tbody></table>`;
          view.querySelectorAll("input[type=checkbox]").forEach((cb) => cb.onchange = () => { const item = state.lectures.find((x) => x.id === cb.dataset.id); if (item) { item.done = cb.checked; render(); } });
        } else {
          view.innerHTML = `<div class="kpis">${getSubjects().map((s) => { const all = state.lectures.filter((x) => x.subject === s); return `<div class="kpi"><div class="label">${s}</div><div class="val">${all.filter((x) => x.done).length} / ${all.length}</div></div>`; }).join("")}</div>`;
        }
      }

      document.getElementById("startDate").onchange = (e) => { state.startDate = e.target.value; render(); };
      document.getElementById("targetDate").onchange = (e) => { state.targetDate = e.target.value; render(); };
      document.getElementById("capSlider").oninput = (e) => { state.capHours = Number(e.target.value); render(); };
      document.querySelectorAll("#modeSeg button").forEach((b) => b.onclick = () => { state.mode = b.dataset.mode; render(); });
      document.querySelectorAll("#stratSeg button").forEach((b) => b.onclick = () => { state.strategy = b.dataset.strat; render(); });
      document.querySelectorAll(".tab").forEach((b) => b.onclick = () => { state.activeTab = b.dataset.tab; render(); });

      document.getElementById("openSpeedBtn").onclick = () => {
        const subs = getSubjects();
        document.getElementById("speedFields").innerHTML = subs.length ? subs.map((s) => `<div class="field" style="margin-bottom:10px;"><label>${s} (+/- mins)</label><input type="number" step="5" data-spd="${s}" value="${state.speedAdj?.[s] ?? 0}" /></div>`).join("") : `<p style="color:var(--muted);">No subjects yet.</p>`;
        openModal("speedModal");
      };
      document.getElementById("zeroSpeedBtn").onclick = () => document.querySelectorAll("#speedFields input").forEach((i) => (i.value = 0));
      document.getElementById("saveSpeedBtn").onclick = () => { document.querySelectorAll("#speedFields [data-spd]").forEach((i) => { state.speedAdj[i.dataset.spd] = Number(i.value || 0); }); state.mode = "speed"; closeModal("speedModal"); render(); };

      document.getElementById("saveAddBtn").onclick = () => {
        const title = document.getElementById("newTitle").value.trim();
        const sub = (document.getElementById("newSub").value || "General").trim();
        if (!title) return;
        state.subjects[sub] = true;
        state.lectures.push({ id: "c_" + Date.now(), subject: sub, title, rawMins: Number(document.getElementById("newDur").value || 90), done: false });
        document.getElementById("newTitle").value = ""; closeModal("addModal"); render();
      };
      document.getElementById("resetBtn").onclick = () => { if (confirm("Clear all lectures?")) { state.lectures = []; state.subjects = {}; state.speedAdj = {}; try { localStorage.removeItem(KEY); } catch (_) {} render(); } };

      function renderChips() {
        const box = document.getElementById("aiFileChips");
        box.innerHTML = aiQueue.map((f, i) => `<span class="chip">${f.name} <button type="button" data-i="${i}" style="border:0;background:none;padding:0;color:inherit;">×</button></span>`).join("");
        box.querySelectorAll("button").forEach((b) => (b.onclick = () => { aiQueue.splice(Number(b.dataset.i), 1); renderChips(); }));
      }
      document.getElementById("aiFiles").onchange = (e) => { for (const f of Array.from(e.target.files || [])) if (aiQueue.length < 10) aiQueue.push(f); e.target.value = ""; renderChips(); };
      function toBase64(file) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res({ mimeType: file.type || "application/octet-stream", base64: String(r.result).split(",")[1] || "" }); r.onerror = rej; r.readAsDataURL(file); }); }
      document.getElementById("runAiBtn").onclick = async () => {
        const instruction = document.getElementById("aiPrompt").value.trim();
        if (!instruction && !aiQueue.length) return alert("Upload files or enter instructions.");
        const btn = document.getElementById("runAiBtn"), status = document.getElementById("aiStatus");
        btn.disabled = true; status.textContent = "Parsing...";
        try {
          const encoded = [];
          for (const f of aiQueue.slice(0, 2)) encoded.push(await toBase64(f));
          const resp = await fetch("/api/parse", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ instruction, files: encoded }) });
          const data = await resp.json();
          if (!resp.ok) throw new Error(data.error || "Parse error");
          const parsed = (data.lectures || []).map((item, i) => ({ id: "ai_" + Date.now() + "_" + i, subject: String(item.subject || "General").trim() || "General", title: item.lecture || "Lecture", rawMins: Number(item.duration_mins || 90), done: false }));
          state.lectures = document.getElementById("replaceExisting").checked ? parsed : [...state.lectures, ...parsed];
          state.lectures.forEach((l) => { if (state.subjects[l.subject] === undefined) state.subjects[l.subject] = true; });
          status.textContent = `Loaded ${parsed.length} lectures.`; render();
        } catch (err) { status.textContent = "Error: " + err.message; }
        finally { btn.disabled = false; }
      };

      let savedTheme = "light";
      try { savedTheme = localStorage.getItem(THEME_KEY) || "light"; } catch (_) {}
      applyTheme(savedTheme); render();
    })();
  </script>
</body>
</html>
