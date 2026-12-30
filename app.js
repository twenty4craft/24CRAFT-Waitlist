/* ============================================================
   24CRAFT — Waitlist & 8-Step R&D Survey
   Configure GOOGLE_SCRIPT_URL after deploying google-apps-script/Code.gs
   ============================================================ */

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxoLgU4tKmsCGBUvUl8gtQj_L5KpcizCExKbMxgZKdgi-bXb46hsUSNOMo2-Mz3DQp1ZA/exec";
const INSTAGRAM_URL = "https://www.instagram.com/24_craft/";
const YOUTUBE_URL = "https://www.youtube.com/@twenty4CRAFT";
const INSTAGRAM_HANDLE = "@24_craft";
const YOUTUBE_HANDLE = "@twenty4CRAFT";
const FETCH_TIMEOUT_MS = 14000;

const DRAFT_STORAGE_KEY = "24craft_waitlist_draft_v1";
const PASS_STORAGE_KEY = "24craft_waitlist_pass_v1";
const SOURCE_STORAGE_KEY = "24craft_waitlist_src_v1";

// All 24 crafts of cinema + dynamic pass hooks + accent dot colors (≤5% accent use)
const CRAFTS = [
  { id: "direction", label: "Direction", code: "DIR", role: "Director", hook: (n) => `Director ${n}, your next frame is waiting.`, dot: "#2541E5" },
  { id: "writing", label: "Writing / Screenplay", code: "WRT", role: "Writer", hook: (n) => `Writer ${n}, your pages belong on screen.`, dot: "#FACC15" },
  { id: "cinematography", label: "Cinematography (DOP)", code: "DOP", role: "DOP", hook: (n) => `DOP ${n}, the light is yours to shape.`, dot: "#22D3EE" },
  { id: "editing", label: "Editing", code: "EDT", role: "Editor", hook: (n) => `Editor ${n}, the cut starts here.`, dot: "#E62E2D" },
  { id: "sound_design", label: "Sound Design & Mixing", code: "SND", role: "Sound Designer", hook: (n) => `Sound Designer ${n}, every silence tells half the story.`, dot: "#22D3EE" },
  { id: "music", label: "Music / Composition", code: "MUS", role: "Composer", hook: (n) => `Composer ${n}, every scene needs its pulse.`, dot: "#FACC15" },
  { id: "production", label: "Production / Line Producer", code: "PRD", role: "Producer", hook: (n) => `Producer ${n}, the right crew beats a big budget.`, dot: "#E62E2D" },
  { id: "acting", label: "Acting / Performance", code: "ACT", role: "Actor", hook: (n) => `Actor ${n}, better scripts are worth showing up for.`, dot: "#2541E5" },
  { id: "art_direction", label: "Art Direction / Prod. Design", code: "ART", role: "Art Director", hook: (n) => `Art Director ${n}, every world starts with your blueprint.`, dot: "#FACC15" },
  { id: "costume", label: "Costume Design", code: "CST", role: "Costume Designer", hook: (n) => `Costume Designer ${n}, character starts with what they wear.`, dot: "#22D3EE" },
  { id: "makeup", label: "Makeup & Hair", code: "MKP", role: "Makeup Artist", hook: (n) => `Makeup Artist ${n}, the transformation starts at call time.`, dot: "#E62E2D" },
  { id: "vfx", label: "VFX & CGI", code: "VFX", role: "VFX Artist", hook: (n) => `VFX Artist ${n}, no budget should cap the world in your head.`, dot: "#2541E5" },
  { id: "color", label: "Color Grading (DI)", code: "CLR", role: "Colorist", hook: (n) => `Colorist ${n}, your grade sets how people remember the film.`, dot: "#FACC15" },
  { id: "stunts", label: "Stunts / Action", code: "STN", role: "Stunt Designer", hook: (n) => `Stunt Designer ${n}, every hit needs a crew you trust.`, dot: "#E62E2D" },
  { id: "choreography", label: "Choreography / Dance", code: "CHR", role: "Choreographer", hook: (n) => `Choreographer ${n}, the frame moves when you say go.`, dot: "#22D3EE" },
  { id: "lighting", label: "Lighting / Gaffer", code: "GAF", role: "Gaffer", hook: (n) => `Gaffer ${n}, no night shoot holds together without you.`, dot: "#FACC15" },
  { id: "camera_dept", label: "Camera Dept / AC & Focus", code: "CAM", role: "Camera Crew", hook: (n) => `Camera Crew ${n}, sharp focus keeps the whole set steady.`, dot: "#2541E5" },
  { id: "casting", label: "Casting", code: "CAS", role: "Casting Director", hook: (n) => `Casting Director ${n}, the right face changes the scene.`, dot: "#22D3EE" },
  { id: "stills", label: "Stills & Publicity", code: "STL", role: "Still Photographer", hook: (n) => `Still Photographer ${n}, the frame between takes holds the truth.`, dot: "#FACC15" },
  { id: "props", label: "Set Decor & Props", code: "PRP", role: "Prop Master", hook: (n) => `Prop Master ${n}, the small details make the world real.`, dot: "#E62E2D" },
  { id: "sync_sound", label: "Sync Sound / Boom", code: "SYN", role: "Sound Recordist", hook: (n) => `Sound Recordist ${n}, fix it on set — not in post.`, dot: "#22D3EE" },
  { id: "script_sup", label: "Script Supervision", code: "SCR", role: "Script Supervisor", hook: (n) => `Script Supervisor ${n}, you hold the film together take by take.`, dot: "#2541E5" },
  { id: "locations", label: "Locations & Logistics", code: "LOC", role: "Locations Crew", hook: (n) => `Locations Crew ${n}, every great scene starts with a real door opening.`, dot: "#FACC15" },
  { id: "titles", label: "Title Design & Graphics", code: "GFX", role: "Title Designer", hook: (n) => `Title Designer ${n}, the first impression plays in the dark.`, dot: "#E62E2D" },
];

const SITUATION_OPTIONS = [
  { value: "Studying film or college", sub: "Balancing classes, exams, and short films on the side." },
  { value: "Working a day job", sub: "Shooting nights and weekends to keep the craft alive." },
  { value: "Freelancing between gigs", sub: "Taking client work while trying to make my own films." },
  { value: "Full-time in the industry", sub: "Already on sets — still looking for sharper indie crews." },
  { value: "Starting from scratch", sub: "No credits or industry contacts yet. Just ready to learn by doing." },
  { value: "Running a small crew / collective", sub: "Already making shorts with a tight circle, need more crafts." },
];

const BLOCKER_OPTIONS = [
  { value: "Bills & steady income", sub: "Rent doesn't pause for a festival run." },
  { value: "No industry connections", sub: "Hard to get a foot in without knowing someone inside." },
  { value: "Can't find reliable crew", sub: "People hype the idea, then flake close to shoot day." },
  { value: "Tight budget / no gear", sub: "Hard to cover lights, rentals, travel, or food for a team." },
  { value: "Family or college pressure", sub: "Navigating expectations while building proof of work." },
  { value: "I'm already full-time", sub: "Using this to build passion projects with the right people." },
  { value: "Something else", sub: "Tell us what actually holds your projects back.", isOther: true },
];

