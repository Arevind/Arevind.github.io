const siteData = {
  profile: {
    name: "Arevind Mohan",
    shortName: "rvnd",
    role: "Associate Python Dev - AI/ML",
    heroSummary: "I build retrieval systems, offline assistants, and backend-heavy tools that turn technical depth into something people can actually use.",
    about: "I enjoy building systems that hold up under real constraints: local-first where it helps, clear in how they behave, and polished enough to feel good to use. Most of my work sits around applied AI, backend engineering, voice interaction, and practical tooling.",
    tags: ["RAG systems", "backend engineering", "offline AI", "voice-first tools"],
    process: [
      ["name", "Arevind Mohan"],
      ["role", "Associate Python dev - AI/ML"],
      ["base", "Trivandrum, Kerala"]
    ],
    meta: [
      { label: "base", value: "Trivandrum, Kerala" },
      { label: "role", value: "Associate Python dev - AI/ML" },
      { label: "availability", value: "Working full-time. Open to interesting opportunities and collaborations." },
      { label: "email", value: "arevindmohan@gmail.com", href: "mailto:arevindmohan@gmail.com" },
      { label: "resume", value: "Arevind_Mohan-Resume.pdf", href: "resume/Arevind_Mohan-Resume.pdf" }
    ]
  },
  skills: [
    { title: "AI / LLM Systems", items: ["RAG", "LLMs", "vLLM", "llama.cpp", "Ollama", "LangChain", "LangGraph", "CrewAI", "reranking", "guardrails"] },
    { title: "Retrieval & Search", items: ["Qdrant", "ChromaDB", "embeddings", "semantic search", "document retrieval", "chunking", "metadata pipelines"] },
    { title: "Backend & APIs", items: ["Python", "FastAPI", "Flask", "REST APIs", "backend automation", "IMAP / SMTP"] },
    { title: "Data & Ingestion", items: ["PDF / text processing", "web scraping", "structured extraction", "Pandas", "NumPy", "document parsing"] },
    { title: "Infra & Product", items: ["Docker", "Redis", "Kafka", "Git", "GitHub", "Next.js", "React", "HTML / CSS"] }
  ],
  featuredProjects: [
    {
      name: "vecseek",
      kicker: "Flagship build",
      href: "https://github.com/Arevind/vecseek",
      visual: "retrieval",
      problem: "Managing document search across different workspaces without relying on a hosted retrieval product.",
      built: "A self-hosted multi-workspace RAG platform with document upload, indexing, search, and a dashboard for running queries through UI or API.",
      stack: ["Python", "FastAPI", "Next.js", "Qdrant", "SQLite", "OpenAI / Ollama"],
      result: "A single system for workspace-separated document retrieval and search workflows that can run locally or self-hosted."
    },
    {
      name: "raven",
      kicker: "Local-first assistant",
      href: "https://github.com/Arevind/raven",
      visual: "voice",
      problem: "Most voice assistants depend on cloud services, limiting privacy and offline usability.",
      built: "An offline voice assistant built around local LLM inference, speech input and output, and function calling on CPU-friendly hardware.",
      stack: ["Python", "FastAPI", "Docker", "Speech", "Local LLMs", "Function calling"],
      result: "A privacy-first assistant that handles spoken interaction and local automation without sending data to external services."
    },
    {
      name: "ascii-cake",
      kicker: "Personality project",
      href: "https://github.com/Arevind/ascii-cake",
      visual: "ascii",
      problem: "A normal terminal script felt too flat for something meant to be fun and memorable.",
      built: "A terminal birthday experience with ASCII art, fireworks, music, and timed interaction sequences.",
      stack: ["Python", "Rich", "Pygame", "CLI design"],
      result: "A playful CLI project that turns the terminal into a small interactive event instead of a one-off script."
    }
  ],
  contact: [
    { command: "git remote -v", text: "Public repositories and current project work.", label: "github.com/Arevind", href: "https://github.com/Arevind" },
    { command: "mail --compose", text: "The quickest way to reach me directly.", label: "arevindmohan@gmail.com", href: "mailto:arevindmohan@gmail.com" },
    { command: "open linkedin", text: "Experience, roles, and professional updates.", label: "linkedin.com/in/arevind-mohan", href: "https://linkedin.com/in/arevind-mohan/" },
    { command: "get resume.pdf", text: "A concise PDF overview of my experience.", label: "Download resume", href: "resume/Arevind_Mohan-Resume.pdf", resume: true }
  ]
};

