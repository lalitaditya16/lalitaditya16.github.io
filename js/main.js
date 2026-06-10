// Shared behavior: nav, scroll reveal, dynamic rendering.

// --- Mobile nav ---
const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
if (toggle) {
  toggle.addEventListener("click", () => navLinks.classList.toggle("open"));
}

// --- Active nav link ---
const page = document.body.dataset.page;
document.querySelectorAll(".nav-links a").forEach((a) => {
  if (a.dataset.page === page) a.classList.add("active");
});

// --- Scroll reveal (declared before any rendering that uses it) ---
let observer;
function observeReveals() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }
  document.querySelectorAll(".reveal:not(.visible)").forEach((el) => observer.observe(el));
}

// --- Project card template ---
function projectCard(p) {
  const live = p.live
    ? `<a href="${p.live}" target="_blank" rel="noopener">live demo ↗</a>`
    : "";
  const metrics = p.metrics ? `<div class="project-metrics">${p.metrics}</div>` : "";
  return `
    <article class="project-card reveal">
      <div class="project-top">
        <h3>${p.name}</h3>
        <span class="project-year">${p.year}</span>
      </div>
      ${metrics}
      <p>${p.description}</p>
      <div class="project-tags">
        ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>
      <div class="project-links">
        <a href="${p.repo}" target="_blank" rel="noopener">github ↗</a>
        ${live}
      </div>
    </article>`;
}

// --- Featured projects (home) ---
const featuredEl = document.getElementById("featured-projects");
if (featuredEl) {
  featuredEl.innerHTML = PROJECTS.filter((p) => p.featured)
    .map(projectCard)
    .join("");
}

// --- All projects with filters (projects page) ---
const allEl = document.getElementById("all-projects");
if (allEl) {
  const render = (cat) => {
    const list = cat === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
    allEl.innerHTML = list.map(projectCard).join("");
    observeReveals();
  };
  render("all");
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelector(".filter-btn.active").classList.remove("active");
      btn.classList.add("active");
      render(btn.dataset.filter);
    });
  });
}

// --- Timeline (about page) ---
function timelineItem(item) {
  return `
    <div class="timeline-item reveal">
      <div class="timeline-when">${item.when}</div>
      <div>
        <h3 class="timeline-role">${item.role}</h3>
        <div class="timeline-org">${item.org}</div>
        <div class="timeline-body">
          <ul>${item.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
        </div>
      </div>
    </div>`;
}

const expEl = document.getElementById("experience-timeline");
if (expEl) expEl.innerHTML = EXPERIENCE.map(timelineItem).join("");

const eduEl = document.getElementById("education-timeline");
if (eduEl) eduEl.innerHTML = EDUCATION.map(timelineItem).join("");

// --- Skills (about page) ---
const skillsEl = document.getElementById("skills-grid");
if (skillsEl) {
  skillsEl.innerHTML = SKILLS.map(
    (s) => `
    <div class="skill-group reveal">
      <h3>${s.group}</h3>
      <div class="project-tags">
        ${s.items.map((i) => `<span class="tag">${i}</span>`).join("")}
      </div>
    </div>`
  ).join("");
}

// --- Observe any reveals present in static markup ---
observeReveals();

// --- Footer year ---
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// --- Terminal typing (home hero) ---
const term = document.getElementById("terminal");
if (term) {
  const LINES = [
    { text: ">>> import lalit", cls: "t-in" },
    { text: ">>> lalit.describe()", cls: "t-in" },
    { text: "role      Data Scientist / AI-ML Engineer", cls: "t-out" },
    { text: "school    UMD · M.S. Data Science · 3.87", cls: "t-out" },
    { text: "focus     GenAI · ML · dashboards · pipelines", cls: "t-out" },
    { text: "shipped   4 AI products, end to end", cls: "t-out" },
    { text: "status    open to work", cls: "t-out t-accent" },
    { text: ">>> ", cls: "t-in" },
  ];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cursor = '<span class="t-cursor"></span>';

  if (reduced) {
    term.innerHTML =
      LINES.map((l) => `<span class="${l.cls}">${l.text}</span>`).join("\n") + cursor;
  } else {
    let li = 0;
    let ci = 0;
    let done = "";
    const tick = () => {
      const line = LINES[li];
      // Output lines appear whole; input lines type character by character.
      if (line.cls.includes("t-out")) {
        done += `<span class="${line.cls}">${line.text}</span>\n`;
        li++;
        ci = 0;
        term.innerHTML = done + cursor;
        if (li < LINES.length) setTimeout(tick, 90);
        return;
      }
      ci++;
      term.innerHTML =
        done + `<span class="${line.cls}">${line.text.slice(0, ci)}</span>` + cursor;
      if (ci < line.text.length) {
        setTimeout(tick, 34);
      } else {
        done += `<span class="${line.cls}">${line.text}</span>\n`;
        li++;
        ci = 0;
        if (li < LINES.length) setTimeout(tick, line.text.endsWith("()") ? 420 : 220);
        else term.innerHTML = done.trimEnd() + cursor;
      }
    };
    setTimeout(tick, 500);
  }
}

// --- Sensor signal waveform (home hero background) ---
const canvas = document.getElementById("signal");
if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ctx = canvas.getContext("2d");
  let w, h;
  const resize = () => {
    w = canvas.width = canvas.offsetWidth * devicePixelRatio;
    h = canvas.height = canvas.offsetHeight * devicePixelRatio;
  };
  resize();
  window.addEventListener("resize", resize);

  let t = 0;
  // Composite of three sines, like the vibration signals from sensor work.
  const sample = (x, phase) =>
    Math.sin(x * 0.008 + phase) * 0.5 +
    Math.sin(x * 0.021 + phase * 1.7) * 0.3 +
    Math.sin(x * 0.043 + phase * 0.6) * 0.2;

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const mid = h * 0.55;
    const amp = h * 0.28;
    for (const [phase, alpha] of [[t, 0.22], [t * 0.7 + 2, 0.08]]) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4 * devicePixelRatio) {
        const y = mid + sample(x, phase) * amp;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(240, 180, 41, ${alpha})`;
      ctx.lineWidth = 1.2 * devicePixelRatio;
      ctx.stroke();
    }
    t += 0.012;
    requestAnimationFrame(draw);
  };
  draw();
}

// --- Keyboard navigation: h / p / a / c ---
const ROUTES = { h: "index.html", p: "projects.html", a: "about.html", c: "contact.html" };
document.addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const target = ROUTES[e.key.toLowerCase()];
  if (target) window.location.href = target;
});
