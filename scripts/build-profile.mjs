#!/usr/bin/env node
/* Builds the GitHub profile: assets/profile/<locale>/banner.svg plus README.md and README.zh-TW.md.
   The page is plain Markdown and HTML tables, so it follows the reader's light or dark theme. The hand-written text is in profile-content.mjs and the numbers are in profile-data.json.
   Zero dependencies. `node scripts/build-profile.mjs` builds offline from profile-data.json;
   `--refresh` first fetches the numbers from the GitHub API, validates them, and writes nothing if anything fails. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import defaultContent from "./profile-content.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const DATA_FILE = "scripts/profile-data.json";

/* ---------- small helpers ---------- */
const n = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const kfmt = (s) => (s >= 100000 ? Math.round(s / 1000) + "k" : s >= 1000 ? (s / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(s));
const ex = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const exAttr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/* ---------- validation ---------- */
export function validate(data, content = defaultContent) {
  const bad = (m) => { throw new Error(`profile data: ${m}`); };
  const isObj = (o) => o && typeof o === "object" && !Array.isArray(o);
  if (!isObj(data)) bad("not an object");
  if (typeof data.asOf !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(data.asOf)) bad(`asOf must be YYYY-MM-DD, got ${JSON.stringify(data.asOf)}`);
  const d = new Date(data.asOf + "T00:00:00Z");
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== data.asOf) bad(`asOf is not a real date: ${data.asOf}`);
  if (!isObj(data.own)) bad("own is missing");
  if (!isObj(data.ownForks)) bad("ownForks is missing");
  if (!isObj(data.upstream)) bad("upstream is missing");
  for (const r of content.own) {
    const s = data.own[r.name], f = data.ownForks[r.name];
    if (!Number.isInteger(s) || s <= 0) bad(`own stars for ${r.name} must be a positive integer, got ${JSON.stringify(s)}`);
    if (!Number.isInteger(f) || f < 0) bad(`forks for ${r.name} must be a non-negative integer, got ${JSON.stringify(f)}`);
  }
  for (const u of content.upstream) {
    const e = data.upstream[u.repo];
    if (!isObj(e)) bad(`upstream ${u.repo} is missing`);
    if (!Number.isInteger(e.stars) || e.stars <= 0) bad(`stars for ${u.repo} must be a positive integer, got ${JSON.stringify(e.stars)}`);
    if (!Number.isInteger(e.mergedPrs) || e.mergedPrs < 1) bad(`merged PRs for ${u.repo} must be an integer of at least 1, got ${JSON.stringify(e.mergedPrs)}`);
  }
  return data;
}

/* ---------- banner: name, one line, availability; no motion ---------- */
const bannerSvg = (L) => {
  const FONT = `"Bricolage Grotesque","Segoe UI Variable Display","Segoe UI",system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif${L.fontExtra}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1240 330" width="1240" height="330"><title>${ex(L.bannerAlt)}</title><style>text{font-family:${FONT}}</style><rect width="1240" height="330" rx="28" fill="#10242a"/><text x="56" y="126" font-size="92" font-weight="600" letter-spacing="-2" fill="#ecf4f2">${ex(L.nameHead)}<tspan fill="#8de4e6">${ex(L.nameTail)}</tspan></text>${L.lead.map((s, i) => `<text x="58" y="${188 + i * 40}" font-size="30" fill="#ecf4f2">${ex(s)}</text>`).join("")}<circle cx="65" cy="281" r="6" fill="#aee6c2"/><text x="84" y="288" font-size="21" fill="#a3b8b7">${ex(L.open)}</text></svg>`;
};

