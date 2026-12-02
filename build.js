// Builds the Cloud Atlas site into site/.  Usage: npm install && node build.js
const fs = require('fs');
const read = f => fs.readFileSync(f, 'utf8');
const readDir = d => fs.existsSync(d) ? fs.readdirSync(d).filter(f => f.endsWith('.js')).sort().map(f => read(d + '/' + f)).join('\n') : '';
const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const css = read('src/shared.css');
const navRaw = read('src/nav.html');
const nav = p => navRaw.replace(`data-page="${p}"`, `data-page="${p}" aria-current="page"`);
const base = s => s.replace('/*SHARED_CSS*/', () => css);
const d3 = read('node_modules/d3/dist/d3.min.js');

const CLOUDS = {
  gcp:   { key: 'gcp',   name: 'Google Cloud', docs: 'https://docs.cloud.google.com/', oldName: 'Vertex AI',
           source: 'Catalog and current product names from Google Cloud documentation (docs.cloud.google.com), checked November 2026. Recent renames are noted on each service, for example Vertex AI → Gemini Enterprise Agent Platform.' },
  aws:   { key: 'aws',   name: 'AWS', docs: 'https://docs.aws.amazon.com/', oldName: 'QuickSight',
           source: 'Catalog and current product names from AWS documentation (docs.aws.amazon.com), checked November 2026. Recent renames are noted on each service, for example QuickSight → Amazon Quick. Services AWS has discontinued or closed to new customers are left out.' },
  azure: { key: 'azure', name: 'Azure', docs: 'https://learn.microsoft.com/en-us/azure/', oldName: 'Azure AI Foundry',
           source: 'Catalog and current product names from Microsoft Azure product pages and Microsoft Learn, checked November 2026. Recent renames are noted on each service, for example Azure AI Foundry → Microsoft Foundry and Azure AI Services → Foundry Tools. Retired services are left out.' }
};

fs.mkdirSync('site', { recursive: true });
// Set ATLAS_REPO (e.g. https://github.com/you/cloud-atlas) to show "Report a mistake" links. The GitHub Action sets it.
const REPO = (process.env.ATLAS_REPO || '').replace(/\/$/, '');
const searchJs = read('src/search.js');
const escH = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const FOOT_CSS = '<style>.site-foot{max-width:980px;margin:0 auto;padding:22px 22px 40px;font-size:12.5px;color:var(--ink-3);line-height:1.6}.site-foot a{color:var(--ink-2)}</style>';
const footer = (root, name) => FOOT_CSS + '<footer class="site-foot">Cloud Atlas is an independent learning project. It is not affiliated with, endorsed by or sponsored by Google, Amazon Web Services or Microsoft; product names are trademarks of their owners. Product facts were checked against official documentation in November 2026 and can change; code examples are illustrative. ' +
  '<a href="' + root + 'about.html">About and license</a>' +
  (REPO ? ' | <a href="' + REPO + '/issues/new?title=' + encodeURIComponent('Mistake on ' + name) + '&labels=content" target="_blank" rel="noopener">Report a mistake</a>' : '') + '</footer>';
const pages = [];
const put = (name, html) => {
  const depth = name.split('/').length - 1, root = '../'.repeat(depth);
  html = html.replace(/{{ROOT}}/g, root);
  if (name === '404.html' && process.env.ATLAS_BASE) html = html.replace('<head>', '<head>\n<base href="' + process.env.ATLAS_BASE + '">');
  if (!/<html[^>]*data-nosearch/.test(html) && html.includes('</body>')) {
    const isMap = /^(gcp|aws|azure)\.html$/.test(name);
    html = html.replace(/<\/body>(?![\s\S]*<\/body>)/, () => (isMap ? '' : footer(root, name)) +
      '<script>window.ATLAS_ROOT=' + JSON.stringify(root) + ';\n' + searchJs + '</script>\n</body>');
  }
  fs.mkdirSync('site/' + name.split('/').slice(0, -1).join('/'), { recursive: true });
  fs.writeFileSync('site/' + name, html);
  pages.push(name);
};

