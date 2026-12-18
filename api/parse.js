<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>No Panic Planner - A Dynamic Study Timetable</title>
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
    body { margin: 0; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; background: var(--bg); color: var(--text); transition: background .2s, color .2s; }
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
    .analytics-panel { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 18px; margin-top: 14px; }
    .daily-row { display: grid; grid-template-columns: 95px 1fr 120px; gap: 12px; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--border); font-size: 13px; }
    .dual-bar { height: 12px; background: var(--border); border-radius: 999px; overflow: hidden; position: relative; }
    .dual-bar .fill { position: absolute; left: 0; top: 0; bottom: 0; background: var(--green); border-radius: 999px; }
    .chart-wrap { display: flex; align-items: flex-end; gap: 14px; overflow-x: auto; padding: 18px 8px 8px; height: 220px; border-top: 1px solid var(--border); margin-top: 12px; }
    .chart-col { min-width: 52px; flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; justify-content: flex-end; }
    .chart-bars { display: flex; align-items: flex-end; gap: 4px; height: 150px; }
    .c-bar { width: 14px; border-radius: 4px 4px 0 0; }
    .c-bar.sched { background: var(--muted); opacity: .45; }
    .c-bar.comp { background: var(--green); }
    .legend { display: flex; gap: 14px; font-size: 12px; color: var(--muted); }
    .legend i { display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin-right: 5px; }
    .fab { position: fixed; right: 22px; bottom: 22px; background: var(--primary); color: #fff; border: 0; border-radius: 999px; padding: 12px 18px; font-weight: 700; box-shadow: 0 10px 25px rgba(15,23,42,.35); z-index: 40; }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(2,6,23,.72); display: none; align-items: center; justify-content: center; padding: 16px; z-index: 100; }
    .modal-backdrop.open { display: flex !important; }
    .modal { background: var(--card); color: var(--text); border: 1px solid var(--border); border-radius: 14px; max-width: 640px; width: 100%; padding: 20px; max-height: 90vh; overflow: auto; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
    .chip { font-size: 12px; background: var(--primary-soft); color: var(--primary); padding: 4px 10px; border-radius: 999px; display: inline-flex; gap: 6px; align-items: center; }
    @media (max-width: 1080px) { .controls { grid-template-columns: repeat(3, 1fr); } }
    @media (max-width: 760px) { .kpis, .controls { grid-template-columns: repeat(2, 1fr); } .daily-row { grid-template-columns: 76px 1fr 90px; } }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="brand">
      <div class="logo">NP</div>
      <div>
        <div style="font-weight:800;font-size:17px;">No Panic Planner <span class="badge">Dynamic Study Timetable</span></div>
        <div style="font-size:12px;color:var(--muted);">Click "Upload &amp; Personalize Plan" to upload your timetable PDF/photo &amp; instructions—or add custom lectures.</div>
      </div>
    </div>
    <div class="actions">
      <button type="button" id="themeToggleBtn" onclick="window.toggleTheme()">🌙 Dark Mode</button>
      <button type="button" class="primary" id="openAddBtn" onclick="window.openModal('addModal')">+ Add Custom Lecture</button>
      <button type="button" class="danger" id="resetBtn">Reset / Clear</button>
    </div>
  </header>

  <main class="container">
    <section class="kpis">
      <div class="kpi"><div class="label">Lectures Completed</div><div class="val" id="kpiDone">0 / 0</div><div class="sub" id="kpiPct">Waiting for upload</div></div>
      <div class="kpi"><div class="label">Remaining Hours</div><div class="val" id="kpiRemHrs">0h 0m</div><div class="sub" id="kpiModeSub">Speed-adjusted total</div></div>
      <div class="kpi"><div class="label">Days Left</div><div class="val" id="kpiDaysLeft">-</div><div class="sub" id="kpiDateRange">Upload your plan to start</div></div>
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
        <button type="button" id="openSpeedBtn" style="width:100%;" onclick="window.openSpeedModal()">Edit (+/- mins)</button>
      </div>
      <div class="field">
        <label>Customize with AI</label>
        <button type="button" class="primary" id="openAiTopBtn" style="width:100%;" onclick="window.openModal('aiModal')">Upload &amp; Personalize</button>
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

  <button type="button" class="fab" id="openAiBtn" onclick="window.openModal('aiModal')">✨ Upload &amp; Personalize Plan</button>

  <!-- Speed Rules Modal -->
  <div class="modal-backdrop" id="speedModal">
    <div class="modal">
      <h3 style="margin-top:0;">Subject Speed Adjustments (per lecture)</h3>
      <p style="font-size:13px;color:var(--muted);margin-top:0;">Negative = faster (e.g. <b>-25</b>), positive = slower (e.g. <b>+10</b>), <b>0</b> = exact raw duration.</p>
      <div id="speedFields"></div>
      <div class="actions" style="justify-content:space-between;margin-top:12px;">
        <button type="button" id="zeroSpeedBtn">Set All 0</button>
        <div class="actions">
          <button type="button" onclick="window.closeModal('speedModal')">Cancel</button>
          <button type="button" class="primary" id="saveSpeedBtn">Save &amp; Rebuild</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Add Custom Lecture Modal -->
  <div class="modal-backdrop" id="addModal">
    <div class="modal">
      <h3 style="margin-top:0;">Add Custom Lecture</h3>
      <div class="field" style="margin-bottom:10px;">
        <label>Subject</label>
        <input type="text" id="newSub" list="subjectList" placeholder="Enter your subject name" />
        <datalist id="subjectList"></datalist>
      </div>
      <div class="field" style="margin-bottom:10px;"><label>Lecture Title</label><input type="text" id="newTitle" placeholder="e.g., Chapter 1 - Basics" /></div>
      <div class="field" style="margin-bottom:14px;"><label>Raw Duration (minutes)</label><input type="number" id="newDur" value="90" min="10" max="360" /></div>
      <div class="actions" style="justify-content:flex-end;">
        <button type="button" onclick="window.closeModal('addModal')">Cancel</button>
        <button type="button" class="primary" id="saveAddBtn">Add Lecture</button>
      </div>
    </div>
  </div>

  <!-- Upload & Personalize Plan Modal -->
  <div class="modal-backdrop" id="aiModal">
    <div class="modal">
      <h3 style="margin-top:0;">✨ Upload &amp; Personalize Your Plan</h3>
      <p style="font-size:13px;color:var(--muted);margin-top:0;">Upload your timetable PDFs, screenshots, or photos and write what to cover, dates, speed rules, or daily hours in Hindi, Hinglish, or English.</p>
      <div class="field" style="margin-bottom:10px;">
        <label>Upload Files (PDF / Images, multiple allowed)</label>
        <input type="file" id="aiFiles" accept=".pdf,image/*" multiple />
        <div class="chips" id="aiFileChips"></div>
      </div>
      <div class="field" style="margin-bottom:10px;">
        <label>Your Instructions / Backlog Details</label>
        <textarea id="aiPrompt" rows="4" placeholder="e.g., is pdf me 1 dec se 15 dec k lectures backlog hain, 25 dec tk krne h, speed -25m, 8 hrs/day"></textarea>
      </div>
      <div class="field" style="margin-bottom:12px;">
        <label><input type="checkbox" id="replaceExisting" checked /> Replace current lectures with parsed list (uncheck to append)</label>
      </div>
      <div id="aiStatus" style="font-size:13px;color:var(--muted);margin-bottom:10px;"></div>
      <div class="actions" style="justify-content:flex-end;">
        <button type="button" onclick="window.closeModal('aiModal')">Close</button>
        <button type="button" class="primary" id="runAiBtn">Generate My Timetable</button>
      </div>
    </div>
  </div>

  <script>
    const KEY = "no_panic_planner_v2";
    const THEME_KEY = "no_panic_theme_v1";

    const todayISO = new Date().toISOString().slice(0, 10);
    const plusDaysISO = (n) => {
      const d = new Date(todayISO + "T00:00:00");
      d.setDate(d.getDate() + n);
      return d.toISOString().slice(0, 10);
    };

    window.applyTheme = function(theme) {
      const mode = theme === "dark" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", mode);
      document.documentElement.style.colorScheme = mode;
      try { localStorage.setItem(THEME_KEY, mode); } catch (_) {}
      const btn = document.getElementById("themeToggleBtn");
      if (btn) btn.textContent = mode === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
    };

    window.toggleTheme = function() {
      const cur = document.documentElement.getAttribute("data-theme");
      window.applyTheme(cur === "dark" ? "light" : "dark");
    };

    window.openModal = function(id) {
      const el = document.getElementById(id);
      if (el) el.classList.add("open");
    };

    window.closeModal = function(id) {
      const el = document.getElementById(id);
      if (el) el.classList.remove("open");
    };

    document.querySelectorAll(".modal-backdrop").forEach(bd => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.classList.remove("open");
      });
    });

    let state = (() => {
      try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (_) { return null; }
    })() || {
      startDate: todayISO,
      targetDate: plusDaysISO(14),
      capHours: 6.5,
      mode: "speed",
      strategy: "balanced",
      speedAdj: {},
      subjects: {},
      activeTab: "timetable",
      lectures: []
    };

    let aiQueue = [];

    function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {} }
    function getAllSubjects() {
      const set = new Set([
        ...Object.keys(state.subjects || {}),
        ...Object.keys(state.speedAdj || {}),
        ...state.lectures.map(l => l.subject).filter(Boolean)
      ]);
      return Array.from(set);
    }
    function effMins(lec) {
      const base = Number(lec.rawMins || 60);
      if (state.mode === "raw") return Math.max(10, base);
      const adj = Number(state.speedAdj?.[lec.subject] || 0);
      return Math.max(15, base + adj);
    }
    function fmtHM(mins) {
      const m = Math.max(0, Math.round(mins));
      return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`;
    }

    window.openSpeedModal = function() {
      const subs = getAllSubjects();
      document.getElementById("speedFields").innerHTML = subs.length
        ? subs.map(s => `
          <div class="field" style="margin-bottom:10px;">
            <label>${s} (+/- mins)</label>
            <input type="number" step="5" data-spd-sub="${s.replace(/"/g, "&quot;")}" value="${state.speedAdj?.[s] ?? 0}" />
          </div>`).join("")
        : `<p style="font-size:13px;color:var(--muted);">Upload your timetable first to set per-subject speed adjustments.</p>`;
      window.openModal("speedModal");
    };

    function buildDays() {
      const capMins = Math.max(60, Number(state.capHours) * 60);
      const subs = getAllSubjects().filter(s => state.subjects[s] !== false);
      const pending = state.lectures.filter(l => !l.done && state.subjects[l.subject] !== false);
      const start = new Date((state.startDate || todayISO) + "T00:00:00");
      const target = new Date((state.targetDate || plusDaysISO(14)) + "T00:00:00");
      const totalDays = Math.max(1, Math.round((target - start) / 86400000) + 1);

      let ordered = [...pending];
      if (state.strategy === "balanced" && subs.length > 1) {
        const buckets = {};
        subs.forEach(s => { buckets[s] = pending.filter(x => x.subject === s); });
        const out = [];
        let added = true;
        while (added) {
          added = false;
          for (const s of subs) {
            if (buckets[s].length) { out.push(buckets[s].shift()); added = true; }
          }
        }
        ordered = out;
      }

      const days = [];
      let cur = [], curMins = 0;
      for (const lec of ordered) {
        const d = effMins(lec);
        if (cur.length && curMins + d > capMins) {
          days.push({ items: cur, mins: curMins });
          cur = [lec]; curMins = d;
        } else {
          cur.push(lec); curMins += d;
        }
      }
      if (cur.length) days.push({ items: cur, mins: curMins });

      return { days, totalDays, capMins, activeSubs: subs };
    }

    function renderFilters() {
      const subs = getAllSubjects();
      const wrap = document.getElementById("subjectFilters");
      wrap.innerHTML = subs.map(s => {
        const active = state.subjects[s] !== false;
        return `<button type="button" class="pill ${active ? "active" : ""}" data-sub="${s.replace(/"/g, "&quot;")}">${active ? "● " : "○ "}${s}</button>`;
      }).join("");
      wrap.querySelectorAll(".pill").forEach(b => {
        b.onclick = () => {
          const s = b.dataset.sub;
          state.subjects[s] = state.subjects[s] === false ? true : false;
          render();
        };
      });

      const dl = document.getElementById("subjectList");
      dl.innerHTML = subs.map(s => `<option value="${s.replace(/"/g, "&quot;")}"></option>`).join("");
    }

    function render() {
      save();
      renderFilters();
      document.getElementById("startDate").value = state.startDate;
      document.getElementById("targetDate").value = state.targetDate;
      document.getElementById("capSlider").value = state.capHours;
      document.getElementById("capVal").textContent = state.capHours;

      document.querySelectorAll("#modeSeg button").forEach(b => b.classList.toggle("active", b.dataset.mode === state.mode));
      document.querySelectorAll("#stratSeg button").forEach(b => b.classList.toggle("active", b.dataset.strat === state.strategy));
      document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === state.activeTab));

      const totalLec = state.lectures.length;
      if (!totalLec) {
        document.getElementById("kpiDone").textContent = "0 / 0";
        document.getElementById("kpiPct").textContent = "Waiting for upload";
        document.getElementById("kpiRemHrs").textContent = "0h 0m";
        document.getElementById("kpiModeSub").textContent = state.mode === "speed" ? "Speed-adjusted total" : "Raw duration total";
        document.getElementById("kpiDaysLeft").textContent = "-";
        document.getElementById("kpiDateRange").textContent = "Upload your plan to start";
        document.getElementById("kpiTarget").textContent = "-";
        document.getElementById("kpiFinish").textContent = "-";
        document.getElementById("kpiSpillSub").textContent = "No schedule yet";
        document.getElementById("scheduleNotice").style.display = "none";

        document.getElementById("viewContainer").innerHTML = `
          <div class="day-card" style="padding:36px 24px;text-align:center;">
            <h3 style="margin:0 0 8px;font-size:18px;">No timetable loaded yet</h3>
            <p style="margin:0 0 18px;color:var(--muted);font-size:14px;max-width:520px;margin-inline:auto;">
              Click <b>Upload &amp; Personalize Plan</b> to upload your timetable PDF, screenshot, or photo and give your backlog instructions, dates, or daily hours.
            </p>
            <div class="actions" style="justify-content:center;">
              <button class="primary" type="button" onclick="window.openModal('aiModal')">✨ Upload &amp; Personalize Plan</button>
              <button type="button" onclick="window.openModal('addModal')">+ Add Custom Lecture</button>
            </div>
          </div>`;
        return;
      }

      const { days, totalDays, capMins, activeSubs } = buildDays();
      const doneLec = state.lectures.filter(x => x.done).length;
      const remMins = state.lectures.filter(x => !x.done).reduce((a, b) => a + effMins(b), 0);
      const spillover = Math.max(0, days.length - totalDays);

      const start = new Date((state.startDate || todayISO) + "T00:00:00");
      const finishDate = new Date(start);
      finishDate.setDate(start.getDate() + Math.max(0, days.length - 1));

      document.getElementById("kpiDone").textContent = `${doneLec} / ${totalLec}`;
      document.getElementById("kpiPct").textContent = `${Math.round((doneLec / totalLec) * 100)}% done`;
      document.getElementById("kpiRemHrs").textContent = fmtHM(remMins);
      document.getElementById("kpiModeSub").textContent = state.mode === "speed" ? "Speed-adjusted total" : "Raw duration total";
      document.getElementById("kpiDaysLeft").textContent = `${totalDays} days`;
      document.getElementById("kpiDateRange").textContent = `${state.startDate} -> ${state.targetDate}`;
      document.getElementById("kpiTarget").textContent = `${(remMins / 60 / totalDays).toFixed(1)} hrs`;
      document.getElementById("kpiFinish").textContent = days.length ? finishDate.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }) : "Done";
      document.getElementById("kpiSpillSub").textContent = spillover ? `+${spillover} spillover day(s)` : "On track for deadline";

      const notice = document.getElementById("scheduleNotice");
      if (spillover > 0) {
        notice.style.display = "block";
        notice.className = "notice overrun";
        notice.textContent = `Schedule Notice: Current plan extends ${spillover} day(s) past your ${state.targetDate} deadline. Increase your max daily hours or extend the target date to eliminate spillover.`;
      } else {
        notice.style.display = "none";
      }

      const view = document.getElementById("viewContainer");
      if (state.activeTab === "timetable") {
        const cols = Math.max(1, Math.min(3, activeSubs.length || 1));
        view.innerHTML = days.map((d, idx) => {
          const dt = new Date(start); dt.setDate(start.getDate() + idx);
          const iso = dt.toISOString().slice(0, 10);
          const isSpill = idx >= totalDays;
          const isToday = iso === todayISO;
          const pct = Math.min(100, Math.round((d.mins / capMins) * 100));
          const lanesHtml = (activeSubs.length ? activeSubs : ["Lectures"]).map(sub => {
            const items = activeSubs.length ? d.items.filter(x => x.subject === sub) : d.items;
            return `<div class="lane"><div class="lane-head"><span>${sub} (${items.length})</span></div>` +
              (items.length ? items.map(l => `
                <div class="lec ${l.done ? "done" : ""}" data-toggle="${l.id}">
                  <div class="check-box">${l.done ? "✓" : ""}</div>
                  <div class="lec-title">${l.title}</div>
                  <div class="lec-dur">${fmtHM(effMins(l))}</div>
                </div>`).join("") : `<div style="font-size:12px;color:var(--muted);">No ${sub} scheduled.</div>`) + `</div>`;
          }).join("");

          return `
            <div class="day-card">
              <div class="day-head">
                <div class="day-title">
                  <span>${dt.toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}</span>
                  <span style="color:var(--muted);font-weight:600;">${dt.toLocaleDateString("en-US", { weekday: "long" })}</span>
                  ${isToday ? `<span class="today-tag">Today</span>` : ""}
                  ${isSpill ? `<span class="spill-tag">Spillover</span>` : ""}
                </div>
                <div class="day-meta">
                  <span><b>${fmtHM(d.mins)}</b> / Cap: ${state.capHours}h</span>
                  <div class="bar ${isSpill ? "over" : ""}"><i style="width:${pct}%"></i></div>
                </div>
              </div>
              <div class="lanes" style="grid-template-columns:repeat(${cols}, minmax(0, 1fr));">${lanesHtml}</div>
            </div>`;
        }).join("") || `<div class="day-card" style="padding:20px;">All selected lectures completed!</div>`;
      } else if (state.activeTab === "all") {
        const rows = state.lectures.filter(l => state.subjects[l.subject] !== false).map(l => `
          <tr>
            <td><input type="checkbox" data-id="${l.id}" ${l.done ? "checked" : ""} /></td>
            <td>${l.subject}</td>
            <td>${l.title}</td>
            <td>${l.rawMins}m</td>
            <td>${effMins(l)}m</td>
          </tr>`).join("");
        view.innerHTML = `<table><thead><tr><th>Done</th><th>Subject</th><th>Lecture</th><th>Raw</th><th>Effective</th></tr></thead><tbody>${rows}</tbody></table>`;
      } else {
        const allSubs = getAllSubjects();
        const cards = allSubs.map(s => {
          const all = state.lectures.filter(x => x.subject === s);
          const done = all.filter(x => x.done).length;
          const rem = all.filter(x => !x.done).reduce((a, b) => a + effMins(b), 0);
          return `<div class="kpi"><div class="label">${s}</div><div class="val">${done} / ${all.length}</div><div class="sub">Remaining: ${fmtHM(rem)}</div></div>`;
        }).join("");

        const maxDayMins = Math.max(capMins, ...days.map(d => d.mins), 1);
        const dailyRows = days.map((d, i) => {
          const dt = new Date(start); dt.setDate(start.getDate() + i);
          const doneM = d.items.filter(x => x.done).reduce((a, b) => a + effMins(b), 0);
          const pct = Math.min(100, Math.round((doneM / Math.max(1, d.mins)) * 100));
          return `<div class="daily-row"><div>${dt.toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}</div><div class="dual-bar"><div class="fill" style="width:${pct}%"></div></div><div style="text-align:right;font-weight:700;">${fmtHM(doneM)} / ${fmtHM(d.mins)}</div></div>`;
        }).join("");

        const chartCols = days.map((d, i) => {
          const dt = new Date(start); dt.setDate(start.getDate() + i);
          const doneM = d.items.filter(x => x.done).reduce((a, b) => a + effMins(b), 0);
          const sH = Math.max(4, Math.round((d.mins / maxDayMins) * 145));
          const cH = Math.round((doneM / maxDayMins) * 145);
          return `<div class="chart-col"><div class="chart-bars"><div class="c-bar sched" style="height:${sH}px" title="Scheduled: ${fmtHM(d.mins)}"></div><div class="c-bar comp" style="height:${cH}px" title="Completed: ${fmtHM(doneM)}"></div></div><div style="font-size:11px;color:var(--muted);">${dt.getDate()} ${dt.toLocaleDateString("en-GB", { month: "short" })}</div></div>`;
        }).join("");

        view.innerHTML = `
          <div class="kpis">${cards}</div>
          <div class="analytics-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <h3 style="margin:0;">Daily Scheduled vs Completed</h3>
              <div class="legend"><span><i class="c-bar sched" style="width:10px;height:10px;display:inline-block;"></i>Scheduled</span><span><i style="background:var(--green);"></i>Completed</span></div>
            </div>
            <div style="margin-top:10px;">${dailyRows}</div>
            <div class="chart-wrap">${chartCols}</div>
          </div>`;
      }

      view.querySelectorAll("[data-toggle]").forEach(el => {
        el.onclick = () => {
          const item = state.lectures.find(x => x.id === el.dataset.toggle);
          if (item) { item.done = !item.done; render(); }
        };
      });
      view.querySelectorAll("input[type=checkbox][data-id]").forEach(cb => {
        cb.onchange = () => {
          const item = state.lectures.find(x => x.id === cb.dataset.id);
          if (item) { item.done = cb.checked; render(); }
        };
      });
    }

    document.getElementById("startDate").addEventListener("change", e => { state.startDate = e.target.value; render(); });
    document.getElementById("targetDate").addEventListener("change", e => { state.targetDate = e.target.value; render(); });
    document.getElementById("capSlider").addEventListener("input", e => { state.capHours = Number(e.target.value); render(); });
    document.querySelectorAll("#modeSeg button").forEach(b => b.addEventListener("click", () => { state.mode = b.dataset.mode; render(); }));
    document.querySelectorAll("#stratSeg button").forEach(b => b.addEventListener("click", () => { state.strategy = b.dataset.strat; render(); }));
    document.querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => { state.activeTab = b.dataset.tab; render(); }));

    document.getElementById("zeroSpeedBtn").onclick = () => {
      document.querySelectorAll("#speedFields input").forEach(inp => inp.value = 0);
    };
    document.getElementById("saveSpeedBtn").onclick = () => {
      document.querySelectorAll("#speedFields input").forEach(inp => {
        state.speedAdj[inp.dataset.spdSub] = Number(inp.value || 0);
      });
      state.mode = "speed";
      window.closeModal("speedModal");
      render();
    };

    document.getElementById("saveAddBtn").onclick = () => {
      const sub = (document.getElementById("newSub").value || "General").trim();
      const title = document.getElementById("newTitle").value.trim();
      if (!title) return;
      state.subjects[sub] = true;
      if (state.speedAdj[sub] === undefined) state.speedAdj[sub] = 0;
      state.lectures.push({
        id: "c_" + Date.now(),
        subject: sub,
        title,
        rawMins: Number(document.getElementById("newDur").value || 90),
        done: false
      });
      document.getElementById("newTitle").value = "";
      window.closeModal("addModal");
      render();
    };

    document.getElementById("resetBtn").onclick = () => {
      if (confirm("Clear all lectures and reset back to default empty state?")) {
        state.lectures = [];
        state.subjects = {};
        state.speedAdj = {};
        try { localStorage.removeItem(KEY); } catch (_) {}
        render();
      }
    };

    function renderChips() {
      const box = document.getElementById("aiFileChips");
      box.innerHTML = aiQueue.map((f, i) => `<span class="chip">${f.name} <button type="button" data-i="${i}" style="border:0;background:none;padding:0;color:inherit;">x</button></span>`).join("");
      box.querySelectorAll("button").forEach(b => b.onclick = () => { aiQueue.splice(Number(b.dataset.i), 1); renderChips(); });
    }
    document.getElementById("aiFiles").onchange = (e) => {
      for (const f of Array.from(e.target.files || [])) {
        if (aiQueue.length < 10 && !aiQueue.some(x => x.name === f.name && x.size === f.size)) aiQueue.push(f);
      }
      e.target.value = "";
      renderChips();
    };
    function toBase64(file) {
      return new Promise((res, rej) => {
        const r = new FileReader();
        r.onload = () => { const s = String(r.result || ""); res({ mimeType: file.type || "application/octet-stream", base64: s.includes(",") ? s.split(",")[1] : s }); };
        r.onerror = rej;
        r.readAsDataURL(file);
      });
    }
    document.getElementById("runAiBtn").onclick = async () => {
      const instruction = document.getElementById("aiPrompt").value.trim();
      if (!instruction && !aiQueue.length) return alert("Upload files or enter instructions.");
      const btn = document.getElementById("runAiBtn");
      const status = document.getElementById("aiStatus");
      btn.disabled = true;
      try {
        const batches = [];
        let cur = [], curBytes = 0;
        for (const f of aiQueue) {
          const est = f.size * 1.35;
          if (cur.length && (curBytes + est > 3.2 * 1024 * 1024 || cur.length >= 2)) { batches.push(cur); cur = [f]; curBytes = est; }
          else { cur.push(f); curBytes += est; }
        }
        if (cur.length) batches.push(cur);
        if (!batches.length) batches.push([]);

        const parsedAll = [];
        let suggestedHours = null;
        const mergedSpeed = {};

        for (let i = 0; i < batches.length; i++) {
          status.textContent = `Parsing batch ${i + 1} of ${batches.length}...`;
          const encoded = [];
          for (const f of batches[i]) {
            if (f.size > 6 * 1024 * 1024) throw new Error(`${f.name} exceeds 6 MB.`);
            encoded.push(await toBase64(f));
          }
          const resp = await fetch("/api/parse", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ instruction, files: encoded })
          });
          const data = await resp.json();
          if (!resp.ok) throw new Error(data.error || "Parse error");
          if (data.daily_hours && suggestedHours === null) suggestedHours = Number(data.daily_hours);
          if (data.speed_adjustments && typeof data.speed_adjustments === "object") {
            Object.assign(mergedSpeed, data.speed_adjustments);
          }
          for (const item of (data.lectures || [])) {
            const sub = String(item.subject || "General").trim() || "General";
            parsedAll.push({
              id: "ai_" + Date.now() + "_" + parsedAll.length,
              subject: sub,
              title: item.lecture || "Lecture",
              rawMins: Number(item.duration_mins || 90),
              done: false
            });
          }
        }

        if (suggestedHours && suggestedHours >= 3 && suggestedHours <= 14) {
          state.capHours = suggestedHours;
        }
        for (const [k, v] of Object.entries(mergedSpeed)) {
          if (typeof v === "number" && !Number.isNaN(v)) state.speedAdj[k] = v;
        }
        if (document.getElementById("replaceExisting").checked) {
          state.lectures = parsedAll;
          state.subjects = {};
        } else {
          state.lectures = [...state.lectures, ...parsedAll];
        }
        state.lectures.forEach(l => {
          if (state.subjects[l.subject] === undefined) state.subjects[l.subject] = true;
          if (state.speedAdj[l.subject] === undefined) state.speedAdj[l.subject] = 0;
        });
        status.textContent = `Loaded ${parsedAll.length} lectures.`;
        render();
      } catch (err) {
        status.textContent = "Error: " + err.message;
      } finally {
        btn.disabled = false;
      }
    };

    (() => {
      let savedTheme = "light";
      try { savedTheme = localStorage.getItem(THEME_KEY) || "light"; } catch (_) {}
      window.applyTheme(savedTheme);
    })();
    render();
  </script>
</body>
</html>