/* ---------- one locale ---------- */
const table = (heads, rows) => `<table>
<tr>${heads.map(([h, align]) => `<th align="${align}">${ex(h)}</th>`).join("")}</tr>
${rows.map((row) => `<tr>${row.map((cell, i) => `<td align="${heads[i][1]}">${cell}</td>`).join("")}</tr>`).join("\n")}
</table>`;
const link = (href, text) => `<a href="${exAttr(href)}">${text}</a>`;
function buildLocale(data, content, L) {
  const banner = `assets/profile/${L.dir}/banner.svg`, zh = L.dir !== "en", c = L.cols;
  const scholar = `https://scholar.google.com/citations?user=${content.scholarUser}&hl=${L.scholarHl}`;
  const links = [["website", L.home], ["scholar", scholar], ["linkedin", content.linkedin], ["mail", content.mail], ["cv", L.cv], ["coffee", content.coffee]];
  const own = content.own.slice().sort((a, b) => data.own[b.name] - data.own[a.name]);
  const upstream = content.upstream.map((u) => ({ ...u, ...data.upstream[u.repo] })).sort((a, b) => b.mergedPrs - a.mergedPrs || b.stars - a.stars);
  const prHref = (u) => (u.mergedPrs === 1 && u.pr ? u.pr : `https://github.com/${u.repo}/pulls?q=is%3Apr+is%3Amerged+author%3A${content.login}`);
  const switchLine = zh ? `<p><a href="${L.switchTo}">English</a> · <b>繁體中文</b></p>` : `<p><b>English</b> · <a href="${L.switchTo}">繁體中文</a></p>`;
  const readme = `<!-- Generated by scripts/build-profile.mjs. Do not edit by hand: change the wording in scripts/profile-content.mjs and the numbers come from scripts/profile-data.json. -->
${switchLine}

<a href="${exAttr(L.home)}"><img src="${banner}" width="100%" alt="${exAttr(L.bannerAlt)}"></a>

<p>${links.map(([k, href]) => link(href, `<b>${ex(L.links[k])}</b>`)).join(" · ")}</p>

<p>${ex(L.bio)}</p>

<h3>${ex(L.h.research)}</h3>
<ul>
${L.studies.map(({ href, name, text, more }) => `<li>${link(href, `<b>${ex(name)}</b>`)} · ${ex(text)}${more ? ` ${link(more[1], ex(more[0]))}` : ""}</li>`).join("\n")}
</ul>

<h3>${ex(L.h.projects)}</h3>
${table([[c.project, "left"], [c.what, "left"], [c.stars, "right"]], own.map((r) => [link(`${content.github}/${r.name}`, `<b>${r.name}</b>`), ex(zh ? r.zh : r.en), `★&nbsp;${n(data.own[r.name])}`]))}

<h3>${ex(L.h.merged)}</h3>
${table([[c.project, "left"], [c.did, "left"], [c.prs, "right"]], upstream.map((u) => [`${link(`https://github.com/${u.repo}`, `<b>${u.repo}</b>`)}<br><sub>★ ${kfmt(u.stars)}</sub>`, ex(zh ? u.zh : u.en), link(prHref(u), u.mergedPrs)]))}

<h3>${ex(L.h.activity)}</h3>
<a href="${exAttr(L.actHref)}"><img src="${content.activity}activity-dam.svg" width="100%" alt="${exAttr(L.activityDam)}"></a>

<sub>${ex(L.footer(data.asOf))} · <a href="${content.threads}">${ex(L.threads)}</a></sub>
`;
  return { files: [[banner, bannerSvg(L)]], readme: [L.readme, readme] };
}

/* ---------- public: render(data, content) -> Map of relative path -> file text ---------- */
export function render(data, content = defaultContent) {
  validate(data, content);
  const out = new Map();
  for (const L of Object.values(content.locales)) {
    const r = buildLocale(data, content, L);
    r.files.forEach(([f, s]) => out.set(f, s));
    out.set(r.readme[0], r.readme[1]);
  }
  return out;
}

/* ---------- public: refresh(fetchImpl, token) -> fresh data, or throws ---------- */
export async function refresh(fetchImpl, token, content = defaultContent, now = new Date()) {
  const headers = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "profile-tiles-refresh" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const get = async (url) => {
    let res;
    try { res = await fetchImpl(url, { headers }); } catch (e) { throw new Error(`GET ${url} failed: ${e && e.message ? e.message : e}`); }
    if (!res || !res.ok) throw new Error(`GET ${url} failed: HTTP ${res && res.status}`);
    return res.json();
  };
  const data = { asOf: now.toISOString().slice(0, 10), own: {}, ownForks: {}, upstream: {} };
  for (const r of content.own) {
    const j = await get(`https://api.github.com/repos/${content.login}/${r.name}`);
    data.own[r.name] = j.stargazers_count; data.ownForks[r.name] = j.forks_count;
  }
  for (const u of content.upstream) {
    const j = await get(`https://api.github.com/repos/${u.repo}`);
    const s = await get(`https://api.github.com/search/issues?q=repo:${u.repo}+is:pr+is:merged+author:${content.login}`);
    if (s.incomplete_results) throw new Error(`search for ${u.repo} returned incomplete results`);
    data.upstream[u.repo] = { stars: j.stargazers_count, mergedPrs: s.total_count };
  }
  validate(data, content);
  return data;
}

/* ---------- CLI ---------- */
const defaultIo = {
  read: (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8"),
  write: (rel, text) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text, "utf8"); },
  fetchImpl: (...a) => globalThis.fetch(...a),
  token: process.env.GITHUB_TOKEN,
  log: (m) => console.log(m),
  err: (m) => console.error(m),
};
export async function main(argv = [], io = {}, content = defaultContent) {
  const o = { ...defaultIo, ...io };
  try {
    let data, fresh = false;
    if (argv.includes("--refresh")) { data = await refresh(o.fetchImpl, o.token, content); fresh = true; }
    else { data = JSON.parse(o.read(DATA_FILE)); validate(data, content); }
    const files = render(data, content); /* everything is built in memory first: a failure above writes nothing */
    if (fresh) o.write(DATA_FILE, JSON.stringify(data, null, 2) + "\n");
    for (const [f, s] of files) o.write(f, s);
    o.log(`profile: ${files.size} files${fresh ? ", numbers refreshed " + data.asOf : ""}`);
    return 0;
  } catch (e) {
    o.err(`profile build failed: ${e && e.message ? e.message : e}`);
    return 1;
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).then((c) => { process.exitCode = c; });
}