// ---- load each cloud ----
const loaded = {};
for (const k of Object.keys(CLOUDS)) {
  const data = readDir('data/' + k);
  const CATS = []; const C = c => CATS.push(c);
  new Function('C', data)(C);
  const ids = new Set(), fids = new Set(), svc = {};
  for (const c of CATS) for (const p of c.products) {
    const id = c.id + '--' + slug(p[0]);
    if (ids.has(id)) throw Error(`${k}: duplicate service ${id}`);
    ids.add(id);
    svc[id] = { n: p[0], d: p[2], a: p[4] || '', u: p[1], cat: c.name, cid: c.id, color: c.color, f: p[3].map(f => [f[0], f[1]]), fx: p[3].map(f => f[2] || ''), fs: Object.fromEntries(p[3].map(f => [slug(f[0]), [f[0], f[1]]])) };
    for (const f of p[3]) fids.add(id + '--' + slug(f[0]));
  }
  // cards + feature details (Google Cloud only for now)
  const cards = readDir('cards/' + k), feats = readDir('features/' + k);
  let nCards = 0, nFeat = 0; const CARD = {}, FD = {};
  new Function('K', cards)((id, a, u, x, pay, free, pair) => {
    if (!ids.has(id)) throw Error(`${k}: card for unknown service ${id}`);
    for (const q of pair) if (!ids.has(q)) throw Error(`${k}: bad pairing ${id} -> ${q}`);
    CARD[id] = { a, u, x, pay, free, pair };
    nCards++;
  });
  new Function('F', feats)((sid, fs_, p, w, d, kk, pr) => {
    const id = sid + '--' + fs_;
    if (!fids.has(id)) throw Error(`${k}: unknown feature ${id}`);
    if (!Array.isArray(w) || !Array.isArray(pr) || !Array.isArray(pr[1])) throw Error(`${k}: bad shape ${id}`);
    (FD[sid] = FD[sid] || {})[fs_] = { p, w, d, k: kk, t: pr[0], s: pr[1] };
    nFeat++;
  });
  loaded[k] = { data, CATS, ids, svc, cards, feats, nCards, nFeat, CARD, FD,
    nP: ids.size, nF: CATS.reduce((a, c) => a + c.products.reduce((b, p) => b + p[3].length, 0), 0) };
}

// ---- comparison rows ----
const compare = read('data/compare.js');
const GROUPS = [], ROWS = []; let cur = null;
new Function('G', 'R', compare)(
  (n, c) => { cur = { name: n, color: c }; GROUPS.push(cur); },
  (cap, g, a, z, note) => ROWS.push({ cap, id: slug(cap), ids: { gcp: g, aws: a, azure: z }, group: cur.name, color: cur.color, note }));
const rowIds = new Set();
for (const r of ROWS) {
  if (rowIds.has(r.id)) throw Error('duplicate comparison row ' + r.cap);
  rowIds.add(r.id);
  for (const k of Object.keys(CLOUDS)) for (const id of r.ids[k])
    if (!loaded[k].ids.has(id)) throw Error(`compare "${r.cap}": unknown ${k} service ${id}`);
}
// service -> first comparison row it appears in
const CMP = { gcp: {}, aws: {}, azure: {} };
for (const r of ROWS) for (const k of Object.keys(CLOUDS)) for (const id of r.ids[k]) if (!CMP[k][id]) CMP[k][id] = r.id;

// ---- pages ----
const mapTpl = read('src/map.html');
const PAGES_EARLY = {};
for (const k of Object.keys(CLOUDS)) { const used = new Set(); PAGES_EARLY[k] = {};
  for (const [id, sv] of Object.entries(loaded[k].svc)) { let p = slug(sv.n); if (used.has(p)) p = slug(sv.cid + '-' + sv.n); used.add(p); PAGES_EARLY[k][id] = k + '/' + p + '.html'; } }