const AVAILABILITY_OPTIONS = [
  "Full-time (available anytime)",
  "Weekends (Sat–Sun)",
  "Late nights (after 8 PM)",
  "Early mornings (before work/class)",
  "Weekday evenings",
  "College breaks / vacations",
  "Short notice shoot days",
  "Planned multi-day blocks",
  "Remote prep only (writing, edit, VFX, sound)",
];

const STRUGGLE_OPTIONS = [
  { value: "Finding crew who actually show up", sub: "One no-show can burn an entire weekend shoot." },
  { value: "Finding people who share my taste", sub: "Especially sci-fi, fantasy, genre, or unconventional indie ideas." },
  { value: "Zero replies to cold DMs", sub: "Tired of chasing gatekeepers and dead WhatsApp groups." },
  { value: "Honest work without getting exploited", sub: "Clear credits, fair expectations, no surprise scope creep." },
  { value: "Moving from script to shoot day", sub: "Stuck in endless prep because the team never locks in." },
  { value: "Making tight/zero budgets work", sub: "Pooling gear, time, and favors with people who actually care." },
];

const PRIVACY_OPTIONS = [
  { value: "Locked until both accept", sub: "Hide phone, email, and socials until both creators say yes." },
  { value: "Craft & city public, contact locked", sub: "Show reel, city, and role first; unlock chat on mutual accept." },
  { value: "Alias / handle only at first", sub: "Start under a pseudonym until real trust is built." },
  { value: "Open contact — keep it fast", sub: "I prefer fewer steps when a shoot call goes out." },
];

const TOTAL_STEPS = 8;

// ==================== APP STATE ====================
const state = {
  step: 1,
  direction: "forward",
  source: "direct",
  submitting: false,
  answers: createEmptyAnswers(),
  lastPass: null,
};

function createEmptyAnswers() {
  return {
    crafts: [], // array of craft IDs + optional "other"
    craftOther: "",
    situation: "",
    blocker: "",
    blockerOther: "",
    availability: [],
    struggle: "",
    privacy: "",
    featureWish: "",
    name: "",
    instagram: "",
    city: "",
    email: "",
  };
}

// ==================== DOM REFS ====================
const introOverlay = document.getElementById("intro-overlay");
const introLogoImg = document.getElementById("intro-logo-img");
const viewHero = document.getElementById("view-hero");
const viewSurvey = document.getElementById("view-survey");
const viewSuccess = document.getElementById("view-success");

const heroLogoImg = document.getElementById("hero-logo-img");
const heroLogoFallback = document.getElementById("hero-logo-fallback");
const heroSourceTag = document.getElementById("hero-source-tag");
const heroResumeWrap = document.getElementById("hero-resume-wrap");

const stepNumEl = document.getElementById("step-num");
const progressBarWrap = document.getElementById("progress-bar-wrap");
const progressFill = document.getElementById("progress-fill");
const stepContainer = document.getElementById("step-container");
const formError = document.getElementById("form-error");

const btnBack = document.getElementById("btn-back");
const btnNext = document.getElementById("btn-next");
const btnNextLabel = document.getElementById("btn-next-label");
const btnNextIcon = document.getElementById("btn-next-icon");
const btnSpinner = document.getElementById("btn-spinner");

const previewModeBanner = document.getElementById("preview-mode-banner");
const envelopeScene = document.getElementById("envelope-scene");
const cardLogoImg = document.getElementById("card-logo-img");
const passHookEl = document.getElementById("pass-hook");
const passMetaLineEl = document.getElementById("pass-meta-line");
const envelopePassStampEl = document.getElementById("envelope-pass-stamp");
const btnReplayReveal = document.getElementById("btn-replay-reveal");

const linkInstagram = document.getElementById("link-instagram");
const linkYoutube = document.getElementById("link-youtube");
const handleInstagram = document.getElementById("handle-instagram");
const handleYoutube = document.getElementById("handle-youtube");

const btnDownloadPass = document.getElementById("btn-download-pass");
const btnDownloadLabel = document.getElementById("btn-download-label");
const btnCopyInvite = document.getElementById("btn-copy-invite");
const btnCopyLabel = document.getElementById("btn-copy-label");
const copyFeedback = document.getElementById("copy-feedback");

// ==================== INIT ====================
function init() {
  initIntroOverlay();

  // Ensure direct <a> tags & inline pass handles reflect top-level config constants
  linkInstagram.href = INSTAGRAM_URL;
  linkYoutube.href = YOUTUBE_URL;
  handleInstagram.textContent = INSTAGRAM_HANDLE;
  handleYoutube.textContent = YOUTUBE_HANDLE;
  const passHandlesInline = document.querySelector(".pass-handles-inline");
  if (passHandlesInline) {
    passHandlesInline.textContent = `${INSTAGRAM_HANDLE} · ${YOUTUBE_HANDLE}`;
  }

  // Logo fallback guard for hero + header + card logos
  heroLogoImg.addEventListener("error", () => {
    heroLogoImg.hidden = true;
    heroLogoFallback.hidden = false;
  });
  if (heroLogoImg.complete && heroLogoImg.naturalWidth === 0) {
    heroLogoImg.hidden = true;
    heroLogoFallback.hidden = false;
  }

  document.querySelectorAll(".logo-header-img, .logo-card-img").forEach((img) => {
    const applyFallback = () => {
      const parent = img.parentElement;
      if (!parent || parent.querySelector(".logo-fallback-text")) return;
      img.hidden = true;
      parent.appendChild(el("span", "logo-fallback-text", "24CRAFT"));
    };
    img.addEventListener("error", applyFallback);
    if (img.complete && img.naturalWidth === 0) applyFallback();
  });

  if (btnReplayReveal) {
    btnReplayReveal.addEventListener("click", triggerEnvelopeReveal);
  }

  // Read & persist ?src= attribution
  state.source = resolveSource();
  if (state.source && state.source !== "direct") {
    heroSourceTag.textContent = `SRC // ${state.source.toUpperCase()}`;
    heroSourceTag.classList.remove("hidden");
  }

  // Restore saved draft if user dropped off mid-survey
  const savedDraft = loadJSON(DRAFT_STORAGE_KEY);
  if (savedDraft && savedDraft.answers && hasMeaningfulProgress(savedDraft.answers)) {
    state.answers = { ...createEmptyAnswers(), ...savedDraft.answers };
    state.step = clamp(Number(savedDraft.step) || 1, 1, TOTAL_STEPS);
    heroResumeWrap.classList.remove("hidden");
  }

  // Wire navigation events
  document.getElementById("btn-start").addEventListener("click", () => {
    openSurvey(state.step > 1 && hasMeaningfulProgress(state.answers) ? state.step : 1);
  });
  document.getElementById("btn-resume").addEventListener("click", () => openSurvey(state.step));
  document.getElementById("btn-reset-draft").addEventListener("click", () => {
    state.answers = createEmptyAnswers();
    state.step = 1;
    clearDraft();
    heroResumeWrap.classList.add("hidden");
    openSurvey(1);
  });
  document.getElementById("btn-home").addEventListener("click", () => showView("hero"));

  btnBack.addEventListener("click", handleBack);
  btnNext.addEventListener("click", handleNext);

  document.getElementById("survey-form").addEventListener("submit", (e) => {
    e.preventDefault();
    handleNext();
  });

  btnDownloadPass.addEventListener("click", handleDownloadPass);
  btnCopyInvite.addEventListener("click", handleCopyInvite);

  document.getElementById("btn-new-entry").addEventListener("click", () => {
    clearError();
    openSurvey(1);
  });
}

