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

const state = {
  lens: "balanced",
  filter: "all",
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
  renderProjects();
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
        highlightOps ? "OPS PRIORITY" : `${mod.items.length} ITEMS`
      )
    );

    const title = el("h3", "skill-title", mod.title);
    const chips = el("div", "chip-grid");
    chips.append(...mod.items.map((item) => el("span", "chip", item)));

    card.append(bar, title, chips);
    return card;
  });

  grid.replaceChildren(...cards);
}

function getSortedFilteredProjects() {
  const filtered =
    state.filter === "all"
      ? [...PROJECTS]
      : PROJECTS.filter((p) => p.category === state.filter);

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
  document.getElementById("count-all").textContent = String(PROJECTS.length);
  const videoCount = PROJECTS.filter((p) => p.category === "video-motion").length;
  document.getElementById("count-video").textContent = String(videoCount);

  const items = getSortedFilteredProjects();
  const cards = items.map((proj) => {
    const card = el("article", "bento-card project-card");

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
      li.append(el("span", "cert-name", c.name), el("span", "cert-year", c.year));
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
      label: "Jump to Capability Matrix",
      group: "NAV",
      run: () => document.getElementById("skills").scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Jump to Selected Projects",
      group: "NAV",
      run: () => document.getElementById("projects").scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Jump to Experience & Certifications",
      group: "NAV",
      run: () => document.getElementById("credentials").scrollIntoView({ behavior: "smooth" }),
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
      label: "Filter Projects: Video & Motion",
      group: "FILTER",
      run: () => {
        state.filter = "video-motion";
        document
          .querySelectorAll(".filter-btn")
          .forEach((b) => b.classList.toggle("is-active", b.dataset.filter === "video-motion"));
        renderProjects();
        document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
      },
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

function bindEvents() {
  document.querySelectorAll(".lens-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLens(btn.dataset.lens);
      showToast(`View: ${PROFILE.lenses[btn.dataset.lens].shortLabel}`);
    });
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.toggle("is-active", b === btn));
      renderProjects();
    });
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
  renderProjects();
  renderCredentials();
  bindEvents();
}

init();
