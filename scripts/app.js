import {
  PROFILE,
  TELEMETRY_ITEMS,
  SKILL_MODULES,
  PROJECTS,
  EXPERIENCE,
  PUBLICATION,
  CERTIFICATIONS,
  EDUCATION,
  ACHIEVEMENTS,
} from "../data/portfolio.js";
import {
  createArchitectureDiagram,
  drawDomainRadar,
  initOpsTerminal,
} from "./visuals.js";

const state = {
  lens: "balanced",
  filter: "all",
  search: "",
  skillFilter: null,
  cmdIndex: 0,
};

let toastTimer = null;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    showToast(`Copy manually: ${text}`);
  }
}

function readInitialLens() {
  const params = new URLSearchParams(window.location.search);
  const focus = params.get("focus");
  if (focus && PROFILE.lenses[focus]) {
    state.lens = focus;
  }
}

function setLens(nextLens, updateUrl = true) {
  if (!PROFILE.lenses[nextLens]) return;
  state.lens = nextLens;

  if (updateUrl) {
    const url = new URL(window.location.href);
    if (nextLens === "balanced") {
      url.searchParams.delete("focus");
    } else {
      url.searchParams.set("focus", nextLens);
    }
    window.history.replaceState({}, "", url);
  }

  renderLensUI();
  renderSkills();
  renderFlagship();
  renderProjects();
  drawDomainRadar(document.getElementById("domain-radar"), state.lens);
}

function setCategoryFilter(filter) {
  state.filter = filter;
  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.toggle("is-active", b.dataset.filter === filter));
  renderProjects();
}

function toggleSkillFilter(skillQuery) {
  state.skillFilter = state.skillFilter === skillQuery ? null : skillQuery;
  renderSkills();
  renderProjects();

  if (state.skillFilter) {
    showToast(`Filtered projects by "${state.skillFilter}"`);
    document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
  }
}

function renderLensUI() {
  const lensData = PROFILE.lenses[state.lens];

  document.getElementById("hero-headline").textContent = lensData.headline;
  document.getElementById("hero-summary").textContent = lensData.summary;
  document.getElementById("hero-status-text").textContent = lensData.statusText;

  const highlightsEl = document.getElementById("hero-highlights");
  highlightsEl.replaceChildren(
    ...lensData.highlightSkills.map((skill) => el("span", "chip chip--accent", skill))
  );

  document.querySelectorAll(".lens-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lens === state.lens);
  });
}

function renderTelemetry() {
  const list = document.getElementById("telemetry-list");
  const rows = TELEMETRY_ITEMS.map((item) => {
    const row = el("div", "telemetry-row");
    row.append(
      el("dt", "", item.key),
      el("dd", item.tone !== "neutral" ? `tone-${item.tone}` : "", item.value)
    );
    return row;
  });
  list.replaceChildren(...rows);
}

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  const ordered = [...SKILL_MODULES].sort((a, b) => {
    if (state.lens === "ops") return Number(b.opsRelevant) - Number(a.opsRelevant);
    if (state.lens === "swe") return Number(a.opsRelevant) - Number(b.opsRelevant);
    return 0;
  });

  const cards = ordered.map((mod) => {
    const highlightOps = state.lens === "ops" && mod.opsRelevant;
    const card = el(
      "article",
      `bento-card skill-card${highlightOps ? " is-highlighted" : ""}`
    );

    const bar = el("div", "card-bar");
    bar.append(
      el("span", "mono card-tag", mod.code),
      el(
        "span",
        `mono ${highlightOps ? "accent-emerald" : "muted"}`,
        highlightOps ? "OPS PRIORITY" : `${mod.items.length} SKILLS`
      )
    );

    const title = el("h3", "skill-title", mod.title);
    const chips = el("div", "chip-grid");
    chips.append(
      ...mod.items.map((item) => {
        const isSelected = state.skillFilter === item.query;
        const btn = el(
          "button",
          `chip chip--interactive${isSelected ? " chip--selected" : ""}`,
          item.label
        );
        btn.type = "button";
        btn.title = `Filter projects using ${item.label}`;
        btn.addEventListener("click", () => toggleSkillFilter(item.query));
        return btn;
      })
    );

    card.append(bar, title, chips);
    return card;
  });

  grid.replaceChildren(...cards);
}