for (const [k, cfg] of Object.entries(CLOUDS)) {
  const L = loaded[k];
  const cloudJs = 'var CLOUD=' + JSON.stringify(cfg) + ';\nvar CMP=' + JSON.stringify(CMP[k]) + ';\nvar PAGES=' + JSON.stringify(PAGES_EARLY[k]) + ';';
  const round = n => (n >= 100 ? Math.floor(n / 50) * 50 : Math.floor(n / 10) * 10) + '+';
  put(k + '.html', base(mapTpl)
    .replace(/{{NAME}}/g, cfg.name).replace('{{NP}}', round(L.nP)).replace('{{NF}}', round(L.nF))
    .replace('<!--NAV-->', () => nav(k)).replace('/*D3*/', () => d3).replace('/*CLOUD*/', () => cloudJs)
    .replace('/*DATA*/', () => L.data).replace('/*CARDS*/', () => L.cards).replace('/*FEATURES*/', () => L.feats));
}
const strip = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { n: v.n, d: v.d, a: v.a, f: v.f }]));
const SVC = { gcp: strip(loaded.gcp.svc), aws: strip(loaded.aws.svc), azure: strip(loaded.azure.svc) };
put('compare.html', base(read('src/compare.html')).replace('<!--NAV-->', () => nav('compare'))
  .replace('/*COMPARE*/', () => compare).replace('/*SVC*/', () => JSON.stringify(SVC) + ';\nvar PAGES=' + JSON.stringify(PAGES_EARLY)));


// ---- role pages ----
const ROLES = [];
const WHYS = {}, PROJECTS = {};
new Function('ROLE', 'WHY', 'PROJECT', readDir('roles'))(r => ROLES.push(r), (id, w) => { WHYS[id] = w; }, (id, p) => { PROJECTS[id] = p; });
ROLES.sort((a, b) => (a.group === 'Start here' ? -1 : 0) - (b.group === 'Start here' ? -1 : 0));
const roleIds = new Set(ROLES.map(r => r.id));
const seen = new Set();
for (const r of ROLES) {
  const where = 'role ' + r.id;
  if (seen.has(r.id)) throw Error('duplicate ' + where);
  seen.add(r.id);
  const w = WHYS[r.id];
  if (!w) throw Error(where + ': missing WHY overview');
  for (const k of ['why','analogy','inputs','outputs','stages','with']) if (!w[k]) throw Error(`${where}: WHY missing ${k}`);
  for (const id of w.with) if (!roleIds.has(id)) throw Error(`${where}: works-with unknown role ${id}`);
  r.why = w;
  for (const k of ['id','name','group','color','summary','tasks','skills','svc','learn','train','proj','iq','iqc'])
    if (r[k] == null) throw Error(`${where}: missing ${k}`);
  for (const c of Object.keys(CLOUDS)) {
    if (!r.svc[c] || !r.svc[c].length) throw Error(`${where}: no ${c} services`);
    for (const [id, feats, ex] of r.svc[c]) {
      const s = loaded[c].svc[id];
      if (!s) throw Error(`${where}: unknown ${c} service ${id}`);
      for (const f of feats.split(' ')) if (!s.fs[f]) throw Error(`${where}: ${c} ${id} has no feature ${f}`);
      if (!ex) throw Error(`${where}: ${c} ${id} missing example`);
    }
    for (const p of r.proj) for (const id of p[4][c] || []) if (!loaded[c].ids.has(id)) throw Error(`${where}: project "${p[0]}" unknown ${c} service ${id}`);
    if (!r.iqc[c] || !r.iqc[c].length) throw Error(`${where}: no ${c} interview questions`);
  }
}

