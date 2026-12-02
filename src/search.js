/* Cloud Atlas global search. Inlined into every page by build.js.
   Ctrl+K (or Cmd+K, or "/") opens it. The index (search-index.js) loads on first use.
   Index rows: [type, cloud, title, subtitle, url, extra keywords]
   types: t = task, s = service, f = feature, c = comparison, r = role */
(function () {
  var ROOT = window.ATLAS_ROOT || "";
  var CLOUD = { gcp: ["Google Cloud", "#3b82f6"], aws: ["AWS", "#f59e0b"], azure: ["Azure", "#0ea5e9"] };
  var TYPE = { t: "I need to", s: "Service", f: "Feature", c: "Compare", r: "Role" };
  var RANK = { t: 0, s: 1, c: 2, r: 3, f: 4 };
  var loading = null;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function norm(s) { return String(s).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9.+#]+/g, " ").trim(); }

  function load() {
    if (window.ATLAS_INDEX) return Promise.resolve(window.ATLAS_INDEX);
    if (loading) return loading;
    loading = new Promise(function (ok, fail) {
      var s = document.createElement("script");
      s.src = ROOT + "search-index.js";
      s.onload = function () {
        window.ATLAS_INDEX.forEach(function (e) { e.t = norm(e[2]); e.a = e[6] ? norm(e[6]) : ""; e.k = norm(e[2] + " " + e[5] + " " + e[3]); });
        ok(window.ATLAS_INDEX);
      };
      s.onerror = function () { loading = null; fail(); };
      document.head.appendChild(s);
    });
    return loading;
  }

  var VENDOR = /^(amazon|aws|azure|google cloud|google|cloud|microsoft) /;
  function score(e, words, phrase) {
    var s = 0, bare = e.t.replace(VENDOR, "");
    if (e.t === phrase || bare === phrase) s += 100;
    else if (e.a && e.a === phrase) s += 95;
    else if (e.t.indexOf(phrase) === 0 || bare.indexOf(phrase) === 0) s += 60;
    else if ((" " + e.t).indexOf(" " + phrase) > -1) s += 50;
    else if (e.a && e.a.indexOf(phrase) === 0) s += 45;
    else if (e.t.indexOf(phrase) > -1) s += 30;
    for (var i = 0; i < words.length; i++) {
      var w = words[i], hitT = (" " + e.t).indexOf(" " + w), hitK = (" " + e.k).indexOf(" " + w);
      if (hitT > -1) s += 12; else if (hitK > -1) s += 5; else if (e.k.indexOf(w) > -1 && w.length > 2) s += 2; else return 0;
    }
    return s - { t: 0, s: 0, c: 4, r: 6, f: 14 }[e[0]] - e[2].length / 40;
  }

  function search(q, filter) {
    var phrase = norm(q), words = phrase.split(" ").filter(Boolean);
    if (!words.length) return [];
    var out = [];
    window.ATLAS_INDEX.forEach(function (e) {
      if (filter === "tasks" && e[0] !== "t") return;
      if (filter && filter !== "tasks" && e[1] !== filter && e[0] !== "t" && e[0] !== "c") return;
      var s = score(e, words, phrase);
      if (s > 0) out.push([s, e]);
    });
    out.sort(function (a, b) { return b[0] - a[0]; });
    return out.slice(0, 40).map(function (x) { return x[1]; });
  }

  function row(e, i) {
    var c = CLOUD[e[1]];
    return '<a class="as-row" role="option" id="as-o' + i + '" href="' + ROOT + esc(e[4]) + '">' +
      '<span class="as-type as-' + e[0] + '">' + TYPE[e[0]] + "</span>" +
      '<span class="as-main"><span class="as-title">' + esc(e[2]) + (c ? ' <span class="as-cloud"><i style="background:' + c[1] + '"></i>' + c[0] + "</span>" : "") + "</span>" +
      '<span class="as-sub">' + esc(e[3]) + "</span></span></a>";
  }

  // Renders results for q into box. Used by the pop-up and by the home page.
  window.ATLAS_RENDER = function (box, q, filter) {
    if (!norm(q)) { box.innerHTML = ""; return Promise.resolve(0); }
    return load().then(function () {
      var r = search(q, filter);
      box.innerHTML = r.length ? r.map(row).join("") :
        '<div class="as-empty">No matches for "' + esc(q) + '". Try a shorter word, a product name from any cloud, or a task like "queue" or "store files".</div>';
      return r.length;
    }, function () { box.innerHTML = '<div class="as-empty">Search could not load. Refresh the page and try again.</div>'; return 0; });
  };

  // keyboard movement inside a result list
  window.ATLAS_KEYS = function (input, box) {
    var act = -1;
    function mark(n) {
      var rows = box.querySelectorAll(".as-row"); if (!rows.length) return;
      act = (n + rows.length) % rows.length;
      rows.forEach(function (r, i) { r.classList.toggle("on", i === act); });
      rows[act].scrollIntoView({ block: "nearest" });
      input.setAttribute("aria-activedescendant", rows[act].id);
    }
    input.addEventListener("input", function () { act = -1; input.removeAttribute("aria-activedescendant"); });
    input.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowDown") { ev.preventDefault(); mark(act + 1); }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); mark(act - 1); }
      else if (ev.key === "Enter") { var r = box.querySelectorAll(".as-row")[act < 0 ? 0 : act]; if (r) { ev.preventDefault(); location.href = r.href; } }
    });
  };

  var css = document.createElement("style");
  css.textContent =
    ".as-btn{margin-left:auto;display:flex;align-items:center;gap:8px;border:1px solid var(--rule);background:var(--tint);color:var(--ink-2);border-radius:8px;padding:6px 10px;font:14px var(--font);cursor:pointer;white-space:nowrap}" +
    ".as-btn kbd{font:12px var(--font);border:1px solid var(--rule);border-radius:4px;padding:0 5px;background:var(--surface)}" +
    ".as-btn:hover{color:var(--ink)}" +
    "@media (max-width:640px){.as-btn kbd,.as-btn .as-lbl{display:none}}" +
    ".as-back{position:fixed;inset:0;background:rgba(10,20,30,.45);z-index:100;display:none;align-items:flex-start;justify-content:center;padding:8vh 16px 16px}" +
    ".as-back.open{display:flex}" +
    ".as-dlg{width:min(720px,100%);max-height:80vh;display:flex;flex-direction:column;background:var(--surface);border:1px solid var(--rule);border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.3);overflow:hidden}" +
    ".as-top{display:flex;gap:10px;align-items:center;padding:12px 14px;border-bottom:1px solid var(--rule)}" +
    ".as-top input{flex:1;border:0;background:none;color:var(--ink);font:17px var(--font);outline:none;min-width:0}" +
    ".as-top button{border:1px solid var(--rule);background:var(--tint);color:var(--ink-2);border-radius:6px;font:12px var(--font);padding:3px 8px;cursor:pointer}" +
    ".as-filt{display:flex;gap:6px;padding:8px 14px;border-bottom:1px solid var(--rule);flex-wrap:wrap}" +
    ".as-filt button{border:1px solid var(--rule);background:var(--surface);color:var(--ink-2);border-radius:999px;font:13px var(--font);padding:3px 11px;cursor:pointer}" +
    ".as-filt button[aria-pressed=true]{background:var(--ink);color:var(--surface);border-color:var(--ink)}" +
    ".as-list{overflow-y:auto;padding:6px}" +
    ".as-row{display:flex;gap:12px;align-items:flex-start;padding:9px 10px;border-radius:9px;text-decoration:none;color:var(--ink)}" +
    ".as-row:hover,.as-row.on{background:var(--tint)}" +
    ".as-type{flex:none;width:76px;font-size:11.5px;font-weight:600;color:var(--ink-3);padding-top:3px}" +
    ".as-t{color:#059669}.as-c{color:#7c3aed}.as-r{color:#db2777}" +
    ".as-main{min-width:0;display:flex;flex-direction:column}" +
    ".as-title{font-weight:600}" +
    ".as-cloud{font-weight:400;font-size:12.5px;color:var(--ink-3);margin-left:6px;white-space:nowrap}" +
    ".as-cloud i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:4px}" +
    ".as-sub{font-size:13.5px;color:var(--ink-2);overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}" +
    ".as-empty,.as-hint{padding:18px 14px;color:var(--ink-2);font-size:14px}" +
    ".as-hint b{color:var(--ink)}";
  document.head.appendChild(css);

  var back = document.createElement("div");
  back.className = "as-back";
  back.innerHTML = '<div class="as-dlg" role="dialog" aria-modal="true" aria-label="Search Cloud Atlas">' +
    '<div class="as-top"><input type="search" placeholder="Search services, tasks, features, roles…" aria-label="Search" role="combobox" aria-expanded="true" aria-controls="as-list" autocomplete="off"><button type="button" class="as-x">Esc</button></div>' +
    '<div class="as-filt" role="group" aria-label="Filter"><button type="button" data-f="" aria-pressed="true">All</button><button type="button" data-f="tasks" aria-pressed="false">I need to…</button><button type="button" data-f="gcp" aria-pressed="false">Google Cloud</button><button type="button" data-f="aws" aria-pressed="false">AWS</button><button type="button" data-f="azure" aria-pressed="false">Azure</button></div>' +
    '<div class="as-list" id="as-list" role="listbox"></div></div>';
  var input = back.querySelector("input"), list = back.querySelector(".as-list"), filter = "", last = null;
  var HINT = '<div class="as-hint">Try <b>queue</b>, <b>postgres</b>, <b>Kinesis</b>, <b>store files</b>, <b>run a container</b> or an old name like <b>QuickSight</b>.</div>';
  list.innerHTML = HINT;

  function run() { if (!input.value.trim()) { list.innerHTML = HINT; return; } window.ATLAS_RENDER(list, input.value, filter); }
  input.addEventListener("input", run);
  window.ATLAS_KEYS(input, list);
  back.querySelectorAll(".as-filt button").forEach(function (b) {
    b.addEventListener("click", function () {
      filter = b.dataset.f;
      back.querySelectorAll(".as-filt button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      run(); input.focus();
    });
  });
  function open(q) {
    last = document.activeElement;
    back.classList.add("open");
    if (q != null) input.value = q;
    input.focus(); input.select(); run(); load();
  }
  function close() { back.classList.remove("open"); if (last && last.focus) last.focus(); }
  window.ATLAS_OPEN = open;
  back.addEventListener("click", function (e) { if (e.target === back) close(); });
  back.querySelector(".as-x").addEventListener("click", close);
  back.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { e.preventDefault(); close(); }
    if (e.key === "Tab") { // keep focus inside the dialog
      var f = back.querySelectorAll("input,button,a.as-row"); var first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }
  });

  document.addEventListener("keydown", function (e) {
    var t = e.target, typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); back.classList.contains("open") ? close() : open(); }
    else if (e.key === "/" && !typing && !back.classList.contains("open")) { e.preventDefault(); open(); }
  });

  function mount() {
    document.body.appendChild(back);
    var nav = document.querySelector(".topnav");
    if (nav) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "as-btn";
      b.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span class="as-lbl">Search</span><kbd>Ctrl K</kbd>';
      b.setAttribute("aria-label", "Search Cloud Atlas (Ctrl+K)");
      b.addEventListener("click", function () { open(); });
      nav.appendChild(b);
      if (/Mac|iPhone|iPad/.test(navigator.platform)) b.querySelector("kbd").textContent = "⌘K";
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