const themeStorageKey = "rvnd-theme";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const secretTerminalCommands = {
  sudo: ["$ sudo make it awesome", "[sudo] password for rvnd: ********", "permission denied: already in progress", "hint: try neofetch"],
  neofetch: ["rvnd@portfolio", "------------------------------", "role: Associate Python dev - AI/ML", "base: Trivandrum, Kerala", "focus: rag, backend, offline ai", "wm: editorial-tiling"],
  "cat /dev/portfolio": ["$ cat /dev/portfolio", "practical ai systems, clean backend work, and a few fun edges", "status: readable by humans"]
};

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function appendLinkAttributes(link, href) {
  link.href = href;
  if (href.startsWith("http") || href.endsWith(".pdf")) {
    link.target = "_blank";
    link.rel = "noreferrer";
  }
}

function renderProfile() {
  document.getElementById("hero-identity").textContent = `${siteData.profile.name} / ${siteData.profile.role}`;
  document.getElementById("hero-summary").textContent = siteData.profile.heroSummary;
  document.getElementById("about-copy").textContent = siteData.profile.about;

  const process = document.getElementById("profile-process");
  siteData.profile.process.forEach(([key, value]) => {
    process.append(createElement("dt", "", key), createElement("dd", "", value));
  });

  const tags = document.getElementById("hero-tags");
  siteData.profile.tags.forEach((tag) => tags.append(createElement("span", "", tag)));

  const meta = document.getElementById("meta-grid");
  siteData.profile.meta.forEach((item) => {
    meta.append(createElement("dt", "", item.label));
    const description = createElement("dd");
    if (item.href) {
      const link = createElement("a", "", item.value);
      appendLinkAttributes(link, item.href);
      description.append(link);
    } else {
      description.textContent = item.value;
    }
    meta.append(description);
  });
}

function renderSkills() {
  const container = document.getElementById("skills-grid");
  siteData.skills.forEach((group) => {
    const row = createElement("article", "skill-row");
    row.setAttribute("role", "listitem");
    row.tabIndex = 0;
    row.append(createElement("h3", "skill-group-title", group.title));
    const values = createElement("div", "skill-values");
    group.items.forEach((item) => values.append(createElement("span", "", item)));
    row.append(values);
    container.append(row);
  });
}

function createRetrievalVisual() {
  const pipeline = createElement("div", "pipeline");
  [
    ["01", "upload", "documents"],
    ["02", "chunk + embed", "vectors"],
    ["03", "index", "qdrant"],
    ["04", "retrieve + answer", "response"]
  ].forEach(([index, label, state]) => {
    const node = createElement("div", "pipeline-node");
    node.append(createElement("i"), createElement("b", "", `${index}  ${label}`), createElement("em", "", state));
    pipeline.append(node);
  });
  return pipeline;
}

function createVoiceVisual() {
  const process = createElement("div", "voice-process");
  const status = createElement("div", "voice-status");
  status.append(createElement("span", "", "raven.proc / cpu"), createElement("span", "", "● LOCAL ONLY"));
  const waveform = createElement("div", "waveform");
  [30, 62, 88, 42, 75, 100, 55, 82, 38, 66, 94, 46, 72, 34, 58, 86, 44].forEach((height, index) => {
    const bar = createElement("i");
    bar.style.setProperty("--wave-height", `${height}%`);
    bar.style.setProperty("--wave-delay", `${index * -0.08}s`);
    waveform.append(bar);
  });
  const route = createElement("div", "voice-route");
  ["speech.in", "local.llm", "function.out"].forEach((label) => route.append(createElement("span", "", label)));
  process.append(status, waveform, route);
  return process;
}

const cakeFrames = [
`       .  *  .
    *    /|\\    *
        /_|_\\
       |     |
     __|_____|__
    |  HAPPY    |
    |  BIRTHDAY |
    |___________|
  [ event queued ]`,
`    *     .     *
       .  /|\\
   .     /_|_\\   .
        |     |
      __|_____|__
     |  HAPPY    |
     |  BIRTHDAY |
     |___________|
  [ lighting candles ]`,
`  .   *   +   *   .
       \\  |  /
        \\ | /
      __\\|/__
     |  HAPPY    |
     |  BIRTHDAY |
     |___________|
  [ fireworks: ready ]`
];