for (const [id, P] of Object.entries(PROJECTS)) {
  const where = 'project ' + id;
  if (!roleIds.has(id)) throw Error(where + ': unknown role');
  for (const k of ['activities','sources','scenario','clouds','table']) if (!P[k]) throw Error(`${where}: missing ${k}`);
  for (const c of Object.keys(CLOUDS)) {
    const C = P.clouds[c]; if (!C) throw Error(`${where}: missing cloud ${c}`);
    const ids = new Set(C.nodes.map(n => n[0]));
    for (const n of C.nodes) { if (n[2] && !loaded[c].ids.has(n[2])) throw Error(`${where} ${c}: node ${n[0]} unknown service ${n[2]}`);
      if (n[5] != null && !C.steps[n[5]]) throw Error(`${where} ${c}: node ${n[0]} bad step ${n[5]}`); }
    for (const n of C.nodes) if (n[1].length > 20) console.warn(`  warning: ${where} ${c}: long diagram label "${n[1]}"`);
    for (const e of C.edges) if (!ids.has(e[0]) || !ids.has(e[1])) throw Error(`${where} ${c}: bad edge ${e}`);
    C.steps.forEach((st, i) => { for (const k of ['t','tools','goal','what','ex','why','whyNot','out']) if (!st[k]) throw Error(`${where} ${c}: step ${i+1} missing ${k}`);
      for (const t of st.tools) if (!loaded[c].ids.has(t)) throw Error(`${where} ${c}: step ${i+1} unknown tool ${t}`); });
    for (const s of C.ai.steps) if (!loaded[c].ids.has(s[1])) throw Error(`${where} ${c}: AI step unknown tool ${s[1]}`);
    if (!C.vary || !C.vary.length) throw Error(`${where} ${c}: missing variations`);
  }
}
const ALLROLES = ROLES.map(r => ({ id: r.id, name: r.name, group: r.group, color: r.color, summary: r.summary,
  n: r.svc.gcp.length + r.svc.aws.length + r.svc.azure.length,
  q: r.iq.length + r.iqc.gcp.length + r.iqc.aws.length + r.iqc.azure.length }));
const roleTpl = read('src/role.html');
for (const r of ROLES) {
  const used = {}; for (const c of Object.keys(CLOUDS)) {
    used[c] = {};
    const P = PROJECTS[r.id] && PROJECTS[r.id].clouds[c];
    const ids = new Set([...r.svc[c].map(e => e[0]), ...r.proj.flatMap(p => p[4][c] || []),
      ...(P ? [...P.steps.flatMap(s => s.tools), ...P.ai.steps.map(s => s[1]), ...P.nodes.filter(n => n[2]).map(n => n[2])] : [])]);
    for (const id of ids) { const s = loaded[c].svc[id]; used[c][id] = { n: s.n, d: s.d, a: s.a, f: s.fs }; }
  }
  put('role-' + r.id + '.html', base(roleTpl).replace(/{{ROLE}}/g, r.name).replace('{{GROUP}}', r.group).replace('{{COLOR}}', r.color)
    .replace('<!--NAV-->', () => nav('roles')).replace('/*ROLE*/', () => JSON.stringify(r))
    .replace('/*SVC*/', () => JSON.stringify(used)).replace('/*ALLROLES*/', () => JSON.stringify(ALLROLES))
    .replace('/*PROJECT*/', () => JSON.stringify(PROJECTS[r.id] || null)));
}
put('roles.html', base(read('src/roles.html')).replace('<!--NAV-->', () => nav('roles')).replace('/*ALLROLES*/', () => JSON.stringify(ALLROLES)));
console.log(`Roles: ${ROLES.length} pages, ${Object.keys(PROJECTS).length} worked projects, ${ALLROLES.reduce((a, r) => a + r.q, 0)} interview questions`);


// ================= Quick-reference pages =================
const refTpl = read('src/ref.html');
const CNAME = { gcp: 'Google Cloud', aws: 'AWS', azure: 'Azure' };
const CCOL = { gcp: '#3b82f6', aws: '#f59e0b', azure: '#0ea5e9' };
const refPage = (name, title, desc, body, navKey) => put(name, base(refTpl)
  .replace(/{{TITLE}}/g, () => escH(title)).replace(/{{DESC}}/g, () => escH(desc))
  .replace('<!--NAV-->', () => nav(navKey || '')).replace('{{BODY}}', () => body));
