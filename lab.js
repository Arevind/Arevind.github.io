const themeStorageKey = "rvnd-theme";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const startedAt = Date.now();

const viewMeta = {
  overview: { process: "overview.proc", pid: "0610" },
  snake: { process: "snake.bin", pid: "2048" },
  pet: { process: "pet.proc", pid: "3003" },
  signal: { process: "signal.fm", pid: "7373" },
  purge: { process: "purge.exe", pid: "9009" }
};

const fortunes = [
  "Every bug becomes documentation if you stare at it long enough.",
  "Local-first is a lifestyle, not just an architecture choice.",
  "The cleanest deploy is the one you can explain half-asleep.",
  "Small tools with good taste age surprisingly well.",
  "There is no cloud. It is just someone else's very nervous computer."
];

const petStates = {
  calm: { art: " /\\_/\\\n( o.o )\n > ^ <", mini: "/\\_/\\\n( o.o )", status: "monitoring tty6", mood: "curious", bubble: "hello, human." },
  walk: { art: " /\\_/\\\n( o.o )\n / > <", mini: "/\\_/\\\n( o.o )", status: "patrolling memory", mood: "busy", bubble: "brb. important patrol." },
  zoom: { art: " /\\_/\\\n( >.< )\n >>^<<", mini: "/\\_/\\\n( >.< )", status: "maximum zoomies", mood: "turbo", bubble: "CPU LIMITS ARE A MYTH" },
  sleep: { art: " /\\_/\\  z\n( -.- ) z\n > _ <", mini: "/\\_/\\\n( -.- ) z", status: "conserving cpu", mood: "sleepy", bubble: "suspend --now" },
  compile: { art: " /\\_/\\\n( 0.0 )\n<[###]>", mini: "/\\_/\\\n( 0.0 )", status: "compiling nonsense", mood: "focused", bubble: "0 errors. somehow." },
  judge: { art: " /\\_/\\\n( -.- )\n > ^ <", mini: "/\\_/\\\n( -.- )", status: "judging tabs", mood: "skeptical", bubble: "spaces. obviously." },
  feed: { art: " /\\_/\\\n( ^.^ )\n > o <", mini: "/\\_/\\\n( ^.^ )", status: "snack acquired", mood: "delighted", bubble: "cronch." },
  play: { art: " /\\_/\\  *\n( o.o ) /\n > ^ <", mini: "/\\_/\\\n( ^o^ )", status: "hunting cursor", mood: "feral", bubble: "the dot is mine." }
};

const logEntries = [
  "pet.proc inspected port 8080",
  "snake.bin increased clock speed",
  "purge.exe found suspicious vibes",
  "whimsy governor holding at 97%",
  "seriousness.service failed successfully",
  "cat-video codec loaded into memory"
];

const commandDeck = {
  neofetch: [
    "rvnd@lab",
    "os       portfolio linux",
    "kernel   curiosity-6.1",
    "shell    cmd with terminal envy",
    "uptime   suspiciously long",
    "theme    phosphor / paper"
  ].join("\n"),
  htop: [
    "PID   CPU   PROCESS",
    "0610   4%   overview.proc",
    "3003  18%   pet.proc",
    "7373  73%   cat-video-decoder",
    "9999  99%   curiosity"
  ].join("\n"),
  sl: [
    "      ====        ________                ___________",
    "  _D _|  |_______/        \\__I_I_____===__|_________|",
    "   |(_)---  |   H\\________/ |   |        =|___ ___|",
    "   /     |  |   H  |  |     |   |         ||_| |_||",
    "  |______|__|___H__|__|_____/____|_________||_| |_||"
  ].join("\n"),
  cowsay: [
    " __________",
    "< ship it >",
    " ----------",
    "        \\   ^__^",
    "         \\  (oo)\\_______",
    "            (__)\\       )\\/\\",
    "                ||----w |",
    "                ||     ||"
  ].join("\n")
};

