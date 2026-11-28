/* =========================================================
   ✏️  EDIT ME — everything personal lives in CONFIG.
   Change these values, save, and push to GitHub.
   ========================================================= */
const CONFIG = {
  name: "Jason Chong",
  handle: "yourname",                  // short name shown next to the mascot in the sidebar
  github: "whilejsontryingTrue",      // your GitHub username: loads avatar, stats, repos and calendar

  role: "Software Developer Newbie",
  location: "Selangor",
  about: "I like building small web things and learning new tools. This page collects my projects and notes.",
  hello: "Hope you enjoy your visit!",
  bio: "Writing code one panel at a time.",   // used when your GitHub bio is empty
  chapterTitle: "Hello, world",
  toneNote: "Meanwhile, somewhere in a terminal…",
  shout: "It works?!",

  blogUrl: "#",                        // link for "Blog" in the menu

  latestPost: {
    title: "How I drew my homepage like a manga page",
    excerpt: "Screentone with CSS gradients, focus lines with a little JavaScript, and an onigiri who refuses to sit still.",
    date: "November 2026",
    url: "#",
  },

  nowPlaying: {
    title: "Meditation",
    artist: "Monoman",
    length: "11:00",
    url: "#",
  },

  socials: [
    { label: "Email", url: "jasonchong@1utar.my" },
    { label: "X / Twitter", url: "https://x.com/yourname" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/yourname" },
  ],

  // Shown until GitHub loads, or if it can't load. [language, number of repos]
  languages: [["JavaScript", 9], ["Python", 6], ["HTML", 5], ["CSS", 4], ["C++", 2]],

  pinnedRepos: [],   // e.g. ["my-site", "todo-app"]. Leave empty to show your most-starred repos.
  maxRepos: 6,
};

/* Sample projects, shown only while `github` above is still the placeholder */
const DEMO_REPOS = [
  { name: "manga-homepage", description: "This website. A comic-panel personal page in plain HTML, CSS and JavaScript.", language: "JavaScript", stars: 12, pushed: "2026-11-20", url: "#" },
  { name: "pixel-weather", description: "A tiny weather app with hand-drawn icons.", language: "TypeScript", stars: 8, pushed: "2026-10-02", url: "#" },
  { name: "study-notes", description: "Notes from classes and tutorials, written in Markdown.", language: null, stars: 5, pushed: "2026-11-11", url: "#" },
  { name: "todo-cli", description: "A to-do list that lives in the terminal.", language: "Python", stars: 4, pushed: "2026-08-19", url: "#" },
  { name: "sketchbook", description: "Generative art experiments with canvas: screentone, ink splatter and focus lines.", language: "JavaScript", stars: 3, pushed: "2026-09-27", url: "#" },
  { name: "dotfiles", description: "My editor and terminal setup.", language: "Shell", stars: 1, pushed: "2026-07-04", url: "#" },
];

/* =========================================================
   You don't need to change anything below this line.
   ========================================================= */
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const IS_DEMO = !CONFIG.github || CONFIG.github === "your-github-username";
const ARROW = '<span class="arrow-btn" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span>';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pick = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
const isExternal = (url) => /^https?:\/\//.test(url);

/* Small seeded random generator, so the hand-drawn lines look the same on every visit */
function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- Fill the page with CONFIG ---------- */
function applyConfig() {
  const data = {
    ...CONFIG,
    githubUrl: `https://github.com/${CONFIG.github}`,
    intro: `Hi, I'm <strong>${esc(CONFIG.name)}</strong>! I'm a ${esc(CONFIG.role)} based in ${esc(CONFIG.location)}.`,
  };
  $$("[data-config]").forEach((el) => {
    const v = pick(data, el.dataset.config);
    if (v != null) el.textContent = v;
  });
  $$("[data-config-html]").forEach((el) => {
    const v = pick(data, el.dataset.configHtml);
    if (v != null) el.innerHTML = v;
  });
  $$("[data-config-href]").forEach((el) => {
    const v = pick(data, el.dataset.configHref);
    if (!v) return;
    el.href = v;
    if (isExternal(v)) { el.target = "_blank"; el.rel = "noopener"; }
  });

  document.title = `${CONFIG.name} — homepage`;
  $("#year").textContent = new Date().getFullYear();

  $("#social-links").innerHTML = CONFIG.socials
    .map((s) => `<li><a href="${esc(s.url)}"${isExternal(s.url) ? ' target="_blank" rel="noopener"' : ""}>${esc(s.label)}</a></li>`)
    .join("");
}

/* ---------- Light / dark pages ---------- */
function initTheme() {
  const root = document.documentElement;
  const btn = $(".theme-toggle");
  const label = () =>
    btn.setAttribute("aria-label", root.dataset.theme === "ink" ? "Switch to light pages" : "Switch to dark pages");
  label();
  btn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "ink" ? "paper" : "ink";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    label();
  });
}

