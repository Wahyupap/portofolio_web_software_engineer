const PORTFOLIO_EMAIL = "steven.codestack@gmail.com";

const PROJECTS = [
  {
    index: "01",
    category: "systems",
    title: "Ledger — Multi-Tenant Billing API",
    subtitle: "Backend System",
    year: "2025",
    summary:
      "A multi-tenant subscription billing API with idempotent webhooks, per-tenant rate limits, and an audit trail built for compliance-heavy customers.",
    role: "Backend Engineer",
    stack: ["TypeScript", "Node.js", "PostgreSQL", "AWS"],
    impact: "Cut invoice errors by 38%",
    architecture:
      "API layer built on Node.js and TypeScript, with a PostgreSQL schema partitioned by tenant. Webhook delivery uses an outbox pattern and a retry queue, so failed events are never lost. AWS Lambda handles scheduled usage aggregation.",
    highlights: [
      "Introduced an outbox table that guarantees exactly-once webhook delivery.",
      "Reduced average invoice generation time from 4s to 900ms via indexed reads.",
      "Wrote 140+ integration tests covering retry, rollback, and edge cases.",
    ],
    visualType: "gateway",
    repo: "https://github.com/StevenCodeStack",
  },
  {
    index: "02",
    category: "product",
    title: "Arduinolog — IoT Sensor Dashboard",
    subtitle: "Full-Stack Product",
    year: "2024",
    summary:
      "A real-time dashboard for monitoring Arduino-based environmental sensors, with live charts, alerting, and CSV export for offline analysis.",
    role: "Full-Stack Developer",
    stack: ["React", "Node.js", "MongoDB", "SQLite"],
    impact: "Monitors 50+ sensors in real time",
    architecture:
      "Node.js service ingests MQTT messages from Arduino nodes and streams them via WebSocket to a React frontend. MongoDB stores historical readings; SQLite caches recent samples on edge gateways for low-latency access.",
    highlights: [
      "Built WebSocket streaming layer that updates charts in under 200ms.",
      "Added anomaly alerts that notify via email when sensors drift outside thresholds.",
      "Shipped a compact edge gateway using an Arduino Yún and SQLite.",
    ],
    visualType: "shelflife",
    repo: "https://github.com/StevenCodeStack",
  },
  {
    index: "03",
    category: "product",
    title: "Nota — Collaborative Notes App",
    subtitle: "Full-Stack Product",
    year: "2024",
    summary:
      "A real-time collaborative note editor with offline support, conflict-free syncing, and markdown export.",
    role: "Full-Stack Developer",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Redis"],
    impact: "Supports 200 concurrent editors",
    architecture:
      "Next.js handles the frontend and server-side rendering. A Node.js gateway manages WebSocket sessions and uses a CRDT-based merge strategy to resolve edits. Redis stores presence state and ephemeral cursors; PostgreSQL persists note history with versioned snapshots.",
    highlights: [
      "Implemented offline-first editing with automatic resync on reconnect.",
      "Reduced initial load time to 1.1s on 3G using route-level code splitting.",
      "Added markdown export, shareable links, and role-based access control.",
    ],
    visualType: "mindlog",
    repo: "https://github.com/StevenCodeStack",
  },
  {
    index: "04",
    category: "systems",
    title: "Stoa — Job Queue & Scheduler",
    subtitle: "Backend System",
    year: "2023",
    summary:
      "A lightweight job queue and scheduler for Node.js services, with retry policies, dead-letter queues, and first-class observability.",
    role: "Backend Engineer",
    stack: ["TypeScript", "Node.js", "PostgreSQL", "Redis"],
    impact: "Processes 1.2M jobs/month",
    architecture:
      "Redis-backed priority queue with a PostgreSQL audit log. Workers pull jobs in batches and respect per-job concurrency limits. Scheduler emits retries based on exponential backoff and moves unrecoverable jobs to a dead-letter stream.",
    highlights: [
      "Added structured tracing via OpenTelemetry across job lifecycles.",
      "Cut worker CPU usage by 27% through batched Lua scripts.",
      "Published an open-source version with 40+ GitHub stars.",
    ],
    visualType: "gateway",
    repo: "https://github.com/StevenCodeStack",
  },
  {
    index: "05",
    category: "product",
    title: "Catur — Chess Study Companion",
    subtitle: "Full-Stack Product",
    year: "2023",
    summary:
      "A personal chess study app for tracking openings, replaying games from PGN files, and drilling puzzles based on your weakest lines.",
    role: "Solo Developer",
    stack: ["React", "Node.js", "SQLite", "AWS"],
    impact: "1,200+ puzzle sessions logged",
    architecture:
      "React frontend with a custom SVG board renderer. A Node.js API parses PGN files, indexes openings in SQLite, and schedules puzzle sessions based on spaced-repetition rules. Hosted on AWS with S3 for game archives.",
    highlights: [
      "Built a PGN parser handling 10k+ games in under a second.",
      "Added spaced-repetition drill scheduling with 92% session completion rate.",
      "Styled a fully keyboard-accessible board for users who can't use a mouse.",
    ],
    visualType: "shelflife",
    repo: "https://github.com/StevenCodeStack",
  },
];