function createAsciiVisual() {
  return createElement("pre", "ascii-process", cakeFrames[0]);
}

function createProjectVisual(type) {
  if (type === "retrieval") return createRetrievalVisual();
  if (type === "voice") return createVoiceVisual();
  return createAsciiVisual();
}

function createProjectDetail(label, content, isStack = false) {
  const detail = createElement("div", "project-detail");
  detail.append(createElement("p", "project-detail-label", label));
  if (isStack) {
    const stack = createElement("div", "project-stack");
    content.forEach((item) => stack.append(createElement("span", "", item)));
    detail.append(stack);
  } else {
    detail.append(createElement("p", "project-detail-copy", content));
  }
  return detail;
}

function renderProjects() {
  const container = document.getElementById("featured-projects");
  siteData.featuredProjects.forEach((project, index) => {
    const row = createElement("article", "project-row");
    row.dataset.visual = project.visual;

    const visualWrap = createElement("div", "project-visual-wrap");
    visualWrap.append(createElement("p", "project-index", `0${index + 1} / 03  ::  ${project.visual}.proc`));
    const visual = createElement("div", "project-visual");
    visual.dataset.process = `${project.name}.proc / running`;
    visual.setAttribute("aria-hidden", "true");
    visual.append(createProjectVisual(project.visual));
    visualWrap.append(visual);

    const copy = createElement("div", "project-copy-wrap");
    copy.append(createElement("p", "project-kicker", project.kicker));
    const titleRow = createElement("div", "project-title-row");
    titleRow.append(createElement("h3", "project-title", project.name));
    const link = createElement("a", "project-link", "view repo");
    appendLinkAttributes(link, project.href);
    titleRow.append(link);
    copy.append(titleRow);

    const details = createElement("div", "project-details");
    details.append(
      createProjectDetail("Problem", project.problem),
      createProjectDetail("What I built", project.built),
      createProjectDetail("Tech stack", project.stack, true),
      createProjectDetail("Result / impact", project.result)
    );
    copy.append(details);
    row.append(visualWrap, copy);
    container.append(row);
  });
}

function renderContact() {
  const container = document.getElementById("contact-grid");
  siteData.contact.forEach((item) => {
    const row = createElement("div", `contact-row${item.resume ? " is-resume" : ""}`);
    row.append(createElement("span", "contact-command", `$ ${item.command}`));
    row.append(createElement("span", "contact-description", item.text));
    const link = createElement("a", "contact-link", item.label);
    appendLinkAttributes(link, item.href);
    row.append(link);
    container.append(row);
  });
}

function getPreferredTheme() {
  const saved = window.localStorage.getItem(themeStorageKey);
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  document.getElementById("theme-toggle-value").textContent = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#f3efe6" : "#070b0a";
}

function setupTheme() {
  applyTheme(getPreferredTheme());
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = document.body.dataset.theme === "light" ? "dark" : "light";
    window.localStorage.setItem(themeStorageKey, next);
    applyTheme(next);
  });
}

function setupAvatarSprite() {
  const viewport = document.getElementById("terminal-avatar-art");
  if (!viewport) return;

  const nativeFrameWidth = 627;
  const frameOffsets = [0, 7.5, 14.5, 22.5];
  const framePositions = [0, 33.333, 66.667, 100];
  let frame = 0;

  function renderFrame() {
    const correction = (frameOffsets[frame] * viewport.clientWidth) / nativeFrameWidth;
    viewport.style.backgroundPosition = `calc(${framePositions[frame]}% + ${correction}px) center`;
  }

  renderFrame();
  if (!reduceMotion) {
    window.setInterval(() => {
      if (document.hidden) return;
      frame = (frame + 1) % 4;
      renderFrame();
    }, 310);
  }
  window.addEventListener("resize", renderFrame);
}

function setupClock() {
  const clock = document.getElementById("hero-clock");
  function update() {
    const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date());
    clock.textContent = `${time} IST`;
  }
  update();
  window.setInterval(() => { if (!document.hidden) update(); }, 30000);
}

