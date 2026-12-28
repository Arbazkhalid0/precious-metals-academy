let state = {
  lang: localStorage.getItem("pm_lang") || "ur",
  completedLessons: JSON.parse(localStorage.getItem("pm_completed") || "[]"),
  bookmarks: JSON.parse(localStorage.getItem("pm_bookmarks") || "[]"),
  journal: JSON.parse(localStorage.getItem("pm_journal") || "[]"),
  bestQuiz: parseInt(localStorage.getItem("pm_quiz") || "0", 10),
  simBalance: parseFloat(localStorage.getItem("pm_sim_bal") || "10000"),
  quizIdx: 0,
  quizScore: 0
};

function saveState() {
  localStorage.setItem("pm_lang", state.lang);
  localStorage.setItem("pm_completed", JSON.stringify(state.completedLessons));
  localStorage.setItem("pm_bookmarks", JSON.stringify(state.bookmarks));
  localStorage.setItem("pm_journal", JSON.stringify(state.journal));
  localStorage.setItem("pm_quiz", String(state.bestQuiz));
  localStorage.setItem("pm_sim_bal", String(state.simBalance));
  updateStats();
}

function switchView(viewId) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById("view-" + viewId)?.classList.add("active");
  document.querySelectorAll(".nav-item, .bnav-item").forEach(b => {
    b.classList.toggle("active", b.dataset.view === viewId);
  });
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-view]").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});
document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

function toggleLanguage() {
  state.lang = state.lang === "ur" ? "en" : "ur";
  const root = document.getElementById("app-root");
  root.dir = state.lang === "ur" ? "rtl" : "ltr";
  root.lang = state.lang;
  saveState();
}
document.getElementById("lang-toggle").addEventListener("click", toggleLanguage);

function renderMarkets() {
  const html = ACADEMY_DATA.markets.map(m => `
    <div class="card glass">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong>${m.symbol}</strong>
        <span class="badge ${m.positive ? "badge-gold" : "badge-purple"}">${m.change}</span>
      </div>
      <div class="stat-val ${m.symbol.includes("XAU") ? "gold" : "silver"}">$${m.price}</div>
      <div class="muted small">${m.name}</div>
    </div>
  `).join("");
  document.getElementById("market-cards").innerHTML = html;

  document.getElementById("markets-detail-grid").innerHTML = ACADEMY_DATA.markets.map(m => `
    <div class="card glass">
      <span class="badge badge-gold">${m.role}</span>
      <h3>${m.symbol} — ${m.name}</h3>
      <p class="muted">${m.note}</p>
    </div>
  `).join("");
}

function renderCourseCard(c) {
  const done = state.completedLessons.includes(c.id);
  const bm = state.bookmarks.includes(c.id);
  return `
    <div class="card glass">
      <span class="badge badge-purple">${c.level}</span>
      <h3>${c.title}</h3>
      <p class="muted small">${c.desc}</p>
      <div class="hero-actions">
        <button class="btn btn-primary" onclick="openLesson('${c.id}')">سبق پڑھیں</button>
        <button class="btn btn-secondary" onclick="toggleBookmark('${c.id}')">${bm ? "⭐ محفوظ" : "☆ محفوظ کریں"}</button>
        ${done ? '<span class="green small">✔ مکمل</span>' : ""}
      </div>
    </div>
  `;
}

function renderCourses(level = "all") {
  const list = level === "all" ? ACADEMY_DATA.courses : ACADEMY_DATA.courses.filter(c => c.level === level);
  document.getElementById("courses-grid").innerHTML = list.map(renderCourseCard).join("");
  document.getElementById("gold-mastery-grid").innerHTML = ACADEMY_DATA.courses.filter(c => c.category === "gold").map(renderCourseCard).join("");
  document.getElementById("silver-mastery-grid").innerHTML = ACADEMY_DATA.courses.filter(c => c.category === "silver").map(renderCourseCard).join("");
  document.getElementById("analysis-grid").innerHTML = ACADEMY_DATA.courses.filter(c => c.category === "analysis").map(renderCourseCard).join("");
  document.getElementById("strategies-grid").innerHTML = ACADEMY_DATA.courses.filter(c => c.category === "strategies").map(renderCourseCard).join("");
  document.getElementById("risk-grid").innerHTML = ACADEMY_DATA.courses.filter(c => c.category === "risk").map(renderCourseCard).join("");
}

document.querySelectorAll("#level-filters .pill").forEach(p => {
  p.addEventListener("click", () => {
    document.querySelectorAll("#level-filters .pill").forEach(x => x.classList.remove("active"));
    p.classList.add("active");
    renderCourses(p.dataset.level);
  });
});