let activeCategory = "all";
let activeSkill = null;

function buildCustomPreviewHTML(visualType) {
  if (visualType === "shelflife") {
    const heights = [42, 58, 49, 76, 65, 88, 92, 61, 48, 35, 22, 18];
    const bars = heights
      .map(
        (h, idx) =>
          `<div class="custom-ui-bar ${idx >= 9 ? "is-alert" : ""}" style="height:${h}%"></div>`,
      )
      .join("");
    return `
      <div class="custom-ui">
        <div class="custom-ui-head">
          <span>SHELFLIFE · FORECAST ENGINE</span>
          <span class="accent">3 SKUS AT RISK</span>
        </div>
        <div class="custom-ui-bars">${bars}</div>
        <div class="custom-ui-foot">
          <span>WASTE <strong>-34.0%</strong></span>
          <span>COVERAGE <strong>14 DAYS</strong></span>
          <span>CONFIDENCE <strong style="color:var(--red)">96.4%</strong></span>
        </div>
      </div>
    `;
  }

  if (visualType === "gateway") {
    const routes = [
      { path: "POST /v2/checkout", p99: "0.8ms", status: "200" },
      { path: "GET  /v2/ledger", p99: "0.9ms", status: "200" },
      { path: "POST /v2/tokens", p99: "1.1ms", status: "429" },
    ]
      .map(
        (r) => `
        <div class="custom-ui-route">
          <span>${r.path}</span>
          <span>
            <span style="color:var(--mute);margin-right:10px">${r.p99}</span>
            <span style="color:${r.status === "429" ? "var(--red)" : "var(--bone)"}">${r.status}</span>
          </span>
        </div>
      `,
      )
      .join("");

    return `
      <div class="custom-ui">
        <div class="custom-ui-head">
          <span>GATEWAY · EDGE ROUTER</span>
          <span class="accent">5.0M REQ / DAY</span>
        </div>
        <div class="custom-ui-routes">${routes}</div>
        <div class="custom-ui-foot">
          <span>RUST · TOKIO · GRPC</span>
          <strong>UPTIME 99.99%</strong>
        </div>
      </div>
    `;
  }

  if (visualType === "mindlog") {
    return `
      <div class="custom-ui">
        <div class="custom-ui-head">
          <span>MINDLOG · E2EE VAULT</span>
          <span class="accent">XCHACHA20</span>
        </div>
        <div class="custom-ui-vault">
          <div class="vault-side">
            <div class="vault-line is-red"></div>
            <div class="vault-line"></div>
            <div class="vault-line" style="width:80%"></div>
            <div class="vault-line" style="width:60%"></div>
          </div>
          <div class="vault-main">
            <div>
              <div class="vault-title">NOVEMBER 28 — FIELD NOTES</div>
              <div class="vault-line"></div>
              <div class="vault-line" style="width:85%"></div>
              <div class="vault-line" style="width:68%"></div>
            </div>
            <div style="font-size:9px;color:var(--mute)">KEY VERIFIED · SYNCED LOCALLY</div>
          </div>
        </div>
        <div class="custom-ui-foot">
          <span>ZERO-KNOWLEDGE</span>
          <strong>IOS · ANDROID · DESKTOP</strong>
        </div>
      </div>
    `;
  }

  return `
    <div class="custom-ui" style="justify-content:center;align-items:center;background:linear-gradient(135deg,#7A0E14,#260608,#080808)">
      <span style="font-family:var(--font-display);font-size:2rem;letter-spacing:0.06em;text-transform:uppercase">${visualType}</span>
    </div>
  `;
}