// Minimal ~2.2s opening logo intro (runs once, tap/key to skip, never blocks page)
function initIntroOverlay() {
  if (!introOverlay) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    introOverlay.remove();
    return;
  }

  let dismissed = false;
  let exitTimer = null;
  let removeTimer = null;

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    if (exitTimer) clearTimeout(exitTimer);
    document.removeEventListener("keydown", onKeySkip);
    introOverlay.classList.add("is-exiting");
    removeTimer = setTimeout(() => {
      if (introOverlay.parentNode) introOverlay.remove();
    }, 450);
  };

  const onKeySkip = (e) => {
    if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
      dismiss();
    }
  };

  // Fallback text if transparent logo fails to load during intro
  if (introLogoImg) {
    introLogoImg.addEventListener("error", () => {
      const parent = introLogoImg.parentElement;
      if (!parent || parent.querySelector(".logo-fallback-text")) return;
      introLogoImg.hidden = true;
      parent.prepend(el("span", "logo-fallback-text", "24CRAFT"));
    });
  }

  introOverlay.addEventListener("click", dismiss);
  document.addEventListener("keydown", onKeySkip);

  // Guaranteed smooth exit at 1800ms -> fully faded by ~2200ms even if image is slow
  exitTimer = setTimeout(dismiss, 1800);
}

function resolveSource() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("src");
  if (raw) {
    const cleaned = raw.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 32);
    if (cleaned) {
      try {
        sessionStorage.setItem(SOURCE_STORAGE_KEY, cleaned);
      } catch (_) {}
      return cleaned;
    }
  }
  try {
    return sessionStorage.getItem(SOURCE_STORAGE_KEY) || "direct";
  } catch (_) {
    return "direct";
  }
}

function hasMeaningfulProgress(ans) {
  return Boolean(
    (ans.crafts && ans.crafts.length > 0) ||
      ans.situation ||
      ans.blocker ||
      (ans.availability && ans.availability.length > 0) ||
      ans.struggle ||
      ans.privacy ||
      ans.featureWish ||
      ans.name ||
      ans.email
  );
}

// ==================== VIEW ROUTING ====================
function showView(name) {
  viewHero.hidden = name !== "hero";
  viewSurvey.hidden = name !== "survey";
  viewSuccess.hidden = name !== "success";

  viewHero.classList.toggle("is-active", name === "hero");
  viewSurvey.classList.toggle("is-active", name === "survey");
  viewSuccess.classList.toggle("is-active", name === "success");

  if (name === "hero") {
    const draft = loadJSON(DRAFT_STORAGE_KEY);
    heroResumeWrap.classList.toggle("hidden", !(draft && draft.answers && hasMeaningfulProgress(draft.answers)));
  }

  if (name === "success") {
    triggerEnvelopeReveal();
  }

  window.scrollTo({ top: 0, behavior: "auto" });
}

let revealTimers = [];
function clearRevealTimers() {
  revealTimers.forEach((id) => clearTimeout(id));
  revealTimers = [];
}

function triggerEnvelopeReveal() {
  if (!envelopeScene) return;
  clearRevealTimers();

  // Reset to tucked closed state
  envelopeScene.classList.remove("is-settling", "is-opening", "is-blooming", "is-revealed");
  void envelopeScene.offsetWidth;

  // 1. Envelope settles in smoothly (0–350ms)
  revealTimers.push(
    setTimeout(() => envelopeScene.classList.add("is-settling"), 20),
    // 2. Top flap opens upward with gentle 3D tilt (350–700ms)
    setTimeout(() => envelopeScene.classList.add("is-opening"), 340),
    // 3. Inner spectrum glow blooms softly from inside pocket (500–900ms)
    setTimeout(() => envelopeScene.classList.add("is-blooming"), 500),
    // 4. Invite card glides smoothly out of pocket into focus (650–1200ms)
    setTimeout(() => envelopeScene.classList.add("is-revealed"), 640)
  );
}

function openSurvey(stepNumber) {
  state.step = clamp(stepNumber, 1, TOTAL_STEPS);
  state.direction = "forward";
  clearError();
  showView("survey");
  renderStep();
}