/* ---------- Speed lines and focus lines (集中線) ---------- */
function drawLines(svg) {
  const w = svg.clientWidth;
  const h = svg.clientHeight;
  if (!w || !h) return;
  const r = rng(Number(svg.dataset.seed) || 1);
  let d = "";

  if (svg.dataset.lines === "focus") {
    const cx = w * (Number(svg.dataset.cx) || 0.5);
    const cy = h * (Number(svg.dataset.cy) || 0.5);
    const far = Math.hypot(w, h);
    const inner = Math.min(w, h) * 0.36;
    const pt = (a, rad) => `${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)}`;
    for (let i = 0; i < 170; i++) {
      const a = r() * Math.PI * 2;
      const spread = 0.003 + r() * 0.011;
      const tip = inner * (0.85 + r() * 0.95);
      d += `M${pt(a - spread, far)}L${pt(a + spread, far)}L${pt(a, tip)}Z`;
    }
  } else {
    const fromRight = svg.dataset.from === "right";
    const count = Math.round(h / 5);
    for (let i = 0; i < count; i++) {
      const y = r() * h;
      const thick = 0.6 + r() * 2.6;
      const len = w * (0.2 + r() * 0.65);
      const x0 = fromRight ? w : 0;
      const x1 = fromRight ? w - len : len;
      d += `M${x0} ${(y - thick / 2).toFixed(1)}L${x1.toFixed(1)} ${y.toFixed(1)}L${x0} ${(y + thick / 2).toFixed(1)}Z`;
    }
  }
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.innerHTML = `<path d="${d}" fill="currentColor"/>`;
}

function initLines() {
  const svgs = $$("svg.lines");
  svgs.forEach(drawLines);
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver((entries) => entries.forEach((e) => drawLines(e.target)));
    svgs.forEach((s) => ro.observe(s));
  }
}

/* ---------- Panels get inked in reading order ---------- */
function initReveal() {
  const panels = $$(".reveal");
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    panels.forEach((p) => p.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    let k = 0;
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.style.setProperty("--d", `${k++ * 70}ms`);
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  panels.forEach((p) => io.observe(p));
}

/* ---------- Screentone patterns replace colours for languages ---------- */
const PATTERNS = new Map();
function patternFor(lang) {
  if (!PATTERNS.has(lang)) PATTERNS.set(lang, (PATTERNS.size % 5) + 1);
  return `pat-${PATTERNS.get(lang)}`;
}

function renderLanguages(pairs) {
  PATTERNS.clear();
  const top = pairs.slice(0, 5);
  const max = Math.max(1, ...top.map((p) => p[1]));
  const list = $("#lang-bars");
  list.setAttribute("aria-label", "Number of repositories per language");
  list.innerHTML = top
    .map(([name, n]) => `
      <li title="${esc(name)}: ${n} repo${n === 1 ? "" : "s"}">
        <span>${esc(name)}</span>
        <span class="bar"><span class="${patternFor(name)}" style="--w:${Math.max(8, (n / max) * 100).toFixed(0)}%"></span></span>
        <span class="bar__val">${n}</span>
      </li>`)
    .join("");
}

/* ---------- Projects ---------- */
// Which cards span two columns, so every row of the grid is filled
function wideCards(n, cols) {
  const wide = new Set();
  if (cols === 3) {
    let rows = Math.floor(n / 2);
    while (rows > 0 && (n - 2 * rows) % 3 !== 0) rows--;
    for (let row = 0; row < rows; row++) wide.add(row * 2 + (row % 2));
  } else if (n > 0) {
    wide.add(0);
    if (n % 2 === 0) wide.add(n - 1);
  }
  return wide;
}

const fmtMonth = (iso) => new Date(iso).toLocaleDateString("en", { month: "short", year: "numeric" });

function renderRepos(repos) {
  const grid = $("#repo-grid");
  const w3 = wideCards(repos.length, 3);
  const w2 = wideCards(repos.length, 2);
  grid.innerHTML = repos
    .map((r, i) => `
      <a class="panel panel--link repo${w3.has(i) ? " w3" : ""}${w2.has(i) ? " w2" : ""}" href="${esc(r.url)}"${isExternal(r.url) ? ' target="_blank" rel="noopener"' : ""}>
        ${w3.has(i) ? '<div class="halftone" aria-hidden="true"></div>' : ""}
        <h3 class="repo__name">${esc(r.name)}</h3>
        <p class="repo__desc">${esc(r.description || "No description yet.")}</p>
        <div class="repo__meta">
          ${r.language ? `<span><i class="swatch ${patternFor(r.language)}" aria-hidden="true"></i>${esc(r.language)}</span>` : ""}
          <span>★ ${r.stars}</span>
          <span>Updated ${fmtMonth(r.pushed)}</span>
        </div>
        ${ARROW}
      </a>`)
    .join("");
}

function reposFailed() {
  $("#repo-grid").innerHTML = `
    <p class="narration">GitHub didn't send the project list. <a href="https://github.com/${esc(CONFIG.github)}?tab=repositories" target="_blank" rel="noopener">See all projects on GitHub</a></p>`;
}

/* ---------- Contribution calendar ---------- */
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function demoDays() {
  const r = rng(42);
  const days = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const weekend = d.getDay() === 0 || d.getDay() === 6;
    const x = r() * (weekend ? 0.6 : 1) * (0.55 + (Math.sin(i / 21) + 1) / 3);
    const level = x < 0.3 ? 0 : x < 0.55 ? 1 : x < 0.75 ? 2 : x < 0.9 ? 3 : 4;
    days.push({ date: ymd(d), count: level ? level * 2 + Math.floor(r() * 3) : 0, level });
  }
  return days;
}

