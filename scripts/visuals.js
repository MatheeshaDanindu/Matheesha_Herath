import { PROFILE, PROJECTS, CERTIFICATIONS } from "../data/portfolio.js";

/**
 * Render a clean architecture data-flow strip using DOM nodes and inline SVG arrows.
 */
export function createArchitectureDiagram(architecture) {
  if (!architecture || !Array.isArray(architecture.nodes)) return null;

  const wrap = document.createElement("div");
  wrap.className = "arch-diagram";

  const head = document.createElement("div");
  head.className = "arch-diagram__head";

  const label = document.createElement("span");
  label.className = "mono card-tag";
  label.textContent = "FLOW // ARCHITECTURE";

  const caption = document.createElement("span");
  caption.className = "mono muted arch-diagram__caption";
  caption.textContent = architecture.caption;

  head.append(label, caption);

  const track = document.createElement("div");
  track.className = "arch-track";

  architecture.nodes.forEach((node, idx) => {
    const box = document.createElement("div");
    box.className = "arch-node";

    const title = document.createElement("div");
    title.className = "arch-node__title";
    title.textContent = node.label;

    const sub = document.createElement("div");
    sub.className = "arch-node__sub mono";
    sub.textContent = node.sub;

    box.append(title, sub);
    track.append(box);

    if (idx < architecture.nodes.length - 1) {
      const arrow = document.createElement("div");
      arrow.className = "arch-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.innerHTML = `<svg viewBox="0 0 28 16" width="28" height="16" fill="none"><path d="M2 8h22m0 0-5-4.5M24 8l-5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      track.append(arrow);
    }
  });

  wrap.append(head, track);
  return wrap;
}

let radarAnimId = null;

/**
 * Draw a crisp high-DPI 5-axis domain coverage radar directly from real project counts,
 * with a smooth ease-out radial expansion animation.
 */