const docUrl = (k, u) => /^https?:/.test(u) ? u : CLOUDS[k].docs + u;

// page path for every service: <cloud>/<service-name>.html
const PAGE = PAGES_EARLY;
// rows each service appears in, and roles that use it
const ROWS_OF = { gcp: {}, aws: {}, azure: {} };
for (const r of ROWS) for (const k of Object.keys(CLOUDS)) for (const id of r.ids[k]) (ROWS_OF[k][id] = ROWS_OF[k][id] || []).push(r);
const ROLES_OF = { gcp: {}, aws: {}, azure: {} };
for (const r of ROLES) for (const k of Object.keys(CLOUDS)) {
  const P = PROJECTS[r.id] && PROJECTS[r.id].clouds[k];
  const ids = new Set([...r.svc[k].map(e => e[0]), ...(P ? P.steps.flatMap(s => s.tools) : [])]);
  for (const id of ids) (ROLES_OF[k][id] = ROLES_OF[k][id] || []).push(r);
}
// tasks
const TASKS = [];
new Function('T', read('data/tasks.js'))((t, row, kw) => {
  if (!rowIds.has(row)) throw Error(`tasks: "${t}" points to unknown compare row ${row}`);
  TASKS.push({ t, row, kw: kw || '' });
});
const TASKS_OF = {}; for (const t of TASKS) (TASKS_OF[t.row] = TASKS_OF[t.row] || []).push(t);
const ROW = Object.fromEntries(ROWS.map(r => [r.id, r]));
const svcLink = (k, id, root) => '<a class="svc" href="' + root + PAGE[k][id] + '"><b>' + escH(loaded[k].svc[id].n) + '</b><span>' + escH(loaded[k].svc[id].d) + '</span></a>';
const names = (k, ids) => ids.map(id => loaded[k].svc[id].n).join(', ');
const crumb = parts => '<nav class="crumb" aria-label="Breadcrumb">' + parts.map(([t, h]) => h ? `<a href="${h}">${escH(t)}</a>` : `<span>${escH(t)}</span>`).join('<span aria-hidden="true">/</span>') + '</nav>';