function renderCalendar(days) {
  days = [...days].sort((a, b) => (a.date < b.date ? -1 : 1));
  const firstWeekday = new Date(`${days[0].date}T00:00:00`).getDay();
  const total = days.reduce((sum, d) => sum + d.count, 0);
  $("#cal-grid").innerHTML =
    '<i class="pad"></i>'.repeat(firstWeekday) +
    days.map((d) => `<i data-l="${d.level}" title="${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}"></i>`).join("");
  $("#cal-total").textContent = total.toLocaleString("en");
}

/* ---------- GitHub data (cached for an hour, to stay under the API limit) ---------- */
async function cachedJSON(url, key, shape, options) {
  try {
    const hit = JSON.parse(sessionStorage.getItem(key));
    if (hit && Date.now() - hit.t < 3600e3) return hit.d;
  } catch (e) {}
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  const data = shape(await res.json());
  try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d: data })); } catch (e) {}
  return data;
}

async function loadGitHub() {
  renderLanguages(CONFIG.languages);

  if (IS_DEMO) {
    renderRepos(DEMO_REPOS);
    renderCalendar(demoDays());
    $("#repo-grid").insertAdjacentHTML("beforebegin",
      '<p class="narration demo-note">These are sample projects. Put your GitHub username in <code>script.js</code> to show your own.</p>');
    console.info("[manga-homepage] Demo mode: set CONFIG.github in script.js to load your GitHub data.");
    return;
  }

  const user = encodeURIComponent(CONFIG.github);
  const gh = { headers: { Accept: "application/vnd.github+json" } };

  const [profile, repos, calendar] = await Promise.allSettled([
    cachedJSON(`https://api.github.com/users/${user}`, `gh-user-${user}`,
      (u) => ({ avatar: u.avatar_url, name: u.name, bio: u.bio, repos: u.public_repos, followers: u.followers, following: u.following }), gh),
    cachedJSON(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, `gh-repos-${user}`,
      (list) => list.filter((r) => !r.fork).map((r) => ({
        name: r.name, description: r.description, url: r.html_url, language: r.language, stars: r.stargazers_count, pushed: r.pushed_at,
      })), gh),
    cachedJSON(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, `gh-cal-${user}`, (d) => d.contributions),
  ]);

  // Profile
  if (profile.status === "fulfilled") {
    const p = profile.value;
    const img = $("#gh-avatar");
    img.onload = () => { img.hidden = false; };
    img.alt = `${p.name || CONFIG.github}'s GitHub avatar`;
    img.src = p.avatar;
    if (p.name) $("#gh-name").textContent = p.name;
    if (p.bio) $("#gh-bio").textContent = p.bio;
    $("#gh-repos").textContent = p.repos;
    $("#gh-followers").textContent = p.followers;
    $("#gh-following").textContent = p.following;
  } else {
    console.warn(profile.reason);
  }

  // Languages + projects
  if (repos.status === "fulfilled" && repos.value.length) {
    const list = repos.value;
    const counts = {};
    list.forEach((r) => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
    const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    if (ranked.length) renderLanguages(ranked);

    let chosen;
    if (CONFIG.pinnedRepos.length) {
      chosen = CONFIG.pinnedRepos.map((name) => list.find((r) => r.name.toLowerCase() === name.toLowerCase())).filter(Boolean);
    } else {
      chosen = [...list].sort((a, b) => b.stars - a.stars || (a.pushed < b.pushed ? 1 : -1));
    }
    renderRepos(chosen.slice(0, CONFIG.maxRepos));
  } else {
    if (repos.status === "rejected") console.warn(repos.reason);
    reposFailed();
  }

  // Calendar
  if (calendar.status === "fulfilled" && calendar.value && calendar.value.length) {
    renderCalendar(calendar.value);
  } else {
    if (calendar.status === "rejected") console.warn(calendar.reason);
    $(".cal__foot").innerHTML = `<span>The calendar didn't load. <a href="https://github.com/${esc(CONFIG.github)}" target="_blank" rel="noopener">See it on GitHub</a></span>`;
  }
}

/* ---------- Start ---------- */
applyConfig();
initTheme();
initLines();
initReveal();
loadGitHub().catch((err) => console.warn(err));