// ==================== SURVEY RENDERING ====================
function renderStep() {
  clearError();

  const step = state.step;
  const padded = String(step).padStart(2, "0");
  stepNumEl.textContent = padded;
  progressBarWrap.setAttribute("aria-valuenow", String(step));
  progressFill.style.width = `${(step / TOTAL_STEPS) * 100}%`;

  // Update action bar copy
  btnBack.querySelector("span").textContent = step === 1 ? "Home" : "Back";
  if (step === TOTAL_STEPS) {
    btnNextLabel.textContent = state.submitting ? "Locking Your Pass..." : "Claim Founding Member Pass";
  } else if (step === 7) {
    btnNextLabel.textContent = state.answers.featureWish.trim() ? "Next" : "Skip / Next";
  } else {
    btnNextLabel.textContent = "Next";
  }

  const wrap = document.createElement("div");
  wrap.className = `step-anim${state.direction === "back" ? " step-anim--back" : ""}`;

  switch (step) {
    case 1:
      renderStepCrafts(wrap);
      break;
    case 2:
      renderSingleSelectStep(wrap, {
        eyebrow: "WHERE YOU ARE",
        title: "What's your current situation?",
        desc: "Helps us shape 24Craft around how real creators actually live and shoot — not idealized full-time studio calendars.",
        options: SITUATION_OPTIONS,
        selected: state.answers.situation,
        onSelect: (val) => {
          state.answers.situation = val;
          saveDraft();
          renderStep();
        },
      });
      break;
    case 3:
      renderStepBlocker(wrap);
      break;
    case 4:
      renderStepAvailability(wrap);
      break;
    case 5:
      renderSingleSelectStep(wrap, {
        eyebrow: "REAL PAIN POINTS",
        title: "What's the biggest struggle on your projects?",
        desc: "Pick the one that kills momentum most often.",
        options: STRUGGLE_OPTIONS,
        selected: state.answers.struggle,
        onSelect: (val) => {
          state.answers.struggle = val;
          saveDraft();
          renderStep();
        },
      });
      break;
    case 6:
      renderSingleSelectStep(wrap, {
        eyebrow: "PRIVACY CHECK",
        title: "How should contact details unlock on 24Craft?",
        desc: "No one likes waking up to random spam after posting a project. Tell us where the line should be.",
        options: PRIVACY_OPTIONS,
        selected: state.answers.privacy,
        onSelect: (val) => {
          state.answers.privacy = val;
          saveDraft();
          renderStep();
        },
      });
      break;
    case 7:
      renderStepWish(wrap);
      break;
    case 8:
      renderStepContact(wrap);
      break;
  }

  stepContainer.innerHTML = "";
  stepContainer.appendChild(wrap);
  saveDraft();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function renderStepCrafts(wrap) {
  const count = state.answers.crafts.length;

  const eyebrow = el("div", "step-eyebrow");
  eyebrow.appendChild(el("span", "", "YOUR CRAFT(S)"));
  const counter = el("span", "step-count-pill", count > 0 ? `${count} SELECTED` : "MULTI-SELECT");
  eyebrow.appendChild(counter);
  wrap.appendChild(eyebrow);

  wrap.appendChild(el("h2", "step-title", "Which crafts do you work in (or want to)?"));
  wrap.appendChild(el("p", "step-desc", "Pick one or several across all 24 crafts. Your Founding Member Pass adapts to your pick."));

  const grid = el("div", "chip-grid");
  CRAFTS.forEach((craft, index) => {
    const selected = state.answers.crafts.includes(craft.id);
    const chip = el("button", `chip${selected ? " is-selected" : ""}`);
    chip.type = "button";
    chip.setAttribute("aria-pressed", String(selected));
    chip.appendChild(el("span", "chip-idx", String(index + 1).padStart(2, "0")));
    chip.appendChild(el("span", "", craft.label));
    chip.addEventListener("click", () => {
      toggleArrayItem(state.answers.crafts, craft.id);
      const isNow = state.answers.crafts.includes(craft.id);
      chip.classList.toggle("is-selected", isNow);
      chip.setAttribute("aria-pressed", String(isNow));
      counter.textContent = state.answers.crafts.length > 0 ? `${state.answers.crafts.length} SELECTED` : "MULTI-SELECT";
      clearError();
      saveDraft();
    });
    grid.appendChild(chip);
  });

  // "Other" chip with expandable input
  const otherSelected = state.answers.crafts.includes("other");
  const otherChip = el("button", `chip chip--other${otherSelected ? " is-selected" : ""}`);
  otherChip.type = "button";
  otherChip.setAttribute("aria-pressed", String(otherSelected));
  otherChip.appendChild(el("span", "chip-idx", "+"));
  otherChip.appendChild(el("span", "", "Other craft"));

  const otherField = el("div", "field-group");
  otherField.hidden = !otherSelected;
  const labelRow = el("div", "field-label-row");
  labelRow.appendChild(el("label", "field-label", "Specify your craft"));
  labelRow.lastChild.setAttribute("for", "input-craft-other");
  otherField.appendChild(labelRow);

  const otherInput = el("input", "text-input");
  otherInput.type = "text";
  otherInput.id = "input-craft-other";
  otherInput.maxLength = 60;
  otherInput.placeholder = "e.g., Drone Pilot, Foley, Stop-Motion, DIT";
  otherInput.value = state.answers.craftOther;
  otherInput.addEventListener("input", (e) => {
    state.answers.craftOther = e.target.value;
    clearError();
    saveDraft();
  });
  otherField.appendChild(otherInput);

  otherChip.addEventListener("click", () => {
    toggleArrayItem(state.answers.crafts, "other");
    const isNow = state.answers.crafts.includes("other");
    otherChip.classList.toggle("is-selected", isNow);
    otherChip.setAttribute("aria-pressed", String(isNow));
    otherField.hidden = !isNow;
    counter.textContent = state.answers.crafts.length > 0 ? `${state.answers.crafts.length} SELECTED` : "MULTI-SELECT";
    if (isNow) {
      setTimeout(() => otherInput.focus(), 40);
    }
    clearError();
    saveDraft();
  });

  grid.appendChild(otherChip);
  wrap.appendChild(grid);
  wrap.appendChild(otherField);
}

function renderSingleSelectStep(wrap, { eyebrow: eyText, title, desc, options, selected, onSelect }) {
  const eyebrow = el("div", "step-eyebrow");
  eyebrow.appendChild(el("span", "", eyText));
  eyebrow.appendChild(el("span", "step-count-pill", "PICK ONE"));
  wrap.appendChild(eyebrow);

  wrap.appendChild(el("h2", "step-title", title));
  wrap.appendChild(el("p", "step-desc", desc));

  const list = el("div", "option-list");
  list.setAttribute("role", "radiogroup");
  list.setAttribute("aria-label", title);

  options.forEach((opt) => {
    const isSelected = selected === opt.value;
    const card = el("button", `option-card${isSelected ? " is-selected" : ""}`);
    card.type = "button";
    card.setAttribute("role", "radio");
    card.setAttribute("aria-checked", String(isSelected));

    const body = el("div", "option-body");
    body.appendChild(el("span", "option-title", opt.value));
    if (opt.sub) {
      body.appendChild(el("span", "option-sub", opt.sub));
    }

    card.appendChild(body);
    card.appendChild(el("span", "option-radio"));

    card.addEventListener("click", () => {
      onSelect(opt.value, opt);
    });
    list.appendChild(card);
  });

  wrap.appendChild(list);
}

function renderStepBlocker(wrap) {
  const eyebrow = el("div", "step-eyebrow");
  eyebrow.appendChild(el("span", "", "THE REALITY CHECK"));
  eyebrow.appendChild(el("span", "step-count-pill", "PICK ONE"));
  wrap.appendChild(eyebrow);

  wrap.appendChild(el("h2", "step-title", "Why aren't you making films full-time right now?"));
  wrap.appendChild(el("p", "step-desc", "No fluff answer needed — pick whatever actually gets in the way most."));

  const list = el("div", "option-list");
  list.setAttribute("role", "radiogroup");

  const otherField = el("div", "field-group");
  otherField.hidden = state.answers.blocker !== "Something else";
  const labelRow = el("div", "field-label-row");
  const label = el("label", "field-label", "What's getting in the way?");
  label.setAttribute("for", "input-blocker-other");
  labelRow.appendChild(label);
  otherField.appendChild(labelRow);

  const otherInput = el("input", "text-input");
  otherInput.type = "text";
  otherInput.id = "input-blocker-other";
  otherInput.maxLength = 120;
  otherInput.placeholder = "Be honest — short note works.";
  otherInput.value = state.answers.blockerOther;
  otherInput.addEventListener("input", (e) => {
    state.answers.blockerOther = e.target.value;
    clearError();
    saveDraft();
  });
  otherField.appendChild(otherInput);

  BLOCKER_OPTIONS.forEach((opt) => {
    const isSelected = state.answers.blocker === opt.value;
    const card = el("button", `option-card${isSelected ? " is-selected" : ""}`);
    card.type = "button";
    card.setAttribute("role", "radio");
    card.setAttribute("aria-checked", String(isSelected));

    const body = el("div", "option-body");
    body.appendChild(el("span", "option-title", opt.value));
    body.appendChild(el("span", "option-sub", opt.sub));
    card.appendChild(body);
    card.appendChild(el("span", "option-radio"));

    card.addEventListener("click", () => {
      state.answers.blocker = opt.value;
      list.querySelectorAll(".option-card").forEach((c) => {
        c.classList.remove("is-selected");
        c.setAttribute("aria-checked", "false");
      });
      card.classList.add("is-selected");
      card.setAttribute("aria-checked", "true");
      otherField.hidden = !opt.isOther;
      if (opt.isOther) {
        setTimeout(() => otherInput.focus(), 40);
      }
      clearError();
      saveDraft();
    });

    list.appendChild(card);
  });

  wrap.appendChild(list);
  wrap.appendChild(otherField);
}

function renderStepAvailability(wrap) {
  const count = state.answers.availability.length;

  const eyebrow = el("div", "step-eyebrow");
  eyebrow.appendChild(el("span", "", "REAL SCHEDULES"));
  const counter = el("span", "step-count-pill", count > 0 ? `${count} SELECTED` : "MULTI-SELECT");
  eyebrow.appendChild(counter);
  wrap.appendChild(eyebrow);

  wrap.appendChild(el("h2", "step-title", "When can you actually prep or shoot?"));
  wrap.appendChild(el("p", "step-desc", "We match crews around real free hours — late-night prep, weekend call sheets, college breaks — not fantasy 40-hour weeks."));

  const grid = el("div", "chip-grid");
  AVAILABILITY_OPTIONS.forEach((slot) => {
    const selected = state.answers.availability.includes(slot);
    const chip = el("button", `chip${selected ? " is-selected" : ""}`);
    chip.type = "button";
    chip.textContent = slot;
    chip.setAttribute("aria-pressed", String(selected));
    chip.addEventListener("click", () => {
      toggleArrayItem(state.answers.availability, slot);
      const isNow = state.answers.availability.includes(slot);
      chip.classList.toggle("is-selected", isNow);
      chip.setAttribute("aria-pressed", String(isNow));
      counter.textContent = state.answers.availability.length > 0 ? `${state.answers.availability.length} SELECTED` : "MULTI-SELECT";
      clearError();
      saveDraft();
    });
    grid.appendChild(chip);
  });

  wrap.appendChild(grid);
}

function renderStepWish(wrap) {
  const eyebrow = el("div", "step-eyebrow");
  eyebrow.appendChild(el("span", "", "R&D NOTE"));
  eyebrow.appendChild(el("span", "step-count-pill", "OPTIONAL"));
  wrap.appendChild(eyebrow);

  wrap.appendChild(el("h2", "step-title", "If 24Craft solved ONE problem before your next shoot, what should it be?"));
  wrap.appendChild(el("p", "step-desc", "Be blunt. Whatever eats your sleep during prep, shoot days, or post — we read every single note."));

  const group = el("div", "field-group");
  group.style.marginTop = "0";
  const labelRow = el("div", "field-label-row");
  const label = el("label", "field-label", "Your wish / biggest headache");
  label.setAttribute("for", "input-wish");
  labelRow.appendChild(label);
  labelRow.appendChild(el("span", "field-opt", "OPTIONAL"));
  group.appendChild(labelRow);

  const textarea = el("textarea", "text-area");
  textarea.id = "input-wish";
  textarea.maxLength = 280;
  textarea.placeholder = "e.g., Lock reliable weekend crew with verified commitment so nobody disappears 2 days before the shoot...";
  textarea.value = state.answers.featureWish;

  const counter = el("div", "char-counter", `${state.answers.featureWish.length} / 280`);

  textarea.addEventListener("input", (e) => {
    state.answers.featureWish = e.target.value;
    counter.textContent = `${e.target.value.length} / 280`;
    btnNextLabel.textContent = e.target.value.trim() ? "Next" : "Skip / Next";
    saveDraft();
  });

  group.appendChild(textarea);
  group.appendChild(counter);
  wrap.appendChild(group);

  wrap.appendChild(
    el(
      "div",
      "hint-box",
      "Ideas creators mention most: backup crew replacements, gear-sharing splits, clear credit agreements, matching by genre (sci-fi / thriller / drama), and verified shoot-day reliability."
    )
  );
}

function renderStepContact(wrap) {
  const eyebrow = el("div", "step-eyebrow");
  eyebrow.appendChild(el("span", "", "EARLY ACCESS"));
  eyebrow.appendChild(el("span", "step-count-pill", "FINAL STEP"));
  wrap.appendChild(eyebrow);

  wrap.appendChild(el("h2", "step-title", "Claim your Founding Member Pass."));
  wrap.appendChild(el("p", "step-desc", "We'll ping you once when early access opens for your city and craft. No newsletters, no public contact directory."));

  const stack = el("div", "field-stack");

  stack.appendChild(
    buildInputField({
      id: "input-name",
      label: "Name / Alias",
      required: true,
      type: "text",
      placeholder: "e.g., Arjun, Maya, or your creator alias",
      autocomplete: "name",
      maxLength: 60,
      value: state.answers.name,
      onInput: (v) => (state.answers.name = v),
    })
  );

  stack.appendChild(
    buildInputField({
      id: "input-instagram",
      label: "Instagram Handle",
      required: false,
      type: "text",
      placeholder: "@yourhandle (optional — helps us see your work)",
      autocomplete: "off",
      maxLength: 45,
      value: state.answers.instagram,
      onInput: (v) => (state.answers.instagram = v),
    })
  );

  stack.appendChild(
    buildInputField({
      id: "input-city",
      label: "City",
      required: true,
      type: "text",
      placeholder: "e.g., Hyderabad, Bengaluru, Mumbai, Chennai",
      autocomplete: "address-level2",
      maxLength: 60,
      value: state.answers.city,
      onInput: (v) => (state.answers.city = v),
    })
  );

  stack.appendChild(
    buildInputField({
      id: "input-email",
      label: "Email",
      required: true,
      type: "email",
      placeholder: "you@example.com",
      autocomplete: "email",
      maxLength: 100,
      value: state.answers.email,
      onInput: (v) => (state.answers.email = v),
    })
  );

  const privacyBox = el("div", "privacy-note-box");
  privacyBox.innerHTML = `
    <svg class="icon-lock" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10"></rect>
      <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
    </svg>
    <span>Kept private. Never sold, never shared publicly, and on 24Craft your contact stays gated until both sides accept.</span>
  `;
  stack.appendChild(privacyBox);

  wrap.appendChild(stack);
}

function buildInputField({ id, label, required, type, placeholder, autocomplete, maxLength, value, onInput }) {
  const group = el("div", "field-group");
  const row = el("div", "field-label-row");
  const lbl = el("label", "field-label", label);
  lbl.setAttribute("for", id);
  row.appendChild(lbl);
  row.appendChild(el("span", "field-opt", required ? "REQUIRED" : "OPTIONAL"));
  group.appendChild(row);

  const input = el("input", "text-input");
  input.type = type;
  input.id = id;
  input.placeholder = placeholder;
  input.autocomplete = autocomplete;
  input.maxLength = maxLength;
  input.value = value || "";
  if (required) input.required = true;
  input.addEventListener("input", (e) => {
    onInput(e.target.value);
    clearError();
    saveDraft();
  });

  group.appendChild(input);
  return group;
}

// ==================== NAVIGATION & VALIDATION ====================
function handleBack() {
  if (state.submitting) return;
  if (state.step === 1) {
    showView("hero");
    return;
  }
  state.direction = "back";
  state.step -= 1;
  renderStep();
}

async function handleNext() {
  if (state.submitting) return;
  const err = validateStep(state.step);
  if (err) {
    showError(err);
    return;
  }

  if (state.step < TOTAL_STEPS) {
    state.direction = "forward";
    state.step += 1;
    renderStep();
    return;
  }

  await submitSurvey();
}

function validateStep(step) {
  const a = state.answers;
  switch (step) {
    case 1:
      if (!a.crafts.length) return "Pick at least one craft so we can build your pass.";
      if (a.crafts.includes("other") && a.crafts.length === 1 && !a.craftOther.trim()) {
        return "Tell us what your 'Other' craft is, or select one from the list.";
      }
      return "";
    case 2:
      return a.situation ? "" : "Pick the option that best matches where you're at right now.";
    case 3:
      if (!a.blocker) return "Pick what's been getting in the way most.";
      if (a.blocker === "Something else" && !a.blockerOther.trim()) {
        return "Drop a quick note under 'Something else' so we know what matters.";
      }
      return "";
    case 4:
      return a.availability.length ? "" : "Pick at least one time window when you can realistically prep or shoot.";
    case 5:
      return a.struggle ? "" : "Pick the biggest struggle on your projects.";
    case 6:
      return a.privacy ? "" : "Tell us how you'd prefer contact privacy to work.";
    case 7:
      return ""; // Optional
    case 8: {
      if (!a.name.trim()) return "Enter your name or creator alias to issue your pass.";
      if (!a.city.trim()) return "Enter your city so we can group early crews near you.";
      const email = a.email.trim();
      if (!email) return "Enter your email so we can send your private early-access invite.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        return "That email doesn't look right — double-check it before claiming your pass.";
      }
      return "";
    }
    default:
      return "";
  }
}