function setupWorkspaceTracking() {
  const sections = document.querySelectorAll("[data-workspace-id]");
  const links = document.querySelectorAll(".wm-workspace");
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    const active = visible.target.dataset.workspaceId;
    links.forEach((link) => link.classList.toggle("is-active", link.dataset.workspace === active));
  }, { rootMargin: "-25% 0px -60%", threshold: [0, 0.15, 0.4] });
  sections.forEach((section) => observer.observe(section));

  const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("is-inview", entry.isIntersecting));
  }, { threshold: 0.25 });
  document.querySelectorAll(".project-row").forEach((project) => projectObserver.observe(project));
}

function setupScrollProgress() {
  const output = document.getElementById("wm-progress");
  let ticking = false;
  function update() {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    const value = range > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / range) * 100))) : 0;
    output.textContent = `${String(value).padStart(2, "0")}%`;
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();
}

function revealHero() {
  document.querySelectorAll(".reveal").forEach((item, index) => {
    window.setTimeout(() => item.classList.add("is-visible"), reduceMotion ? 0 : 110 * index);
  });
}

function setupAsciiProcess() {
  const output = document.querySelector(".ascii-process");
  if (!output || reduceMotion) return;
  let index = 0;
  window.setInterval(() => {
    if (document.hidden || !output.closest(".project-row")?.classList.contains("is-inview")) return;
    index = (index + 1) % cakeFrames.length;
    output.textContent = cakeFrames[index];
  }, 900);
}

function setupSecretTerminal() {
  const overlay = document.getElementById("secret-terminal");
  const output = document.getElementById("secret-terminal-body");
  const close = document.getElementById("secret-terminal-close");
  const labLink = document.querySelector(".wm-kernel");
  let buffer = "";
  let resetTimer;
  let loadTimer;

  function closeTerminal() {
    window.clearTimeout(loadTimer);
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
  }

  function showLines(lines, delay = 0) {
    output.innerHTML = "";
    lines.forEach((line, index) => {
      const item = typeof line === "string" ? { text: line } : line;
      const row = createElement("p", `secret-terminal-line${item.tone ? ` secret-terminal-line-${item.tone}` : ""}`, item.text);
      if (delay) row.style.opacity = "0";
      output.append(row);
      if (delay) window.setTimeout(() => { row.style.opacity = "1"; }, index * delay);
    });
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    close.focus();
  }

  function launchLab(command) {
    showLines([
      { text: `$ ${command}` },
      { text: "[ok] mounting /lab", tone: "ok" },
      { text: "[warn] snake.bin overclocked itself", tone: "warn" },
      { text: "[danger] pet.proc acquired root snacks", tone: "danger" },
      { text: "[ok] chmod +x harmless-chaos.sh", tone: "ok" },
      { text: "[warn] locomotive warming up in /dev/null", tone: "warn" },
      { text: "[danger] cowsay confidence exceeds safe limits", tone: "danger" },
      { text: "[danger] purge.exe detected meeting_that_could_be_email", tone: "danger" },
      { text: "[warn] whimsy buffer at 97%", tone: "warn" },
      { text: "launching /lab ...", tone: "ok" }
    ], 310);
    loadTimer = window.setTimeout(() => { window.location.href = "lab.html"; }, 3600);
  }

  labLink.addEventListener("click", (event) => {
    event.preventDefault();
    launchLab("exec tty6");
  });

  window.addEventListener("keydown", (event) => {
    if (overlay.classList.contains("is-open") && event.key === "Escape") {
      closeTerminal();
      return;
    }
    if (event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
    buffer = `${buffer}${event.key.toLowerCase()}`.slice(-28);
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => { buffer = ""; }, 4200);

    ["cd /lab", "./sidequest", "lab"].some((command) => {
      if (!buffer.endsWith(command)) return false;
      launchLab(command);
      buffer = "";
      return true;
    });

    Object.entries(secretTerminalCommands).some(([command, lines]) => {
      if (!buffer.endsWith(command)) return false;
      showLines(lines);
      buffer = "";
      return true;
    });
  });

  close.addEventListener("click", closeTerminal);
  overlay.addEventListener("click", (event) => { if (event.target === overlay) closeTerminal(); });
}

renderProfile();
renderSkills();
renderProjects();
renderContact();
setupTheme();
setupAvatarSprite();
setupClock();
setupWorkspaceTracking();
setupScrollProgress();
setupAsciiProcess();
setupSecretTerminal();
revealHero();