export function drawDomainRadar(canvas, lens = "balanced", animate = true) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  if (radarAnimId) {
    cancelAnimationFrame(radarAnimId);
    radarAnimId = null;
  }

  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const shouldAnimate = animate && !reducedMotion;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssW = canvas.clientWidth || 320;
  const cssH = 220;
  canvas.width = cssW * dpr;
  canvas.height = cssH * dpr;

  const axes = [
    { key: "web-systems", label: "Web & API" },
    { key: "enterprise-ops", label: "Ops & ERP" },
    { key: "python-hpc", label: "Python/HPC" },
    { key: "mobile-xr", label: "Mobile & XR" },
    { key: "video-motion", label: "Video/Motion" },
  ];

  const counts = axes.map((a) => PROJECTS.filter((p) => p.category === a.key).length);
  const maxVal = Math.max(...counts, 1);

  const cx = cssW / 2;
  const cy = cssH / 2 + 6;
  const radius = Math.min(cssW, cssH) * 0.33;
  const angleStep = (Math.PI * 2) / axes.length;
  const startAngle = -Math.PI / 2;

  const accentStroke =
    lens === "ops" ? "#10b981" : lens === "swe" ? "#38bdf8" : "#38bdf8";
  const accentFill =
    lens === "ops"
      ? "rgba(16, 185, 129, 0.22)"
      : lens === "swe"
      ? "rgba(56, 189, 248, 0.22)"
      : "rgba(56, 189, 248, 0.18)";

  function renderFrame(progress) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    for (let ring = 1; ring <= 3; ring++) {
      const r = (radius * ring) / 3;
      ctx.beginPath();
      axes.forEach((_, i) => {
        const ang = startAngle + i * angleStep;
        const x = cx + Math.cos(ang) * r;
        const y = cy + Math.sin(ang) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.font = '500 10.5px "JetBrains Mono", Consolas, monospace';
    ctx.textBaseline = "middle";
    axes.forEach((axis, i) => {
      const ang = startAngle + i * angleStep;
      const x = cx + Math.cos(ang) * radius;
      const y = cy + Math.sin(ang) * radius;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x, y);
      ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
      ctx.stroke();

      const lx = cx + Math.cos(ang) * (radius + 24);
      const ly = cy + Math.sin(ang) * (radius + 18);
      ctx.textAlign = Math.cos(ang) > 0.2 ? "left" : Math.cos(ang) < -0.2 ? "right" : "center";
      ctx.fillStyle = "#94a3b8";
      ctx.fillText(`${axis.label} (${counts[i]})`, lx, ly);
    });

    ctx.beginPath();
    axes.forEach((_, i) => {
      const norm = Math.max(counts[i] / maxVal, 0.25) * progress;
      const r = radius * norm;
      const ang = startAngle + i * angleStep;
      const x = cx + Math.cos(ang) * r;
      const y = cy + Math.sin(ang) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = accentFill;
    ctx.fill();
    ctx.strokeStyle = accentStroke;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    axes.forEach((_, i) => {
      const norm = Math.max(counts[i] / maxVal, 0.25) * progress;
      const r = radius * norm;
      const ang = startAngle + i * angleStep;
      const x = cx + Math.cos(ang) * r;
      const y = cy + Math.sin(ang) * r;

      ctx.beginPath();
      ctx.arc(x, y, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = accentStroke;
      ctx.fill();
    });
  }

  if (!shouldAnimate) {
    renderFrame(1);
    return;
  }

  const start = performance.now();
  const duration = 560;
  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    renderFrame(eased);
    if (t < 1) {
      radarAnimId = requestAnimationFrame(tick);
    } else {
      radarAnimId = null;
    }
  }
  radarAnimId = requestAnimationFrame(tick);
}

/**
 * Interactive Ops Terminal widget inside the page.
 */
export function initOpsTerminal({ onFocusChange, onFilterChange, onInspect }) {
  const output = document.getElementById("term-output");
  const form = document.getElementById("term-form");
  const input = document.getElementById("term-input");
  const quickBtns = document.querySelectorAll("[data-term-cmd]");

  if (!output || !form || !input) return;

  function appendLine(text, tone = "") {
    const line = document.createElement("div");
    line.className = `term-line${tone ? ` term-line--${tone}` : ""}`;
    line.textContent = text;
    output.append(line);
    output.scrollTop = output.scrollHeight;
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    appendLine(`matheesha@ops-dev:~$ ${cmd}`, "prompt");

    const lower = cmd.toLowerCase();
    const parts = lower.split(/\s+/);
    const head = parts[0];
    const arg = parts.slice(1).join(" ");

    if (head === "help") {
      appendLine("Commands: whoami | certs | ls projects | ls ops | ls video | focus <ops|swe|balanced> | open <name> | contact | clear", "info");
      return;
    }

    if (head === "clear") {
      output.replaceChildren();
      appendLine("Terminal cleared. Type 'help' for commands.", "muted");
      return;
    }

    if (head === "whoami") {
      appendLine(`${PROFILE.name} — ${PROFILE.degree} (${PROFILE.university}, ${PROFILE.graduation})`, "emerald");
      appendLine("Interned at CodeTerriers Pvt Ltd (Salesforce Apex, LWC, Experience Cloud, KPI Dashboards).");
      return;
    }

    if (head === "certs") {
      CERTIFICATIONS.forEach((c) => appendLine(`[VERIFIED ${c.year}] ${c.name}`, "amber"));
      return;
    }

    if (lower === "ls projects") {
      PROJECTS.filter((p) => p.category !== "video-motion").forEach((p) => {
        appendLine(`${p.index}  ${p.title.padEnd(32, " ")} [${p.categoryLabel}]`);
      });
      return;
    }

    if (lower === "ls ops") {
      const opsList = [...PROJECTS]
        .filter((p) => p.category !== "video-motion")
        .sort((a, b) => a.opsPriority - b.opsPriority)
        .slice(0, 5);
      opsList.forEach((p) => appendLine(`OPS#${p.opsPriority}  ${p.title} — ${p.roleType}`, "emerald"));
      onFilterChange("all");
      return;
    }

    if (lower === "ls video") {
      PROJECTS.filter((p) => p.category === "video-motion").forEach((p) => {
        appendLine(`${p.index}  ${p.title} (${p.roleType})`, "info");
      });
      onFilterChange("video-motion");
      return;
    }

    if (head === "focus" && ["ops", "swe", "balanced"].includes(arg)) {
      onFocusChange(arg);
      appendLine(`Switched portfolio lens -> ${PROFILE.lenses[arg].label}`, "emerald");
      return;
    }

    if (head === "open" && arg) {
      const match = PROJECTS.find(
        (p) => p.title.toLowerCase().includes(arg) || p.id.toLowerCase().includes(arg)
      );
      if (match) {
        appendLine(`Opening spec sheet: ${match.title}...`, "info");
        onInspect(match);
      } else {
        appendLine(`No project matching '${arg}'. Try 'ls projects'.`, "muted");
      }
      return;
    }

    if (head === "contact") {
      appendLine(`Email: ${PROFILE.email} | GitHub: ${PROFILE.links.github}`, "info");
      return;
    }

    appendLine(`Unknown command: '${cmd}'. Type 'help' to see available commands.`, "muted");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    runCommand(input.value);
    input.value = "";
  });

  quickBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      runCommand(btn.dataset.termCmd);
    });
  });

  appendLine("Ops Console initialized. Try 'whoami', 'certs', 'ls ops', or 'help'.", "muted");
}
