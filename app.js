/* ===== QUIZ DATA ===== */
const questions = [
  {
    id: 1,
    text: "How would you describe your ideal weekend outfit?",
    options: [
      { icon: "👕", label: "Jeans & a comfy tee", hint: "Relaxed and effortless", value: "casual" },
      { icon: "👔", label: "Tailored trousers & a blazer", hint: "Polished and put-together", value: "formal" },
      { icon: "🧥", label: "Statement jacket & bold accessories", hint: "Eye-catching and expressive", value: "trendy" },
      { icon: "🧶", label: "Neutral tones & clean lines", hint: "Simple yet intentional", value: "minimal" },
    ],
  },
  {
    id: 2,
    text: "Which color palette speaks to you the most?",
    options: [
      { icon: "🌿", label: "Earth tones — olive, tan, rust", hint: "Warm and grounded", value: "casual" },
      { icon: "🖤", label: "Monochrome — black, white, grey", hint: "Timeless and sleek", value: "minimal" },
      { icon: "💜", label: "Bold pops — fuchsia, cobalt, emerald", hint: "Vibrant and daring", value: "trendy" },
      { icon: "🤎", label: "Classic neutrals — navy, camel, cream", hint: "Refined and elegant", value: "formal" },
    ],
  },
  {
    id: 3,
    text: "Pick your go-to footwear:",
    options: [
      { icon: "👟", label: "Fresh white sneakers", hint: "Versatile and cool", value: "casual" },
      { icon: "👞", label: "Leather loafers or heels", hint: "Sophisticated and sharp", value: "formal" },
      { icon: "👢", label: "Chunky boots or platforms", hint: "Bold and fashion-forward", value: "trendy" },
      { icon: "🩴", label: "Minimalist sandals or flats", hint: "Understated and comfy", value: "minimal" },
    ],
  },
  {
    id: 4,
    text: "What's your approach to accessories?",
    options: [
      { icon: "⌚", label: "A simple watch and that's it", hint: "Less is more", value: "minimal" },
      { icon: "📿", label: "Layered necklaces & stacked rings", hint: "More is more", value: "trendy" },
      { icon: "👜", label: "A quality leather bag", hint: "Investment pieces", value: "formal" },
      { icon: "🧢", label: "A cool cap or beanie", hint: "Laid-back vibes", value: "casual" },
    ],
  },
  {
    id: 5,
    text: "Which fashion icon inspires you the most?",
    options: [
      { icon: "✨", label: "Zendaya — bold and boundary-pushing", hint: "Fashion risk-taker", value: "trendy" },
      { icon: "🌟", label: "Audrey Hepburn — timeless elegance", hint: "Classic and graceful", value: "formal" },
      { icon: "🌊", label: "Jennifer Aniston — effortless cool", hint: "Casual and approachable", value: "casual" },
      { icon: "🤍", label: "Hailey Bieber — clean and modern", hint: "Minimal and chic", value: "minimal" },
    ],
  },
];

const styleResults = {
  casual: {
    emoji: "🌿",
    title: "Effortless Cool",
    description:
      "You gravitate toward comfort without sacrificing style. Your wardrobe is full of well-fitting basics, lived-in denim, and easy layers. You prove that looking great doesn't have to mean trying hard — your relaxed confidence is your best accessory.",
    traits: ["Relaxed", "Approachable", "Versatile", "Laid-back", "Authentic"],
    palette: ["#8D6E63", "#A1887F", "#D7CCC8", "#EFEBE9", "#5D4037"],
  },
  formal: {
    emoji: "👑",
    title: "Timeless Elegance",
    description:
      "You appreciate the art of dressing well. Structured silhouettes, quality fabrics, and classic pieces define your wardrobe. You believe fashion is a form of respect — for yourself and others — and your polished look always makes a lasting impression.",
    traits: ["Sophisticated", "Refined", "Confident", "Classic", "Polished"],
    palette: ["#1B3A4B", "#C9B99A", "#F5F0E8", "#2C2C2C", "#8B7355"],
  },
  trendy: {
    emoji: "🔥",
    title: "Bold Trendsetter",
    description:
      "Fashion is your playground. You're always ahead of the curve, mixing patterns, experimenting with silhouettes, and turning heads wherever you go. Your style is fearless, expressive, and unapologetically you.",
    traits: ["Daring", "Creative", "Expressive", "Fashion-forward", "Magnetic"],
    palette: ["#D81B60", "#7B1FA2", "#00BCD4", "#FF6F00", "#1A1A1A"],
  },
  minimal: {
    emoji: "🤍",
    title: "Minimal Chic",
    description:
      "Less is always more for you. Your wardrobe is a curated capsule of neutral tones, clean cuts, and thoughtful pieces that work together effortlessly. You find beauty in simplicity and let quality speak louder than quantity.",
    traits: ["Intentional", "Modern", "Curated", "Understated", "Elegant"],
    palette: ["#F5F5F5", "#E0E0E0", "#9E9E9E", "#424242", "#000000"],
  },
};

/* ===== STATE ===== */
let currentQuestion = 0;
const answers = {};

/* ===== DOM REFS ===== */
const $ = (sel) => document.querySelector(sel);
const landing = $("#landing");
const quiz = $("#quiz");
const result = $("#result");
const startBtn = $("#start-btn");
const prevBtn = $("#prev-btn");
const nextBtn = $("#next-btn");
const retakeBtn = $("#retake-btn");
const shareBtn = $("#share-btn");
const progressFill = $("#progress-fill");
const questionCounter = $("#question-counter");
const questionText = $("#question-text");
const optionsGrid = $("#options-grid");

