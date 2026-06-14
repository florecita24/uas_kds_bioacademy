// ==========================================================================
// STATE MANAGEMENT (PERSISTENT VIA LOCALSTORAGE)
// ==========================================================================
const state = {
  activeView: "dashboard",
  
  // Progress tracking
  flashcardProgress: {}, // Format: { chapterId: [cardIndex, cardIndex, ...] } (contains mastered index array)
  quizProgress: {},      // Format: { chapterId: { completed: true, score: 90, correct: 5 } }
  
  // Active Chapter states
  materiActiveChapter: null,
  flashcardActiveChapter: null,
  flashcardCurrentIndex: 0,
  flashcardFlipped: false,
  
  quizActiveChapter: null,
  quizCurrentIndex: 0,
  quizScore: 0,
  quizAnswers: [], // stores index of answers chosen for current quiz session
  quizCompleted: false
};

// Initial state load from localStorage
function loadState() {
  const savedFlashcards = localStorage.getItem("bio_flashcard_progress");
  const savedQuizzes = localStorage.getItem("bio_quiz_progress");
  
  if (savedFlashcards) {
    state.flashcardProgress = JSON.parse(savedFlashcards);
  } else {
    // Initial structures
    STUDY_DATA.chapters.forEach(ch => {
      state.flashcardProgress[ch.id] = [];
    });
  }
  
  if (savedQuizzes) {
    state.quizProgress = JSON.parse(savedQuizzes);
  } else {
    STUDY_DATA.chapters.forEach(ch => {
      state.quizProgress[ch.id] = { completed: false, score: 0, correct: 0 };
    });
  }
}

function saveFlashcardProgress() {
  localStorage.setItem("bio_flashcard_progress", JSON.stringify(state.flashcardProgress));
  updateDashboardStats();
}

function saveQuizProgress() {
  localStorage.setItem("bio_quiz_progress", JSON.stringify(state.quizProgress));
  updateDashboardStats();
}

// ==========================================================================
// CORE APP ROUTER & VIEWS TABS
// ==========================================================================
function initRouter() {
  const navItems = document.querySelectorAll(".nav-item");
  const views = document.querySelectorAll(".content-view");
  const viewTitle = document.getElementById("current-view-title");
  
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      const targetView = item.getAttribute("data-view");
      
      // Update Navigation styling
      navItems.forEach(nav => nav.classList.remove("active"));
      item.classList.add("active");
      
      // Switch active view
      views.forEach(view => view.classList.remove("active"));
      document.getElementById(`view-${targetView}`).classList.add("active");
      
      // Update header title
      viewTitle.textContent = item.textContent.trim().replace(/[^\w\s\(\)&]/g, ""); // strip emojis
      state.activeView = targetView;
      
      // Specific view loaders
      if (targetView === "dashboard") {
        renderDashboardTopics();
        updateDashboardStats();
      } else if (targetView === "glossary") {
        renderGlossary();
      }
      
      // Close mobile sidebar if open
      document.querySelector(".sidebar").classList.remove("mobile-open");
    });
  });
  
  // Mobile Hamburger Toggle
  const menuBtn = document.getElementById("menu-toggle-btn");
  const sidebar = document.querySelector(".sidebar");
  
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    sidebar.classList.toggle("mobile-open");
  });
  
  document.body.addEventListener("click", () => {
    sidebar.classList.remove("mobile-open");
  });
  sidebar.addEventListener("click", (e) => e.stopPropagation());
}

// ==========================================================================
// DASHBOARD VIEW LOGIC
// ==========================================================================
function updateDashboardStats() {
  // Count mastered flashcards
  let totalMasteredCards = 0;
  Object.values(state.flashcardProgress).forEach(arr => {
    totalMasteredCards += arr.length;
  });
  document.getElementById("stats-mastered-cards").textContent = totalMasteredCards;
  
  // Count completed quizzes
  let totalQuizzesDone = 0;
  let scoreSum = 0;
  Object.values(state.quizProgress).forEach(q => {
    if (q.completed) {
      totalQuizzesDone++;
      scoreSum += q.score;
    }
  });
  document.getElementById("stats-quizzes-done").textContent = totalQuizzesDone;
  
  // Calculate average score
  const avgScore = totalQuizzesDone > 0 ? Math.round(scoreSum / totalQuizzesDone) : 0;
  document.getElementById("stats-avg-score").textContent = avgScore;
}

