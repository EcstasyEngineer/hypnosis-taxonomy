// Search, shared by index.html and tree.html: what is found and in what order. The pages only draw it.
"use strict";
const Search = (() => {
  const norm = s => String(s || "").toLowerCase().replace(/['’]/g, "").replace(/hypnotis(?=[ei])/g, "hypnotiz").replace(/[^a-z0-9]+/g, " ").trim();   // British spelling is the same word; "hypnotist" and "hypnotism" are left alone
  const stem = w => w.length < 4 ? w : w.replace(/(sses|shes|ches)$/, m => m.slice(0, -2)).replace(/(..)ies$/, "$1y").replace(/([^siu])s$/, "$1");
  const toks = s => norm(s).split(" ").filter(Boolean).map(stem);
  const STOP = new Set("a an and the of to in on for is are am was be do does did how what why when which who can could would should will if i im ive you me us them someone my your with make want listener something it its that this there have has had get got mean actually even just really u ur we our their they please also any very somebody being she he her him his".split(" ").map(stem));
  const pad = s => " " + toks(s).join(" ") + " ";
  const joined = s => norm(s).replace(/ /g, "");   // "safe word" and "safeword" are one thing
  const rec = (href, dim, o, aka, text, more) => {   // everything a query is held against, prepared once
    const words = (aka || []).concat(o.id.replace(/^t-/, "")).map(pad), name = pad(o.name), names = name + words.join(""), brief = names + pad(text);
    return {href, dim, o, name, aka: words, names, brief, whole: brief + pad(more), plain: (aka || []).map(norm), run: [o.name].concat(aka || []).map(joined),
      asked: [o.name, ...(aka || [])].map(k => toks(k).filter(w => !STOP.has(w))).filter(t => t.length > 1)};
  };
  const near = (a, b) => {   // one slip: a letter added, dropped, changed or swapped with its neighbour
    if (Math.abs(a.length - b.length) > 1 || a === b) return a === b;
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    const x = a.slice(i), y = b.slice(i);
    return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
  };
  function rank(idx, raw, sure = true) {   // sure: the whole index is here, so a word nobody uses may be called a slip
    const all = toks(raw), whole = joined(raw), typed = norm(raw); if (!all.length) return [];
    const two = typed.match(/^(?:.* )?differences? between (?:an? |the )?(.+) and (?:an? |the )?(.+)$|^(.+) (?:vs|versus) (.+)$/), side = two && !idx.some(r => r.plain.includes(typed)) ? two.slice(1).filter(Boolean).map(s => rank(idx, s, sure).slice(0, 30)) : [];
    if (side.length && side.every(l => l.length)) return Object.assign(side[0].flatMap((h, i) => [h, side[1][i]]).filter((h, i, l) => h && l.findIndex(o => o && o[1] === h[1]) === i), {guess: "", partial: false});   // a comparison: the pages of each side, in turn
    const open = !/\s$/.test(raw), q = all.join(" "), ws = all.filter(w => !STOP.has(w)), words = ws.length ? ws : all;
    // "What does X mean?" and "Does X work?" should find X before a longer question that happens to mention it.
    const last = words[words.length - 1], phrase = " " + words.join(" ") + " ", topic = phrase.replace(/ (keep )?(work|working|real) $/, " "), ing = words.length === 1 && last.length === 3 && new RegExp(` ${last}${last.slice(-1)}?(ed|ing) `);
    const has = (hay, w) => hay.includes(" " + w + (open && w === last && w.length > 1 ? "" : " "));   // the word being typed matches as a prefix
    const tier = r => {
      const every = hay => words.every(w => has(hay, w)), an = r.names;
      if (r.name === " " + q + " ") return 100;
      if (r.plain.includes(typed)) return 91;   // the very words, before a plural or another ending of them
      if (r.aka.includes(" " + q + " ")) return 90;
      if (whole.length > 5 && r.run.includes(whole)) return 85;
      if (r.name.startsWith(" " + q + (open ? "" : " "))) return 80;
      if (r.name.includes(" " + q + " ")) return 70;
      if (r.name === phrase) return 65;
      if (ing && ing.test(an)) return 61;   // three letters start many words: "beg" is begging before it is "beginning"
      if (every(r.name)) return 60;
      if (r.aka.includes(phrase)) return 55;
      if (topic !== phrase && topic !== " " && (r.name.includes(topic) || r.aka.includes(topic))) return 52;
      if (r.aka.some(every)) return 50;
      if (every(an)) return 40;
      if (every(r.brief)) return 20;
      if (words.length < 2) return every(r.whole) ? 10 : 0;
      const asked = r.asked.reduce((best, t) => {   // a question somebody else has asked in nearly these words
        const n = words.filter(w => t.includes(w)).length; return Math.max(best, n / (t.length + words.length - n)); }, 0);
      if (asked >= .5) return 21 + 15 * asked;
      const all = every(r.whole);
      if (words.length < 3) return all ? 9 : 0;
      const n = words.filter(w => has(r.brief, w)).length, named = words.filter(w => has(an, w)).length;   // how much of the question the page's name and summary are about
      return named && n > words.length / 2 ? 3 + 6 * (n + named) / (2 * words.length) : all ? 3 : 0;   // the words scattered over a long page say little
    };
    const run = () => idx.map(r => [tier(r), r]).filter(x => x[0]);
    let hits = run(), guess = "";
    if (!hits.length && sure) {   // nothing at all: mend each unknown word from the words in names and aliases, and say so
      const vocab = new Set(idx.flatMap(r => r.names.split(" ")).filter(w => w.length > 2)), many = words.length > 1;
      let ok = words.some(w => w.length > 3);
      words.forEach((w, i) => { if (vocab.has(w)) return; const m = w.length > 2 && [...vocab].find(v => near(w, v)); if (m) words[i] = m; else ok = false; });
      if (ok) { const said = words.join(" "), found = said === all.join(" ") ? [] : rank(idx, said + " ", false); if (found.length && (!many || found[0][0] >= 60)) { hits = found; guess = said; } }   // two mended words must name one page
    }
    const order = r => ({devices: 0, glossary: 1, page: 2, theory: 3})[r.dim] ?? 2;
    const course = r => r.dim === "learn";   // a unit title is a sentence: it never goes before a page with the same score
    hits.sort((a, b) => b[0] - a[0] || course(a[1]) - course(b[1]) || (a[0] >= 90 ? order(a[1]) - order(b[1]) : 0) || a[1].name.length - b[1].name.length || order(a[1]) - order(b[1]) || a[1].name.localeCompare(b[1].name));
    hits.guess = guess; hits.partial = hits.length > 0 && words.length > 2 && hits[0][0] < 9; return hits;
  }
  // Every page a reader can open that has a name. D is outline.json; `words` is words.json, each page's own words, or nothing yet.
  // A stage whose page is its family (induction ...) is found as that entry.
  function build(D, words) {
    const shelf = new Set(D.entries.map(e => e.id)), all = (dim, folder, list, text) => (list || []).map(o => rec("#/" + folder + o.id, dim, o, o.aliases, text(o), (words || {})[folder + o.id]));
    return [...all("devices", "e/", D.entries, e => e.summary), ...all("theory", "t/", D.theory, t => t.summary), ...all("intent", "intent/", D.responses, r => r.description),
      ...all("learn", "learn/", (D.learn || []).map(u => ({...u, name: u.title})), u => u.summary), ...all("glossary", "glossary:", D.glossary, g => g.summary),
      ...all("page", "", D.pages, p => p.summary).map(r => r.o.id === "glossary" ? {...r, whole: r.brief} : r), ...all("stage", "stages/", D.stages.filter(s => !shelf.has(s.id)), s => s.summary),
      ...D.meta.dimensions.filter(d => d.id === "evidence" || d.id === "origin").flatMap(d => all(d.id, d.route + "/", d.values, v => v.summary))];
  }
  return {build, rank, NAMED: 40};   // a score under NAMED: the words are only in the text
})();
if (typeof module !== "undefined") module.exports = Search;   // tests/search_check.js
