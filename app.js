(() => {
  const LETTERS = ["A", "B", "C", "D"];
  const STORAGE_KEY = "math160_k76_progress_v2";

  let activeTopic = "all";
  let practiceState = loadProgress();
  let examSession = null;
  let timerInterval = null;

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(practiceState));
  }

  function renderMath(el) {
    if (typeof renderMathInElement === "function") {
      renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true }
        ],
        throwOnError: false
      });
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function prepareQuestion(q, deterministic = false) {
    const indexed = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.answerIndex
    }));
    let arranged;
    if (deterministic) {
      // Deterministic permutation based on question ID so fixed exams stay consistent
      const seed = q.id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
      arranged = indexed.slice();
      for (let i = arranged.length - 1; i > 0; i--) {
        const j = (seed + i * 7) % (i + 1);
        [arranged[i], arranged[j]] = [arranged[j], arranged[i]];
      }
    } else {
      arranged = shuffleArray(indexed);
    }
    return {
      ...q,
      shuffledOptions: arranged.map((o) => o.text),
      correctShuffledIdx: arranged.findIndex((o) => o.isCorrect)
    };
  }

  const RAW_BANK = window.QUESTION_BANK || [];
  const PREPARED_BANK = RAW_BANK.map((q) => prepareQuestion(q, true));
  const BY_ID = new Map(RAW_BANK.map((q) => [q.id, q]));

  // Navigation Tabs
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById(`tab-${btn.dataset.tab}`);
      target.classList.add("active");
      renderMath(target);
    });
  });

  // 1. Render Guide
  function renderGuide() {
    const container = document.getElementById("guide-content");
    container.innerHTML = (window.GUIDE_TOPICS || [])
      .map(
        (t) => `
      <article class="guide-card">
        <h3>${t.title}</h3>
        <ul>
          ${t.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");
    renderMath(container);
  }

  // 2. Render Practice
  function getUniqueTopics() {
    const map = new Map();
    PREPARED_BANK.forEach((q) => {
      if (!map.has(q.topic)) map.set(q.topic, q.topicLabel);
    });
    return Array.from(map.entries());
  }

  function updatePracticeStats() {
    const entries = Object.values(practiceState);
    const done = entries.length;
    const correct = entries.filter((e) => e.isCorrect).length;
    document.getElementById("stat-done").textContent = done;
    document.getElementById("stat-correct").textContent = `${correct}/${done}`;
    const fill = document.getElementById("practice-progress-fill");
    if (fill && PREPARED_BANK.length > 0) {
      fill.style.width = `${Math.round((done / PREPARED_BANK.length) * 100)}%`;
    }
  }

  function renderTopicFilters() {
    const bar = document.getElementById("topic-filters");
    const topics = [["all", `Tất cả (${PREPARED_BANK.length})`], ...getUniqueTopics()];
    bar.innerHTML = topics
      .map(
        ([slug, label]) => `
      <button class="filter-chip ${activeTopic === slug ? "active" : ""}" data-topic="${slug}">
        ${label}
      </button>`
      )
      .join("");

    bar.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTopic = btn.dataset.topic;
        renderTopicFilters();
        renderPracticeList();
      });
    });
  }

  function renderPracticeList() {
    const list = document.getElementById("practice-list");
    const filtered =
      activeTopic === "all"
        ? PREPARED_BANK
        : PREPARED_BANK.filter((q) => q.topic === activeTopic);

    list.innerHTML = filtered
      .map((q, idx) => {
        const saved = practiceState[q.id];
        const answered = Boolean(saved);
        return `
        <article class="q-card" data-qid="${q.id}">
          <div class="q-meta">
            <span class="q-tag">${q.topicLabel} · ${q.difficulty}</span>
            <span class="q-source">Câu ${idx + 1} · ${q.source}</span>
          </div>
          <div class="q-stem">${q.stem}</div>
          <div class="options-grid">
            ${q.shuffledOptions
              .map((opt, oIdx) => {
                let cls = "opt-btn";
                if (answered) {
                  if (oIdx === q.correctShuffledIdx) cls += " correct";
                  else if (oIdx === saved.chosenIdx) cls += " wrong";
                }
                return `
                <button class="${cls}" data-oidx="${oIdx}" ${answered ? "disabled" : ""}>
                  <span class="opt-letter">${LETTERS[oIdx]}</span>
                  <span>${opt}</span>
                </button>`;
              })
              .join("")}
          </div>
          <div class="q-explanation ${answered ? "" : "hidden"}">
            <strong>Lời giải chi tiết:</strong> ${q.explanation}
          </div>
        </article>`;
      })
      .join("");

    list.querySelectorAll(".opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".q-card");
        const qid = card.dataset.qid;
        const chosenIdx = Number(btn.dataset.oidx);
        const q = PREPARED_BANK.find((x) => x.id === qid);
        practiceState[qid] = {
          chosenIdx,
          isCorrect: chosenIdx === q.correctShuffledIdx
        };
        saveProgress();
        updatePracticeStats();
        renderPracticeList();
      });
    });

    renderMath(list);
  }

  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    practiceState = {};
    saveProgress();
    updatePracticeStats();
    renderPracticeList();
  });

  // 3. Exam Mode: Đề 1 -> Đề 5 + Đề ngẫu nhiên (30 câu / 60 phút)
  function renderExamSelector() {
    const grid = document.getElementById("exam-selector-grid");
    const exams = window.EXAMS_LIST || [];
    grid.innerHTML =
      exams
        .map(
          (ex) => `
      <button class="exam-pick-btn" data-exam-id="${ex.id}">
        <span class="exam-pick-title">${ex.title}</span>
        <span class="exam-pick-sub">${ex.subtitle}</span>
      </button>`
        )
        .join("") +
      `
      <button class="exam-pick-btn random-pick" data-exam-id="random">
        <span class="exam-pick-title">Đề trộn ngẫu nhiên</span>
        <span class="exam-pick-sub">30 câu · 60 phút (từ 104 câu)</span>
      </button>`;

    grid.querySelectorAll(".exam-pick-btn").forEach((btn) => {
      btn.addEventListener("click", () => startExam(btn.dataset.examId));
    });
  }

  function sampleBalancedExam() {
    const byTopic = new Map();
    RAW_BANK.forEach((q) => {
      if (!byTopic.has(q.topic)) byTopic.set(q.topic, []);
      byTopic.get(q.topic).push(q);
    });
    const picked = [];
    const leftovers = [];
    for (const arr of byTopic.values()) {
      const shuf = shuffleArray(arr);
      picked.push(...shuf.slice(0, 5));
      leftovers.push(...shuf.slice(5));
    }
    const need = Math.max(0, 30 - picked.length);
    picked.push(...shuffleArray(leftovers).slice(0, need));
    return shuffleArray(picked).slice(0, 30).map((q) => prepareQuestion(q, false));
  }

  function startExam(examId) {
    if (timerInterval) clearInterval(timerInterval);
    const fixed = (window.EXAMS_LIST || []).find((e) => e.id === examId);
    const examQuestions = fixed
      ? fixed.questionIds.map((id) => prepareQuestion(BY_ID.get(id), true))
      : sampleBalancedExam();

    examSession = {
      examId,
      title: fixed ? fixed.title : "Đề trộn ngẫu nhiên",
      questions: examQuestions,
      answers: {},
      flags: new Set(),
      secondsLeft: 60 * 60,
      submitted: false
    };

    document.getElementById("exam-intro").classList.add("hidden");
    document.getElementById("exam-result").classList.add("hidden");
    document.getElementById("exam-workspace").classList.remove("hidden");

    renderExamQuestions();
    renderExamNav();
    updateTimerDisplay();

    timerInterval = setInterval(() => {
      examSession.secondsLeft -= 1;
      updateTimerDisplay();
      if (examSession.secondsLeft <= 0) {
        submitExam();
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const s = Math.max(0, examSession.secondsLeft);
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    const el = document.getElementById("exam-timer");
    el.textContent = `${mm}:${ss}`;
    el.classList.toggle("danger", s <= 300);
  }

  function renderExamQuestions() {
    const container = document.getElementById("exam-questions-container");
    const totalQ = examSession.questions.length;
    container.innerHTML = examSession.questions
      .map((q, idx) => {
        const chosen = examSession.answers[idx];
        const flagged = examSession.flags.has(idx);
        return `
        <article class="q-card" id="exam-q-${idx}">
          <div class="q-meta">
            <span class="q-tag">${examSession.title} · Câu ${idx + 1}/${totalQ} · ${q.topicLabel}</span>
            <button class="flag-btn ${flagged ? "flagged" : ""}" data-fidx="${idx}">
              ${flagged ? "★ Đã đánh dấu" : "☆ Đánh dấu"}
            </button>
          </div>
          <div class="q-stem">${q.stem}</div>
          <div class="options-grid">
            ${q.shuffledOptions
              .map(
                (opt, oIdx) => `
              <button class="opt-btn ${chosen === oIdx ? "selected" : ""}" data-qidx="${idx}" data-oidx="${oIdx}">
                <span class="opt-letter">${LETTERS[oIdx]}</span>
                <span>${opt}</span>
              </button>`
              )
              .join("")}
          </div>
        </article>`;
      })
      .join("");

    container.querySelectorAll(".opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.dataset.qidx);
        const oIdx = Number(btn.dataset.oidx);
        examSession.answers[qIdx] = oIdx;
        const card = document.getElementById(`exam-q-${qIdx}`);
        card.querySelectorAll(".opt-btn").forEach((b) => {
          b.classList.toggle("selected", Number(b.dataset.oidx) === oIdx);
        });
        renderExamNav();
      });
    });

    container.querySelectorAll(".flag-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.fidx);
        if (examSession.flags.has(idx)) examSession.flags.delete(idx);
        else examSession.flags.add(idx);
        btn.classList.toggle("flagged", examSession.flags.has(idx));
        btn.textContent = examSession.flags.has(idx) ? "★ Đã đánh dấu" : "☆ Đánh dấu";
        renderExamNav();
      });
    });

    renderMath(container);
  }

  function renderExamNav() {
    const grid = document.getElementById("exam-nav-grid");
    const answeredCount = Object.keys(examSession.answers).length;
    document.getElementById("exam-answered-count").textContent = answeredCount;

    grid.innerHTML = examSession.questions
      .map((_, idx) => {
        const isAns = examSession.answers[idx] !== undefined;
        const isFlag = examSession.flags.has(idx);
        return `
        <button class="nav-cell ${isAns ? "answered" : ""} ${isFlag ? "flagged" : ""}" data-jump="${idx}">
          ${idx + 1}
        </button>`;
      })
      .join("");

    grid.querySelectorAll(".nav-cell").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(`exam-q-${btn.dataset.jump}`);
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  function submitExam() {
    if (!examSession || examSession.submitted) return;
    examSession.submitted = true;
    if (timerInterval) clearInterval(timerInterval);

    let correctCount = 0;
    examSession.questions.forEach((q, idx) => {
      if (examSession.answers[idx] === q.correctShuffledIdx) correctCount += 1;
    });
    const totalQ = examSession.questions.length;
    const score = ((correctCount / totalQ) * 10).toFixed(2);

    document.getElementById("exam-workspace").classList.add("hidden");
    const res = document.getElementById("exam-result");
    res.classList.remove("hidden");

    res.innerHTML = `
      <div class="result-banner">
        <div>
          <div class="exam-badge">KẾT QUẢ · ${examSession.title.toUpperCase()}</div>
          <div class="score-big">${score} / 10 điểm</div>
          <p class="muted">Đúng <strong>${correctCount}/${totalQ}</strong> câu</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button id="btn-retake-same" class="btn-primary">Làm lại ${examSession.title}</button>
          <button id="btn-back-exams" class="btn-ghost">Chọn đề khác</button>
        </div>
      </div>
      <div class="question-stack">
        ${examSession.questions
          .map((q, idx) => {
            const chosen = examSession.answers[idx];
            const isRight = chosen === q.correctShuffledIdx;
            return `
            <article class="q-card">
              <div class="q-meta">
                <span class="q-tag">Câu ${idx + 1} · ${q.topicLabel}</span>
                <span class="${isRight ? "text-ok" : "text-err"}">
                  ${isRight ? "✓ Chính xác" : chosen === undefined ? "✗ Bỏ trống" : "✗ Chưa đúng"}
                </span>
              </div>
              <div class="q-stem">${q.stem}</div>
              <div class="options-grid">
                ${q.shuffledOptions
                  .map((opt, oIdx) => {
                    let cls = "opt-btn";
                    if (oIdx === q.correctShuffledIdx) cls += " correct";
                    else if (oIdx === chosen) cls += " wrong";
                    return `
                    <button class="${cls}" disabled>
                      <span class="opt-letter">${LETTERS[oIdx]}</span>
                      <span>${opt}</span>
                    </button>`;
                  })
                  .join("")}
              </div>
              <div class="q-explanation"><strong>Lời giải chi tiết:</strong> ${q.explanation}</div>
            </article>`;
          })
          .join("")}
      </div>`;

    document.getElementById("btn-retake-same").addEventListener("click", () => startExam(examSession.examId));
    document.getElementById("btn-back-exams").addEventListener("click", () => {
      res.classList.add("hidden");
      document.getElementById("exam-intro").classList.remove("hidden");
    });
    renderMath(res);
  }

  document.getElementById("btn-submit-exam").addEventListener("click", submitExam);

  // Theme toggle (Dark / Light)
  const themeBtn = document.getElementById("btn-theme-toggle");
  const savedTheme = localStorage.getItem("math160_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  if (themeBtn) {
    themeBtn.textContent = savedTheme === "light" ? "🌙" : "☀️";
    themeBtn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("math160_theme", next);
      themeBtn.textContent = next === "light" ? "🌙" : "☀️";
    });
  }

  // Initialize
  window.addEventListener("load", () => {
    renderGuide();
    renderTopicFilters();
    updatePracticeStats();
    renderPracticeList();
    renderExamSelector();
  });
})();