function renderDashboardTopics() {
  const container = document.getElementById("dashboard-topics-grid");
  container.innerHTML = "";
  
  STUDY_DATA.chapters.forEach(ch => {
    // Calculate progress percentages
    const masteredCount = state.flashcardProgress[ch.id]?.length || 0;
    const flashcardPercent = Math.round((masteredCount / 8) * 100);
    
    const quizStats = state.quizProgress[ch.id];
    const quizScore = quizStats?.completed ? quizStats.score : 0;
    
    // Total Chapter completion = average of flashcard % + quiz %
    const totalPercent = Math.round((flashcardPercent + (quizStats?.completed ? 100 : 0)) / 2);
    
    const card = document.createElement("div");
    card.className = "topic-card";
    card.style.setProperty("--theme-color", ch.colorHex);
    card.style.setProperty("--theme-gradient", ch.gradient);
    
    card.innerHTML = `
      <div class="topic-card-header">
        <div class="topic-icon" style="background: ${ch.gradient}">
          ${ch.icon}
        </div>
        <span class="topic-badge">100% Akurat</span>
      </div>
      <div>
        <h4>${ch.title}</h4>
        <span class="orig-title">${ch.originalTitle}</span>
      </div>
      
      <div class="topic-progress">
        <div class="progress-info">
          <span>Kesiapan Materi</span>
          <span>${totalPercent}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill fill-glow" style="width: ${totalPercent}%; background-color: ${ch.colorHex}"></div>
        </div>
      </div>
      
      <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 1rem;">
        <div>🎴 Hafalan: <b>${masteredCount}/8</b> Kartu dikuasai</div>
        <div>✍️ Nilai Kuis: <b>${quizStats?.completed ? quizScore + '%' : 'Belum Dikerjakan'}</b></div>
      </div>
      
      <div class="topic-card-actions">
        <button class="btn btn-outline learn-btn" data-id="${ch.id}">📖 Rangkuman</button>
        <button class="btn btn-primary test-btn" data-id="${ch.id}">✍️ Kuis</button>
      </div>
    `;
    
    // Add event listeners to actions
    card.querySelector(".learn-btn").addEventListener("click", () => {
      // Go to summary and select this chapter
      document.getElementById("nav-materi").click();
      selectMateriChapter(ch.id);
    });
    
    card.querySelector(".test-btn").addEventListener("click", () => {
      // Go to quiz and select this chapter
      document.getElementById("nav-quiz").click();
      selectQuizChapter(ch.id);
    });
    
    container.appendChild(card);
  });
}

// ==========================================================================
// MATERI VIEW (SUMMARIES) LOGIC
// ==========================================================================
function initMateri() {
  const listContainer = document.getElementById("materi-chapter-list");
  listContainer.innerHTML = "";
  
  STUDY_DATA.chapters.forEach(ch => {
    const btn = document.createElement("button");
    btn.className = "chapter-btn";
    btn.textContent = ch.title;
    btn.style.setProperty("--theme-color", ch.colorHex);
    btn.id = `materi-btn-${ch.id}`;
    
    btn.addEventListener("click", () => {
      selectMateriChapter(ch.id);
    });
    listContainer.appendChild(btn);
  });
}