/* ===== SCREEN TRANSITIONS ===== */
function showScreen(target) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  target.classList.add("active");
  target.style.animation = "none";
  // Trigger reflow to restart animation
  void target.offsetHeight;
  target.style.animation = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ===== RENDER QUESTION ===== */
function renderQuestion() {
  const q = questions[currentQuestion];
  const total = questions.length;
  const progress = ((currentQuestion) / total) * 100;

  progressFill.style.width = progress + "%";
  $("#progress-fill").parentElement.setAttribute("aria-valuenow", Math.round(progress));
  questionCounter.textContent = `Question ${currentQuestion + 1} of ${total}`;
  questionText.textContent = q.text;

  optionsGrid.innerHTML = "";
  q.options.forEach((opt, i) => {
    const card = document.createElement("button");
    card.className = "option-card";
    card.setAttribute("role", "radio");
    card.setAttribute("aria-checked", answers[q.id] === opt.value ? "true" : "false");
    card.setAttribute("tabindex", "0");
    card.style.animationDelay = `${i * 0.07}s`;

    if (answers[q.id] === opt.value) {
      card.classList.add("selected");
    }

    card.innerHTML = `
      <span class="option-icon" aria-hidden="true">${opt.icon}</span>
      <div>
        <div class="option-label">${opt.label}</div>
        <div class="option-hint">${opt.hint}</div>
      </div>
    `;

    card.addEventListener("click", () => selectOption(q.id, opt.value));
    optionsGrid.appendChild(card);
  });

  prevBtn.disabled = currentQuestion === 0;
  updateNextButton();
}

/* ===== SELECT OPTION ===== */
function selectOption(questionId, value) {
  answers[questionId] = value;

  optionsGrid.querySelectorAll(".option-card").forEach((card) => {
    card.classList.remove("selected");
    card.setAttribute("aria-checked", "false");
  });

  const cards = optionsGrid.querySelectorAll(".option-card");
  const question = questions.find((q) => q.id === questionId);
  question.options.forEach((opt, i) => {
    if (opt.value === value) {
      cards[i].classList.add("selected");
      cards[i].setAttribute("aria-checked", "true");
    }
  });

  updateNextButton();
}

/* ===== UPDATE NEXT BUTTON ===== */
function updateNextButton() {
  const q = questions[currentQuestion];
  const hasAnswer = answers[q.id] !== undefined;
  nextBtn.disabled = !hasAnswer;

  if (currentQuestion === questions.length - 1) {
    nextBtn.innerHTML = 'See My Style <span class="btn-arrow" aria-hidden="true">✨</span>';
  } else {
    nextBtn.innerHTML = 'Next <span class="btn-arrow" aria-hidden="true">→</span>';
  }
}

/* ===== CALCULATE RESULT ===== */
function calculateResult() {
  const tally = { casual: 0, formal: 0, trendy: 0, minimal: 0 };

  Object.values(answers).forEach((val) => {
    tally[val]++;
  });

  let maxStyle = "casual";
  let maxCount = 0;
  for (const [style, count] of Object.entries(tally)) {
    if (count > maxCount) {
      maxCount = count;
      maxStyle = style;
    }
  }

  return maxStyle;
}

/* ===== RENDER RESULT ===== */
function renderResult() {
  const styleKey = calculateResult();
  const style = styleResults[styleKey];

  $("#result-emoji").textContent = style.emoji;
  $("#result-title").textContent = style.title;
  $("#result-description").textContent = style.description;

  const traitsContainer = $("#result-traits");
  traitsContainer.innerHTML = "";
  style.traits.forEach((trait, i) => {
    const tag = document.createElement("span");
    tag.className = "trait-tag";
    tag.textContent = trait;
    tag.style.animationDelay = `${0.1 + i * 0.08}s`;
    traitsContainer.appendChild(tag);
  });

  const paletteContainer = $("#result-palette");
  paletteContainer.innerHTML = `
    <p class="palette-label">Your Color Palette</p>
    <div class="palette-swatches">
      ${style.palette
        .map(
          (color) =>
            `<div class="swatch" style="background:${color}" title="${color}" aria-label="Color ${color}"></div>`
        )
        .join("")}
    </div>
  `;
}

/* ===== TOAST ===== */
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

/* ===== EVENT LISTENERS ===== */
startBtn.addEventListener("click", () => {
  showScreen(quiz);
  renderQuestion();
});

prevBtn.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    renderResult();
    showScreen(result);
  }
});

retakeBtn.addEventListener("click", () => {
  currentQuestion = 0;
  Object.keys(answers).forEach((key) => delete answers[key]);
  showScreen(landing);
});

shareBtn.addEventListener("click", () => {
  const styleKey = calculateResult();
  const style = styleResults[styleKey];
  const text = `💄 My fashion style is "${style.title}"! Discover yours at Your Style Finder ✨`;

  if (navigator.share) {
    navigator.share({ title: "Your Style Finder", text }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      showToast("Copied to clipboard!");
    });
  } else {
    showToast("Share: " + text);
  }
});

/* Keyboard support for option cards */
optionsGrid.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    if (e.target.classList.contains("option-card")) {
      e.target.click();
    }
  }
});