// ---- service pages ----
let nSvcPages = 0;
for (const k of Object.keys(CLOUDS)) {
  const L = loaded[k];
  for (const [id, sv] of Object.entries(L.svc)) {
    const R = '../', card = L.CARD[id], fd = L.FD[id] || {};
    let b = crumb([['Home', R + 'index.html'], [CNAME[k], R + k + '.html#' + k], [sv.cat, R + k + '.html#' + sv.cid], [sv.n]]);
    b += `<h1><span class="dot" style="background:${sv.color}"></span>${escH(sv.n)}</h1>`;
    if (sv.a) b += `<p class="aka">${escH(sv.a.charAt(0).toUpperCase() + sv.a.slice(1))}</p>`;
    b += `<p class="lede">${escH(sv.d)}</p><div class="acts"><a class="btn" href="${escH(docUrl(k, sv.u))}" target="_blank" rel="noopener">Official documentation</a><a class="btn alt" href="${R}${k}.html#${id}">Show in the ${CNAME[k]} map</a></div>`;
    if (card) {
      b += `<h2>Quick facts</h2><div class="card think" style="--cc:${sv.color}">${escH(card.a)}</div><div class="grid2"><div class="card yes"><h3>Use it when</h3><ul>${card.u.map(t => '<li>' + escH(t) + '</li>').join('')}</ul></div><div class="card no"><h3>Skip it when</h3><ul>${card.x.map(t => '<li>' + escH(t) + '</li>').join('')}</ul></div></div>`;
      b += `<dl class="kv card"><dt>How you pay</dt><dd>${escH(card.pay)}</dd>${card.free ? `<dt>Free tier</dt><dd>${escH(card.free)}</dd>` : ''}${card.pair.length ? `<dt>Often used with</dt><dd class="chips">${card.pair.map(q => `<a class="chip" href="${R}${PAGE[k][q]}"><i style="background:${L.svc[q].color}"></i>${escH(L.svc[q].n)}</a>`).join('')}</dd>` : ''}</dl>`;
    }
    const rows = ROWS_OF[k][id] || [];
    if (rows.length) {
      const others = Object.keys(CLOUDS).filter(c => c !== k);
      b += `<h2>Same thing on other clouds</h2><div class="eq"><div class="h">Capability</div>${others.map(c => `<div class="h">${CNAME[c]}</div>`).join('')}`;
      for (const r of rows) b += `<div><a href="${R}compare/${r.id}.html">${escH(r.cap)}</a></div>` + others.map(c => `<div data-c="${CNAME[c]}">${r.ids[c].length ? r.ids[c].map(q => `<a href="${R}${PAGE[c][q]}">${escH(loaded[c].svc[q].n)}</a>`).join(', ') : '<span class="note">No direct equivalent</span>'}</div>`).join('');
      b += '</div>';
      if (rows[0].note) b += `<p class="note">${escH(rows[0].note)}</p>`;
    }
    b += `<h2>Features<small>${sv.f.length}</small></h2><ul class="feats">`;
    sv.f.forEach(([fn, fdoes], i) => {
      const fs_ = slug(fn), d = fd[fs_];
      b += `<li id="f-${fs_}"><b>${escH(fn)}</b>${escH(fdoes)}${sv.fx[i] ? `<div class="ex">Example: ${escH(sv.fx[i])}</div>` : ''}`;
      if (d) b += `<details><summary>When to use it and an example project</summary><p>${escH(d.p)}</p><ul>${d.w.map(t => '<li>' + escH(t) + '</li>').join('')}</ul><p><b>Type of data:</b> ${escH(d.d)}<br><b>Type of analysis or work:</b> ${escH(d.k)}</p><p><b>Example project: ${escH(d.t)}</b></p><ol>${d.s.map(t => '<li>' + escH(t) + '</li>').join('')}</ol></details>`;
      b += '</li>';
    });
    b += '</ul>';
    const rl = ROLES_OF[k][id] || [];
    if (rl.length) b += `<h2>Roles that use it</h2><div class="chips">${rl.map(r => `<a class="chip" href="${R}role-${r.id}.html#${k}"><i style="background:${r.color}"></i>${escH(r.name)}</a>`).join('')}</div>`;
    b += `<p class="checked">${escH(CLOUDS[k].source)}</p>`;
    refPage(PAGE[k][id], `${sv.n} (${CNAME[k]}): what it is, features and equivalents | Cloud Atlas`,
      `${sv.n} on ${CNAME[k]}: ${sv.d} Features, when to use it, and the equivalent services on ${Object.keys(CLOUDS).filter(c => c !== k).map(c => CNAME[c]).join(' and ')}.`.slice(0, 300), b, k);
    nSvcPages++;
  }
}

// ---- comparison pages ----
for (const r of ROWS) {
  const R = '../';
  let b = crumb([['Home', R + 'index.html'], ['Compare', R + 'compare.html#' + r.id], [r.group], [r.cap]]);
  b += `<h1><span class="dot" style="background:${r.color}"></span>${escH(r.cap)}</h1>`;
  const tl = TASKS_OF[r.id] || [];
  if (tl.length) b += `<p class="lede">Use this when you need to: ${tl.map(t => escH(t.t.charAt(0).toLowerCase() + t.t.slice(1))).join('; ')}.</p>`;
  b += `<div class="acts"><a class="btn alt" href="${R}compare.html#${r.id}">Compare features side by side</a></div>`;
  b += '<div class="grid3">' + Object.keys(CLOUDS).map(k => `<div class="card col"><h3><i style="background:${CCOL[k]}"></i>${CNAME[k]}</h3>${r.ids[k].length ? r.ids[k].map(id => svcLink(k, id, R)).join('') : '<p class="note">No direct equivalent.</p>'}</div>`).join('') + '</div>';
  if (r.note) b += `<h2>Key differences</h2><div class="card">${escH(r.note)}</div>`;
  const sib = ROWS.filter(x => x.group === r.group && x !== r);
  if (sib.length) b += `<h2>Related in ${escH(r.group)}</h2><div class="chips">${sib.map(x => `<a class="chip" href="${x.id}.html">${escH(x.cap)}</a>`).join('')}</div>`;
  refPage('compare/' + r.id + '.html', `${r.cap}: ${Object.keys(CLOUDS).map(k => names(k, r.ids[k]) || 'none').join(' vs ')} | Cloud Atlas`,
    `${r.cap} on Google Cloud, AWS and Azure: ${Object.keys(CLOUDS).map(k => CNAME[k] + ' ' + (names(k, r.ids[k]) || 'has no direct equivalent')).join('; ')}. Key differences explained.`.slice(0, 300), b, 'compare');
}