// ==================== SUBMISSION TO GOOGLE SHEETS ====================
async function submitSurvey() {
  clearError();
  setSubmitting(true);

  const selectedCraftLabels = getSelectedCraftLabels();
  const primaryCraft = getPrimaryCraftObj();
  const passCode = generatePassCode(state.answers.name, primaryCraft.code);
  const igNormalized = normalizeHandle(state.answers.instagram);

  const payload = {
    timestamp: new Date().toISOString(),
    passCode,
    source: state.source,
    crafts: selectedCraftLabels.join(", "),
    craftOther: state.answers.craftOther.trim(),
    situation: state.answers.situation,
    blocker:
      state.answers.blocker === "Something else"
        ? `Something else: ${state.answers.blockerOther.trim()}`
        : state.answers.blocker,
    availability: state.answers.availability.join(", "),
    struggle: state.answers.struggle,
    privacy: state.answers.privacy,
    featureWish: state.answers.featureWish.trim(),
    name: state.answers.name.trim(),
    instagram: igNormalized,
    city: state.answers.city.trim(),
    email: state.answers.email.trim().toLowerCase(),
    userAgent: navigator.userAgent.slice(0, 160),
  };

  const scriptUrl = (GOOGLE_SCRIPT_URL || "").trim();
  const isConfigured = Boolean(scriptUrl && !scriptUrl.includes("YOUR_GOOGLE_APPS_SCRIPT"));

  if (!isConfigured) {
    // Explicit local preview mode when GOOGLE_SCRIPT_URL isn't set yet
    await delay(450);
    console.info("[24Craft Preview Mode] GOOGLE_SCRIPT_URL not set. Payload:", payload);
    state.lastPass = buildPassData(payload, true);
    saveJSON(PASS_STORAGE_KEY, state.lastPass);
    setSubmitting(false);
    renderSuccessPass(state.lastPass);
    showView("success");
    return;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    // Use text/plain to send a CORS-simple POST (avoids Apps Script OPTIONS preflight block)
    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    let serverData = null;
    try {
      serverData = await response.json();
    } catch (_) {
      // Apps Script occasionally responds with redirect/opaque text even after appending
    }

    if (serverData && serverData.ok === false) {
      throw new Error(serverData.error || "Sheet write returned an error.");
    }

    const finalCode = serverData && serverData.passCode ? String(serverData.passCode) : passCode;
    payload.passCode = finalCode;

    state.lastPass = buildPassData(payload, false);
    saveJSON(PASS_STORAGE_KEY, state.lastPass);
    clearDraft();
    setSubmitting(false);
    renderSuccessPass(state.lastPass);
    showView("success");
  } catch (err) {
    clearTimeout(timeoutId);
    setSubmitting(false);
    const reason =
      err && err.name === "AbortError"
        ? "The connection timed out on mobile data."
        : "Couldn't reach the waitlist sheet right now.";
    showError(
      `${reason} Your answers are saved on this device — check your connection and tap "Claim Founding Member Pass" to retry.`
    );
  }
}

