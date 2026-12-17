/* ============================================================================
   Interactive Exam Companion Engine — GCSE Arabic Writing (Edexcel 1AA0)
   Features: Full/Partial/Off Tashkeel, Guided Planning Builder, Interactive
   Workspace (localStorage), RAG Confidence, View Modes, Dark Mode, Print/PDF
   ============================================================================ */
(function () {
  const DATA = window.PAPER_DATA;
  if (!DATA) return;

  const PACK = window.PACK_CONFIG || null;
  function packAllows(key, fallback = true) {
    return PACK && typeof PACK[key] === "boolean" ? PACK[key] : fallback;
  }
  function packPlanTabAllowed(tab) {
    if (!PACK || !PACK.planTabs) return true;
    return Boolean(PACK.planTabs[tab]);
  }

  const RAG_STORAGE = "rag_" + DATA.id;
  const WORK_STORAGE = "work_" + DATA.id;

  function getGlobalSettings() {
    if (window.ArabicAuthSync) return window.ArabicAuthSync.readGlobalSettings();
    return {
      theme: "light",
      tashkeel: "full",
      viewMode: "selftest",
      sidebarHidden: false,
      overviewHidden: false,
      hideMpTags: false,
      hideTranslations: false,
      hideTips: false,
      hubTier: "all"
    };
  }

  function saveGlobalSettings(partial) {
    if (window.ArabicAuthSync) {
      window.ArabicAuthSync.writeGlobalSettings(partial);
    }
  }

  function notifySync() {
    if (window.ArabicAuthSync) {
      window.ArabicAuthSync.scheduleSync();
    }
  }

  let activeTopic = "ALL";
  let activeRagFilter = null;
  let currentTashkeel = "full"; // "full" | "partial" | "off"

  /* --------------------------------------------------------------------------
     0. Arabic Tashkeel Helpers
     -------------------------------------------------------------------------- */
  function stripAllTashkeel(str) {
    return str.replace(/[\u064B-\u065F\u0670]/g, "");
  }

  function toPartialTashkeel(str) {
    // Keep tanween (\u064B-\u064D), shadda (\u0651), and dagger alif (\u0670)
    // Strip routine fatha (\u064E), damma (\u064F), kasra (\u0650), sukun (\u0652)
    return str.replace(/[\u064E\u064F\u0650\u0652]/g, "");
  }

  function formatArabic(fullText, mode) {
    if (mode === "off") return stripAllTashkeel(fullText);
    if (mode === "partial") return toPartialTashkeel(fullText);
    return fullText;
  }

  function escapeAttr(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function arSpan(fullText, extraClass = "") {
    return `<span class="ar-tashkeel ${extraClass}" data-ar-full="${escapeAttr(fullText)}">${fullText}</span>`;
  }

  function countArabicWords(text) {
    const cleaned = stripAllTashkeel(text || "")
      .replace(/[.,،؛؟!:«»"()\[\]\-–—]/g, " ")
      .trim();
    if (!cleaned) return 0;
    return cleaned.split(/\s+/).filter(Boolean).length;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  /* --------------------------------------------------------------------------
     1. Render Overview: Skill/AO Cards & Theme/Question Breakdown Table
     -------------------------------------------------------------------------- */
  const aoEl = document.getElementById("ao-breakdown");
  if (aoEl) {
    aoEl.innerHTML = DATA.aoBreakdown.map(a => `
    <div class="ao-card">
      <div class="ao-head">
        <span>${a.label}</span>
        <span class="ao-marks">${a.marks}m (${a.pct}%)</span>
      </div>
      <div class="bar-track"><div class="bar-fill" style="width:${a.pct}%"></div></div>
      <div class="ao-sub">${a.sub}</div>
    </div>
  `).join("");
  }

  const topicEl = document.getElementById("topic-breakdown");
  if (topicEl) {
    topicEl.innerHTML = DATA.topicBreakdown.map(t => `
    <tr data-topic="${t.code}">
      <td><span class="topic-code">${t.code}</span><strong>${t.name}</strong></td>
      <td class="mono-cell">${t.questions}</td>
      <td class="mono-cell"><strong>${t.marks}</strong> / ${DATA.totalMarks} (${t.pct}%)</td>
      <td><div class="bar-track bar-inline"><div class="bar-fill" style="width:${Math.min(100, t.pct * 2.1)}%"></div></div></td>
      <td id="topic-rag-${t.code.replace(/[^a-zA-Z0-9]/g, '-')}">
        <span class="rag-pill rag-none">Not rated</span>
      </td>
    </tr>
  `).join("");
  }

  /* --------------------------------------------------------------------------
     2. Render Sidebar Topic Filters & Question Jump Grid
     -------------------------------------------------------------------------- */
  const topicFilterEl = document.getElementById("sidebar-topic-filters");
  if (topicFilterEl) {
    topicFilterEl.innerHTML = `
    <button class="topic-filter-btn active" data-topic="ALL" onclick="filterByTopic('ALL')">
      <span>All Questions</span><span class="tf-marks">${DATA.totalMarks}m</span>
    </button>
    ${DATA.topicBreakdown.map(t => `
      <button class="topic-filter-btn" data-topic="${t.code}" onclick="filterByTopic('${t.code}')">
        <span>${t.code} ${t.name}</span><span class="tf-marks">${t.marks}m</span>
      </button>
    `).join("")}
  `;
  }

  const sideQGridEl = document.getElementById("sidebar-q-grid");
  if (sideQGridEl) {
    sideQGridEl.innerHTML = DATA.questions.map(q => `
    <a class="side-q-link" href="#${q.id}" data-qid="${q.id}" title="Jump to ${q.label}: ${q.englishTitle}">
      ${q.shortLabel}<span class="q-dot"></span>
    </a>
  `).join("");
  }

  /* --------------------------------------------------------------------------
     3. Render Question Cards (5 Layers: Question, Plan, Workspace, Model, MS)
     -------------------------------------------------------------------------- */
  function renderPlanLayer(q) {
    if (!packAllows("includePlan") || !q.plan) return "";
    const p = q.plan;
    const allTabs = [
      { id: "translation", label: "1. Question Translation" },
      { id: "task", label: "2. Task &amp; Bullets" },
      { id: "vocab", label: `3. Topic Vocabulary (${p.vocab.length})` },
      { id: "grammar", label: "4. Grammar &amp; Sentence Types" },
      { id: "upgrade", label: "5. Mid → Top Band Upgrade" }
    ].filter(t => packPlanTabAllowed(t.id));
    if (!allTabs.length) return "";
    const firstTab = allTabs[0].id;
    const transRows = (p.questionTranslation || []).map(row => `
      <div class="q-trans-row">
        <span class="q-trans-role">${row.role}</span>
        <div class="q-trans-en">${row.en}</div>
        <div class="q-trans-ar">${arSpan(row.ar)}</div>
      </div>
    `).join("");

    const bulletCards = p.bullets.map((b, i) => `
      <div class="plan-card">
        <h4>
          <span>${b.heading}</span>
          <span class="tense-badge">${b.tense}</span>
        </h4>
        <div class="ar-block" style="font-size:1.1rem; line-height:1.85; margin-bottom:0.3rem;">${arSpan(b.arPrompt)}</div>
        <p><strong>Focus:</strong> ${b.enGuide}</p>
        <p><strong>Ideas to include:</strong> ${b.ideas}</p>
      </div>
    `).join("");

    const vocabChips = p.vocab.map(v => `
      <button type="button" class="vocab-chip" data-insert-q="${q.id}" data-insert-ar="${escapeAttr(v.ar)}" title="Click to insert into My Workspace">
        <span class="vocab-ar">${arSpan(v.ar)}</span>
        <span class="vocab-en">
          <span class="en-trans">${v.en}</span>
          <span class="vocab-insert-hint">+ Insert</span>
        </span>
      </button>
    `).join("");

    const grammarCards = p.grammar.map(g => `
      <div class="grammar-card">
        <div class="grammar-head">
          <strong>${g.title}</strong>
          <span class="band-chip">${g.band}</span>
        </div>
        <p style="margin:0 0 0.3rem; font-size:0.79rem; color:var(--ink-secondary);">${g.note}</p>
        <div class="grammar-ex-ar" data-insert-q="${q.id}" data-insert-ar="${escapeAttr(g.ar)}" title="Click to insert example into My Workspace">${arSpan(g.ar)}</div>
        <p class="grammar-ex-en">${g.en}</p>
      </div>
    `).join("");

    return `
      <div class="plan-section" data-layer="plan">
        <div class="section-kicker">
          <span>Guided Planning &amp; Language Builder</span>
          <span>Target: ${p.targetBand}</span>
        </div>

        <div class="plan-tabs" role="tablist">
          ${allTabs.map(t => `<button type="button" class="plan-tab-btn${t.id === firstTab ? " active" : ""}" onclick="switchPlanTab('${q.id}', '${t.id}', this)">${t.label}</button>`).join("")}
        </div>

        <div class="plan-panel${firstTab === "translation" ? " active" : ""}" data-plan-panel="translation"${packPlanTabAllowed("translation") ? "" : " hidden"}>
          <p style="margin:0 0 0.65rem; font-size:0.81rem; color:var(--ink-secondary);">
            Line-by-line English translation of the original exam question so you understand every requirement before planning:
          </p>
          <div class="q-trans-list">${transRows}</div>
        </div>

        <div class="plan-panel${firstTab === "task" ? " active" : ""}" data-plan-panel="task"${packPlanTabAllowed("task") ? "" : " hidden"}>
          <p style="margin:0 0 0.7rem; font-size:0.84rem; color:var(--plan-ink);">
            <strong>Register &amp; Style:</strong> ${p.registerGuide}
          </p>
          <div class="plan-grid">${bulletCards}</div>
        </div>

        <div class="plan-panel${firstTab === "vocab" ? " active" : ""}" data-plan-panel="vocab"${packPlanTabAllowed("vocab") ? "" : " hidden"}>
          <p style="margin:0 0 0.65rem; font-size:0.8rem; color:var(--ink-secondary);">
            Click any Arabic word or phrase below to insert it directly into your <strong>Interactive Workspace</strong> draft.
          </p>
          <div class="vocab-grid">${vocabChips}</div>
        </div>

        <div class="plan-panel${firstTab === "grammar" ? " active" : ""}" data-plan-panel="grammar"${packPlanTabAllowed("grammar") ? "" : " hidden"}>
          <p style="margin:0 0 0.65rem; font-size:0.8rem; color:var(--ink-secondary);">
            Use a mix of sentence types, connectives, tenses, and Higher-tier structures to unlock the top Linguistic Knowledge &amp; Accuracy band. Click any Arabic example to insert it.
          </p>
          <div class="grammar-list">${grammarCards}</div>
        </div>

        <div class="plan-panel${firstTab === "upgrade" ? " active" : ""}" data-plan-panel="upgrade"${packPlanTabAllowed("upgrade") ? "" : " hidden"}>
          <p style="margin:0 0 0.65rem; font-size:0.82rem; color:var(--ink-secondary);">
            Compare how a straightforward response can be upgraded to hit the top mark scheme descriptors:
          </p>
          <div class="upgrade-box">
            <div class="upgrade-col mid">
              <h5 style="color:#d97706;">Mid-Band Example (${p.upgrade.midLabel})</h5>
              <div class="ar-block" style="font-size:1.12rem; line-height:1.95; margin-bottom:0.35rem;">${arSpan(p.upgrade.midAr)}</div>
              ${p.upgrade.midEn ? `<div class="en-trans" style="margin:0 0 0.45rem; font-size:0.81rem; color:var(--ink-primary); font-style:italic; padding-left:0.55rem; border-left:2px solid #f59e0b;">${p.upgrade.midEn}</div>` : ""}
              <p style="margin:0; font-size:0.8rem; color:var(--ink-secondary);">${p.upgrade.midWhy}</p>
            </div>
            <div class="upgrade-col top">
              <h5 style="color:#16a34a;">Top-Band Upgrade (${p.upgrade.topLabel})</h5>
              <div class="ar-block" style="font-size:1.12rem; line-height:1.95; margin-bottom:0.35rem;">${arSpan(p.upgrade.topAr)}</div>
              ${p.upgrade.topEn ? `<div class="en-trans" style="margin:0 0 0.45rem; font-size:0.81rem; color:var(--ink-primary); font-style:italic; padding-left:0.55rem; border-left:2px solid #22c55e;">${p.upgrade.topEn}</div>` : ""}
              <p style="margin:0; font-size:0.8rem; color:var(--ink-secondary);">${p.upgrade.topWhy}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderWorkspaceLayer(q) {
    if (!packAllows("includeWork")) return "";
    const checkItems = q.workspaceChecklist.map((item, idx) => `
      <label class="check-pill" data-check-wrap="${q.id}-${idx}">
        <input type="checkbox" data-check-q="${q.id}" data-check-idx="${idx}" onchange="onWorkCheckChange('${q.id}', ${idx}, this.checked)" />
        <span>${item}</span>
      </label>
    `).join("");

    const rangeLabel = q.wordMin && q.wordMax
      ? `Target: ${q.wordMin}–${q.wordMax} Arabic words`
      : "Translation — aim for full, accurate meaning";

    const starters = (!q.isTranslation && packAllows("includeStarters"))
      ? ((window.STARTER_SENTENCES && (window.STARTER_SENTENCES[DATA.id + ":" + q.id] || (q._originKey && window.STARTER_SENTENCES[q._originKey]))) || q.starterSentences || null)
      : null;

    const hasStarters = !!(starters && starters.length);
    const startersOpen = packAllows("showStartersOpen", true);

    const startersToggleHTML = hasStarters
      ? `<button type="button" class="btn-starters-toggle${startersOpen ? " active" : ""} no-print" onclick="toggleWorkStarters('${q.id}', this)">${startersOpen ? "✦ Hide Starter Sentences (Ar / En)" : "✦ Show Starter Sentences (Ar / En)"}</button>`
      : `<span>Auto-saved locally</span>`;

    const bulletTransRows = (q.plan && q.plan.questionTranslation || []).filter(r => /^Bullet\s*\d+/i.test(r.role));
    const planBullets = (q.plan && q.plan.bullets) || [];

    const startersHTML = hasStarters ? `
      <div class="work-starters${startersOpen ? "" : " hidden"}" id="work-starters-${q.id}">
        <div class="work-starters-hint">Click any starter sentence below to insert it directly into your Arabic draft:</div>
        ${starters.map((group, idx) => {
          const bt = bulletTransRows[idx];
          const pb = planBullets[idx];
          const enTitle = bt
            ? bt.en
            : (pb && pb.enGuide ? pb.enGuide : group.bullet.replace(/^(Bullet|Part)\s*\d+\s*·\s*/i, ""));
          const arTitle = bt ? bt.ar : "";
          return `
          <div class="starter-group">
            <div class="starter-group-title">
              <span class="starter-bullet-en">${enTitle}</span>
              ${arTitle ? `<span class="starter-bullet-ar" dir="rtl" lang="ar">${arSpan(arTitle)}</span>` : ""}
            </div>
            <div class="starter-list">
              ${group.items.map(s => `
                <button type="button" class="starter-chip" data-insert-q="${q.id}" data-insert-ar="${escapeAttr(s.ar)}" title="Click to insert into your Arabic draft">
                  <span class="starter-ar">${arSpan(s.ar)}</span>
                  <span class="starter-en en-trans">${s.en}</span>
                </button>
              `).join("")}
            </div>
          </div>
          `;
        }).join("")}
      </div>
    ` : "";

    return `
      <div class="work-section" data-layer="work">
        <div class="section-kicker">
          <span>My Interactive Planning &amp; Writing Workspace</span>
          ${startersToggleHTML}
        </div>

        <div class="work-checklist">${checkItems}</div>

        ${startersHTML}

        <div class="work-notes-row">
          <div class="work-label">
            <span>Quick Plan Notes (ideas, tenses, key vocab)</span>
            <span>English or Arabic</span>
          </div>
          <textarea class="work-notes-input" id="notes-${q.id}" placeholder="Jot down your ideas for each bullet point, your past/present/future verbs, and connectives..." oninput="onWorkInput('${q.id}')"></textarea>
        </div>

        <div>
          <div class="work-label">
            <span>Arabic Draft Response (RTL)</span>
            <span>${rangeLabel}</span>
          </div>
          <textarea class="work-draft-input" id="draft-${q.id}" dir="rtl" lang="ar" placeholder="اُكْتُبْ إِجَابَتَكَ هُنَا بِاللُّغَةِ الْعَرَبِيَّةِ..." oninput="onWorkInput('${q.id}')"></textarea>
        </div>

        <div class="work-footer">
          <span class="word-counter" id="wc-${q.id}">0 words</span>
          <div class="work-actions">
            <span class="save-status" id="save-${q.id}"></span>
            <button type="button" class="btn-ghost" onclick="copyDraft('${q.id}')">Copy Arabic</button>
            <button type="button" class="btn-ghost" onclick="clearWork('${q.id}')">Clear Draft</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderModelLayer(q) {
    if (!packAllows("includeModel") || !q.model) return "";
    const paragraphs = q.model.paragraphs.map(p => {
      const tags = (p.tags || []).map(t => `<span class="mp-tag">${t}</span>`).join("");
      return `<p>${arSpan(p.ar)} ${tags}</p>`;
    }).join("");

    const lblRows = q.model.paragraphs.map(p => {
      const tags = (p.tags || []).map(t => `<span class="mp-tag">${t}</span>`).join("");
      return `
        <div class="model-lbl-row">
          <div class="model-lbl-en">
            <div>${p.en || ""}</div>
            ${tags ? `<div class="model-lbl-tags">${tags}</div>` : ""}
          </div>
          <div class="model-lbl-ar">${arSpan(p.ar)}</div>
        </div>
      `;
    }).join("");

    return `
      <div class="model-section" data-layer="model">
        <div class="section-kicker">
          <span>Top-Band Model Answer</span>
          <span>${q.marks} / ${q.marks} marks · ~${q.model.wordCount} Arabic words</span>
        </div>
        <div class="model-ar-card">${paragraphs}</div>
        ${packAllows("includeModelEn") ? `<div class="en-translation">
          <strong>English Translation:</strong> ${q.model.enTranslation}
        </div>` : ""}
        ${packAllows("includeModelLbl") ? `<div class="model-lbl-bar no-print">
          <button type="button" class="btn-ghost" onclick="toggleModelLineByLine('${q.id}', this)">Show Line-by-Line Arabic / English</button>
        </div>
        <div class="model-lbl-wrap hidden" id="model-lbl-${q.id}">
          <div class="q-trans-list">${lblRows}</div>
        </div>` : ""}
        <div class="model-meta-strip">
          <span>${q.model.bandNote}</span>
        </div>
      </div>
    `;
  }

  function renderMarkSchemeLayer(q) {
    if (!packAllows("includeMs") || !q.markScheme) return "";
    const gridsHTML = q.markScheme.grids.map(g => `
      <div class="ms-grid-title">${g.title}</div>
      <table class="rubric-table">
        <thead>
          <tr><th style="width:74px;">Mark</th><th>Descriptor</th></tr>
        </thead>
        <tbody>
          ${g.bands.map((b, idx) => `
            <tr class="${idx === g.bands.length - 1 ? "top-band-row" : ""}">
              <td class="mono-cell"><strong>${b.mark}</strong></td>
              <td>${b.descHTML}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `).join("");

    const officialExample = q.markScheme.officialExampleAr ? `
      <div class="ms-grid-title">Official Edexcel Example Response (Mark Scheme)</div>
      <div class="ar-prompt-box" style="margin-top:0.35rem; background:var(--card-bg);">
        ${arSpan(q.markScheme.officialExampleAr)}
      </div>
    ` : "";

    const officialTable = q.markScheme.officialExamples ? `
      <div class="ms-grid-title">Official Edexcel Example Responses (Mark Scheme)</div>
      <table class="rubric-table">
        <thead><tr><th style="width:74px;">Part</th><th>Example Arabic Response</th></tr></thead>
        <tbody>
          ${q.markScheme.officialExamples.map(ex => `
            <tr>
              <td class="mono-cell"><strong>${ex.part}</strong></td>
              <td><div class="ar-block" style="font-size:1.12rem; line-height:1.9;">${arSpan(ex.ar)}</div></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    ` : "";

    return `
      <div class="ms-section" data-layer="ms">
        <div class="section-kicker">
          <span>Official Pearson Edexcel Mark Scheme</span>
          <span>Total: ${q.marks} marks</span>
        </div>
        <p class="ms-ao-line">${q.markScheme.summary}</p>
        ${gridsHTML}
        ${officialExample}
        ${officialTable}
        <div class="examiner-tip">${q.tip}</div>
      </div>
    `;
  }

  function renderQuestionPrompt(q) {
    if (q.isTranslation) {
      if (q.enSentences && q.enSentences.length) {
        const itemsHTML = q.enSentences.map(s => `
          <div class="en-sentence-item">
            <div class="en-sentence-top">
              <span><strong>(${s.letter})</strong> ${s.en}</span>
              <span class="en-sentence-marks">(${s.marks})</span>
            </div>
            <div class="exam-lines"><div class="exam-line"></div></div>
          </div>
        `).join("");
        return `
          <h3 class="q-topic-title">${q.englishTitle}</h3>
          <div class="ar-block" style="font-size:1.18rem; font-weight:700; margin-bottom:0.4rem;">${arSpan(q.arInstruction)}</div>
          <div class="en-sentence-list">${itemsHTML}</div>
          <div class="q-marks">(${q.marks} marks · ${q.timeHint || "Approx. 10 minutes"})</div>
        `;
      }
      return `
        <h3 class="q-topic-title">${q.englishTitle}</h3>
        <div class="ar-block" style="font-size:1.18rem; font-weight:700; margin-bottom:0.4rem;">${arSpan(q.arInstruction)}</div>
        <div class="en-passage-box">${q.enPassage}</div>
        <div class="q-marks">(${q.marks} marks · ${q.timeHint || "Approx. 15 minutes"})</div>
        <div class="exam-lines"><div class="exam-line"></div><div class="exam-line"></div><div class="exam-line"></div></div>
      `;
    }

    const photoHTML = q.photoSrc ? `
      <div class="exam-photo-box">
        <img src="${q.photoSrc}" alt="${escapeAttr(q.photoAlt || q.englishTitle)}" loading="lazy" />
      </div>` : "";
    const bulletsBlock = (q.arBullets && q.arBullets.length) ? `
        ${q.arBulletIntro ? `<p><strong>${arSpan(q.arBulletIntro)}</strong></p>` : ""}
        <ul class="ar-prompt-bullets">${q.arBullets.map(b => `<li>${arSpan(b)}</li>`).join("")}</ul>
      ` : "";
    const frameTop = q.letterOpening ? `<div class="ar-letter-frame">${arSpan(q.letterOpening)}</div>` : "";
    const frameBottom = q.letterClosing ? `<div class="ar-letter-frame">${arSpan(q.letterClosing)}</div>` : "";
    const justifyLine = q.arJustify ? `<p style="font-weight:700;">${arSpan(q.arJustify)}</p>` : "";

    return `
      ${q.choiceNote ? `<p class="q-choice-note">${q.choiceNote}</p>` : ""}
      <h3 class="q-topic-title">${q.englishTitle}</h3>
      ${photoHTML}
      <div class="ar-prompt-box">
        <p>${arSpan(q.arScenario)}</p>
        <p>${arSpan(q.arTask)}</p>
        ${bulletsBlock}
        ${justifyLine}
        <p><strong>${arSpan(q.arWordInstruction)}</strong></p>
      </div>
      ${frameTop}
      <div class="exam-lines"><div class="exam-line"></div><div class="exam-line"></div><div class="exam-line"></div></div>
      ${frameBottom}
      <div class="q-marks">(${q.marks} marks)</div>
    `;
  }

  const qRoot = document.getElementById("questions-root");
  let html = "";
  DATA.questions.forEach(q => {
    if (q.groupTitle) {
      html += `
        <div class="q-group-header" data-group-header="${q.group}" data-topic="${q.topicCode}">
          <h2>${q.groupTitle}</h2>
          <span>${q.groupSub}</span>
        </div>`;
    }

    const regClass = q.register === "Formal" ? "tag-reg-formal" : (q.register === "Informal" ? "tag-reg-informal" : "");

    html += `
      <article class="question-card" id="${q.id}" data-q="${q.id}" data-group="${q.group}" data-topic="${q.topicCode}">
        <div class="q-meta-bar">
          <div class="q-tags">
            <span class="tag tag-ao">${q.ao}</span>
            ${q.register ? `<span class="tag ${regClass}">${q.register} Register</span>` : ""}
            <span class="tag">${q.type}</span>
            <span class="tag">${q.topicCode} ${q.topicName}</span>
          </div>
          ${packAllows("includeRag") ? `<div class="rag-control" role="group" aria-label="Confidence for ${q.label}">
            <span class="rag-label">Confidence:</span>
            <button class="rag-btn" data-rag="red" onclick="setRag('${q.id}','red')">Revise</button>
            <button class="rag-btn" data-rag="amber" onclick="setRag('${q.id}','amber')">Review</button>
            <button class="rag-btn" data-rag="green" onclick="setRag('${q.id}','green')">Secure</button>
          </div>` : ""}
        </div>

        <div class="q-section">
          <div class="q-row">
            <div class="edexcel-qnum">${q.shortLabel}</div>
            <div class="q-prompt">${renderQuestionPrompt(q)}</div>
          </div>
        </div>

        ${(() => {
          const planHtml = renderPlanLayer(q);
          const workHtml = renderWorkspaceLayer(q);
          const modelHtml = renderModelLayer(q);
          const msHtml = renderMarkSchemeLayer(q);
          const btns = [
            planHtml ? `<button class="btn-reveal open-plan" data-toggle-layer="plan" onclick="toggleLayer('${q.id}','plan', this)">Hide Plan &amp; Vocab</button>` : "",
            workHtml ? `<button class="btn-reveal open-work" data-toggle-layer="work" onclick="toggleLayer('${q.id}','work', this)">Hide Workspace</button>` : "",
            modelHtml ? `<button class="btn-reveal open-model" data-toggle-layer="model" onclick="toggleLayer('${q.id}','model', this)">Hide Model Answer</button>` : "",
            msHtml ? `<button class="btn-reveal open-ms" data-toggle-layer="ms" onclick="toggleLayer('${q.id}','ms', this)">Hide Mark Scheme</button>` : ""
          ].filter(Boolean);
          return `
            ${btns.length ? `<div class="layer-toggles">${btns.join("")}</div>` : ""}
            ${planHtml}
            ${workHtml}
            ${modelHtml}
            ${msHtml}
          `;
        })()}
      </article>
    `;
  });
  qRoot.innerHTML = html;

  /* --------------------------------------------------------------------------
     4. Click-to-Insert Vocab / Grammar into Workspace
     -------------------------------------------------------------------------- */
  qRoot.addEventListener("click", function (e) {
    const target = e.target.closest("[data-insert-q]");
    if (!target) return;
    const qId = target.getAttribute("data-insert-q");
    const rawAr = target.getAttribute("data-insert-ar");
    const toInsert = formatArabic(rawAr, currentTashkeel);

    const card = document.querySelector(`.question-card[data-q="${qId}"]`);
    const workLayer = card.querySelector('[data-layer="work"]');
    if (workLayer && workLayer.classList.contains("hidden")) {
      const btn = card.querySelector('[data-toggle-layer="work"]');
      window.toggleLayer(qId, "work", btn);
    }

    const textarea = document.getElementById("draft-" + qId);
    if (!textarea) return;
    const start = textarea.selectionStart ?? textarea.value.length;
    const end = textarea.selectionEnd ?? textarea.value.length;
    const before = textarea.value.slice(0, start);
    const after = textarea.value.slice(end);
    const sep = before.length && !/\s$/.test(before) ? " " : "";
    textarea.value = before + sep + toInsert + " " + after;
    const newPos = (before + sep + toInsert + " ").length;
    textarea.focus();
    textarea.setSelectionRange(newPos, newPos);
    window.onWorkInput(qId);
    showToast("Inserted into Workspace draft");
  });

  /* --------------------------------------------------------------------------
     5. Guided Plan Sub-Tabs
     -------------------------------------------------------------------------- */
  window.toggleWorkStarters = function (qId, btn) {
    const wrap = document.getElementById("work-starters-" + qId);
    if (!wrap) return;
    const isHidden = wrap.classList.toggle("hidden");
    btn.classList.toggle("active", !isHidden);
    btn.textContent = isHidden ? "✦ Show Starter Sentences (Ar / En)" : "✦ Hide Starter Sentences (Ar / En)";
  };

  window.toggleModelLineByLine = function (qId, btn) {
    const wrap = document.getElementById("model-lbl-" + qId);
    if (!wrap) return;
    const isHidden = wrap.classList.toggle("hidden");
    btn.classList.toggle("active", !isHidden);
    btn.textContent = isHidden ? "Show Line-by-Line Arabic / English" : "Hide Line-by-Line Arabic / English";
  };

  window.switchPlanTab = function (qId, tabName, btn) {
    const card = document.querySelector(`.question-card[data-q="${qId}"]`);
    card.querySelectorAll(".plan-tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    card.querySelectorAll(".plan-panel").forEach(p => {
      p.classList.toggle("active", p.dataset.planPanel === tabName);
    });
  };

  /* --------------------------------------------------------------------------
     6. Tashkeel Control (Full / Partial / Off)
     -------------------------------------------------------------------------- */
  window.setTashkeel = function (mode, silent) {
    currentTashkeel = mode;
    document.querySelectorAll(".tashkeel-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.tashkeel === mode);
    });
    document.querySelectorAll(".ar-tashkeel").forEach(el => {
      const full = el.getAttribute("data-ar-full") || "";
      el.textContent = formatArabic(full, mode);
    });
    if (!silent) saveGlobalSettings({ tashkeel: mode });
  };

  /* --------------------------------------------------------------------------
     7. Interactive Workspace Persistence & Word Counter
     -------------------------------------------------------------------------- */
  function loadWork() {
    try { return JSON.parse(localStorage.getItem(WORK_STORAGE) || "{}"); } catch (e) { return {}; }
  }
  function saveWork(map) {
    try { localStorage.setItem(WORK_STORAGE, JSON.stringify(map)); } catch (e) {}
    notifySync();
  }

  function updateWordCounter(qId) {
    const q = DATA.questions.find(item => item.id === qId);
    const textarea = document.getElementById("draft-" + qId);
    const counter = document.getElementById("wc-" + qId);
    if (!q || !textarea || !counter) return;

    const count = countArabicWords(textarea.value);
    counter.classList.remove("in-range", "under-range", "over-range");

    if (q.wordMin && q.wordMax) {
      counter.textContent = `${count} / ${q.wordMin}–${q.wordMax} words`;
      if (count >= q.wordMin && count <= q.wordMax) counter.classList.add("in-range");
      else if (count > 0 && count < q.wordMin) counter.classList.add("under-range");
      else if (count > q.wordMax) counter.classList.add("over-range");
    } else {
      counter.textContent = `${count} Arabic ${count === 1 ? "word" : "words"}`;
      if (count > 0) counter.classList.add("in-range");
    }
  }

  window.onWorkInput = function (qId) {
    const map = loadWork();
    if (!map[qId]) map[qId] = { checks: {}, notes: "", draft: "" };
    const notesEl = document.getElementById("notes-" + qId);
    const draftEl = document.getElementById("draft-" + qId);
    map[qId].notes = notesEl ? notesEl.value : "";
    map[qId].draft = draftEl ? draftEl.value : "";
    saveWork(map);
    updateWordCounter(qId);
    const status = document.getElementById("save-" + qId);
    if (status) status.textContent = "Saved";
  };

  window.onWorkCheckChange = function (qId, idx, checked) {
    const map = loadWork();
    if (!map[qId]) map[qId] = { checks: {}, notes: "", draft: "" };
    map[qId].checks[idx] = checked;
    saveWork(map);
    const wrap = document.querySelector(`[data-check-wrap="${qId}-${idx}"]`);
    if (wrap) wrap.classList.toggle("checked", checked);
  };

  window.copyDraft = function (qId) {
    const draftEl = document.getElementById("draft-" + qId);
    if (!draftEl || !draftEl.value.trim()) {
      showToast("Draft is empty");
      return;
    }
    navigator.clipboard?.writeText(draftEl.value).then(() => showToast("Arabic draft copied!"));
  };

  window.clearWork = function (qId) {
    const map = loadWork();
    delete map[qId];
    saveWork(map);
    const notesEl = document.getElementById("notes-" + qId);
    const draftEl = document.getElementById("draft-" + qId);
    if (notesEl) notesEl.value = "";
    if (draftEl) draftEl.value = "";
    document.querySelectorAll(`[data-check-q="${qId}"]`).forEach((cb, idx) => {
      cb.checked = false;
      const wrap = document.querySelector(`[data-check-wrap="${qId}-${idx}"]`);
      if (wrap) wrap.classList.remove("checked");
    });
    updateWordCounter(qId);
    const status = document.getElementById("save-" + qId);
    if (status) status.textContent = "Cleared";
  };

  function restoreAllWork() {
    const map = loadWork();
    DATA.questions.forEach(q => {
      const saved = map[q.id];
      if (saved) {
        const notesEl = document.getElementById("notes-" + q.id);
        const draftEl = document.getElementById("draft-" + q.id);
        if (notesEl && saved.notes) notesEl.value = saved.notes;
        if (draftEl && saved.draft) draftEl.value = saved.draft;
        if (saved.checks) {
          Object.keys(saved.checks).forEach(idx => {
            const cb = document.querySelector(`[data-check-q="${q.id}"][data-check-idx="${idx}"]`);
            if (cb) {
              cb.checked = !!saved.checks[idx];
              const wrap = document.querySelector(`[data-check-wrap="${q.id}-${idx}"]`);
              if (wrap) wrap.classList.toggle("checked", !!saved.checks[idx]);
            }
          });
        }
      }
      updateWordCounter(q.id);
    });
  }

  /* --------------------------------------------------------------------------
     8. View Modes & Layer Visibility Toggles
     -------------------------------------------------------------------------- */
  const LAYER_LABELS = {
    plan:  { show: "Show Plan & Vocab",  hide: "Hide Plan & Vocab",  cls: "open-plan",  sideId: "btn-toggle-all-plan",  sideShow: "Show All Planning Guides", sideHide: "Hide All Planning Guides" },
    work:  { show: "Show Workspace",     hide: "Hide Workspace",     cls: "open-work",  sideId: "btn-toggle-all-work",  sideShow: "Show All Workspaces",      sideHide: "Hide All Workspaces" },
    model: { show: "Show Model Answer",  hide: "Hide Model Answer",  cls: "open-model", sideId: "btn-toggle-all-models", sideShow: "Show All Model Answers",   sideHide: "Hide All Model Answers" },
    ms:    { show: "Show Mark Scheme",   hide: "Hide Mark Scheme",   cls: "open-ms",    sideId: "btn-toggle-all-ms",    sideShow: "Show All Mark Schemes",    sideHide: "Hide All Mark Schemes" }
  };

  function syncSidebarVisibilityButtons() {
    Object.keys(LAYER_LABELS).forEach(layer => {
      const cfg = LAYER_LABELS[layer];
      const els = Array.from(document.querySelectorAll(`.question-card [data-layer="${layer}"]`));
      const anyVisible = els.some(el => !el.classList.contains("hidden"));
      const btn = document.getElementById(cfg.sideId);
      if (btn) {
        btn.textContent = anyVisible ? cfg.sideHide : cfg.sideShow;
        btn.classList.toggle("active", !anyVisible);
      }
    });
  }

  window.setAllLayers = function (show) {
    setMode(show ? "review" : "selftest");
  };

  window.toggleAllLayers = function (layer) {
    const cfg = LAYER_LABELS[layer];
    const els = Array.from(document.querySelectorAll(`.question-card [data-layer="${layer}"]`));
    const shouldHide = els.some(el => !el.classList.contains("hidden"));

    document.querySelectorAll(".question-card").forEach(card => {
      const el = card.querySelector(`[data-layer="${layer}"]`);
      const toggles = card.querySelector(".layer-toggles");
      if (!el) return;
      if (toggles) toggles.style.display = "flex";
      const btn = toggles ? toggles.querySelector(`[data-toggle-layer="${layer}"]`) : null;
      el.classList.toggle("hidden", shouldHide);
      if (btn) {
        btn.classList.toggle(cfg.cls, !shouldHide);
        btn.textContent = shouldHide ? cfg.show : cfg.hide;
      }
    });
    syncSidebarVisibilityButtons();
  };

  window.toggleLayer = function (qId, layer, btn) {
    const cfg = LAYER_LABELS[layer];
    const card = document.querySelector(`.question-card[data-q="${qId}"]`);
    const el = card ? card.querySelector(`[data-layer="${layer}"]`) : null;
    if (!el) return;
    const isHidden = el.classList.toggle("hidden");
    if (btn) {
      btn.classList.toggle(cfg.cls, !isHidden);
      btn.textContent = isHidden ? cfg.show : cfg.hide;
    }
    syncSidebarVisibilityButtons();
  };

  window.setMode = function (mode, silent) {
    document.querySelectorAll(".mode-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
    document.querySelectorAll(".question-card").forEach(card => {
      const toggles = card.querySelector(".layer-toggles");
      const showMap =
        mode === "review"   ? { plan: true,  work: true,  model: true,  ms: true  } :
        mode === "practice" ? { plan: true,  work: true,  model: false, ms: false } :
                              { plan: false, work: false, model: false, ms: false };

      if (toggles) toggles.style.display = mode === "paper" ? "none" : "flex";

      Object.keys(LAYER_LABELS).forEach(layer => {
        const cfg = LAYER_LABELS[layer];
        const el = card.querySelector(`[data-layer="${layer}"]`);
        if (!el) return;
        const btn = toggles ? toggles.querySelector(`[data-toggle-layer="${layer}"]`) : null;
        const vis = showMap[layer];
        el.classList.toggle("hidden", !vis);
        if (btn) {
          btn.classList.toggle(cfg.cls, vis);
          btn.textContent = vis ? cfg.hide : cfg.show;
        }
      });
    });
    syncSidebarVisibilityButtons();
    if (!silent) saveGlobalSettings({ viewMode: mode });
  };

  window.toggleMpTags = function () {
    const hidden = document.body.classList.toggle("hide-mp-tags");
    const btn = document.getElementById("btn-mp");
    if (btn) {
      btn.classList.toggle("active", !hidden);
      btn.textContent = hidden ? "Band Tags: OFF" : "Band Tags: ON";
    }
    saveGlobalSettings({ hideMpTags: hidden });
  };

  window.toggleTranslations = function () {
    const hidden = document.body.classList.toggle("hide-translations");
    const btn = document.getElementById("btn-trans");
    if (btn) {
      btn.classList.toggle("active", !hidden);
      btn.textContent = hidden ? "English: OFF" : "English: ON";
    }
    saveGlobalSettings({ hideTranslations: hidden });
  };

  window.toggleTips = function () {
    const hidden = document.body.classList.toggle("hide-tips");
    const btn = document.getElementById("btn-tips");
    if (btn) {
      btn.classList.toggle("active", !hidden);
      btn.textContent = hidden ? "Tips: OFF" : "Tips: ON";
    }
    saveGlobalSettings({ hideTips: hidden });
  };

  window.toggleKey = function () {
    const open = document.getElementById("key-drawer").classList.toggle("open");
    document.getElementById("btn-key").classList.toggle("active", open);
  };

  window.toggleSidebar = function () {
    const hidden = document.body.classList.toggle("sidebar-hidden");
    const btn = document.getElementById("btn-sidebar");
    if (btn) {
      btn.classList.toggle("active", !hidden);
      btn.textContent = hidden ? "Sidebar: OFF" : "Sidebar: ON";
    }
    saveGlobalSettings({ sidebarHidden: hidden });
  };

  window.toggleOverview = function () {
    const hidden = document.body.classList.toggle("overview-hidden");
    const btn = document.getElementById("btn-overview");
    if (btn) {
      btn.classList.toggle("active", !hidden);
      btn.textContent = hidden ? "Overview: OFF" : "Overview: ON";
    }
    saveGlobalSettings({ overviewHidden: hidden });
  };

  function syncThemeButton(theme) {
    const btn = document.getElementById("btn-theme");
    if (!btn) return;
    const label = theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
    btn.title = label;
    btn.setAttribute("aria-label", label);
  }

  window.toggleTheme = function () {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    syncThemeButton(next);
    saveGlobalSettings({ theme: next });
  };

  /* --------------------------------------------------------------------------
     9. RAG Confidence Persistence & Topic/RAG Filtering
     -------------------------------------------------------------------------- */
  function loadRag() {
    try { return JSON.parse(localStorage.getItem(RAG_STORAGE) || "{}"); } catch (e) { return {}; }
  }
  function saveRag(map) {
    try { localStorage.setItem(RAG_STORAGE, JSON.stringify(map)); } catch (e) {}
    notifySync();
  }

  function refreshRagUI() {
    const ragMap = loadRag();
    let r = 0, a = 0, g = 0;

    DATA.questions.forEach(q => {
      const val = ragMap[q.id] || null;
      const card = document.querySelector(`.question-card[data-q="${q.id}"]`);
      if (card) {
        card.querySelectorAll(".rag-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.rag === val));
      }
      const sideLink = document.querySelector(`.side-q-link[data-qid="${q.id}"]`);
      if (sideLink) {
        if (val) sideLink.setAttribute("data-rag", val);
        else sideLink.removeAttribute("data-rag");
      }
      if (val === "red") r++;
      if (val === "amber") a++;
      if (val === "green") g++;
    });

    const rEl = document.getElementById("rag-count-red");
    const aEl = document.getElementById("rag-count-amber");
    const gEl = document.getElementById("rag-count-green");
    if (rEl) rEl.textContent = r;
    if (aEl) aEl.textContent = a;
    if (gEl) gEl.textContent = g;

    DATA.topicBreakdown.forEach(t => {
      const cell = document.getElementById("topic-rag-" + t.code.replace(/[^a-zA-Z0-9]/g, "-"));
      if (!cell) return;
      const qs = DATA.questions.filter(q => q.topicCode === t.code);
      const reds = qs.filter(q => ragMap[q.id] === "red").length;
      const ambers = qs.filter(q => ragMap[q.id] === "amber").length;
      const greens = qs.filter(q => ragMap[q.id] === "green").length;

      if (!reds && !ambers && !greens) {
        cell.innerHTML = '<span class="rag-pill rag-none">Not rated</span>';
      } else {
        const parts = [];
        if (reds) parts.push(`<span class="rag-pill rag-red">${reds} Revise</span>`);
        if (ambers) parts.push(`<span class="rag-pill rag-amber">${ambers} Review</span>`);
        if (greens) parts.push(`<span class="rag-pill rag-green">${greens} Secure</span>`);
        cell.innerHTML = parts.join(" ");
      }
    });

    applyFilters();
  }

  window.setRag = function (qId, color) {
    const ragMap = loadRag();
    ragMap[qId] = ragMap[qId] === color ? null : color;
    saveRag(ragMap);
    refreshRagUI();
  };

  window.clearRag = function () {
    saveRag({});
    activeRagFilter = null;
    refreshRagUI();
  };

  window.filterByTopic = function (code) {
    activeTopic = code;
    document.querySelectorAll(".topic-filter-btn").forEach(b => b.classList.toggle("active", b.dataset.topic === code));
    applyFilters();
  };

  window.filterByRag = function (rag) {
    activeRagFilter = activeRagFilter === rag ? null : rag;
    applyFilters();
  };

  window.clearAllFilters = function () {
    activeTopic = "ALL";
    activeRagFilter = null;
    document.querySelectorAll(".topic-filter-btn").forEach(b => b.classList.toggle("active", b.dataset.topic === "ALL"));
    applyFilters();
  };

  function applyFilters() {
    const ragMap = loadRag();
    document.querySelectorAll(".side-rag-stat").forEach(el => {
      el.classList.toggle("active-filter", el.dataset.ragFilter === activeRagFilter);
    });

    let visibleCount = 0;
    const visibleGroups = new Set();

    DATA.questions.forEach(q => {
      const topicOk = activeTopic === "ALL" || q.topicCode === activeTopic;
      const ragOk = !activeRagFilter || ragMap[q.id] === activeRagFilter;
      const show = topicOk && ragOk;

      const card = document.querySelector(`.question-card[data-q="${q.id}"]`);
      if (card) card.classList.toggle("filtered-out", !show);
      if (show) {
        visibleCount++;
        visibleGroups.add(q.group);
      }
    });

    document.querySelectorAll(".q-group-header").forEach(hdr => {
      hdr.classList.toggle("filtered-out", !visibleGroups.has(hdr.dataset.groupHeader));
    });

    const banner = document.getElementById("filter-banner");
    const bannerText = document.getElementById("filter-banner-text");
    if (activeTopic !== "ALL" || activeRagFilter) {
      const parts = [];
      if (activeTopic !== "ALL") {
        const tObj = DATA.topicBreakdown.find(t => t.code === activeTopic);
        parts.push(`${tObj.code} ${tObj.name}`);
      }
      if (activeRagFilter) {
        const labels = { red: "Revise", amber: "Review", green: "Secure" };
        parts.push(`Confidence: ${labels[activeRagFilter]}`);
      }
      bannerText.textContent = `Showing ${visibleCount} of ${DATA.questions.length} tasks (${parts.join(" · ")})`;
      banner.classList.add("visible");
    } else {
      banner.classList.remove("visible");
    }
  }

  /* --------------------------------------------------------------------------
     10. Revision Summary Modal
     -------------------------------------------------------------------------- */
  window.openRevisionReport = function () {
    const ragMap = loadRag();
    const revise = DATA.questions.filter(q => ragMap[q.id] === "red");
    const review = DATA.questions.filter(q => ragMap[q.id] === "amber");
    const secure = DATA.questions.filter(q => ragMap[q.id] === "green");

    const renderList = (items, emptyMsg) => {
      if (!items.length) return `<p style="font-size:0.84rem; color:var(--ink-muted); margin:0.25rem 0 0.9rem;">${emptyMsg}</p>`;
      return `<ul class="rev-list">${items.map(q => `
        <li>
          <span><a href="#${q.id}" onclick="closeRevisionReport()">${q.label} — ${q.englishTitle}</a> (${q.topicCode} ${q.topicName})</span>
          <span class="mono-cell">${q.marks}m</span>
        </li>
      `).join("")}</ul>`;
    };

    document.getElementById("revision-report-body").innerHTML = `
      <p style="margin-top:0; font-size:0.86rem; color:var(--ink-secondary);">
        Rated <strong>${revise.length + review.length + secure.length}</strong> of ${DATA.questions.length} tasks across ${DATA.board} ${DATA.code} (${DATA.series}).
      </p>
      <h3 style="margin:0.8rem 0 0.25rem; font-size:0.9rem; color:#dc2626;">Priority Revise (${revise.length})</h3>
      ${renderList(revise, "No tasks flagged for Revise yet.")}
      <h3 style="margin:0.8rem 0 0.25rem; font-size:0.9rem; color:#d97706;">Needs Review (${review.length})</h3>
      ${renderList(review, "No tasks flagged for Review yet.")}
      <h3 style="margin:0.8rem 0 0.25rem; font-size:0.9rem; color:#16a34a;">Secure (${secure.length})</h3>
      ${renderList(secure, "No tasks marked Secure yet.")}
    `;
    document.getElementById("revision-modal").classList.add("open");
  };

  window.closeRevisionReport = function () {
    document.getElementById("revision-modal").classList.remove("open");
  };

  /* --------------------------------------------------------------------------
     11. Restore Saved State, Global Settings & Cloud Sync Hydration
     -------------------------------------------------------------------------- */
  function applyGlobalSettingsToUI(settings) {
    const s = settings || getGlobalSettings();

    const theme = s.theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    syncThemeButton(theme);

    setTashkeel(s.tashkeel || "full", true);
    setMode(s.viewMode || "selftest", true);

    const sbHidden = Boolean(s.sidebarHidden);
    document.body.classList.toggle("sidebar-hidden", sbHidden);
    const sbBtn = document.getElementById("btn-sidebar");
    if (sbBtn) {
      sbBtn.classList.toggle("active", !sbHidden);
      sbBtn.textContent = sbHidden ? "Sidebar: OFF" : "Sidebar: ON";
    }

    const ovHidden = Boolean(s.overviewHidden);
    document.body.classList.toggle("overview-hidden", ovHidden);
    const ovBtn = document.getElementById("btn-overview");
    if (ovBtn) {
      ovBtn.classList.toggle("active", !ovHidden);
      ovBtn.textContent = ovHidden ? "Overview: OFF" : "Overview: ON";
    }

    const mpHidden = Boolean(s.hideMpTags);
    document.body.classList.toggle("hide-mp-tags", mpHidden);
    const mpBtn = document.getElementById("btn-mp");
    if (mpBtn) {
      mpBtn.classList.toggle("active", !mpHidden);
      mpBtn.textContent = mpHidden ? "Band Tags: OFF" : "Band Tags: ON";
    }

    const trHidden = Boolean(s.hideTranslations);
    document.body.classList.toggle("hide-translations", trHidden);
    const trBtn = document.getElementById("btn-trans");
    if (trBtn) {
      trBtn.classList.toggle("active", !trHidden);
      trBtn.textContent = trHidden ? "English: OFF" : "English: ON";
    }

    const tipsHidden = Boolean(s.hideTips);
    document.body.classList.toggle("hide-tips", tipsHidden);
    const tipsBtn = document.getElementById("btn-tips");
    if (tipsBtn) {
      tipsBtn.classList.toggle("active", !tipsHidden);
      tipsBtn.textContent = tipsHidden ? "Tips: OFF" : "Tips: ON";
    }
  }

  window.downloadStudentAnswers = function () {
    const work = loadWork();
    const lines = [
      (DATA.title || "GCSE Arabic Writing Pack"),
      "Exported: " + new Date().toLocaleString(),
      "============================================================",
      ""
    ];
    DATA.questions.forEach(q => {
      const entry = work[q.id] || {};
      const draft = (entry.draft || "").trim();
      const notes = (entry.notes || "").trim();
      const wc = countArabicWords(draft);
      lines.push(`${q.label} — ${q.englishTitle} (${q.marks} marks)`);
      lines.push(`Word count: ${wc} Arabic words`);
      if (notes) {
        lines.push("Plan Notes:");
        lines.push(notes);
      }
      lines.push("Arabic Draft:");
      lines.push(draft || "[No draft written yet]");
      lines.push("------------------------------------------------------------");
      lines.push("");
    });
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (DATA.id || "arabic-answers") + "-answers.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Downloaded your answers (.txt)");
  };

  const initialSettings = Object.assign({}, getGlobalSettings());
  if (PACK) {
    if (PACK.defaultTashkeel) initialSettings.tashkeel = PACK.defaultTashkeel;
    if (PACK.defaultViewMode) initialSettings.viewMode = PACK.defaultViewMode;
    if (PACK.includeSidebar === false) initialSettings.sidebarHidden = true;
    else if (typeof PACK.showSidebar === "boolean") initialSettings.sidebarHidden = !PACK.showSidebar;
    if (PACK.includeOverview === false) initialSettings.overviewHidden = true;
    else if (typeof PACK.showOverview === "boolean") initialSettings.overviewHidden = !PACK.showOverview;
    if (PACK.includeBandTags === false) initialSettings.hideMpTags = true;
    if (PACK.includeTips === false) initialSettings.hideTips = true;
    if (PACK.lockTashkeel) {
      document.querySelectorAll(".tashkeel-btn").forEach(b => { b.disabled = true; b.style.opacity = "0.55"; b.style.cursor = "not-allowed"; });
    }
  }

  applyGlobalSettingsToUI(initialSettings);
  restoreAllWork();
  refreshRagUI();

  window.addEventListener("gcse-arabic-writing-sync", function (e) {
    const detail = e && e.detail ? e.detail : null;
    applyGlobalSettingsToUI(detail && detail.settings ? detail.settings : getGlobalSettings());
    restoreAllWork();
    refreshRagUI();
  });
})();