function applyTheme(theme) {
  document.body.setAttribute("data-theme", theme);
  document.getElementById("lab-theme-value").textContent = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#f3efe6" : "#070b0a";
}

function setupTheme() {
  const saved = localStorage.getItem(themeStorageKey);
  const preferred = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  applyTheme(saved === "light" || saved === "dark" ? saved : preferred);
  document.getElementById("lab-theme-toggle").addEventListener("click", () => {
    const next = document.body.getAttribute("data-theme") === "light" ? "dark" : "light";
    localStorage.setItem(themeStorageKey, next);
    applyTheme(next);
  });
}

function showView(name) {
  if (!viewMeta[name]) return;
  document.querySelectorAll("[data-view]").forEach((view) => {
    const active = view.dataset.view === name;
    view.hidden = !active;
    view.classList.toggle("is-active", active);
  });
  document.querySelectorAll("[data-view-target]").forEach((button) => {
    const active = button.dataset.viewTarget === name;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.getElementById("active-process").textContent = viewMeta[name].process;
  document.getElementById("active-pid").textContent = viewMeta[name].pid;
  document.getElementById("lab-now").textContent = viewMeta[name].process;
  if (name === "snake") document.getElementById("lab-snake-board").focus?.();
}

function setupLauncher() {
  document.querySelectorAll("[data-view-target]").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.viewTarget));
  });
}

function setupSystemStatus() {
  const clock = document.getElementById("lab-clock");
  const uptime = document.getElementById("lab-uptime");
  const tick = () => {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const elapsed = Math.floor((Date.now() - startedAt) / 1000);
    const hours = String(Math.floor(elapsed / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0");
    const seconds = String(elapsed % 60).padStart(2, "0");
    uptime.textContent = `${hours}:${minutes}:${seconds}`;
  };
  tick();
  window.setInterval(tick, 1000);
}

function renderPet(stateName) {
  const state = petStates[stateName] || petStates.calm;
  document.getElementById("lab-pet").textContent = state.art;
  document.getElementById("lab-pet-status").textContent = `status // ${state.status}`;
  document.getElementById("mini-pet").textContent = state.mini;
  document.getElementById("mini-pet-status").textContent = state.status;
  document.getElementById("lab-mood").textContent = state.mood;
  document.getElementById("pet-bubble").textContent = state.bubble;
}

function setupPet() {
  const shell = document.getElementById("pet-shell");
  const hungerOutput = document.getElementById("pet-hunger");
  const energyOutput = document.getElementById("pet-energy");
  const hungerBar = document.getElementById("pet-hunger-bar");
  const energyBar = document.getElementById("pet-energy-bar");
  let hunger = 82;
  let energy = 74;
  let petX = 50;

  function renderVitals() {
    hunger = Math.max(0, Math.min(100, hunger));
    energy = Math.max(0, Math.min(100, energy));
    hungerOutput.value = `${Math.round(hunger)}%`;
    energyOutput.value = `${Math.round(energy)}%`;
    hungerBar.style.width = `${hunger}%`;
    energyBar.style.width = `${energy}%`;
  }

  function movePet() {
    const nextX = 24 + Math.random() * 52;
    shell.classList.toggle("is-flipped", nextX < petX);
    petX = nextX;
    shell.style.setProperty("--pet-x", `${petX}%`);
  }

  document.querySelectorAll("[data-pet-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.petAction;
      if (action === "feed") hunger += 24;
      if (action === "sleep") energy += 28;
      if (action === "play") {
        hunger -= 8;
        energy -= 10;
        movePet();
      }
      if (action === "compile") energy -= 6;
      renderVitals();
      renderPet(action);
    });
  });
  renderPet("calm");
  renderVitals();
  if (!reduceMotion) {
    window.setInterval(() => {
      if (document.hidden) return;
      hunger -= 1.5;
      energy -= 1;
      const states = hunger < 25 ? ["judge", "calm"] : energy < 20 ? ["sleep"] : ["calm", "walk", "zoom", "judge", "compile"];
      const nextState = states[Math.floor(Math.random() * states.length)];
      if (nextState === "walk" || nextState === "zoom") movePet();
      renderVitals();
      renderPet(nextState);
    }, 4200);
  }
}