// ---- "I need to…" page ----
{
  let b = crumb([['Home', 'index.html'], ['I need to…']]);
  b += '<h1>I need to…</h1><p class="lede">Pick a task to see which service does it on each cloud. Press Ctrl+K to search everything.</p>';
  for (const g of GROUPS) {
    const ts = TASKS.filter(t => ROW[t.row].group === g.name); if (!ts.length) continue;
    b += `<section class="tgroup"><h2>${escH(g.name)}</h2><div class="tbox"><div class="trow thead"><span>Task</span><span>Google Cloud</span><span>AWS</span><span>Azure</span></div>`;
    for (const t of ts) {
      const r = ROW[t.row];
      b += `<a class="trow" href="compare/${r.id}.html"><b>${escH(t.t)}</b>${Object.keys(CLOUDS).map(k => `<span class="c" data-c="${CNAME[k]}:">${escH(names(k, r.ids[k]) || '—')}</span>`).join('')}</a>`;
    }
    b += '</div></section>';
  }
  refPage('tasks.html', 'I need to… find the right cloud service for a task | Cloud Atlas', `${TASKS.length} common tasks and the Google Cloud, AWS and Azure service for each.`, b, 'tasks');
}

// ---- about page ----
refPage('about.html', 'About Cloud Atlas', 'What Cloud Atlas is, where its facts come from, and how it may be used.',
  crumb([['Home', 'index.html'], ['About']]) + `<h1>About Cloud Atlas</h1><p class="lede">A free quick reference and learning map for Google Cloud, AWS and Azure: every service with its features, the equivalent on other clouds, tasks in plain English, and role guides.</p>
<h2>Where the facts come from</h2><div class="card"><ul>${Object.keys(CLOUDS).map(k => '<li>' + escH(CLOUDS[k].source) + '</li>').join('')}</ul><p class="note">Cloud products change often. Always confirm limits and prices in the official documentation linked on each page before making decisions.</p></div>
<h2>Not affiliated</h2><div class="card">Cloud Atlas is an independent project. It is not affiliated with, endorsed by or sponsored by Google, Amazon Web Services or Microsoft. Google Cloud, AWS, Azure and all product names are trademarks of their respective owners and are used only to identify the products. No company logos are used.</div>
<h2>License</h2><div class="card">The text and data in Cloud Atlas are licensed under <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noopener">Creative Commons Attribution-NonCommercial 4.0</a>: you may share and adapt them for non-commercial purposes with credit. Code examples are illustrative and provided as is, without warranty.</div>` +
  (REPO ? `<h2>Found a mistake?</h2><div class="card"><a href="${REPO}/issues/new" target="_blank" rel="noopener">Open an issue on GitHub</a> with the page and what should change.</div>` : ''), 'about');

// ---- 404 ----
refPage('404.html', 'Page not found | Cloud Atlas', 'This page does not exist.',
  '<h1>Page not found</h1><p class="lede">The page may have moved. Search for what you need, or start from the home page.</p><div class="acts"><button class="btn" type="button" onclick="ATLAS_OPEN()">Search Cloud Atlas</button><a class="btn alt" href="/">Home page</a></div>'.replace('href="/"', 'href="{{ROOT}}index.html"'), '');