function openLesson(id) {
  const c = ACADEMY_DATA.courses.find(x => x.id === id);
  if (!c) return;
  switchView("academy");
  const reader = document.getElementById("lesson-reader");
  reader.classList.remove("hidden");
  reader.innerHTML = `
    <span class="badge badge-gold">${c.level}</span>
    <h2>${c.title}</h2>
    <p style="margin:12px 0;">${c.content}</p>
    <div class="hero-actions">
      <button class="btn btn-green" onclick="markComplete('${c.id}')">سبق مکمل نشان زد کریں ✔</button>
      <button class="btn btn-secondary" onclick="document.getElementById('lesson-reader').classList.add('hidden')">بند کریں</button>
    </div>
  `;
  reader.scrollIntoView({ behavior: "smooth" });
}

function markComplete(id) {
  if (!state.completedLessons.includes(id)) {
    state.completedLessons.push(id);
    saveState();
    renderCourses();
  }
}

function toggleBookmark(id) {
  if (state.bookmarks.includes(id)) state.bookmarks = state.bookmarks.filter(x => x !== id);
  else state.bookmarks.push(id);
  saveState();
  renderCourses();
}

function updateStats() {
  const pct = Math.round((state.completedLessons.length / ACADEMY_DATA.courses.length) * 100);
  document.getElementById("home-progress-pct").textContent = pct + "%";
  document.getElementById("stat-lessons").textContent = state.completedLessons.length;
  document.getElementById("stat-quiz").textContent = state.bestQuiz + "%";
  document.getElementById("stat-journal").textContent = state.journal.length;
  document.getElementById("stat-bookmarks").textContent = state.bookmarks.length;
  document.getElementById("sim-balance").textContent = state.simBalance.toFixed(2);
}

// Calculators
function calcPositionSize() {
  const bal = parseFloat(document.getElementById("calc-balance").value) || 0;
  const riskPct = parseFloat(document.getElementById("calc-risk-pct").value) || 0;
  const sl = parseFloat(document.getElementById("calc-sl").value) || 1;
  const riskAmount = bal * (riskPct / 100);
  const lots = riskAmount / (sl * 10);
  document.getElementById("res-position").innerHTML = `زیادہ سے زیادہ رسک رقم: <strong class="gold">$${riskAmount.toFixed(2)}</strong><br>تجویز کردہ تعلیمی لاٹ سائز: <strong class="green">${lots.toFixed(2)} Lots</strong>`;
}

function calcGSR() {
  const g = parseFloat(document.getElementById("calc-gold-price").value) || 0;
  const s = parseFloat(document.getElementById("calc-silver-price").value) || 1;
  const ratio = g / s;
  document.getElementById("res-gsr").innerHTML = `Gold / Silver Ratio: <strong class="gold">${ratio.toFixed(2)}</strong> (1 اونس گولڈ ≈ ${ratio.toFixed(1)} اونس سلور)`;
}

function calcRR() {
  const e = parseFloat(document.getElementById("rr-entry").value) || 0;
  const sl = parseFloat(document.getElementById("rr-sl").value) || 0;
  const tp = parseFloat(document.getElementById("rr-tp").value) || 0;
  const risk = Math.abs(e - sl);
  const reward = Math.abs(tp - e);
  const rr = risk > 0 ? (reward / risk).toFixed(2) : "0";
  document.getElementById("res-rr").innerHTML = `Risk: $${risk.toFixed(2)} | Reward: $${reward.toFixed(2)}<br>تناسب (R:R): <strong class="green">1 : ${rr}</strong>`;
}

function updateClock() {
  const utc = new Date().getUTCHours();
  const status = (h, start, end) => (h >= start && h < end) ? '<span class="green">● Open</span>' : '<span class="muted">○ Closed</span>';
  document.getElementById("session-clock").innerHTML = `
    <div class="session-row"><span>Asian Session (00:00 - 09:00 UTC)</span>${status(utc, 0, 9)}</div>
    <div class="session-row"><span>London Session (08:00 - 17:00 UTC)</span>${status(utc, 8, 17)}</div>
    <div class="session-row"><span>New York Session (13:00 - 22:00 UTC)</span>${status(utc, 13, 22)}</div>
  `;
}