function setSubmitting(isLoading) {
  state.submitting = isLoading;
  btnNext.disabled = isLoading;
  btnBack.disabled = isLoading;
  btnSpinner.hidden = !isLoading;
  btnNextIcon.hidden = isLoading;
  btnNextLabel.textContent = isLoading
    ? "Locking Your Pass..."
    : state.step === TOTAL_STEPS
    ? "Claim Founding Member Pass"
    : "Next";
}

// ==================== PASS GENERATION & DYNAMIC HOOK ====================
function getPrimaryCraftObj() {
  const firstId = state.answers.crafts[0];
  if (firstId && firstId !== "other") {
    return CRAFTS.find((c) => c.id === firstId) || CRAFTS[0];
  }
  const custom = state.answers.craftOther.trim();
  return {
    id: "other",
    label: custom || "Creator",
    code: makeCodePrefix(custom || "CRF"),
    role: custom || "Creator",
    hook: (n) => `${custom || "Creator"} ${n}, every craft belongs in the credits.`,
    dot: "#22D3EE",
  };
}

function getSelectedCraftLabels() {
  return state.answers.crafts
    .map((id) => {
      if (id === "other") return state.answers.craftOther.trim() || "Other";
      const found = CRAFTS.find((c) => c.id === id);
      return found ? found.label : id;
    })
    .filter(Boolean);
}

function getSelectedCraftObjects() {
  return state.answers.crafts
    .map((id) => {
      if (id === "other") {
        const custom = state.answers.craftOther.trim() || "Other";
        return { label: custom, role: custom, dot: "#22D3EE" };
      }
      const found = CRAFTS.find((c) => c.id === id);
      return found ? { label: found.label, role: found.role, dot: found.dot } : null;
    })
    .filter(Boolean);
}

function buildDynamicHook(name, craftObjs) {
  const cleanName = name.trim().split(/\s+/)[0] || "Creator";
  const displayName = name.trim().length <= 16 ? name.trim() : cleanName;

  if (!craftObjs.length) {
    return `${displayName}, your next frame is waiting.`;
  }

  if (craftObjs.length === 1) {
    const firstId = state.answers.crafts[0];
    const preset = CRAFTS.find((c) => c.id === firstId);
    if (preset) return preset.hook(displayName);
    return `${craftObjs[0].role} ${displayName}, every craft belongs in the credits.`;
  }

  if (craftObjs.length === 2) {
    return `${craftObjs[0].role} & ${craftObjs[1].role} ${displayName}, stop carrying the whole shoot alone.`;
  }

  return `${craftObjs[0].role} + ${craftObjs.length - 1} crafts, ${displayName} — time to build a crew, not do it all.`;
}

function generatePassCode(name, craftCode) {
  const seed = `${name}|${craftCode}|${Date.now()}`;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const num = String((Math.abs(hash) % 9000) + 1000);
  return `24C-${craftCode}-${num}`;
}

function makeCodePrefix(text) {
  const letters = text.toUpperCase().replace(/[^A-Z]/g, "");
  return (letters + "CRF").slice(0, 3);
}

function buildPassData(payload, isPreview) {
  const craftObjs = getSelectedCraftObjects();
  return {
    passCode: payload.passCode,
    name: payload.name,
    city: payload.city,
    source: payload.source,
    craftObjs,
    hook: buildDynamicHook(payload.name, craftObjs),
    isPreview,
  };
}

function formatCraftMeta(craftObjs) {
  if (!craftObjs.length) return "CREATOR";
  const short = (label) => label.replace(/\s*\(.*?\)\s*/g, "").trim().toUpperCase();
  if (craftObjs.length === 1) return short(craftObjs[0].label);
  if (craftObjs.length === 2) return `${short(craftObjs[0].label)} / ${short(craftObjs[1].label)}`;
  return `${short(craftObjs[0].label)} + ${craftObjs.length - 1}`;
}