// ---- search index ----
{
  const I = [];
  for (const t of TASKS) { const r = ROW[t.row]; I.push(['t', '', t.t, Object.keys(CLOUDS).map(k => CNAME[k] + ': ' + (names(k, r.ids[k]) || 'none')).join('. '), 'compare/' + r.id + '.html', t.kw + ' ' + r.cap]); }
  for (const k of Object.keys(CLOUDS)) for (const [id, sv] of Object.entries(loaded[k].svc)) {
    const eq = (ROWS_OF[k][id] || []).map(r => Object.keys(CLOUDS).filter(c => c !== k).map(c => names(c, r.ids[c])).join(' ')).join(' ');
    I.push(['s', k, sv.n, sv.d, PAGE[k][id], sv.a + ' ' + sv.cat + ' ' + eq + ' ' + (ROWS_OF[k][id] || []).map(r => r.cap).join(' '), sv.a.replace(/^(formerly|also called|previously)\s+/i, '').split(/[;,(]/)[0].trim()]);
    for (const [fn, fdoes] of sv.f) I.push(['f', k, fn, sv.n + ': ' + fdoes, PAGE[k][id] + '#f-' + slug(fn), sv.n]);
  }
  for (const r of ROWS) I.push(['c', '', r.cap, Object.keys(CLOUDS).map(k => CNAME[k] + ': ' + (names(k, r.ids[k]) || 'none')).join('. '), 'compare/' + r.id + '.html', Object.keys(CLOUDS).map(k => names(k, r.ids[k])).join(' ') + ' ' + r.group]);
  for (const r of ROLES) I.push(['r', '', r.name, r.summary, 'role-' + r.id + '.html', r.group + ' career job role']);
  fs.writeFileSync('site/search-index.js', 'window.ATLAS_INDEX=' + JSON.stringify(I) + ';');
  console.log(`Quick reference: ${nSvcPages} service pages, ${ROWS.length} compare pages, ${TASKS.length} tasks, search index ${I.length} entries (${Math.round(fs.statSync('site/search-index.js').size / 1024)} KB)`);
}
fs.writeFileSync('site/.nojekyll', '');

const counts = k => `${loaded[k].CATS.length} categories, ${loaded[k].nP} services and ${loaded[k].nF} features`;
put('index.html', base(read('src/index.html')).replace('<!--NAV-->', () => nav('home'))
  .replace('/*GCP_COUNTS*/', counts('gcp') + ', with cheat-sheet cards and feature details for the most-used services.')
  .replace('/*AWS_COUNTS*/', counts('aws') + '.').replace('/*AZURE_COUNTS*/', counts('azure') + '.')
  .replace('/*ROLE_COUNTS*/', `${ROLES.length} role pages with services, features, projects and ${ALLROLES.reduce((a, r) => a + r.q, 0)} interview questions for each cloud.`)
  .replace('/*TASK_COUNT*/', TASKS.length).replace('/*TASK_ROW*/', `${TASKS.length} everyday tasks in plain English, with the service that does it on each cloud.`)
  .replace('/*CMP_COUNTS*/', `${ROWS.length} capabilities side by side, with key differences and features.`));

const ph = read('src/placeholder.html');
put('blog.html', base(ph).replace('<!--NAV-->', () => nav('blog')).replace(/{{TITLE}}/g, 'Q&A blog')
  .replace('{{HEAD}}', 'Questions and answers about the cloud.').replace('{{BODY}}', 'Short answers to common questions about cloud services will live here.'));

for (const k of Object.keys(CLOUDS)) {
  const L = loaded[k];
  console.log(`${CLOUDS[k].name}: ${L.CATS.length} categories, ${L.nP} services, ${L.nF} features, ${L.nCards} cards, ${L.nFeat} feature details`);
}
console.log(`Compare: ${GROUPS.length} groups, ${ROWS.length} rows`);