// Simulator
function runSimulation(dir) {
  const entry = parseFloat(document.getElementById("sim-entry").value) || 0;
  const exit = parseFloat(document.getElementById("sim-exit").value) || 0;
  const diff = dir === "BUY" ? (exit - entry) : (entry - exit);
  const pnl = diff * 10;
  state.simBalance += pnl;
  saveState();
  document.getElementById("sim-result").innerHTML = `پریکٹس نتیجہ (${dir}): <strong class="${pnl >= 0 ? "green" : "red"}">${pnl >= 0 ? "+" : ""}$${pnl.toFixed(2)}</strong>`;
}

// Journal
function renderJournal() {
  document.getElementById("journal-list").innerHTML = state.journal.map(j => `
    <div class="card glass">
      <div style="display:flex;justify-content:space-between;">
        <strong>${j.pair} • ${j.dir}</strong>
        <strong class="${j.res >= 0 ? "green" : "red"}">${j.res >= 0 ? "+" : ""}$${j.res}</strong>
      </div>
      <p class="muted small">${j.notes}</p>
      <div class="muted small">${j.date}</div>
    </div>
  `).join("") || '<p class="muted">ابھی کوئی جرنل انٹری موجود نہیں۔</p>';
}

function addJournalEntry() {
  const pair = document.getElementById("j-pair").value;
  const dir = document.getElementById("j-dir").value;
  const res = parseFloat(document.getElementById("j-result").value) || 0;
  const notes = document.getElementById("j-notes").value.trim() || "بغیر نوٹ کے مشق";
  state.journal.unshift({ pair, dir, res, notes, date: new Date().toLocaleDateString() });
  document.getElementById("j-notes").value = "";
  saveState();
  renderJournal();
}

// Glossary
function renderGlossary(q = "") {
  const list = ACADEMY_DATA.glossary.filter(g => (g.term + g.def).toLowerCase().includes(q.toLowerCase()));
  document.getElementById("glossary-grid").innerHTML = list.map(g => `
    <div class="card glass">
      <h3 class="gold">${g.term}</h3>
      <p class="muted small">${g.def}</p>
    </div>
  `).join("");
}
document.getElementById("glossary-filter").addEventListener("input", e => renderGlossary(e.target.value));

// Quiz
function renderQuiz() {
  const box = document.getElementById("quiz-container");
  if (state.quizIdx >= ACADEMY_DATA.quizzes.length) {
    const pct = Math.round((state.quizScore / ACADEMY_DATA.quizzes.length) * 100);
    if (pct > state.bestQuiz) { state.bestQuiz = pct; saveState(); }
    box.innerHTML = `<h3>کوئز مکمل! اسکور: <span class="gold">${pct}%</span></h3>
      <button class="btn btn-primary" onclick="state.quizIdx=0;state.quizScore=0;renderQuiz()">دوبارہ شروع کریں</button>`;
    return;
  }
  const q = ACADEMY_DATA.quizzes[state.quizIdx];
  box.innerHTML = `
    <p class="muted small">سوال ${state.quizIdx + 1} از ${ACADEMY_DATA.quizzes.length}</p>
    <h3 style="margin:8px 0 14px;">${q.q}</h3>
    <div style="display:grid;gap:8px;">
      ${q.options.map((opt, i) => `<button class="btn btn-secondary" onclick="answerQuiz(${i})">${opt}</button>`).join("")}
    </div>
  `;
}

function answerQuiz(i) {
  const q = ACADEMY_DATA.quizzes[state.quizIdx];
  if (i === q.ans) state.quizScore++;
  state.quizIdx++;
  renderQuiz();
}

function renderLibrary() {
  document.getElementById("library-grid").innerHTML = ACADEMY_DATA.library.map(l => `
    <div class="card glass">
      <span class="badge badge-gold">${l.tag}</span>
      <h3>${l.title}</h3>
      <p class="muted small">${l.desc}</p>
    </div>
  `).join("");
}

// Global Search
document.getElementById("global-search").addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  const res = document.getElementById("search-results");
  if (!q) { res.style.display = "none"; return; }
  const matches = ACADEMY_DATA.courses.filter(c => (c.title + c.desc).toLowerCase().includes(q));
  res.innerHTML = matches.map(m => `<div class="search-result-item" onclick="openLesson('${m.id}');document.getElementById('search-results').style.display='none'">🎓 ${m.title}</div>`).join("") || '<div class="search-result-item muted">کوئی نتیجہ نہیں ملا</div>';
  res.style.display = "block";
});

function resetAllProgress() {
  if (confirm("کیا آپ واقعی تمام پیش رفت ری سیٹ کرنا چاہتے ہیں؟")) {
    localStorage.clear();
    location.reload();
  }
}

// Init
renderMarkets();
renderCourses();
renderGlossary();
renderJournal();
renderQuiz();
renderLibrary();
updateClock();
updateStats();