function setupLogStream() {
  const output = document.getElementById("lab-log-stream");
  const lines = [];
  let logIndex = 0;
  const addLine = () => {
    const time = new Date().toLocaleTimeString([], { minute: "2-digit", second: "2-digit" });
    lines.push(`<span><b>${time}</b> ${logEntries[logIndex % logEntries.length]}</span>`);
    logIndex += 1;
    if (lines.length > 7) lines.shift();
    output.innerHTML = lines.join("");
  };
  addLine();
  addLine();
  if (!reduceMotion) {
    window.setInterval(() => {
      if (!document.hidden) addLine();
    }, 2200);
  }
}

function setupSignal() {
  const wave = document.getElementById("scope-wave");
  const frequency = document.getElementById("signal-frequency");
  const gain = document.getElementById("signal-gain");
  const frequencyValue = document.getElementById("frequency-value");
  const gainValue = document.getElementById("gain-value");
  const score = document.getElementById("signal-score");
  const status = document.getElementById("signal-status");
  const bars = Array.from({ length: 72 }, () => {
    const bar = document.createElement("i");
    bar.className = "scope-bar";
    wave.appendChild(bar);
    return bar;
  });
  let phase = 0;

  function renderSignal() {
    const hz = Number(frequency.value);
    const power = Number(gain.value);
    const frequencyDistance = Math.abs(73 - hz);
    const gainDistance = Math.abs(68 - power);
    const lock = Math.max(0, Math.round(100 - frequencyDistance * 2.2 - gainDistance * 0.7));
    frequencyValue.value = `${hz.toFixed(1)} MHz`;
    gainValue.value = `${power}%`;
    score.textContent = `lock ${String(lock).padStart(2, "0")}%`;
    status.textContent = lock >= 96
      ? "status // SIGNAL LOCKED // cat video classified: excellent"
      : lock >= 70
        ? "status // carrier detected // tiny paws visible"
        : "status // tune frequency to acquire the very important cat video";
    bars.forEach((bar, index) => {
      const signal = Math.sin(index * (hz / 150) + phase);
      const noise = Math.sin(index * 1.91 + phase * 0.4) * (frequencyDistance / 75);
      const height = Math.max(2, Math.abs(signal + noise) * power);
      bar.style.setProperty("--bar-height", `${height}%`);
    });
    phase += 0.18;
  }

  frequency.addEventListener("input", renderSignal);
  gain.addEventListener("input", renderSignal);
  renderSignal();
  if (!reduceMotion) {
    window.setInterval(() => {
      if (!document.hidden && !document.querySelector('[data-view="signal"]').hidden) renderSignal();
    }, 90);
  }
}