function selectMateriChapter(chapterId) {
  state.materiActiveChapter = chapterId;
  
  // Highlight active button in sidebar
  document.querySelectorAll("#materi-chapter-list .chapter-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  const activeBtn = document.getElementById(`materi-btn-${chapterId}`);
  if (activeBtn) activeBtn.classList.add("active");
  
  // Load content
  const chapter = STUDY_DATA.chapters.find(ch => ch.id === chapterId);
  if (!chapter) return;
  
  document.getElementById("materi-empty-state").style.display = "none";
  const display = document.getElementById("materi-display");
  display.style.display = "block";
  display.style.setProperty("--theme-color", chapter.colorHex);
  
  document.getElementById("materi-chapter-badge").textContent = `Topik: ${chapter.id.toUpperCase()}`;
  document.getElementById("materi-title").textContent = chapter.title;
  document.getElementById("materi-original-title").textContent = chapter.originalTitle;
  
  const accordionsArea = document.getElementById("materi-accordion-area");
  accordionsArea.innerHTML = "";
  
  chapter.summary.forEach((section, index) => {
    const item = document.createElement("div");
    item.className = "accordion-item";
    if (index === 0) item.classList.add("active"); // open first section by default
    item.style.setProperty("--theme-color", chapter.colorHex);
    
    item.innerHTML = `
      <div class="accordion-header">
        <span>${section.title}</span>
        <span class="accordion-icon">▼</span>
      </div>
      <div class="accordion-body" style="${index === 0 ? 'max-height: 2000px;' : ''}">
        <div class="accordion-content">
          ${section.content}
        </div>
      </div>
    `;
    
    // Accordion Toggle click
    item.querySelector(".accordion-header").addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      
      // Close other accordions
      document.querySelectorAll("#materi-accordion-area .accordion-item").forEach(otherItem => {
        otherItem.classList.remove("active");
        otherItem.querySelector(".accordion-body").style.maxHeight = null;
      });
      
      // Toggle current
      if (!isActive) {
        item.classList.add("active");
        const body = item.querySelector(".accordion-body");
        body.style.maxHeight = body.scrollHeight + 1000 + "px"; // padding room
      }
    });
    
    accordionsArea.appendChild(item);
  });
}

// ==========================================================================
// FLASHCARDS VIEW LOGIC
// ==========================================================================
function initFlashcards() {
  const listContainer = document.getElementById("flashcard-chapter-list");
  listContainer.innerHTML = "";
  
  STUDY_DATA.chapters.forEach(ch => {
    const btn = document.createElement("button");
    btn.className = "chapter-btn";
    btn.textContent = ch.title;
    btn.style.setProperty("--theme-color", ch.colorHex);
    btn.id = `fc-btn-${ch.id}`;
    
    btn.addEventListener("click", () => {
      selectFlashcardChapter(ch.id);
    });
    listContainer.appendChild(btn);
  });
  
  // Card click flip
  const cardContainer = document.getElementById("flashcard-container");
  const card = document.getElementById("flashcard-card");
  
  cardContainer.addEventListener("click", () => {
    state.flashcardFlipped = !state.flashcardFlipped;
    if (state.flashcardFlipped) {
      card.classList.add("flipped");
    } else {
      card.classList.remove("flipped");
    }
  });
  
  // Button Controls
  document.getElementById("btn-card-again").addEventListener("click", (e) => {
    e.stopPropagation();
    nextFlashcard(false);
  });
  
  document.getElementById("btn-card-mastered").addEventListener("click", (e) => {
    e.stopPropagation();
    nextFlashcard(true);
  });
}

