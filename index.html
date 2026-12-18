<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CA Inter Backlog Planner — Dynamic Study Timetable</title>
  <style>
    :root {
      --bg: #f4f6fa;
      --card: #ffffff;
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
      --acc: #2563eb;
      --dt: #d97706;
      --law: #7c3aed;
    }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; background: var(--bg); color: var(--text); }
    .topbar { background: #fff; border-bottom: 1px solid var(--border); padding: 14px 24px; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 20; }
    .brand { display: flex; align-items: center; gap: 12px; }
    .logo { width: 36px; height: 36px; border-radius: 10px; background: var(--primary); color: #fff; display: grid; place-items: center; font-weight: 700; }
    .badge { font-size: 12px; background: var(--primary-soft); color: var(--primary); padding: 3px 8px; border-radius: 999px; font-weight: 600; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; }
    button { border: 1px solid var(--border); background: #fff; color: var(--text); padding: 8px 12px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; }
    button.primary { background: var(--primary); color: #fff; border-color: var(--primary); }
    button.danger { color: var(--danger); border-color: #fecaca; background: var(--danger-soft); }
    .container { max-width: 1280px; margin: 20px auto; padding: 0 20px 72px; }
    .kpis { display: grid; grid-template-columns: repeat(5, minmax(160px, 1fr)); gap: 12px; margin-bottom: 14px; }
    .kpi { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; }
    .kpi .label { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: .04em; }
    .kpi .val { font-size: 24px; font-weight: 800; margin-top: 6px; }
    .kpi .sub { font-size: 12px; color: var(--muted); margin-top: 4px; }
    .controls { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; display: grid; grid-template-columns: repeat(7, minmax(125px, 1fr)); gap: 10px; align-items: end; margin-bottom: 12px; }
    .field label { display: block; font-size: 11px; font-weight: 700; color: var(--muted); margin-bottom: 6px; }
    .field input[type="date"], .field input[type="text"], .field input[type="number"], .field select, .field textarea { width: 100%; border: 1px solid var(--border); border-radius: 8px; padding: 7px 9px; font-size: 13px; background: #fff; }
    .seg { display: flex; background: #f1f5f9; padding: 3px; border-radius: 8px; gap: 3px; }
    .seg button { flex: 1; border: 0; background: transparent; padding: 6px 6px; font-size: 11px; }
    .seg button.active { background: #fff; color: var(--primary); box-shadow: 0 1px 2px rgba(0,0,0,.08); }
    .notice { background: var(--warn-soft); border: 1px solid #fde68a; color: #92400e; border-radius: 10px; padding: 10px 14px; font-size: 13px; margin-bottom: 14px; display: none; }
    .notice.overrun { background: var(--danger-soft); border-color: #fecaca; color: #991b1b; }
    .tabs-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 14px; }
    .tabs { display: flex; gap: 6px; }
    .tab { padding: 8px 14px; border-radius: 9px; border: 1px solid var(--border); background: #fff; font-weight: 600; font-size: 13px; }
    .tab.active { background: var(--text); color: #fff; border-color: var(--text); }
    .filters { display: flex; gap: 6px; flex-wrap: wrap; }
    .pill { padding: 6px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; border: 1px solid var(--border); background: #fff; }
    .pill.active.acc { background: #eff6ff; color: var(--acc); border-color: #bfdbfe; }
    .pill.active.dt { background: #fffbeb; color: var(--dt); border-color: #fde68a; }
    .pill.active.law { background: #f5f3ff; color: var(--law); border-color: #ddd6fe; }
    .day-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; margin-bottom: 14px; overflow: hidden; }
    .day-head { padding: 12px 16px; background: #f8fafc; border-bottom: 1px solid var(--border); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; }
    .day-title { font-weight: 800; font-size: 15px; display: flex; align-items: center; gap: 8px; }
    .spill-tag { font-size: 11px; background: var(--danger-soft); color: var(--danger); border: 1px solid #fecaca; padding: 2px 8px; border-radius: 999px; font-weight: 700; }
    .today-tag { font-size: 11px; background: var(--primary-soft); color: var(--primary); border: 1px solid #bfdbfe; padding: 2px 8px; border-radius: 999px; font-weight: 700; }
    .day-meta { display: flex; align-items: center; gap: 12px; font-size: 12px; color: var(--muted); }
    .bar { width: 150px; height: 7px; background: #e2e8f0; border-radius: 999px; overflow: hidden; }
    .bar > i { display: block; height: 100%; background: var(--primary); }
    .bar.over > i { background: var(--danger); }
    .lanes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 14px; }
    .lane { border: 1px solid var(--border); border-radius: 10px; padding: 10px; background: #fcfcfd; min-height: 80px; }
    .lane-head { font-size: 11px; font-weight: 800; text-transform: uppercase; margin-bottom: 8px; display: flex; justify-content: space-between; }
    .lane-head.acc { color: var(--acc); }
    .lane-head.dt { color: var(--dt); }
    .lane-head.law { color: var(--law); }
    .lec { display: flex; align-items: flex-start; gap: 8px; padding: 8px; border-radius: 8px; background: #fff; border: 1px solid #edf2f7; margin-bottom: 8px; font-size: 13px; cursor: pointer; transition: background .15s, border-color .15s; }
    .lec.done { background: var(--green-soft); border-color: #bbf7d0; }
    .lec.done .lec-title { color: #166534; }
    .check-box { width: 18px; height: 18px; min-width: 18px; border-radius: 5px; border: 2px solid #cbd5e1; display: grid; place-items: center; margin-top: 1px; background: #fff; color: #fff; font-size: 12px; font-weight: 900; }
    .lec.done .check-box { background: var(--green); border-color: var(--green); }
    .lec-dur { margin-left: auto; font-size: 11px; font-weight: 700; color: var(--muted); white-space: nowrap; }
    table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 12px; overflow: hidden; border: 1px solid var(--border); }
    th, td { padding: 10px 12px; border-bottom: 1px solid var(--border); font-size: 13px; text-align: left; }
    th { background: #f8fafc; color: var(--muted); font-size: 11px; text-transform: uppercase; }
    .analytics-panel { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 18px; margin-top: 14px; }
    .daily-row { display: grid; grid-template-columns: 95px 1fr 120px; gap: 12px; align-items: center; padding: 8px 0; border-bottom: 1px solid #f1f5f9; font-size: 13px; }
    .daily-row:last-child { border-bottom: 0; }
    .dual-bar { height: 12px; background: #e2e8f0; border-radius: 999px; overflow: hidden; position: relative; }
    .dual-bar .fill { position: absolute; left: 0; top: 0; bottom: 0; background: var(--green); border-radius: 999px; transition: width .25s; }
    .chart-wrap { display: flex; align-items: flex-end; gap: 14px; overflow-x: auto; padding: 18px 8px 8px; height: 220px; border-top: 1px solid var(--border); margin-top: 12px; }
    .chart-col { min-width: 52px; flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; justify-content: flex-end; }
    .chart-bars { display: flex; align-items: flex-end; gap: 4px; height: 150px; }
    .c-bar { width: 14px; border-radius: 4px 4px 0 0; }
    .c-bar.sched { background: #cbd5e1; }
    .c-bar.comp { background: var(--green); }
    .legend { display: flex; gap: 14px; font-size: 12px; color: var(--muted); }
    .legend i { display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin-right: 5px; }
    .fab { position: fixed; right: 22px; bottom: 22px; background: var(--text); color: #fff; border: 0; border-radius: 999px; padding: 12px 18px; font-weight: 700; box-shadow: 0 10px 25px rgba(15,23,42,.22); z-index: 30; }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(15,23,42,.5); display: none; align-items: center; justify-content: center; padding: 16px; z-index: 50; }
    .modal-backdrop.open { display: flex; }
    .modal { background: #fff; border-radius: 14px; max-width: 640px; width: 100%; padding: 20px; max-height: 90vh; overflow: auto; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
    .chip { font-size: 12px; background: var(--primary-soft); color: var(--primary); padding: 4px 10px; border-radius: 999px; display: inline-flex; gap: 6px; align-items: center; }
    @media (max-width: 1080px) {
      .controls { grid-template-columns: repeat(3, 1fr); }
    }
    @media (max-width: 760px) {
      .kpis, .controls { grid-template-columns: repeat(2, 1fr); }
      .lanes { grid-template-columns: 1fr; }
      .daily-row { grid-template-columns: 76px 1fr 90px; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="brand">
      <div class="logo">CA</div>
      <div>
        <div style="font-weight:800;font-size:17px;">CA Inter Backlog Planner <span class="badge">Dynamic Study Timetable</span></div>
        <div style="font-size:12px;color:var(--muted);">Tick tasks for a green check. Unfinished tasks roll over automatically after your custom day-end time.</div>
      </div>
    </div>
    <div class="actions">
      <button id="rolloverNowBtn" title="Move unfinished past tasks to today & rebuild">Rollover Now</button>
      <button class="primary" id="openAddBtn">+ Add Custom Lecture</button>
      <button class="danger" id="resetBtn">Reset Progress</button>
    </div>
  </header>

  <main class="container">
    <section class="kpis">
      <div class="kpi"><div class="label">Lectures Completed</div><div class="val" id="kpiDone">0 / 0</div><div class="sub" id="kpiPct">0% done</div></div>
      <div class="kpi"><div class="label">Remaining Hours</div><div class="val" id="kpiRemHrs">0h 0m</div><div class="sub" id="kpiModeSub">Speed-adjusted total</div></div>
      <div class="kpi"><div class="label">Days Left</div><div class="val" id="kpiDaysLeft">0 days</div><div class="sub" id="kpiDateRange">-</div></div>
      <div class="kpi"><div class="label">Revised Daily Target</div><div class="val" id="kpiTarget">0.0 hrs</div><div class="sub">Required avg. to meet deadline</div></div>
      <div class="kpi"><div class="label">Projected Finish</div><div class="val" id="kpiFinish">-</div><div class="sub" id="kpiSpillSub">-</div></div>
    </section>

    <section class="controls">
      <div class="field"><label>Start Date</label><input type="date" id="startDate" /></div>
      <div class="field"><label>Target Deadline</label><input type="date" id="targetDate" /></div>
      <div class="field">
        <label>Max Daily Hours: <span id="capVal">6.5</span>h</label>
        <input type="range" id="capSlider" min="3" max="14" step="0.5" value="6.5" />
      </div>
      <div class="field">
        <label>Day Ends At (Rollover)</label>
        <select id="rolloverHour">
          <option value="0">12:00 AM</option>
          <option value="1">1:00 AM</option>
          <option value="2">2:00 AM</option>
          <option value="3">3:00 AM</option>
          <option value="4" selected>4:00 AM</option>
          <option value="5">5:00 AM</option>
          <option value="6">6:00 AM</option>
        </select>
      </div>
      <div class="field">
        <label>Duration Mode</label>
        <div class="seg" id="modeSeg">
          <button type="button" data-mode="speed" class="active">Speed-Adj</button>
          <button type="button" data-mode="raw">Raw Time</button>
        </div>
      </div>
      <div class="field">
        <label>Strategy</label>
        <div class="seg" id="stratSeg">
          <button type="button" data-strat="balanced" class="active">Balanced</button>
          <button type="button" data-strat="sequential">Sequential</button>
        </div>
      </div>
      <div class="field">
        <label>My Speed Rules</label>
        <button type="button" id="openSpeedBtn" style="width:100%;">Edit (+/- m)</button>
      </div>
    </section>

    <div class="notice" id="scheduleNotice"></div>

    <div class="tabs-bar">
      <div class="tabs">
        <button class="tab active" data-tab="timetable">Dynamic Timetable</button>
        <button class="tab" data-tab="all">All Lectures</button>
        <button class="tab" data-tab="analytics">Analytics</button>
      </div>
      <div class="filters">
        <button class="pill active acc" data-sub="Adv Accounts">● Adv Accounts</button>
        <button class="pill active dt" data-sub="DT">● DT</button>
        <button class="pill active law" data-sub="Law">● Law</button>
      </div>
    </div>

    <div id="viewContainer"></div>
  </main>

  <button class="fab" id="openAiBtn">Ask Gemini</button>

  <!-- Speed Rules Modal -->
  <div class="modal-backdrop" id="speedModal">
    <div class="modal">
      <h3 style="margin-top:0;">Subject Speed Adjustments (per lecture)</h3>
      <p style="font-size:13px;color:var(--muted);margin-top:0;">Negative mins if faster (e.g., <b>-25</b>), positive if extra time (e.g., <b>+10</b>), <b>0</b> for exact raw duration.</p>
      <div class="field" style="margin-bottom:10px;"><label>Adv Accounts (+/- mins)</label><input type="number" id="spdAcc" step="5" /></div>
      <div class="field" style="margin-bottom:10px;"><label>DT (+/- mins)</label><input type="number" id="spdDt" step="5" /></div>
      <div class="field" style="margin-bottom:14px;"><label>Law (+/- mins)</label><input type="number" id="spdLaw" step="5" /></div>
      <div class="actions" style="justify-content:space-between;">
        <button id="zeroSpeedBtn">Set All 0</button>
        <div class="actions">
          <button id="closeSpeedBtn">Cancel</button>
          <button class="primary" id="saveSpeedBtn">Save & Rebuild</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Add Custom Lecture Modal -->
  <div class="modal-backdrop" id="addModal">
    <div class="modal">
      <h3 style="margin-top:0;">Add Custom Lecture</h3>
      <div class="field" style="margin-bottom:10px;"><label>Subject</label>
        <select id="newSub"><option>Adv Accounts</option><option>DT</option><option>Law</option></select>
      </div>
      <div class="field" style="margin-bottom:10px;"><label>Lecture Title</label><input type="text" id="newTitle" placeholder="e.g., AS 10 - Property, Plant & Equipment" /></div>
      <div class="field" style="margin-bottom:14px;"><label>Raw Duration (minutes)</label><input type="number" id="newDur" value="90" min="10" max="360" /></div>
      <div class="actions" style="justify-content:flex-end;">
        <button id="closeAddBtn">Cancel</button>
        <button class="primary" id="saveAddBtn">Add Lecture</button>
      </div>
    </div>
  </div>

  <!-- Ask Gemini AI Importer Modal -->
  <div class="modal-backdrop" id="aiModal">
    <div class="modal">
      <h3 style="margin-top:0;">Ask Gemini — PDFs, Photos & Hinglish Instructions</h3>
      <p style="font-size:13px;color:var(--muted);margin-top:0;">Upload PDFs, screenshots, or photos and describe your backlog, dates, speed adjustments, or daily hours in any language (typos allowed).</p>
      <div class="field" style="margin-bottom:10px;">
        <label>Upload Files (PDF / Images, multiple allowed)</label>
        <input type="file" id="aiFiles" accept=".pdf,image/*" multiple />
        <div class="chips" id="aiFileChips"></div>
      </div>
      <div class="field" style="margin-bottom:10px;">
        <label>Instruction / Backlog Text</label>
        <textarea id="aiPrompt" rows="4" placeholder="e.g., 1st dec se 15th dec k lectures backlog hain, 25 dec tk krne h, acc/dt -25m, law +10m, 9 hrs/day"></textarea>
      </div>
      <div class="field" style="margin-bottom:12px;">
        <label><input type="checkbox" id="replaceExisting" checked /> Replace current lectures with parsed list (uncheck to append)</label>
      </div>
      <div id="aiStatus" style="font-size:13px;color:var(--muted);margin-bottom:10px;"></div>
      <div class="actions" style="justify-content:flex-end;">
        <button id="closeAiBtn">Close</button>
        <button class="primary" id="runAiBtn">Parse & Rebuild Timetable</button>
      </div>
    </div>
  </div>

  <script>
    const KEY = "ca_inter_planner_exact_v4";

    const SEED = [
      { id: "a1", subject: "Adv Accounts", title: "25 Part 1 - Buy Back", rawMins: 116, done: false, doneDate: null },
      { id: "a2", subject: "Adv Accounts", title: "26 Part 1 - Buy Back", rawMins: 94, done: false, doneDate: null },
      { id: "a3", subject: "Adv Accounts", title: "27 Part 1 - Buy Back", rawMins: 106, done: false, doneDate: null },
      { id: "d1", subject: "DT", title: "Day -20 Capital Gain", rawMins: 158, done: false, doneDate: null },
      { id: "d2", subject: "DT", title: "Day -21 Capital Gain", rawMins: 163, done: false, doneDate: null },
      { id: "d3", subject: "DT", title: "Day -22 Capital Gain", rawMins: 173, done: false, doneDate: null },
      { id: "l1", subject: "Law", title: "Lecture 4.1 - Share Capital & Debentures", rawMins: 168, done: false, doneDate: null },
      { id: "l2", subject: "Law", title: "Lecture 4.2 - Share Capital & Debentures", rawMins: 168, done: false, doneDate: null },
      { id: "l3", subject: "Law", title: "Lecture 4.3 - Share Capital & Debentures", rawMins: 165, done: false, doneDate: null }
    ];

    function getStudyDateISO(rolloverHour) {
      const now = new Date();
      if (now.getHours() < Number(rolloverHour ?? 4)) {
        now.setDate(now.getDate() - 1);
      }
      return now.toISOString().slice(0, 10);
    }

    function addDaysISO(iso, n) {
      const d = new Date(iso + "T00:00:00");
      d.setDate(d.getDate() + n);
      return d.toISOString().slice(0, 10);
    }

    let state = JSON.parse(localStorage.getItem(KEY) || "null") || {
      startDate: getStudyDateISO(4),
      targetDate: addDaysISO(getStudyDateISO(4), 14),
      capHours: 6.5,
      rolloverHour: 4,
      lastStudyDate: getStudyDateISO(4),
      mode: "speed",
      strategy: "balanced",
      speedAdj: { "Adv Accounts": 0, "DT": 0, "Law": 0 },
      subjects: { "Adv Accounts": true, "DT": true, "Law": true },
      activeTab: "timetable",
      lectures: SEED,
      // Locked daily plan so checking off today's items shows a green tick instead of shifting mid-day
      lockedDays: {},
      // Daily analytics snapshot: { "2026-12-18": { scheduled: 5, completed: 4 } }
      dailyStats: {}
    };

    let aiQueue = [];

    function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
    function effMins(lec) {
      const base = Number(lec.rawMins || 60);
      if (state.mode === "raw") return Math.max(10, base);
      return Math.max(15, base + Number(state.speedAdj?.[lec.subject] || 0));
    }
    function fmtHM(mins) {
      const m = Math.max(0, Math.round(mins));
      return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`;
    }
    function fmtShortDate(iso) {
      const d = new Date(iso + "T00:00:00");
      return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
    }

    // Rebuilds future schedule starting from anchorDate, keeping done items locked on their doneDate
    function rebuildLockedPlan(anchorDateISO) {
      const capMins = Math.max(60, Number(state.capHours) * 60);
      const pending = state.lectures.filter(l => !l.done);

      let ordered = [...pending];
      if (state.strategy === "balanced") {
        const buckets = {
          "Adv Accounts": pending.filter(x => x.subject === "Adv Accounts"),
          "DT": pending.filter(x => x.subject === "DT"),
          "Law": pending.filter(x => x.subject === "Law")
        };
        const out = [];
        let added = true;
        while (added) {
          added = false;
          for (const s of ["Adv Accounts", "DT", "Law"]) {
            if (buckets[s].length) { out.push(buckets[s].shift()); added = true; }
          }
        }
        ordered = out;
      }

      const newLocked = {};
      // Keep historical completed items on their done dates
      for (const l of state.lectures) {
        if (l.done && l.doneDate) {
          if (!newLocked[l.doneDate]) newLocked[l.doneDate] = [];
          newLocked[l.doneDate].push(l.id);
        }
      }

      // Pack pending items starting from anchorDateISO
      let dayOffset = 0;
      let curDate = anchorDateISO;
      let curMins = 0;
      for (const lec of ordered) {
        const d = effMins(lec);
        const existingCount = (newLocked[curDate] || []).length;
        if (existingCount > 0 && curMins + d > capMins) {
          dayOffset += 1;
          curDate = addDaysISO(anchorDateISO, dayOffset);
          curMins = 0;
        }
        if (!newLocked[curDate]) newLocked[curDate] = [];
        newLocked[curDate].push(lec.id);
        curMins += d;
      }

      state.lockedDays = newLocked;
      // Record scheduled snapshot for each date
      for (const [dt, ids] of Object.entries(newLocked)) {
        const completedCount = ids.filter(id => state.lectures.find(x => x.id === id)?.done).length;
        state.dailyStats[dt] = {
          scheduled: Math.max(state.dailyStats[dt]?.scheduled || 0, ids.length),
          completed: completedCount
        };
      }
      save();
    }

    function checkAutoRollover(force = false) {
      const currentStudyDate = getStudyDateISO(state.rolloverHour);
      if (force || state.lastStudyDate !== currentStudyDate) {
        state.lastStudyDate = currentStudyDate;
        if (state.startDate < currentStudyDate) state.startDate = currentStudyDate;
        rebuildLockedPlan(currentStudyDate);
      } else if (!Object.keys(state.lockedDays || {}).length) {
        rebuildLockedPlan(state.startDate || currentStudyDate);
      }
    }

    function updateDailyStatsForDate(dateISO) {
      const ids = state.lockedDays[dateISO] || [];
      const doneOnDate = state.lectures.filter(l => l.done && l.doneDate === dateISO).length;
      if (!state.dailyStats[dateISO]) {
        state.dailyStats[dateISO] = { scheduled: ids.length, completed: doneOnDate };
      } else {
        state.dailyStats[dateISO].completed = doneOnDate;
        state.dailyStats[dateISO].scheduled = Math.max(state.dailyStats[dateISO].scheduled, ids.length);
      }
    }

    function render() {
      save();
      document.getElementById("startDate").value = state.startDate;
      document.getElementById("targetDate").value = state.targetDate;
      document.getElementById("capSlider").value = state.capHours;
      document.getElementById("capVal").textContent = state.capHours;
      document.getElementById("rolloverHour").value = String(state.rolloverHour ?? 4);

      document.querySelectorAll("#modeSeg button").forEach(b => b.classList.toggle("active", b.dataset.mode === state.mode));
      document.querySelectorAll("#stratSeg button").forEach(b => b.classList.toggle("active", b.dataset.strat === state.strategy));
      document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === state.activeTab));
      document.querySelectorAll(".pill").forEach(b => b.classList.toggle("active", state.subjects[b.dataset.sub] !== false));

      const capMins = Math.max(60, Number(state.capHours) * 60);
      const studyToday = getStudyDateISO(state.rolloverHour);
      const sortedDates = Object.keys(state.lockedDays || {}).sort();
      const target = new Date((state.targetDate || addDaysISO(studyToday, 14)) + "T00:00:00");
      const startObj = new Date((state.startDate || studyToday) + "T00:00:00");
      const totalDaysWindow = Math.max(1, Math.round((target - startObj) / 86400000) + 1);

      const pendingDates = sortedDates.filter(dt => (state.lockedDays[dt] || []).some(id => !state.lectures.find(l => l.id === id)?.done));
      const lastPendingDate = pendingDates.length ? pendingDates[pendingDates.length - 1] : null;
      const spilloverDays = lastPendingDate && lastPendingDate > state.targetDate
        ? Math.round((new Date(lastPendingDate + "T00:00:00") - target) / 86400000)
        : 0;

      const totalLec = state.lectures.length;
      const doneLec = state.lectures.filter(x => x.done).length;
      const remMins = state.lectures.filter(x => !x.done).reduce((a, b) => a + effMins(b), 0);

      document.getElementById("kpiDone").textContent = `${doneLec} / ${totalLec}`;
      document.getElementById("kpiPct").textContent = `${totalLec ? Math.round((doneLec / totalLec) * 100) : 0}% done`;
      document.getElementById("kpiRemHrs").textContent = fmtHM(remMins);
      document.getElementById("kpiModeSub").textContent = state.mode === "speed" ? "Speed-adjusted total" : "Raw duration total";
      document.getElementById("kpiDaysLeft").textContent = `${totalDaysWindow} days`;
      document.getElementById("kpiDateRange").textContent = `${fmtShortDate(state.startDate)} → ${fmtShortDate(state.targetDate)}`;
      document.getElementById("kpiTarget").textContent = `${(remMins / 60 / totalDaysWindow).toFixed(1)} hrs`;
      document.getElementById("kpiFinish").textContent = lastPendingDate ? fmtShortDate(lastPendingDate) : "Done";
      document.getElementById("kpiSpillSub").textContent = spilloverDays ? `+${spilloverDays} spillover day(s)` : "On track for deadline";

      const notice = document.getElementById("scheduleNotice");
      if (spilloverDays > 0) {
        notice.style.display = "block";
        notice.className = "notice overrun";
        notice.textContent = `Schedule Notice: Current plan extends ${spilloverDays} day(s) past ${fmtShortDate(state.targetDate)}. Increase max daily hours or extend your deadline.`;
      } else {
        notice.style.display = "none";
      }

      const view = document.getElementById("viewContainer");
      if (state.activeTab === "timetable") {
        view.innerHTML = sortedDates.map((dtISO) => {
          const ids = state.lockedDays[dtISO] || [];
          const items = ids.map(id => state.lectures.find(l => l.id === id))
            .filter(l => l && state.subjects[l.subject] !== false);
          if (!items.length) return "";
          const dayMins = items.reduce((a, b) => a + effMins(b), 0);
          const doneCount = items.filter(l => l.done).length;
          const isSpill = dtISO > state.targetDate;
          const isToday = dtISO === studyToday;
          const dtObj = new Date(dtISO + "T00:00:00");
          const pct = Math.min(100, Math.round((dayMins / capMins) * 100));

          const laneHtml = (sub, cls) => {
            const subItems = items.filter(x => x.subject === sub);
            return `<div class="lane"><div class="lane-head ${cls}"><span>${sub} (${subItems.length})</span></div>` +
              (subItems.length ? subItems.map(l => `
                <div class="lec ${l.done ? "done" : ""}" data-toggle="${l.id}" data-date="${dtISO}">
                  <div class="check-box">${l.done ? "✓" : ""}</div>
                  <div class="lec-title">${l.title}</div>
                  <div class="lec-dur">${fmtHM(effMins(l))}</div>
                </div>`).join("") : `<div style="font-size:12px;color:var(--muted);">No ${sub} scheduled.</div>`) + `</div>`;
          };

          return `
            <div class="day-card">
              <div class="day-head">
                <div class="day-title">
                  <span>${fmtShortDate(dtISO)}</span>
                  <span style="color:var(--muted);font-weight:600;">${dtObj.toLocaleDateString("en-US", { weekday: "long" })}</span>
                  ${isToday ? `<span class="today-tag">Current Study Day</span>` : ""}
                  ${isSpill ? `<span class="spill-tag">Spillover</span>` : ""}
                </div>
                <div class="day-meta">
                  <span><b>${doneCount}/${items.length}</b> done</span>
                  <span><b>${fmtHM(dayMins)}</b> / Cap: ${state.capHours}h</span>
                  <div class="bar ${isSpill ? "over" : ""}"><i style="width:${pct}%"></i></div>
                </div>
              </div>
              <div class="lanes">
                ${laneHtml("Adv Accounts", "acc")}
                ${laneHtml("DT", "dt")}
                ${laneHtml("Law", "law")}
              </div>
            </div>`;
        }).join("") || `<div class="day-card" style="padding:20px;">No lectures scheduled.</div>`;

        view.querySelectorAll(".lec[data-toggle]").forEach(el => {
          el.addEventListener("click", () => {
            const item = state.lectures.find(x => x.id === el.dataset.toggle);
            if (!item) return;
            item.done = !item.done;
            item.doneDate = item.done ? el.dataset.date : null;
            updateDailyStatsForDate(el.dataset.date);
            render();
          });
        });
      } else if (state.activeTab === "all") {
        const rows = state.lectures.filter(l => state.subjects[l.subject] !== false).map(l => `
          <tr>
            <td><button type="button" data-row-toggle="${l.id}" style="padding:4px 8px;background:${l.done ? "var(--green-soft)" : "#fff"};color:${l.done ? "var(--green)" : "var(--muted)"};border-color:${l.done ? "#86efac" : "var(--border)"};">${l.done ? "✓ Done" : "Pending"}</button></td>
            <td>${l.subject}</td>
            <td>${l.title}</td>
            <td>${l.rawMins}m</td>
            <td>${effMins(l)}m</td>
          </tr>`).join("");
        view.innerHTML = `<table><thead><tr><th>Status</th><th>Subject</th><th>Lecture</th><th>Raw</th><th>Effective</th></tr></thead><tbody>${rows}</tbody></table>`;
        view.querySelectorAll("[data-row-toggle]").forEach(btn => {
          btn.addEventListener("click", () => {
            const item = state.lectures.find(x => x.id === btn.dataset.rowToggle);
            if (!item) return;
            const d = getStudyDateISO(state.rolloverHour);
            item.done = !item.done;
            item.doneDate = item.done ? d : null;
            updateDailyStatsForDate(d);
            render();
          });
        });
      } else {
        // Overview Analytics
        const subsHtml = ["Adv Accounts", "DT", "Law"].map(s => {
          const all = state.lectures.filter(x => x.subject === s);
          const done = all.filter(x => x.done).length;
          const rem = all.filter(x => !x.done).reduce((a, b) => a + effMins(b), 0);
          return `<div class="kpi"><div class="label">${s}</div><div class="val">${done} / ${all.length}</div><div class="sub">Remaining: ${fmtHM(rem)}</div></div>`;
        }).join("");

        // Daily Scheduled vs Completed data
        const statDates = Array.from(new Set([...Object.keys(state.dailyStats || {}), ...Object.keys(state.lockedDays || {})])).sort();
        const rowsData = statDates.map(dt => {
          const ids = state.lockedDays[dt] || [];
          const sched = Math.max(state.dailyStats[dt]?.scheduled || 0, ids.length);
          const comp = state.lectures.filter(l => l.done && l.doneDate === dt).length;
          return { dt, sched, comp };
        }).filter(r => r.sched > 0 || r.comp > 0);

        const maxVal = Math.max(1, ...rowsData.map(r => Math.max(r.sched, r.comp)));

        const barsHtml = rowsData.map(r => {
          const pct = Math.min(100, r.sched ? Math.round((r.comp / r.sched) * 100) : 0);
          return `
            <div class="daily-row">
              <b>${fmtShortDate(r.dt)}</b>
              <div class="dual-bar" title="Scheduled: ${r.sched}, Completed: ${r.comp}">
                <div class="fill" style="width:${pct}%"></div>
              </div>
              <span style="text-align:right;font-size:12px;color:var(--muted);"><b>${r.comp}</b> / ${r.sched} done</span>
            </div>`;
        }).join("");

        const chartHtml = rowsData.map(r => `
          <div class="chart-col">
            <div class="chart-bars">
              <div class="c-bar sched" style="height:${Math.round((r.sched / maxVal) * 140)}px" title="Scheduled: ${r.sched}"></div>
              <div class="c-bar comp" style="height:${Math.round((r.comp / maxVal) * 140)}px" title="Completed: ${r.comp}"></div>
            </div>
            <div style="font-size:11px;color:var(--muted);">${fmtShortDate(r.dt)}</div>
          </div>`).join("");

        view.innerHTML = `
          <div class="kpis" style="grid-template-columns: repeat(3, 1fr);">${subsHtml}</div>
          <div class="analytics-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <h3 style="margin:0;font-size:15px;">Daily Progress (Scheduled vs Completed)</h3>
              <div class="legend">
                <span><i style="background:#cbd5e1;"></i>Scheduled</span>
                <span><i style="background:var(--green);"></i>Completed</span>
              </div>
            </div>
            ${barsHtml || `<p style="color:var(--muted);font-size:13px;">No daily activity recorded yet.</p>`}
            ${rowsData.length ? `<div class="chart-wrap">${chartHtml}</div>` : ""}
          </div>`;
      }
    }

    // Controls
    document.getElementById("startDate").addEventListener("change", e => { state.startDate = e.target.value; rebuildLockedPlan(state.startDate); render(); });
    document.getElementById("targetDate").addEventListener("change", e => { state.targetDate = e.target.value; render(); });
    document.getElementById("capSlider").addEventListener("input", e => { state.capHours = Number(e.target.value); rebuildLockedPlan(getStudyDateISO(state.rolloverHour)); render(); });
    document.getElementById("rolloverHour").addEventListener("change", e => { state.rolloverHour = Number(e.target.value); render(); });
    document.getElementById("rolloverNowBtn").addEventListener("click", () => { checkAutoRollover(true); render(); });
    document.querySelectorAll("#modeSeg button").forEach(b => b.addEventListener("click", () => { state.mode = b.dataset.mode; rebuildLockedPlan(getStudyDateISO(state.rolloverHour)); render(); }));
    document.querySelectorAll("#stratSeg button").forEach(b => b.addEventListener("click", () => { state.strategy = b.dataset.strat; rebuildLockedPlan(getStudyDateISO(state.rolloverHour)); render(); }));
    document.querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => { state.activeTab = b.dataset.tab; render(); }));
    document.querySelectorAll(".pill").forEach(b => b.addEventListener("click", () => {
      const s = b.dataset.sub;
      state.subjects[s] = state.subjects[s] === false ? true : false;
      render();
    }));

    // Speed Modal
    const speedModal = document.getElementById("speedModal");
    document.getElementById("openSpeedBtn").onclick = () => {
      document.getElementById("spdAcc").value = state.speedAdj?.["Adv Accounts"] ?? 0;
      document.getElementById("spdDt").value = state.speedAdj?.["DT"] ?? 0;
      document.getElementById("spdLaw").value = state.speedAdj?.["Law"] ?? 0;
      speedModal.classList.add("open");
    };
    document.getElementById("closeSpeedBtn").onclick = () => speedModal.classList.remove("open");
    document.getElementById("zeroSpeedBtn").onclick = () => {
      document.getElementById("spdAcc").value = 0; document.getElementById("spdDt").value = 0; document.getElementById("spdLaw").value = 0;
    };
    document.getElementById("saveSpeedBtn").onclick = () => {
      state.speedAdj = {
        "Adv Accounts": Number(document.getElementById("spdAcc").value || 0),
        "DT": Number(document.getElementById("spdDt").value || 0),
        "Law": Number(document.getElementById("spdLaw").value || 0)
      };
      state.mode = "speed";
      speedModal.classList.remove("open");
      rebuildLockedPlan(getStudyDateISO(state.rolloverHour));
      render();
    };

    // Add Custom Lecture Modal
    const addModal = document.getElementById("addModal");
    document.getElementById("openAddBtn").onclick = () => addModal.classList.add("open");
    document.getElementById("closeAddBtn").onclick = () => addModal.classList.remove("open");
    document.getElementById("saveAddBtn").onclick = () => {
      const title = document.getElementById("newTitle").value.trim();
      if (!title) return;
      state.lectures.push({
        id: "c_" + Date.now(),
        subject: document.getElementById("newSub").value,
        title,
        rawMins: Number(document.getElementById("newDur").value || 90),
        done: false,
        doneDate: null
      });
      document.getElementById("newTitle").value = "";
      addModal.classList.remove("open");
      rebuildLockedPlan(getStudyDateISO(state.rolloverHour));
      render();
    };

    document.getElementById("resetBtn").onclick = () => {
      if (confirm("Reset all completion ticks and daily analytics?")) {
        state.lectures.forEach(x => { x.done = false; x.doneDate = null; });
        state.dailyStats = {};
        rebuildLockedPlan(getStudyDateISO(state.rolloverHour));
        render();
      }
    };

    // Ask Gemini AI Importer
    const aiModal = document.getElementById("aiModal");
    document.getElementById("openAiBtn").onclick = () => aiModal.classList.add("open");
    document.getElementById("closeAiBtn").onclick = () => aiModal.classList.remove("open");

    function renderChips() {
      const box = document.getElementById("aiFileChips");
      box.innerHTML = aiQueue.map((f, i) => `<span class="chip">${f.name} <button type="button" data-i="${i}" style="border:0;background:none;padding:0;color:inherit;">×</button></span>`).join("");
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
          for (const item of (data.lectures || [])) {
            const rawSub = String(item.subject || "").toLowerCase();
            const sub = rawSub.includes("dt") || rawSub.includes("tax") ? "DT"
              : rawSub.includes("law") ? "Law" : "Adv Accounts";
            parsedAll.push({
              id: "ai_" + Date.now() + "_" + parsedAll.length,
              subject: sub,
              title: item.lecture || "Lecture",
              rawMins: Number(item.duration_mins || 90),
              done: false,
              doneDate: null
            });
          }
        }
        if (suggestedHours && suggestedHours >= 3 && suggestedHours <= 14) state.capHours = suggestedHours;
        if (document.getElementById("replaceExisting").checked) {
          state.lectures = parsedAll;
          state.dailyStats = {};
        } else {
          state.lectures = [...state.lectures, ...parsedAll];
        }
        rebuildLockedPlan(getStudyDateISO(state.rolloverHour));
        status.textContent = `Loaded ${parsedAll.length} lectures.`;
        render();
      } catch (err) {
        status.textContent = "Error: " + err.message;
      } finally {
        btn.disabled = false;
      }
    };

    checkAutoRollover(false);
    render();
  </script>
</body>
</html>