function renderFlagship() {
  const grid = document.getElementById("flagship-grid");
  const featured = PROJECTS.filter((p) => p.featured);

  if (state.lens === "ops") {
    featured.sort((a, b) => a.opsPriority - b.opsPriority);
  } else if (state.lens === "swe") {
    featured.sort((a, b) => a.swePriority - b.swePriority);
  } else {
    featured.sort((a, b) => Number(a.index) - Number(b.index));
  }

  const cards = featured.map((proj) => {
    const card = el("article", "bento-card flagship-card");

    const topWrap = el("div");
    const bar = el("div", "card-bar");
    bar.append(
      el("span", "mono card-tag", `BLUEPRINT // ${proj.index}`),
      el("span", "mono accent-cyan", proj.year)
    );

    const title = el("h3", "project-title", proj.title);
    const summary = el("p", "project-summary", proj.summary);

    topWrap.append(bar, title, summary);

    const diagram = createArchitectureDiagram(proj.architecture);
    if (diagram) topWrap.append(diagram);

    const calloutText =
      state.lens === "ops"
        ? proj.opsNote
        : state.lens === "swe"
        ? proj.sweNote
        : proj.opsNote || proj.sweNote;

    if (calloutText) {
      const callout = el("div", "lens-callout");
      callout.style.marginTop = "12px";
      const label = el(
        "strong",
        "",
        state.lens === "ops"
          ? "OPS & RELIABILITY LENS"
          : state.lens === "swe"
          ? "SOFTWARE ARCHITECTURE LENS"
          : "SYSTEM DESIGN NOTE"
      );
      callout.append(label, document.createTextNode(calloutText));
      topWrap.append(callout);
    }

    const footer = el("div", "project-footer");
    const actions = el("div", "project-actions");
    const inspectBtn = el("button", "btn btn-sm btn-primary", "Open Full Spec");
    inspectBtn.type = "button";
    inspectBtn.addEventListener("click", () => openSpecModal(proj));
    actions.append(inspectBtn);

    if (proj.repo) {
      const link = el("a", "project-link", "GitHub Repo ↗");
      link.href = proj.repo;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      actions.append(link);
    }
    footer.append(actions);

    card.append(topWrap, footer);
    return card;
  });

  grid.replaceChildren(...cards);
}