function selectFlashcardChapter(chapterId) {
  state.flashcardActiveChapter = chapterId;
  state.flashcardCurrentIndex = 0;
  state.flashcardFlipped = false;
  
  document.getElementById("flashcard-card").classList.remove("flipped");
  
  // Highlight sidebar
  document.querySelectorAll("#flashcard-chapter-list .chapter-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  const activeBtn = document.getElementById(`fc-btn-${chapterId}`);
  if (activeBtn) activeBtn.classList.add("active");
  
  const chapter = STUDY_DATA.chapters.find(ch => ch.id === chapterId);
  if (!chapter) return;
  
  document.getElementById("flashcard-empty-state").style.display = "none";
  const display = document.getElementById("flashcard-display");
  display.style.display = "block";
  
  // Set theme color CSS variables
  display.style.setProperty("--theme-color", chapter.colorHex);
  document.getElementById("deck-name-title").textContent = `Deck: ${chapter.title}`;
  
  updateFlashcardDisplay();
}

function updateFlashcardDisplay() {
  const chapter = STUDY_DATA.chapters.find(ch => ch.id === state.flashcardActiveChapter);
  if (!chapter) return;
  
  const cardData = chapter.flashcards[state.flashcardCurrentIndex];
  
  // Reset flipped orientation before changing content
  const card = document.getElementById("flashcard-card");
  card.classList.remove("flipped");
  state.flashcardFlipped = false;
  
  // Update Texts
  setTimeout(() => {
    document.getElementById("card-front-text").textContent = cardData.term;
    document.getElementById("card-back-text").textContent = cardData.definition;
  }, 150); // slight delay to mask content change during flip reset
  
  // Progress indicators
  const cardNum = state.flashcardCurrentIndex + 1;
  document.getElementById("deck-progress-text").textContent = `Kartu ${cardNum} dari 8`;
  document.getElementById("deck-progress-fill").style.width = `${(cardNum / 8) * 100}%`;
  
  // Mastery stats for active deck
  const masteredArr = state.flashcardProgress[state.flashcardActiveChapter] || [];
  document.getElementById("deck-mastered-count").textContent = masteredArr.length;
}

function nextFlashcard(isMastered) {
  const chapterId = state.flashcardActiveChapter;
  const currIdx = state.flashcardCurrentIndex;
  
  if (isMastered) {
    // Add to mastered list if not already there
    const masteredArr = state.flashcardProgress[chapterId] || [];
    if (!masteredArr.includes(currIdx)) {
      masteredArr.push(currIdx);
      state.flashcardProgress[chapterId] = masteredArr;
      saveFlashcardProgress();
    }
  } else {
    // Remove from mastered list if marked "Again"
    const masteredArr = state.flashcardProgress[chapterId] || [];
    const indexInMastered = masteredArr.indexOf(currIdx);
    if (indexInMastered > -1) {
      masteredArr.splice(indexInMastered, 1);
      state.flashcardProgress[chapterId] = masteredArr;
      saveFlashcardProgress();
    }
  }
  
  // Move index forward loop
  state.flashcardCurrentIndex = (state.flashcardCurrentIndex + 1) % 8;
  updateFlashcardDisplay();
}

// ==========================================================================
// QUIZ VIEW LOGIC
// ==========================================================================
function initQuiz() {
  const listContainer = document.getElementById("quiz-chapter-list");
  listContainer.innerHTML = "";
  
  STUDY_DATA.chapters.forEach(ch => {
    const btn = document.createElement("button");
    btn.className = "chapter-btn";
    btn.textContent = ch.title;
    btn.style.setProperty("--theme-color", ch.colorHex);
    btn.id = `quiz-btn-${ch.id}`;
    
    btn.addEventListener("click", () => {
      selectQuizChapter(ch.id);
    });
    listContainer.appendChild(btn);
  });
  
  // Button Next
  document.getElementById("btn-next-question").addEventListener("click", () => {
    state.quizCurrentIndex++;
    const chapter = STUDY_DATA.chapters.find(ch => ch.id === state.quizActiveChapter);
    if (state.quizCurrentIndex >= chapter.quiz.length) {
      // Completed!
      finishQuiz();
    } else {
      renderQuizQuestion();
    }
  });
  
  // Retry Button
  document.getElementById("btn-quiz-retry").addEventListener("click", () => {
    selectQuizChapter(state.quizActiveChapter);
  });
  
  // Back to summary
  document.getElementById("btn-quiz-back-materi").addEventListener("click", () => {
    document.getElementById("nav-materi").click();
    selectMateriChapter(state.quizActiveChapter);
  });
}

function selectQuizChapter(chapterId) {
  state.quizActiveChapter = chapterId;
  state.quizCurrentIndex = 0;
  state.quizScore = 0;
  state.quizAnswers = [];
  state.quizCompleted = false;
  
  // Reset displays
  document.getElementById("quiz-board").style.display = "block";
  document.getElementById("quiz-scoreboard").style.display = "none";
  document.getElementById("quiz-explanation-panel").style.display = "none";
  
  // Highlight sidebar
  document.querySelectorAll("#quiz-chapter-list .chapter-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  const activeBtn = document.getElementById(`quiz-btn-${chapterId}`);
  if (activeBtn) activeBtn.classList.add("active");
  
  const chapter = STUDY_DATA.chapters.find(ch => ch.id === chapterId);
  if (!chapter) return;
  
  document.getElementById("quiz-empty-state").style.display = "none";
  document.getElementById("quiz-board").style.setProperty("--theme-color", chapter.colorHex);
  document.getElementById("quiz-current-topic").textContent = `Ujian KDS: ${chapter.title}`;
  
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const chapter = STUDY_DATA.chapters.find(ch => ch.id === state.quizActiveChapter);
  if (!chapter) return;
  
  const questionData = chapter.quiz[state.quizCurrentIndex];
  
  // Update header text
  const totalQ = chapter.quiz.length;
  const qNum = state.quizCurrentIndex + 1;
  document.getElementById("quiz-question-counter").textContent = `Soal ${qNum} dari ${totalQ}`;
  document.getElementById("quiz-progress-fill").style.width = `${(qNum / totalQ) * 100}%`;
  
  // Question text
  document.getElementById("quiz-question-text").textContent = questionData.question;
  
  // Options render
  const optionsArea = document.getElementById("quiz-options-area");
  optionsArea.innerHTML = "";
  
  document.getElementById("quiz-explanation-panel").style.display = "none";
  
  const letters = ["A", "B", "C", "D"];
  questionData.options.forEach((optText, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerHTML = `
      <span class="option-letter">${letters[index]}</span>
      <span class="option-text">${optText}</span>
    `;
    
    btn.addEventListener("click", () => {
      handleAnswerSelection(index, btn);
    });
    optionsArea.appendChild(btn);
  });
}

function handleAnswerSelection(chosenIndex, clickedBtn) {
  const chapter = STUDY_DATA.chapters.find(ch => ch.id === state.quizActiveChapter);
  const questionData = chapter.quiz[state.quizCurrentIndex];
  const correctIndex = questionData.answer;
  
  // Disable all options
  const optionButtons = document.querySelectorAll("#quiz-options-area .option-btn");
  optionButtons.forEach(btn => {
    btn.classList.add("disabled");
  });
  
  // Record answer
  state.quizAnswers.push(chosenIndex);
  
  const isCorrect = (chosenIndex === correctIndex);
  
  // Visual feedbacks
  if (isCorrect) {
    clickedBtn.classList.add("correct");
    state.quizScore += (100 / chapter.quiz.length);
    showExplanation(true, questionData.explanation);
  } else {
    clickedBtn.classList.add("incorrect");
    // highlight correct button
    optionButtons[correctIndex].classList.add("correct");
    showExplanation(false, questionData.explanation);
  }
}

function showExplanation(isCorrect, text) {
  const panel = document.getElementById("quiz-explanation-panel");
  const status = document.getElementById("quiz-explanation-status");
  const desc = document.getElementById("quiz-explanation-text");
  
  panel.style.display = "block";
  if (isCorrect) {
    status.className = "explanation-status correct-text";
    status.textContent = "✔ JAWABAN BENAR!";
  } else {
    status.className = "explanation-status incorrect-text";
    status.textContent = "❌ JAWABAN KURANG TEPAT";
  }
  
  desc.textContent = text;
}

function finishQuiz() {
  document.getElementById("quiz-board").style.display = "none";
  document.getElementById("quiz-scoreboard").style.display = "flex";
  
  const chapter = STUDY_DATA.chapters.find(ch => ch.id === state.quizActiveChapter);
  const finalScore = Math.round(state.quizScore);
  const correctCount = state.quizAnswers.filter((ans, idx) => ans === chapter.quiz[idx].answer).length;
  
  // Update scoreboard DOM
  document.getElementById("quiz-results-topic").textContent = chapter.title;
  document.getElementById("quiz-score-val").textContent = finalScore;
  document.getElementById("quiz-correct-count").textContent = correctCount;
  document.getElementById("quiz-incorrect-count").textContent = chapter.quiz.length - correctCount;
  document.getElementById("quiz-accuracy-val").textContent = `${Math.round((correctCount / chapter.quiz.length) * 100)}%`;
  
  // Set badges based on score
  const badgeWrap = document.getElementById("quiz-badge-wrap");
  const badgeTitle = document.getElementById("quiz-badge-title");
  
  if (finalScore >= 100) {
    badgeTitle.textContent = "Sempurna: Ahli " + chapter.title.split(" ")[0];
    badgeWrap.style.backgroundColor = "rgba(234, 179, 8, 0.1)";
    badgeWrap.style.borderColor = "rgba(234, 179, 8, 0.3)";
    badgeWrap.style.color = "hsl(45, 100%, 50%)";
  } else if (finalScore >= 80) {
    badgeTitle.textContent = "Master: " + chapter.title.split(" ")[0];
    badgeWrap.style.backgroundColor = "rgba(168, 85, 247, 0.1)";
    badgeWrap.style.borderColor = "rgba(168, 85, 247, 0.3)";
    badgeWrap.style.color = "var(--theme-purple)";
  } else {
    badgeTitle.textContent = "Pembelajar: " + chapter.title.split(" ")[0];
    badgeWrap.style.backgroundColor = "rgba(96, 165, 250, 0.1)";
    badgeWrap.style.borderColor = "rgba(96, 165, 250, 0.3)";
    badgeWrap.style.color = "var(--accent-blue)";
  }
  
  // Record progress in state and persistent storage
  state.quizProgress[state.quizActiveChapter] = {
    completed: true,
    score: finalScore,
    correct: correctCount
  };
  saveQuizProgress();
}

// ==========================================================================
// INTERACTIVE PROCESS SIMULATION LOGIC
// ==========================================================================
function initSimulations() {
  const tabs = document.querySelectorAll(".sim-tab");
  const simViews = document.querySelectorAll(".sim-view");
  
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const targetSim = tab.getAttribute("data-sim");
      simViews.forEach(v => v.classList.remove("active"));
      document.getElementById(`sim-${targetSim}-view`).classList.add("active");
    });
  });
  
  // --- ATP CALCULATOR ATTACHMENTS ---
  const glucoseInput = document.getElementById("input-glucose");
  const pathwayInput = document.getElementById("input-pathway");
  const efficiencyInput = document.getElementById("input-etc-efficiency");
  
  const calculateATP = () => {
    const glucose = parseInt(glucoseInput.value) || 1;
    const pathway = pathwayInput.value;
    const efficiency = efficiencyInput.value;
    
    let glycolysisATP = glucose * 2;
    let glycolysisNADH = glucose * 2;
    
    let krebsATP = 0;
    let krebsNADH = 0;
    let krebsFADH = 0;
    
    let opATP = 0;
    let finalATP = 0;
    let heatLostPercent = 66; // standard aerobic
    
    if (pathway === "aerobic") {
      document.getElementById("stage-pyruvate-box").style.display = "flex";
      document.getElementById("stage-op-box").style.display = "flex";
      
      krebsATP = glucose * 2;
      krebsNADH = glucose * 8; // 2 from pyruvate oxidation, 6 from citric acid cycle
      krebsFADH = glucose * 2;
      
      const totalNADH = glycolysisNADH + krebsNADH;
      const totalFADH = krebsFADH;
      
      if (efficiency === "max") {
        opATP = Math.round((totalNADH * 2.5) + (totalFADH * 1.5));
        finalATP = glycolysisATP + krebsATP + opATP; // 2 + 2 + 28 = 32
        heatLostPercent = 66; // 34% efficient
      } else {
        opATP = Math.round((totalNADH * 2.3) + (totalFADH * 1.3));
        finalATP = glycolysisATP + krebsATP + opATP; // 2 + 2 + 26 = 30
        heatLostPercent = 68; // 32% efficient
      }
    } else {
      // Fermentations: Pyruvate oxidation, Krebs, and OP are completely bypassed (0 output)
      document.getElementById("stage-pyruvate-box").style.display = "none";
      document.getElementById("stage-op-box").style.display = "none";
      
      finalATP = glycolysisATP; // Net 2 ATP from Glycolysis
      heatLostPercent = 98; // only ~2% efficiency without mitochondria
    }
    
    // Update labels
    document.getElementById("atp-glycolysis").textContent = glycolysisATP;
    document.getElementById("nadh-glycolysis").textContent = glycolysisNADH;
    
    document.getElementById("atp-krebs").textContent = krebsATP;
    document.getElementById("nadh-krebs").textContent = krebsNADH;
    document.getElementById("fadh-krebs").textContent = krebsFADH;
    
    document.getElementById("atp-op").textContent = opATP;
    document.getElementById("atp-final-total").textContent = finalATP;
    document.getElementById("heat-lost-percent").textContent = heatLostPercent;
  };
  
  glucoseInput.addEventListener("input", calculateATP);
  pathwayInput.addEventListener("change", calculateATP);
  efficiencyInput.addEventListener("change", calculateATP);
  
  // --- TROPHIC PYRAMID ATTACHMENTS ---
  const initialEnergyInput = document.getElementById("input-energy-joules");
  const efficiencySlider = document.getElementById("input-trophic-eff");
  const efficiencyLbl = document.getElementById("trophic-eff-lbl");
  
  const calculatePyramid = () => {
    const energy = parseFloat(initialEnergyInput.value) || 10000;
    const efficiency = parseFloat(efficiencySlider.value) / 100;
    
    efficiencyLbl.textContent = Math.round(efficiency * 100);
    
    const t1 = energy;
    const t2 = t1 * efficiency;
    const t3 = t2 * efficiency;
    const t4 = t3 * efficiency;
    
    const loss = t1 - t4;
    
    document.getElementById("pyramid-val-t1").textContent = Math.round(t1).toLocaleString("id-ID");
    document.getElementById("pyramid-val-t2").textContent = Math.round(t2).toLocaleString("id-ID");
    document.getElementById("pyramid-val-t3").textContent = Math.round(t3).toLocaleString("id-ID");
    document.getElementById("pyramid-val-t4").textContent = Math.round(t4).toLocaleString("id-ID");
    document.getElementById("pyramid-loss-val").textContent = Math.round(loss).toLocaleString("id-ID");
  };
  
  initialEnergyInput.addEventListener("input", calculatePyramid);
  efficiencySlider.addEventListener("input", calculatePyramid);
  
  // Initial runs
  calculateATP();
  calculatePyramid();
}