function renderSuccessPass(pass) {
  previewModeBanner.hidden = !pass.isPreview;
  passHookEl.textContent = pass.hook;

  const craftMeta = formatCraftMeta(pass.craftObjs);
  const cityMeta = (pass.city || "").trim().toUpperCase();
  passMetaLineEl.textContent = `${craftMeta}  ·  ${cityMeta}  ·  PASS #${pass.passCode}`;

  if (envelopePassStampEl) {
    envelopePassStampEl.textContent = `WAITLIST LOCKED  ·  ${pass.passCode}`;
  }

  copyFeedback.hidden = true;
}

// ==================== PNG PASS EXPORT (1080 x 1350 Editorial Card) ====================
async function handleDownloadPass() {
  if (!state.lastPass) return;

  const origText = btnDownloadLabel.textContent;
  btnDownloadLabel.textContent = "Rendering Pass...";
  btnDownloadPass.disabled = true;

  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    let dataUrl = "";
    try {
      const logoImg =
        cardLogoImg && cardLogoImg.complete && cardLogoImg.naturalWidth > 0
          ? cardLogoImg
          : heroLogoImg && heroLogoImg.complete && heroLogoImg.naturalWidth > 0
          ? heroLogoImg
          : null;
      const canvas = drawPassCanvas(state.lastPass, logoImg);
      dataUrl = canvas.toDataURL("image/png");
    } catch (_) {
      // On file:// origins, drawing a local JPG can taint canvas; fall back to crisp vector lockup
      const safeCanvas = drawPassCanvas(state.lastPass, null);
      dataUrl = safeCanvas.toDataURL("image/png");
    }

    const slug = state.lastPass.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 28) || "creator";

    const link = document.createElement("a");
    link.download = `24craft-pass-${slug}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    link.remove();

    btnDownloadLabel.textContent = "Pass Saved (PNG)";
    setTimeout(() => {
      btnDownloadLabel.textContent = origText;
    }, 2200);
  } catch (err) {
    console.error("Pass export failed:", err);
    btnDownloadLabel.textContent = "Couldn't Save — Screenshot Above";
    setTimeout(() => {
      btnDownloadLabel.textContent = origText;
    }, 2800);
  } finally {
    btnDownloadPass.disabled = false;
  }
}

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawFilmGrain(ctx, x, y, w, h, alpha) {
  // Lightweight deterministic grain speckles (zero external image taint)
  ctx.save();
  ctx.globalAlpha = alpha;
  let seed = 1337;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 4200; i++) {
    const gx = x + rand() * w;
    const gy = y + rand() * h;
    ctx.fillStyle = rand() > 0.5 ? "#FFFFFF" : "#000000";
    ctx.fillRect(gx, gy, 2, 2);
  }
  ctx.restore();
}

function drawPassCanvas(pass, logoImg) {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Outer rich projector black canvas
  ctx.fillStyle = "#050508";
  ctx.fillRect(0, 0, W, H);

  // Atmospheric radial light wash behind card (Cobalt / Cyan / Cinema Gold)
  const drawGlow = (cx, cy, r, color) => {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  };
  drawGlow(230, 300, 480, "rgba(37, 65, 229, 0.34)");
  drawGlow(860, 360, 440, "rgba(34, 211, 238, 0.24)");
  drawGlow(540, 1080, 480, "rgba(250, 204, 21, 0.16)");

  // Rounded tactile editorial card
  const cardX = 92;
  const cardY = 160;
  const cardW = W - cardX * 2;
  const cardH = H - 320;
  const cardR = 28;

  // Soft outer elevation shadow
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.72)";
  ctx.shadowBlur = 54;
  ctx.shadowOffsetY = 24;
  drawRoundRect(ctx, cardX, cardY, cardW, cardH, cardR);
  ctx.fillStyle = "#0C0E16";
  ctx.fill();
  ctx.restore();

  // Clip everything inside rounded card corners
  ctx.save();
  drawRoundRect(ctx, cardX, cardY, cardW, cardH, cardR);
  ctx.clip();

  // Base dark-to-warm gradient
  const baseGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW * 0.4, cardY + cardH);
  baseGrad.addColorStop(0, "#0F142B");
  baseGrad.addColorStop(0.54, "#0B0D16");
  baseGrad.addColorStop(1, "#16120B");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(cardX, cardY, cardW, cardH);

  // Rich spectrum wash inside card
  const innerWash = (cx, cy, r, color) => {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(cardX, cardY, cardW, cardH);
  };
  innerWash(cardX + 120, cardY + 140, 560, "rgba(37, 65, 229, 0.46)");
  innerWash(cardX + cardW - 60, cardY + 240, 480, "rgba(34, 211, 238, 0.28)");
  innerWash(cardX + cardW * 0.5, cardY + cardH - 40, 480, "rgba(250, 204, 21, 0.22)");

  // Delicate printed film-grain noise
  drawFilmGrain(ctx, cardX, cardY, cardW, cardH, 0.04);

  // 4-color 24Craft spectrum prism strip with tapering film frames across top
  const stripH = 10;
  const mainW = cardW * 0.72;
  const pGrad = ctx.createLinearGradient(cardX, 0, cardX + mainW, 0);
  pGrad.addColorStop(0, "#2541E5");
  pGrad.addColorStop(0.34, "#22D3EE");
  pGrad.addColorStop(0.64, "#FACC15");
  pGrad.addColorStop(1, "#E62E2D");
  ctx.fillStyle = pGrad;
  ctx.fillRect(cardX, cardY, mainW, stripH);

  const segs = [
    { w: 0.068, a: 0.92 },
    { w: 0.052, a: 0.72 },
    { w: 0.042, a: 0.52 },
    { w: 0.032, a: 0.34 },
    { w: 0.022, a: 0.16 },
  ];
  let sx = cardX + mainW + 6;
  segs.forEach((seg) => {
    const sw = cardW * seg.w;
    ctx.fillStyle = `rgba(230, 46, 45, ${seg.a})`;
    ctx.fillRect(sx, cardY, sw, stripH);
    sx += sw + 6;
  });

  // Subtle viewfinder corner brackets inside card
  const bOff = 44;
  const bLen = 28;
  ctx.strokeStyle = "rgba(248, 246, 240, 0.42)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cardX + bOff, cardY + bOff + bLen);
  ctx.lineTo(cardX + bOff, cardY + bOff);
  ctx.lineTo(cardX + bOff + bLen, cardY + bOff);
  ctx.moveTo(cardX + cardW - bOff - bLen, cardY + bOff);
  ctx.lineTo(cardX + cardW - bOff, cardY + bOff);
  ctx.lineTo(cardX + cardW - bOff, cardY + bOff + bLen);
  ctx.moveTo(cardX + bOff, cardY + cardH - bOff - bLen);
  ctx.lineTo(cardX + bOff, cardY + cardH - bOff);
  ctx.lineTo(cardX + bOff + bLen, cardY + cardH - bOff);
  ctx.moveTo(cardX + cardW - bOff - bLen, cardY + cardH - bOff);
  ctx.lineTo(cardX + cardW - bOff, cardY + cardH - bOff);
  ctx.lineTo(cardX + cardW - bOff, cardY + cardH - bOff - bLen);
  ctx.stroke();

  const centerX = W / 2;
  const innerW = cardW - 144;

  // Centered transparent 24Craft PNG logo (or crisp vector fallback if file:// taints canvas)
  if (logoImg) {
    const drawW = 304;
    const drawH = (drawW * 360) / 816;
    ctx.drawImage(logoImg, centerX - drawW / 2, cardY + 132, drawW, drawH);
  } else {
    const vw = 210;
    const vx = centerX - vw / 2;
    const vy = cardY + 148;
    const vg = ctx.createLinearGradient(vx, vy, vx + vw * 0.72, vy);
    vg.addColorStop(0, "#2541E5");
    vg.addColorStop(0.32, "#22D3EE");
    vg.addColorStop(0.62, "#FACC15");
    vg.addColorStop(1, "#E62E2D");
    ctx.fillStyle = vg;
    ctx.beginPath();
    ctx.moveTo(vx, vy + 18);
    ctx.lineTo(vx + 132, vy + 2);
    ctx.lineTo(vx + 132, vy + 14);
    ctx.lineTo(vx, vy + 28);
    ctx.closePath();
    ctx.fill();
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = `rgba(230, 46, 45, ${0.88 - i * 0.16})`;
      ctx.fillRect(vx + 138 + i * 13, vy + 1, 9, 11);
    }
    ctx.textAlign = "center";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = '400 50px "Archivo Black", sans-serif';
    ctx.fillText("24CRAFT", centerX, cardY + 236);
  }

  ctx.textAlign = "center";

  // Eyebrow
  ctx.fillStyle = "#FACC15";
  ctx.font = '700 20px "Space Mono", monospace';
  ctx.fillText("FOUNDING MEMBER PASS", centerX, cardY + 324);

  // Personalized headline
  let hookFontSize = 58;
  ctx.font = `400 ${hookFontSize}px "Archivo Black", sans-serif`;
  let hookLines = wrapText(ctx, pass.hook, innerW);
  if (hookLines.length >= 4) {
    hookFontSize = 46;
    ctx.font = `400 ${hookFontSize}px "Archivo Black", sans-serif`;
    hookLines = wrapText(ctx, pass.hook, innerW);
  }
  const lineStep = Math.round(hookFontSize * 1.2);
  const blockH = hookLines.slice(0, 4).length * lineStep;
  let hy = cardY + 468 - Math.round((blockH - lineStep) * 0.35);

  ctx.fillStyle = "#FFFFFF";
  hookLines.slice(0, 4).forEach((line) => {
    ctx.fillText(line, centerX, hy);
    hy += lineStep;
  });

  // Space Mono metadata line
  const metaY = Math.max(hy + 20, cardY + 564);
  const craftMeta = formatCraftMeta(pass.craftObjs);
  const cityMeta = (pass.city || "").trim().toUpperCase();
  const metaLine = `${craftMeta}  ·  ${cityMeta}  ·  PASS #${pass.passCode}`;
  ctx.fillStyle = "#F8F6F0";
  ctx.font = '400 21px "Space Mono", monospace';
  const metaLines = wrapText(ctx, metaLine, innerW);
  let my = metaY;
  metaLines.slice(0, 2).forEach((line) => {
    ctx.fillText(line, centerX, my);
    my += 32;
  });

  // Soft fading divider
  const divY = my + 24;
  const divGrad = ctx.createLinearGradient(centerX - 60, 0, centerX + 60, 0);
  divGrad.addColorStop(0, "rgba(248, 246, 240, 0)");
  divGrad.addColorStop(0.5, "rgba(248, 246, 240, 0.45)");
  divGrad.addColorStop(1, "rgba(248, 246, 240, 0)");
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centerX - 60, divY);
  ctx.lineTo(centerX + 60, divY);
  ctx.stroke();

  // Follow copy
  ctx.fillStyle = "rgba(248, 246, 240, 0.80)";
  ctx.font = '400 25px "DM Sans", sans-serif';
  const followLines = wrapText(
    ctx,
    `Follow ${INSTAGRAM_HANDLE} and ${YOUTUBE_HANDLE} for first call sheets, crew drops, and behind-the-scenes build logs.`,
    innerW - 80
  );
  let fy = divY + 56;
  followLines.slice(0, 3).forEach((line) => {
    ctx.fillText(line, centerX, fy);
    fy += 38;
  });

  // Privacy line
  ctx.fillStyle = "rgba(248, 246, 240, 0.56)";
  ctx.font = '400 18px "Space Mono", monospace';
  ctx.fillText("PRIVATE UNTIL BOTH SIDES ACCEPT", centerX, cardY + cardH - 64);

  ctx.restore();

  // Crisp subtle inner edge highlight around rounded card
  drawRoundRect(ctx, cardX, cardY, cardW, cardH, cardR);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Footer caption outside card
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(248, 246, 240, 0.36)";
  ctx.font = '400 19px "Space Mono", monospace';
  ctx.fillText("ALL 24 CRAFTS  //  FREE ACCESS  //  NO GATEKEEPERS", W / 2, H - 78);
  ctx.textAlign = "left";

  return canvas;
}