function projectMatchesQuery(proj, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  const haystack = [
    proj.title,
    proj.summary,
    proj.categoryLabel,
    proj.roleType,
    ...(proj.stack || []),
    ...(proj.highlights || []),
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(q);
}

function getSortedFilteredProjects() {
  const filtered = PROJECTS.filter((p) => {
    const matchesCat =
      state.filter === "all"
        ? true
        : state.filter === "tech-only"
        ? p.category !== "video-motion"
        : p.category === state.filter;

    const matchesSearch = projectMatchesQuery(p, state.search);
    const matchesSkill = projectMatchesQuery(p, state.skillFilter);
    return matchesCat && matchesSearch && matchesSkill;
  });

  if (state.lens === "ops") {
    filtered.sort((a, b) => a.opsPriority - b.opsPriority);
  } else if (state.lens === "swe") {
    filtered.sort((a, b) => a.swePriority - b.swePriority);
  } else {
    filtered.sort((a, b) => Number(a.index) - Number(b.index));
  }
  return filtered;
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const techCount = PROJECTS.filter((p) => p.category !== "video-motion").length;
  const videoCount = PROJECTS.filter((p) => p.category === "video-motion").length;

  document.getElementById("count-all").textContent = String(PROJECTS.length);
  document.getElementById("count-tech").textContent = String(techCount);
  document.getElementById("count-video").textContent = String(videoCount);

  const skillPill = document.getElementById("active-skill-pill");
  if (state.skillFilter) {
    skillPill.hidden = false;
    document.getElementById("active-skill-name").textContent = state.skillFilter;
  } else {
    skillPill.hidden = true;
  }

  const items = getSortedFilteredProjects();

  if (items.length === 0) {
    const empty = el("div", "bento-card empty-state");
    empty.append(
      el("h3", "project-title", "No matching projects found"),
      el(
        "p",
        "project-summary",
        "Try clearing the search query or skill filter to view all projects."
      )
    );
    const resetBtn = el("button", "btn btn-sm btn-secondary", "Reset Filters");
    resetBtn.type = "button";
    resetBtn.style.alignSelf = "center";
    resetBtn.addEventListener("click", () => {
      state.search = "";
      state.skillFilter = null;
      document.getElementById("project-search").value = "";
      setCategoryFilter("all");
      renderSkills();
    });
    empty.append(resetBtn);
    grid.replaceChildren(empty);
    return;
  }

  const cards = items.map((proj, idx) => {
    const isVideo = proj.category === "video-motion";
    const card = el(
      "article",
      `bento-card project-card${isVideo ? " project-card--video" : ""}`
    );
    card.style.setProperty("--stagger-i", String(Math.min(idx, 8)));

    const topWrap = el("div");
    const topBar = el("div", "project-top");
    topBar.append(
      el("span", "project-index", `${proj.index} // ${proj.categoryLabel.toUpperCase()}`),
      el("span", "project-meta", `${proj.year} · ${proj.roleType}`)
    );

    const title = el("h3", "project-title", proj.title);
    const summary = el("p", "project-summary", proj.summary);

    topWrap.append(topBar, title);

    if (proj.thumbnail) {
      const thumbBtn = el("button", "video-thumb");
      thumbBtn.type = "button";
      thumbBtn.setAttribute("aria-label", `Preview ${proj.title}`);
      thumbBtn.addEventListener("click", () => openSpecModal(proj));

      const img = el("img");
      img.src = proj.thumbnail;
      img.alt = `${proj.title} YouTube thumbnail`;
      img.loading = "lazy";

      const badge = el(
        "span",
        "video-play-badge mono",
        proj.isShort ? "▶ PLAY SHORT" : "▶ PLAY PREVIEW"
      );

      thumbBtn.append(img, badge);
      topWrap.append(thumbBtn);
    }

    const bullets = el("ul", "bullet-list");
    bullets.append(...proj.highlights.slice(0, 2).map((b) => el("li", "", b)));

    topWrap.append(summary, bullets);

    const footer = el("div", "project-footer");
    const stackWrap = el("div", "chip-grid");
    stackWrap.append(...proj.stack.slice(0, 5).map((t) => el("span", "chip", t)));

    const actions = el("div", "project-actions");
    const inspectBtn = el(
      "button",
      "btn btn-sm btn-secondary",
      proj.youtubeId ? "Watch & Details" : "Inspect Spec"
    );
    inspectBtn.type = "button";
    inspectBtn.addEventListener("click", () => openSpecModal(proj));

    actions.append(inspectBtn);

    if (proj.repo) {
      const repoLink = el("a", "project-link", "GitHub Repo ↗");
      repoLink.href = proj.repo;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
      actions.append(repoLink);
    } else if (proj.mediaUrl) {
      const mediaLink = el("a", "project-link", proj.mediaLabel || "Watch Video ↗");
      mediaLink.href = proj.mediaUrl;
      mediaLink.target = "_blank";
      mediaLink.rel = "noopener noreferrer";
      actions.append(mediaLink);
    } else {
      actions.append(el("span", "mono muted", "Academic Team Build"));
    }

    footer.append(stackWrap, actions);
    card.append(topWrap, footer);
    return card;
  });

  grid.replaceChildren(...cards);
}

function renderCredentials() {
  const expContainer = document.getElementById("experience-content");
  const expNodes = EXPERIENCE.map((exp) => {
    const wrap = el("div");
    const header = el("div", "exp-header");
    header.append(
      el("h3", "exp-role", exp.role),
      el("p", "exp-company", `${exp.company} · ${exp.domain}`)
    );
    const list = el("ul", "bullet-list");
    list.append(...exp.bullets.map((b) => el("li", "", b)));
    wrap.append(header, list);

    const diagram = createArchitectureDiagram(exp.architecture);
    if (diagram) {
      diagram.style.marginTop = "14px";
      wrap.append(diagram);
    }
    return wrap;
  });
  expContainer.replaceChildren(...expNodes);

  const pubContainer = document.getElementById("publication-content");
  pubContainer.replaceChildren(
    el("h3", "pub-title", PUBLICATION.title),
    el("p", "pub-authors", `${PUBLICATION.authors} · ${PUBLICATION.venue}`),
    el("p", "project-summary", PUBLICATION.summary)
  );

  const certList = el("ul", "cert-list");
  certList.append(
    ...CERTIFICATIONS.map((c) => {
      const li = el("li", "cert-item");
      const top = el("div", "cert-top");
      top.append(el("span", "cert-name", c.name), el("span", "cert-year", c.year));
      li.append(top, el("div", "cert-focus", c.focus));
      return li;
    })
  );
  document.getElementById("certifications-content").replaceChildren(certList);

  const eduList = el("ul", "edu-list");
  eduList.append(
    ...EDUCATION.map((e) => {
      const li = el("li", "edu-item");
      li.append(
        el("div", "edu-school", e.institution),
        el("div", "edu-program", e.program),
        el("div", "edu-period", e.period)
      );
      return li;
    })
  );
  document.getElementById("education-content").replaceChildren(eduList);

  const achList = el("ul", "ach-list");
  achList.append(...ACHIEVEMENTS.map((a) => el("li", "", a)));
  document.getElementById("achievements-content").replaceChildren(achList);
}

function openSpecModal(proj) {
  const modal = document.getElementById("spec-modal");
  const meta = document.getElementById("spec-modal-meta");
  const body = document.getElementById("spec-modal-body");

  meta.textContent = `SPEC // ${proj.index} · ${proj.year} · ${proj.categoryLabel.toUpperCase()}`;

  const title = el("h3", "project-title");
  title.id = "spec-modal-title";
  title.textContent = proj.title;

  const summary = el("p", "project-summary", proj.summary);
  const nodes = [title, summary];

  if (proj.youtubeId) {
    const embedWrap = el(
      "div",
      `video-embed${proj.isShort ? " video-embed--short" : ""}`
    );
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${proj.youtubeId}`;
    iframe.title = `${proj.title} — YouTube video player`;
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    embedWrap.append(iframe);
    nodes.push(embedWrap);
  }

  const diagram = createArchitectureDiagram(proj.architecture);
  if (diagram) {
    diagram.style.marginBottom = "16px";
    nodes.push(diagram);
  }

  if (proj.opsNote || proj.sweNote) {
    const lensBox = el("div", "lens-callout");
    lensBox.style.marginBottom = "16px";
    const text =
      state.lens === "ops" && proj.opsNote
        ? proj.opsNote
        : state.lens === "swe" && proj.sweNote
        ? proj.sweNote
        : proj.opsNote || proj.sweNote;
    const label = el(
      "strong",
      "",
      state.lens === "ops"
        ? "IT OPERATIONS PERSPECTIVE"
        : state.lens === "swe"
        ? "SOFTWARE ENGINEERING PERSPECTIVE"
        : "SYSTEM & ENGINEERING NOTE"
    );
    lensBox.append(label, document.createTextNode(text));
    nodes.push(lensBox);
  }

  const sectionLabel = el(
    "p",
    "mono card-tag",
    proj.youtubeId ? "PRODUCTION & EDITING NOTES" : "ARCHITECTURE & CONTRIBUTIONS"
  );
  const list = el("ul", "bullet-list");
  list.append(...proj.highlights.map((h) => el("li", "", h)));

  const stackLabel = el("p", "mono card-tag");
  stackLabel.style.marginTop = "18px";
  stackLabel.textContent = proj.youtubeId ? "TOOLS & FORMAT" : "TECHNOLOGIES";

  const stackChips = el("div", "chip-grid");
  stackChips.append(...proj.stack.map((s) => el("span", "chip chip--accent", s)));

  const actionRow = el("div", "hero-actions");
  actionRow.style.marginTop = "20px";
  if (proj.repo) {
    const link = el("a", "btn btn-primary", "Open Repository on GitHub ↗");
    link.href = proj.repo;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    actionRow.append(link);
  } else if (proj.mediaUrl) {
    const link = el("a", "btn btn-primary", "Open on YouTube ↗");
    link.href = proj.mediaUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    actionRow.append(link);
  }

  nodes.push(sectionLabel, list, stackLabel, stackChips, actionRow);
  body.replaceChildren(...nodes);
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
}

function closeSpecModal() {
  const modal = document.getElementById("spec-modal");
  document.getElementById("spec-modal-body").replaceChildren();
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
}

/* Command Palette */
function buildCommands() {
  const commands = [
    {
      label: "Switch Focus: Balanced (Ops + Dev)",
      group: "LENS",
      run: () => {
        setLens("balanced");
        showToast("Focus switched to Balanced (Ops + Dev)");
      },
    },
    {
      label: "Switch Focus: IT Ops & Platforms",
      group: "LENS",
      run: () => {
        setLens("ops");
        showToast("Focus switched to IT Ops & Platforms");
      },
    },
    {
      label: "Switch Focus: Software Engineering",
      group: "LENS",
      run: () => {
        setLens("swe");
        showToast("Focus switched to Software Engineering");
      },
    },
    {
      label: "Jump to Overview",
      group: "NAV",
      run: () => document.getElementById("overview").scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Jump to Interactive Capability Matrix",
      group: "NAV",
      run: () => document.getElementById("skills").scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Jump to Flagship Blueprints",
      group: "NAV",
      run: () => document.getElementById("flagship").scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Jump to Projects & Video Showcase",
      group: "NAV",
      run: () => document.getElementById("projects").scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Jump to Credentials",
      group: "NAV",
      run: () => document.getElementById("credentials").scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Jump to Interactive Ops Console",
      group: "NAV",
      run: () => document.getElementById("console").scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Filter Projects: Tech & Ops Only (10)",
      group: "FILTER",
      run: () => {
        setCategoryFilter("tech-only");
        document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: "Filter Projects: Video & Motion (7)",
      group: "FILTER",
      run: () => {
        setCategoryFilter("video-motion");
        document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: `Copy Email (${PROFILE.email})`,
      group: "ACTION",
      run: () => copyText(PROFILE.email, "Email copied to clipboard"),
    },
    {
      label: "Open GitHub Profile",
      group: "LINK",
      run: () => window.open(PROFILE.links.github, "_blank", "noopener,noreferrer"),
    },
    {
      label: "Open LinkedIn Profile",
      group: "LINK",
      run: () => window.open(PROFILE.links.linkedin, "_blank", "noopener,noreferrer"),
    },
    {
      label: "Open Salesforce Trailblazer",
      group: "LINK",
      run: () => window.open(PROFILE.links.trailblazer, "_blank", "noopener,noreferrer"),
    },
    {
      label: "Open YouTube Channel",
      group: "LINK",
      run: () => window.open(PROFILE.links.youtube, "_blank", "noopener,noreferrer"),
    },
  ];

  PROJECTS.forEach((p) => {
    commands.push({
      label: `Inspect Project: ${p.title} (${p.year})`,
      group: "PROJECT",
      run: () => openSpecModal(p),
    });
  });

  return commands;
}

function getFilteredCommands(query) {
  const q = query.trim().toLowerCase();
  const all = buildCommands();
  if (!q) return all;
  return all.filter(
    (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
  );
}

function renderCommandList() {
  const input = document.getElementById("cmd-input");
  const list = document.getElementById("cmd-list");
  const items = getFilteredCommands(input.value);

  if (state.cmdIndex >= items.length) state.cmdIndex = 0;

  if (items.length === 0) {
    list.replaceChildren(el("li", "cmd-item", "No matching command found."));
    return;
  }

  const nodes = items.map((cmd, idx) => {
    const li = el("li", `cmd-item${idx === state.cmdIndex ? " is-selected" : ""}`);
    li.setAttribute("role", "option");
    li.append(el("span", "", cmd.label), el("span", "cmd-item__group", cmd.group));
    li.addEventListener("click", () => {
      closeCmdModal();
      cmd.run();
    });
    return li;
  });

  list.replaceChildren(...nodes);
}

function openCmdModal() {
  const modal = document.getElementById("cmd-modal");
  const input = document.getElementById("cmd-input");
  state.cmdIndex = 0;
  input.value = "";
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  renderCommandList();
  input.focus();
}

function closeCmdModal() {
  const modal = document.getElementById("cmd-modal");
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
}

function initEffects() {
  // Subtle spotlight cursor tracking on Bento cards
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".bento-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });

  // Scroll progress bar + active nav link + chapter rail
  const progressBar = document.getElementById("scroll-progress");
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".nav-links a[data-nav], .chapter-rail a[data-nav]")];

  const onScroll = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min((window.scrollY / maxScroll) * 100, 100) : 0;
    progressBar.style.width = `${pct}%`;

    const offset = window.scrollY + 180;
    let activeId = sections[0]?.id;
    for (const sec of sections) {
      if (sec.offsetTop <= offset) activeId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("is-active", a.dataset.nav === activeId);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal observer (make hero visible immediately on initial paint)
  const heroBand = document.getElementById("overview");
  if (heroBand) {
    requestAnimationFrame(() => heroBand.classList.add("is-visible"));
  }

  const revealTargets = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealTargets.forEach((t) => observer.observe(t));
  } else {
    revealTargets.forEach((t) => t.classList.add("is-visible"));
  }

  window.addEventListener("resize", () => {
    drawDomainRadar(document.getElementById("domain-radar"), state.lens, false);
  });
}

function bindEvents() {
  document.querySelectorAll(".lens-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLens(btn.dataset.lens);
      showToast(`View: ${PROFILE.lenses[btn.dataset.lens].shortLabel}`);
    });
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => setCategoryFilter(btn.dataset.filter));
  });

  document.getElementById("project-search").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProjects();
  });

  document.getElementById("clear-skill-filter").addEventListener("click", () => {
    state.skillFilter = null;
    renderSkills();
    renderProjects();
  });

  document.getElementById("copy-email-btn").addEventListener("click", () => {
    copyText(PROFILE.email, `Copied ${PROFILE.email}`);
  });

  document.getElementById("footer-copy-email").addEventListener("click", () => {
    copyText(PROFILE.email, `Copied ${PROFILE.email}`);
  });

  document.getElementById("copy-lens-url-btn").addEventListener("click", () => {
    copyText(window.location.href, "Copied shareable portfolio link");
  });

  document.getElementById("copy-ops-link").addEventListener("click", () => {
    const url = new URL(window.location.href);
    url.searchParams.set("focus", "ops");
    copyText(url.toString(), "Copied IT Ops (?focus=ops) link");
  });

  document.getElementById("spec-modal-close").addEventListener("click", closeSpecModal);
  document.getElementById("spec-modal").addEventListener("click", (e) => {
    if (e.target.id === "spec-modal") closeSpecModal();
  });

  document.getElementById("cmd-trigger").addEventListener("click", openCmdModal);
  document.getElementById("cmd-close").addEventListener("click", closeCmdModal);
  document.getElementById("cmd-modal").addEventListener("click", (e) => {
    if (e.target.id === "cmd-modal") closeCmdModal();
  });

  const cmdInput = document.getElementById("cmd-input");
  cmdInput.addEventListener("input", () => {
    state.cmdIndex = 0;
    renderCommandList();
  });

  cmdInput.addEventListener("keydown", (e) => {
    const items = getFilteredCommands(cmdInput.value);
    if (e.key === "ArrowDown" && items.length > 0) {
      e.preventDefault();
      state.cmdIndex = (state.cmdIndex + 1) % items.length;
      renderCommandList();
    } else if (e.key === "ArrowUp" && items.length > 0) {
      e.preventDefault();
      state.cmdIndex = (state.cmdIndex - 1 + items.length) % items.length;
      renderCommandList();
    } else if (e.key === "Enter" && items[state.cmdIndex]) {
      e.preventDefault();
      const chosen = items[state.cmdIndex];
      closeCmdModal();
      chosen.run();
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      const cmdModal = document.getElementById("cmd-modal");
      if (cmdModal.hidden) openCmdModal();
      else closeCmdModal();
    } else if (e.key === "Escape") {
      closeSpecModal();
      closeCmdModal();
    }
  });
}

function init() {
  readInitialLens();
  renderTelemetry();
  renderLensUI();
  renderSkills();
  renderFlagship();
  renderProjects();
  renderCredentials();
  drawDomainRadar(document.getElementById("domain-radar"), state.lens);
  initOpsTerminal({
    onFocusChange: (lens) => setLens(lens),
    onFilterChange: (filter) => setCategoryFilter(filter),
    onInspect: (proj) => openSpecModal(proj),
  });
  bindEvents();
  initEffects();
}

init();