// ==========================================================================
// GLOSSARY VIEW (KAMUS) LOGIC
// ==========================================================================
function renderGlossary() {
  const container = document.getElementById("glossary-results-container");
  const searchInput = document.getElementById("glossary-search-input");
  const filterButtons = document.querySelectorAll(".glossary-filters .filter-btn");
  
  let currentFilter = "all";
  let searchVal = "";
  
  const drawCards = () => {
    container.innerHTML = "";
    
    // Filter data
    const filteredTerms = STUDY_DATA.glossary.filter(item => {
      const matchFilter = (currentFilter === "all" || item.chapterId === currentFilter);
      const matchSearch = item.term.toLowerCase().includes(searchVal.toLowerCase()) || 
                          item.definition.toLowerCase().includes(searchVal.toLowerCase());
      return matchFilter && matchSearch;
    });
    
    if (filteredTerms.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
          No glossary items found matching query.
        </div>
      `;
      return;
    }
    
    // Sort alphabetically
    filteredTerms.sort((a, b) => a.term.localeCompare(b.term));
    
    filteredTerms.forEach(item => {
      const chapter = STUDY_DATA.chapters.find(ch => ch.id === item.chapterId);
      const card = document.createElement("div");
      card.className = "glossary-card";
      card.style.setProperty("--theme-color", chapter?.colorHex || "var(--accent-blue)");
      
      card.innerHTML = `
        <div class="glossary-card-header">
          <h4>${item.term}</h4>
          <span class="glossary-badge" style="background-color: ${chapter?.colorHex || 'var(--accent-blue)'}">
            ${chapter?.title.split(" ")[0] || 'Umum'}
          </span>
        </div>
        <p>${item.definition}</p>
      `;
      container.appendChild(card);
    });
  };
  
  // Search listener
  searchInput.addEventListener("input", () => {
    searchVal = searchInput.value;
    drawCards();
  });
  
  // Filter listeners
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      currentFilter = btn.getAttribute("data-filter");
      drawCards();
    });
  });
  
  // Initial draw
  drawCards();
}

// ==========================================================================
// INITIALIZATION ON PAGE LOAD
// ==========================================================================
window.addEventListener("DOMContentLoaded", () => {
  loadState();
  initRouter();
  
  // Initialize panels
  renderDashboardTopics();
  updateDashboardStats();
  initMateri();
  initFlashcards();
  initQuiz();
  initSimulations();
});