function setupPurge() {
  const start = document.getElementById("purge-start");
  const idle = document.getElementById("purge-idle");
  const grid = document.getElementById("purge-grid");
  const scoreOutput = document.getElementById("purge-score");
  const status = document.getElementById("purge-status");
  const processNames = ["crypto_miner.exe", "meeting_that_could_be_email", "segfault_gremlin", "infinite_loop.sh", "npm_audit_panic", "mystery_tab_47"];
  let score = 0;
  let misses = 0;
  let running = false;
  let spawnTimer;

  function finish() {
    running = false;
    clearTimeout(spawnTimer);
    grid.replaceChildren();
    idle.classList.remove("is-hidden");
    idle.querySelector("strong").textContent = misses >= 3 ? "kernel survived. barely." : "memory clean.";
    idle.querySelector("span").textContent = `final score ${score} // escaped ${misses}`;
    start.textContent = "scan again";
    status.textContent = `status // purge complete // score ${score}`;
  }

  function spawnProcess() {
    if (!running || document.hidden) {
      spawnTimer = setTimeout(spawnProcess, 500);
      return;
    }
    const process = document.createElement("button");
    const pid = Math.floor(1000 + Math.random() * 8999);
    const name = processNames[Math.floor(Math.random() * processNames.length)];
    const memory = Math.floor(18 + Math.random() * 78);
    process.type = "button";
    process.className = "corrupt-process";
    process.style.left = `${3 + Math.random() * 18}%`;
    process.style.top = `${8 + Math.random() * 72}%`;
    process.innerHTML = `<span>${pid}</span><span>${name}</span><span>${memory}%</span><span>corrupt</span>`;
    grid.appendChild(process);
    const lifetime = Math.max(950, 2600 - score * 22);
    const escapeTimer = setTimeout(() => {
      if (!process.isConnected) return;
      process.remove();
      misses += 1;
      status.textContent = `status // warning: process escaped // ${3 - misses} lives left`;
      if (misses >= 3) finish();
    }, lifetime);
    process.addEventListener("click", () => {
      clearTimeout(escapeTimer);
      process.classList.add("is-killed");
      score += 1;
      scoreOutput.textContent = String(score).padStart(3, "0");
      status.textContent = `status // kill -9 ${pid} // clean hit`;
      setTimeout(() => process.remove(), 260);
    }, { once: true });
    spawnTimer = setTimeout(spawnProcess, Math.max(460, 1050 - score * 12));
  }

  start.addEventListener("click", () => {
    score = 0;
    misses = 0;
    running = true;
    scoreOutput.textContent = "000";
    idle.classList.add("is-hidden");
    status.textContent = "status // scanning memory // kill amber processes";
    spawnProcess();
  });
}

function setupCommands() {
  const form = document.getElementById("command-form");
  const input = document.getElementById("command-input");
  const output = document.getElementById("command-output");
  const viewCommands = { overview: "overview", snake: "snake", pet: "pet", signal: "signal", purge: "purge" };

  function runCommand(raw) {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    if (viewCommands[command]) {
      showView(viewCommands[command]);
      output.textContent = `$ ${command}\nstarted ${viewMeta[command].process}`;
      return;
    }
    if (command === "cd .." || command === "cd /home" || command === "exit") {
      output.textContent = "$ cd ..\nreturning to /home ...";
      window.setTimeout(() => { window.location.href = "index.html"; }, 500);
      return;
    }
    if (command === "help") {
      output.textContent = "processes: overview snake pet signal purge  //  commands: fortune neofetch htop sl cowsay clear cd ..";
      return;
    }
    if (command === "fortune") {
      output.textContent = `$ fortune\n${fortunes[Math.floor(Math.random() * fortunes.length)]}`;
      return;
    }
    if (command === "clear") {
      output.textContent = "";
      return;
    }
    if (commandDeck[command]) {
      output.textContent = `$ ${command}\n${commandDeck[command]}`;
      return;
    }
    output.textContent = `bash: ${command}: command not found. Try help, unless chaos was the goal.`;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    runCommand(input.value);
    input.value = "";
  });
}