function buildThumbnailNode(project) {
  if (project.image) {
    const img = document.createElement("img");
    img.src = project.image;
    img.alt = `${project.title} — ${project.subtitle}`;
    img.referrerPolicy = "no-referrer";
    img.loading = "lazy";
    img.addEventListener("error", () => {
      const parent = img.parentElement;
      if (parent) {
        parent.innerHTML = buildCustomPreviewHTML(project.visualType);
      }
    });
    return img;
  }

  const wrapper = document.createElement("div");
  wrapper.style.height = "100%";
  wrapper.style.width = "100%";
  wrapper.innerHTML = buildCustomPreviewHTML(project.visualType);
  return wrapper;
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const empty = document.getElementById("projects-empty");
  const clearSkillBtn = document.getElementById("clear-skill-filter");
  const activeSkillLabel = document.getElementById("active-skill-label");

  if (!grid || !empty) return;

  if (clearSkillBtn && activeSkillLabel) {
    if (activeSkill) {
      activeSkillLabel.textContent = `Stack: ${activeSkill}`;
      clearSkillBtn.hidden = false;
    } else {
      clearSkillBtn.hidden = true;
    }
  }

  document.querySelectorAll(".filter-tab").forEach((btn) => {
    const cat = btn.getAttribute("data-category");
    btn.classList.toggle("is-active", cat === activeCategory);
  });

  document.querySelectorAll(".skill-btn").forEach((btn) => {
    const skill = btn.getAttribute("data-skill");
    const isPressed = Boolean(
      activeSkill && skill && skill.toLowerCase() === activeSkill.toLowerCase(),
    );
    btn.classList.toggle("is-active", isPressed);
    btn.setAttribute("aria-pressed", String(isPressed));
  });

  const filtered = PROJECTS.filter((project) => {
    const matchesCategory =
      activeCategory === "all" || project.category === activeCategory;
    const matchesSkill =
      !activeSkill ||
      project.stack.some(
        (tech) => tech.toLowerCase() === activeSkill.toLowerCase(),
      );
    return matchesCategory && matchesSkill;
  });

  grid.innerHTML = "";

  if (filtered.length === 0) {
    empty.hidden = false;
    return;
  }

  empty.hidden = true;

  filtered.forEach((project) => {
    const article = document.createElement("article");
    article.className = "project-card";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "project-card-btn";
    button.setAttribute("aria-label", `View ${project.title} case study`);
    button.addEventListener("click", () => openProjectModal(project));

    const thumb = document.createElement("div");
    thumb.className = "project-thumb";
    thumb.appendChild(buildThumbnailNode(project));

    const scrim = document.createElement("div");
    scrim.className = "project-thumb-scrim";
    scrim.setAttribute("aria-hidden", "true");
    thumb.appendChild(scrim);

    const body = document.createElement("div");
    body.className = "project-card-body";
    body.innerHTML = `
      <div>
        <div class="project-title-row">
          <div class="project-title-left">
            <span class="project-idx">${project.index}</span>
            <h3 class="project-name">${project.title}</h3>
          </div>
          <svg class="project-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </div>
        <p class="project-subtitle">${project.subtitle}</p>
        <p class="project-summary">${project.summary}</p>
      </div>
      <div class="project-stack">${project.stack.join(" · ")}</div>
    `;

    button.appendChild(thumb);
    button.appendChild(body);
    article.appendChild(button);

    const sweep = document.createElement("span");
    sweep.className = "project-sweep";
    sweep.setAttribute("aria-hidden", "true");
    article.appendChild(sweep);

    grid.appendChild(article);
  });
}