// ==================== COPY INVITE MESSAGE ====================
async function handleCopyInvite() {
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  const shareUrl = `${baseUrl}?src=share`;
  const message = [
    "Great films don't need connections. They need the right team.",
    "",
    "24Craft is opening early access for indie filmmakers across all 24 crafts — built around real weekend/late-night schedules, tight budgets, and keeping contact details private until both sides accept.",
    "",
    `Join the waitlist & claim your Founding Member Pass: ${shareUrl}`,
    `IG: ${INSTAGRAM_HANDLE}  |  YT: ${YOUTUBE_HANDLE}`,
  ].join("\n");

  const copied = await copyToClipboard(message);
  copyFeedback.hidden = false;
  if (copied) {
    copyFeedback.textContent = "COPIED — PASTE IN YOUR FILM OR COLLEGE GROUP.";
    btnCopyLabel.textContent = "Invite Message Copied";
    setTimeout(() => {
      btnCopyLabel.textContent = "Copy Invite Message for Groups";
    }, 2200);
  } else {
    copyFeedback.textContent = `COPY BLOCKED — SHARE ${shareUrl} WITH ${INSTAGRAM_HANDLE}`;
  }
}

async function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {}
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch (_) {
    return false;
  }
}

// ==================== HELPERS ====================
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (typeof text === "string") node.textContent = text;
  return node;
}

function toggleArrayItem(arr, item) {
  const idx = arr.indexOf(item);
  if (idx >= 0) arr.splice(idx, 1);
  else arr.push(item);
}

function normalizeHandle(raw) {
  const cleaned = (raw || "").trim().replace(/\s+/g, "").replace(/^@+/, "");
  return cleaned ? `@${cleaned}` : "";
}

function showError(msg) {
  formError.textContent = msg;
  formError.hidden = false;
  formError.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function clearError() {
  formError.textContent = "";
  formError.hidden = true;
}

function saveDraft() {
  saveJSON(DRAFT_STORAGE_KEY, { step: state.step, answers: state.answers });
}

function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch (_) {}
}

function saveJSON(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (_) {}
}

function loadJSON(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = "";
  words.forEach((word) => {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  });
  if (current) lines.push(current);
  return lines;
}

function truncateText(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let out = text;
  while (out.length > 0 && ctx.measureText(`${out}...`).width > maxWidth) {
    out = out.slice(0, -1);
  }
  return `${out}...`;
}

init();