function setupSnake() {
  const board = document.getElementById("lab-snake-board");
  const status = document.getElementById("lab-snake-status");
  const start = document.getElementById("snake-start");
  const reset = document.getElementById("snake-reset");
  const scoreOutput = document.getElementById("snake-score");
  const speedOutput = document.getElementById("snake-speed");
  const width = 20;
  const height = 12;
  let snake;
  let direction;
  let food;
  let timer;
  let running;
  let score;
  let speed;

  const randomFood = () => {
    let next;
    do {
      next = { x: Math.floor(Math.random() * width), y: Math.floor(Math.random() * height) };
    } while (snake.some((part) => part.x === next.x && part.y === next.y));
    return next;
  };

  function render() {
    const head = direction.x === 1 ? "&gt;" : direction.x === -1 ? "&lt;" : direction.y === -1 ? "^" : "v";
    const rows = [];
    board.style.setProperty("--snake-cols", width + 2);
    const border = `<span class="lab-snake-cell is-border">+</span>${Array.from({ length: width }, () => '<span class="lab-snake-cell is-border">-</span>').join("")}<span class="lab-snake-cell is-border">+</span>`;
    rows.push(`<span class="lab-snake-row">${border}</span>`);
    for (let y = 0; y < height; y += 1) {
      let cells = '<span class="lab-snake-cell is-border">|</span>';
      for (let x = 0; x < width; x += 1) {
        const index = snake.findIndex((part) => part.x === x && part.y === y);
        if (food.x === x && food.y === y) cells += '<span class="lab-snake-cell is-food">*</span>';
        else if (index === 0) cells += `<span class="lab-snake-cell is-head">${head}</span>`;
        else if (index > 0) cells += '<span class="lab-snake-cell is-body">o</span>';
        else cells += '<span class="lab-snake-cell">&nbsp;</span>';
      }
      rows.push(`<span class="lab-snake-row">${cells}<span class="lab-snake-cell is-border">|</span></span>`);
    }
    rows.push(`<span class="lab-snake-row">${border}</span>`);
    board.innerHTML = rows.join("");
    scoreOutput.textContent = String(score).padStart(3, "0");
    speedOutput.textContent = `${speed}x`;
    status.textContent = `status // score ${score} // ${running ? "running" : "idle"}`;
  }

  function resetGame() {
    clearInterval(timer);
    snake = [{ x: 5, y: 6 }, { x: 4, y: 6 }, { x: 3, y: 6 }];
    direction = { x: 1, y: 0 };
    score = 0;
    speed = 1;
    running = false;
    food = randomFood();
    render();
    status.textContent = "status // press start, then use arrow keys or WASD";
  }

  function tick() {
    if (document.hidden) return;
    const next = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
    if (next.x < 0 || next.x >= width || next.y < 0 || next.y >= height || snake.some((part) => part.x === next.x && part.y === next.y)) {
      running = false;
      clearInterval(timer);
      render();
      status.textContent = `status // game over // score ${score}`;
      return;
    }
    snake.unshift(next);
    if (next.x === food.x && next.y === food.y) {
      score += 1;
      speed = Math.min(5, 1 + Math.floor(score / 3));
      food = randomFood();
      clearInterval(timer);
      timer = setInterval(tick, Math.max(85, 190 - (speed - 1) * 22));
    } else {
      snake.pop();
    }
    render();
  }

  function startGame() {
    if (running) return;
    running = true;
    clearInterval(timer);
    timer = setInterval(tick, Math.max(85, 190 - (speed - 1) * 22));
    render();
  }

  window.addEventListener("keydown", (event) => {
    if (document.querySelector('[data-view="snake"]').hidden || event.target instanceof HTMLInputElement) return;
    const next = {
      ArrowUp: { x: 0, y: -1 },
      ArrowDown: { x: 0, y: 1 },
      ArrowLeft: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 },
      w: { x: 0, y: -1 },
      s: { x: 0, y: 1 },
      a: { x: -1, y: 0 },
      d: { x: 1, y: 0 }
    }[event.key];
    if (!next) return;
    event.preventDefault();
    if (direction.x + next.x === 0 && direction.y + next.y === 0) return;
    direction = next;
    if (!running) startGame();
  });
  start.addEventListener("click", startGame);
  reset.addEventListener("click", resetGame);
  document.querySelectorAll("[data-snake-direction]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = {
        up: { x: 0, y: -1 },
        down: { x: 0, y: 1 },
        left: { x: -1, y: 0 },
        right: { x: 1, y: 0 }
      }[button.dataset.snakeDirection];
      if (direction.x + next.x === 0 && direction.y + next.y === 0) return;
      direction = next;
      if (!running) startGame();
    });
  });
  resetGame();
}

setupTheme();
setupLauncher();
setupSystemStatus();
setupPet();
setupLogStream();
setupSignal();
setupPurge();
setupCommands();
setupSnake();