function openProjectModal(project) {
  const modal = document.getElementById("project-modal");
  const modalMedia = document.getElementById("modal-media");
  const modalIndex = document.getElementById("modal-index");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const modalYear = document.getElementById("modal-year");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalRepo = document.getElementById("modal-repo");
  const modalRole = document.getElementById("modal-role");
  const modalStack = document.getElementById("modal-stack");
  const modalImpact = document.getElementById("modal-impact");
  const modalArchitecture = document.getElementById("modal-architecture");
  const modalHighlights = document.getElementById("modal-highlights");

  if (
    !modal ||
    !modalMedia ||
    !modalIndex ||
    !modalSubtitle ||
    !modalYear ||
    !modalTitle ||
    !modalSummary ||
    !modalRepo ||
    !modalRole ||
    !modalStack ||
    !modalImpact ||
    !modalArchitecture ||
    !modalHighlights
  ) {
    return;
  }

  modalIndex.textContent = project.index;
  modalSubtitle.textContent = project.subtitle;
  modalYear.textContent = project.year;
  modalTitle.textContent = project.title;
  modalSummary.textContent = project.summary;
  modalRepo.setAttribute("href", project.repoUrl);
  modalRole.textContent = project.role;
  modalStack.textContent = project.stack.join(" · ");
  modalImpact.textContent = project.impact;
  modalArchitecture.textContent = project.architecture;

  modalMedia.innerHTML = "";
  modalMedia.appendChild(buildThumbnailNode(project));

  modalHighlights.innerHTML = project.highlights
    .map(
      (item, idx) =>
        `<li><span class="hi-num">0${idx + 1}</span><span>${item}</span></li>`,
    )
    .join("");

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  const closeBtn = document.getElementById("modal-close");
  closeBtn?.focus();
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

function initImageFallbacks() {
  document.querySelectorAll("img[data-fallback-target]").forEach((img) => {
    img.addEventListener("error", () => {
      const targetId = img.getAttribute("data-fallback-target");
      if (targetId) {
        const fallback = document.getElementById(targetId);
        if (fallback) fallback.hidden = false;
      }
      if (img instanceof HTMLElement) {
        img.hidden = true;
      }
    });
  });
}

function initStatCountUp() {
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const statEls = Array.from(
    document.querySelectorAll(".stat-num[data-target]"),
  );
  if (prefersReduced || statEls.length === 0) return;

  const targets = statEls.map((el) => ({
    el,
    target: Number(el.getAttribute("data-target") || "0"),
    suffix: el.getAttribute("data-suffix") || "",
  }));

  const start = performance.now();
  const duration = 850;

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    targets.forEach((item) => {
      const current = Math.max(1, Math.round(item.target * eased));
      item.el.textContent = `${current}${item.suffix}`;
    });
    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-nav");
  if (!toggle || !drawer) return;

  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isExpanded));
    toggle.setAttribute(
      "aria-label",
      !isExpanded ? "Close navigation menu" : "Open navigation menu",
    );
    drawer.hidden = isExpanded;
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
      drawer.hidden = true;
    });
  });
}

function initFilters() {
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCategory = tab.getAttribute("data-category") || "all";
      renderProjects();
    });
  });

  document.querySelectorAll(".skill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const skill = btn.getAttribute("data-skill");
      if (!skill) return;
      activeSkill = activeSkill === skill ? null : skill;
      if (activeSkill) {
        activeCategory = "all";
        document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
      }
      renderProjects();
    });
  });

  document
    .getElementById("clear-skill-filter")
    ?.addEventListener("click", () => {
      activeSkill = null;
      renderProjects();
    });

  document
    .getElementById("reset-filters-btn")
    ?.addEventListener("click", () => {
      activeCategory = "all";
      activeSkill = null;
      renderProjects();
    });
}

function initModalEvents() {
  const modal = document.getElementById("project-modal");
  const panel = document.getElementById("modal-panel");
  const closeBtn = document.getElementById("modal-close");

  closeBtn?.addEventListener("click", closeProjectModal);
  modal?.addEventListener("click", closeProjectModal);
  panel?.addEventListener("click", (e) => e.stopPropagation());

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
    }
  });
}

function initContactActions() {
  const copyBtn = document.getElementById("copy-email-btn");
  const copyIcon = document.getElementById("copy-icon");
  const checkIcon = document.getElementById("check-icon");
  const copyLabel = document.getElementById("copy-email-label");

  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_EMAIL);
      if (copyIcon) copyIcon.hidden = true;
      if (checkIcon) checkIcon.hidden = false;
      if (copyLabel) copyLabel.textContent = "Email Copied";
      setTimeout(() => {
        if (copyIcon) copyIcon.hidden = false;
        if (checkIcon) checkIcon.hidden = true;
        if (copyLabel) copyLabel.textContent = "Copy Email Address";
      }, 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_EMAIL}`;
    }
  });

  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!(form instanceof HTMLFormElement) || !statusEl) return;

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
      statusEl.hidden = false;
      statusEl.className = "form-status is-error";
      statusEl.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <span>Please enter your name, a valid email address, and a message.</span>
      `;
      return;
    }

    statusEl.hidden = false;
    statusEl.className = "form-status";
    statusEl.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
      <span>Opening your email client with your message prepared.</span>
    `;

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${PORTFOLIO_EMAIL}?subject=${subject}&body=${body}`;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initImageFallbacks();
  initStatCountUp();
  initMobileMenu();
  initFilters();
  initModalEvents();
  initContactActions();
  renderProjects();
});
