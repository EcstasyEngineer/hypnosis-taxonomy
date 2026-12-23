"use strict";
/* What a lesson needs a script for: exercises to play with, notes that stay in this browser, a mark for what is finished
   and the lines of the lesson tree. pages.py writes every exercise as folds that already read without this. */
const Lessons = (() => {
  const make = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const all = (s, r) => [...r.querySelectorAll(s)];
  // ---- what is kept. `mem` stands in for a browser that refuses storage: everything works until the page is closed
  const mem = {}, DONE = "written", NOTES = "hypnotic-devices-notes", LAST = "hypnotic-devices-last", QUIET = "hypnotic-devices-forget", GOAL = "hypnotic-devices-goal";
  const load = (k, none) => { try { return JSON.parse(localStorage.getItem(k)) ?? mem[k] ?? none; } catch (e) { return mem[k] ?? none; } };
  const save = (k, v) => { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const drop = k => { delete mem[k]; try { localStorage.removeItem(k); } catch (e) {} };
  const done = () => new Set(load(DONE, []));
  const mark = (id, on) => { const d = done(); on ? d.add(id) : d.delete(id); save(DONE, [...d]); };
  const goal = v => { if (v !== undefined) save(GOAL, v); return load(GOAL, ""); };
  const notesOf = unit => load(NOTES, {})[unit] || {};
  function note(unit, box, text) {   // read again before each save, so two tabs do not erase each other
    const n = load(NOTES, {}); n[unit] = {...n[unit], [box]: text};
    if (!text) delete n[unit][box];
    if (!Object.keys(n[unit]).length) delete n[unit];
    return Object.keys(n).length ? save(NOTES, n) : (drop(NOTES), true);
  }
  const copy = (text, b) => navigator.clipboard && navigator.clipboard.writeText(text).then(() => { const was = b.textContent; b.textContent = "Copied"; setTimeout(() => { b.textContent = was; }, 1600); });
  const button = (text, onclick, cls = "plainbtn") => make("button", {type: "button", className: cls, textContent: text, onclick});
  const say = () => make("div", {className: "came"}, ...[]);

  // ---- the exercises. Each takes its section and calls `tried` once the reader has really had a go
  function choices(name, legend, items, pick) {   // items: [text, value]
    const set = make("fieldset", {className: "choices"}, make("legend", {textContent: legend}));
    items.forEach(([text, value], i) => {
      const r = make("input", {type: "radio", name, id: `${name}-${i}`}); r.onchange = () => pick(value);
      set.append(r, make("label", {htmlFor: r.id, textContent: text}));
    });
    return set;
  }
  let serial = 0;
  function swap(box, tried) {
    const folds = all("details", box), name = "swap" + serial++, out = say(); out.setAttribute("role", "status"); out.textContent = "Choose one from each.";
    const {first = "The line", second = "Who hears it, or when"} = box.dataset;
    let line = null, other = null; const seen = new Set();
    const show = () => {
      if (!line || !other) return;
      out.replaceChildren(make("blockquote", {textContent: line.firstChild.textContent}), make("p", {textContent: all("dt", line).find(d => d.dataset.with === other).nextElementSibling.textContent}));
      seen.add(line.dataset.line + other); if (seen.size > 1) tried();
    };
    const whom = all("dt", folds[0]).map(d => [d.textContent, d.dataset.with]);
    folds[0].before(choices(name + "a", first, folds.map(f => [f.firstChild.textContent, f]), f => { line = f; show(); }), choices(name + "b", second, whom, w => { other = w; show(); }), out);
    folds.forEach(f => f.remove());
  }
  function cut(box, tried) {
    const line = box.querySelector("blockquote"), whole = line.textContent, folds = all("details", box), out = say(); out.setAttribute("role", "status");
    const plain = () => {
      line.replaceChildren(); out.replaceChildren(make("p", {textContent: "Tap an underlined word to take it out."}));
      const at = folds.map(f => [whole.search(new RegExp("\\b" + f.dataset.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i")), f]).filter(a => a[0] >= 0).sort((a, b) => a[0] - b[0]);
      let i = 0;
      for (const [k, f] of at) {
        const n = f.dataset.word.length, b = button(whole.slice(k, k + n), () => gone(f), "word"); b.setAttribute("aria-label", "Take out \u201c" + whole.slice(k, k + n) + "\u201d");
        line.append(whole.slice(i, k), b); i = k + n;
      }
      line.append(whole.slice(i));
    };
    const gone = f => {
      line.textContent = f.querySelector("blockquote").textContent;
      const back = button("Put it back", () => { plain(); line.querySelector("button").focus(); });
      out.replaceChildren(make("p", {textContent: f.querySelector("p").textContent}), back); back.focus({preventScroll: true}); tried();
    };
    folds[0].before(out); folds.forEach(f => f.remove()); plain();
  }
  function pause(box, tried) {
    const folds = all("details", box), out = say(), show = make("p", {className: "speaking"}), WORD = 340; out.setAttribute("role", "status"); show.setAttribute("aria-hidden", "true");
    let v = folds[0], timers = [], began = 0, times = []; const seen = new Set();
    const tap = make("input", {type: "checkbox", id: "tap" + serial}), pad = button("Hold here", null, "pad");
    const label = () => { pad.textContent = began ? (tap.checked ? "Tap when it makes you want to" : "Let go when it makes you want to") : tap.checked ? "Tap to start" : "Hold here to start"; };
    const plan = () => { let t = 500; times = JSON.parse(v.dataset.parts).map(p => { const at = t, long = typeof p === "string" ? p.split(/\s+/).length * WORD : p; t += long; return {p, at, end: at + long}; }); };
    const reset = () => { timers.forEach(clearTimeout); timers = []; began = 0; label(); };
    const start = () => {
      reset(); plan(); show.textContent = "\u00a0"; out.replaceChildren(); began = performance.now(); label();
      for (const {p, at} of times) if (typeof p === "string") p.split(/\s+/).forEach((w, i) => timers.push(setTimeout(() => show.append(w + " "), at + i * WORD)));
      timers.push(setTimeout(() => stop(true), times[times.length - 1].end + 5000));
    };
    const stop = held => {
      if (!began) return;
      const t = performance.now() - began, go = +v.dataset.go, from = times[go].at, till = times[go + 1] ? times[go + 1].end : times[go].end + 600, last = times[times.length - 1].end; reset();
      const spot = times.flatMap(({p, at}) => typeof p === "string" ? p.split(/\s+/).map((w, i) => [w, at + i * WORD]) : [["\u2026", at]]), k = spot.findLastIndex(s => s[1] <= t), here = () => make("mark", {textContent: "\u25b2 here"});
      show.replaceChildren(...(k < 0 ? [here(), " "] : []), ...spot.flatMap(([w], i) => i === k && !held ? [w + " ", here(), " "] : [w + " "]));
      out.replaceChildren(make("p", {textContent: k < 0 ? "You let go before the words began. Hold on until something in you wants to lift." : held ? "You held on to the end and past it. Try again and let go when something in you wants to." : v.dataset[t < from ? "early" : t < Math.min(till, last + 600) ? "during" : "late"]}));
      if (!held) { seen.add(v); if (seen.size > 1 || folds.length === 1) tried(); }
    };
    const down = ev => { ev.preventDefault(); if (tap.checked) { began ? stop() : start(); } else if (!began) start(); }, up = () => { if (!tap.checked) stop(); };
    pad.addEventListener("pointerdown", down); addEventListener("pointerup", up); pad.addEventListener("pointercancel", () => { if (began) { reset(); show.textContent = "That one slipped. Try again."; } });
    pad.addEventListener("contextmenu", ev => ev.preventDefault());
    pad.addEventListener("keydown", ev => { if (ev.key === " " || ev.key === "Enter") { ev.preventDefault(); if (!ev.repeat) down(ev); } });
    pad.addEventListener("keyup", ev => { if (ev.key === " " || ev.key === "Enter") { ev.preventDefault(); up(); } });
    tap.onchange = () => { reset(); };
    const which = choices("pause" + serial++, "Which line", folds.map((f, i) => ["Line " + String.fromCharCode(65 + i), f]), f => { reset(); v = f; show.textContent = "\u00a0"; out.replaceChildren(); });
    which.querySelector("input").checked = true; show.textContent = "\u00a0"; label();
    const read = make("details", {className: "read-instead"}, make("summary", {textContent: "Just read the lines"}));
    folds[0].before(which, show, pad, make("p", {className: "small"}, make("label", {}, tap, " Tap to start and stop, instead of holding")), out, read); read.append(...folds);
  }
  function write(box, _, unit) {
    const items = all(".boxes li", box), id = box.dataset.id, areas = [], kept = notesOf(unit), under = all(".under blockquote", box);
    const mirrors = under.map(w => { const m = make("p", {className: "mine"}); w.after(m); return m; });
    const mirror = () => mirrors.forEach(m => { m.textContent = areas[0].value.trim() ? "\u201c" + areas[0].value.trim() + "\u201d" : "Your line appears here."; });
    const told = make("p", {className: "small", role: "status"}), forget = make("input", {type: "checkbox", checked: !!load(QUIET, false)});
    const tell = ok => { told.textContent = forget.checked ? "New answers go when you leave this page. Ones you saved before are still on the Learn page." : ok === false ? "This browser won\u2019t keep what you type. Copy it before you leave." : "Kept in this browser as you type. Anyone who uses it can read it."; };
    for (const li of items) {
      const key = id + "/" + li.dataset.box, t = make("textarea", {id: "box-" + key.replace("/", "-"), rows: 2, value: kept[key] || "", spellcheck: false, autocomplete: "off"});
      const grow = () => { t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; };
      let soon; const put = () => { clearTimeout(soon); if (!load(QUIET, false)) tell(note(unit, key, t.value.trim() ? t.value : "")); };
      t.oninput = () => { grow(); mirror(); clearTimeout(soon); soon = setTimeout(put, 400); }; t.onblur = put;
      t.put = put; areas.push(t); li.replaceChildren(make("label", {htmlFor: t.id, textContent: li.textContent}), t); requestAnimationFrame(grow);
    }
    const clear = button("Clear", () => {
      const was = areas.map(a => a.value); areas.forEach(a => { a.value = ""; a.put(); a.oninput(); });
      const undo = button("Undo", () => { areas.forEach((a, i) => { a.value = was[i]; a.put(); a.oninput(); }); undo.replaceWith(clear); clear.focus(); }); clear.replaceWith(undo); undo.focus();
    });
    const words = () => items.map((li, i) => li.firstChild.textContent + "\n" + areas[i].value.trim()).join("\n\n");
    const tools = make("p", {className: "tools"}, clear, make("label", {}, forget, " Stop keeping what I type"));
    if (navigator.clipboard) tools.prepend(button("Copy", ev => copy(words(), ev.target)));
    forget.onchange = () => { save(QUIET, forget.checked); if (!forget.checked) areas.forEach(a => a.put()); tell(); };
    addEventListener("storage", ev => { if (ev.key === QUIET && box.isConnected) { forget.checked = !!load(QUIET, false); tell(); } });
    all(".boxes", box).pop().after(told, tools); tell(); mirror();
    addEventListener("pagehide", () => areas.forEach(a => a.isConnected && a.put()));
  }
  const PLAY = {swap, cut, pause, write};

  function lesson(view, unit, D) {
    if (view.querySelector(".tick")) return;
    save(LAST, unit.id);
    const box = make("input", {type: "checkbox", checked: done().has(unit.id)}), pager = view.querySelector(".pager");
    box.onchange = () => mark(unit.id, box.checked);
    all(".try", view).forEach(t => {
      const after = t.querySelector(".after"); if (after) after.hidden = true;   // it talks about what the reader has just found out
      PLAY[t.dataset.kind](t, () => { if (after) after.hidden = false; }, unit.id);
    });
    pager.before(make("label", {className: "tick"}, box, "Mark this lesson finished"));
    const g = D.goals.find(x => x.id === goal()), k = g ? g.lessons.indexOf(unit.id) : -1;   // on a short path, Next stays on it
    if (k >= 0) {
      const at = i => D.learn.find(u => u.id === g.lessons[i]), cell = (i, what, cls) => at(i) ? [make("a", {className: cls, href: "#/learn/" + at(i).id}, make("small", {textContent: what}), make("b", {textContent: at(i).title}))] : [];
      const end = k === g.lessons.length - 1 ? [make("a", {className: "on", href: "#/learn"}, make("small", {textContent: "That was the last one"}), make("b", {textContent: "Choose what comes next"}))] : [];
      pager.before(make("p", {className: "path small", textContent: `On the way: ${g.name}`})); all("a:not(.all)", pager).forEach(a => a.remove()); pager.prepend(...cell(k - 1, "Previous", "back"), ...cell(k + 1, "Next", "on"), ...end);
    }
  }
  function onward(D) {   // where someone who comes back goes on: the lesson they left, or the next one if they finished it
    const id = load(LAST, ""), u = D.learn.find(x => x.id === id), d = done(); if (!u) return null;
    if (!d.has(id)) return u;
    const g = D.goals.find(x => x.id === goal() && x.lessons.includes(id)), l = g ? g.lessons.map(i => D.learn.find(x => x.id === i)) : D.learn.filter(x => u.chair === "both" || x.chair === "both" || x.chair === u.chair);
    return l.slice(l.indexOf(u) + 1).find(x => !d.has(x.id)) || (g ? null : D.learn.find(x => !d.has(x.id))) || null;
  }
  const goOn = u => make("p", {className: "start"}, make("a", {className: "plainbtn", href: "#/learn/" + u.id, textContent: "Continue: " + u.title}));

  // ---- the tree: a line from each lesson to the ones that build on it; pointing at one lights the way to it and on from it
  function tree(box) {
    const li = Object.fromEntries(all("li[data-unit]", box).map(e => [e.dataset.unit, e])), NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"); svg.setAttribute("aria-hidden", "true"); box.prepend(svg);
    const needs = i => (li[i].dataset.needs || "").split(" ").filter(Boolean), ties = Object.keys(li).flatMap(b => needs(b).map(a => ({a, b})));
    for (const t of ties) { t.path = document.createElementNS(NS, "path"); svg.append(t.path); }
    const draw = () => {
      const o = box.getBoundingClientRect(); svg.setAttribute("width", o.width); svg.setAttribute("height", o.height);
      const gap = 13;   // half the space between two columns: a line runs there and never behind a card
      for (const {a, b, path} of ties) {
        const p = li[a].getBoundingClientRect(), q = li[b].getBoundingClientRect(), X = v => v - o.left, Y = v => v - o.top, rowEnd = Math.max(...[...li[a].parentElement.children].map(e => e.getBoundingClientRect()).filter(e => Math.abs(e.top - p.top) < 4).map(e => e.bottom));
        const x1 = X(p.left + p.width / 2), x2 = X(q.left + q.width / 2), y1 = Y(rowEnd) + gap, y2 = Y(q.top) - gap;
        const top = Y(q.top), foot = Y(p.bottom), level = Math.abs(p.top - q.top) < 4, side = x1 <= x2 ? X(q.left) - gap : X(q.right) + gap;
        path.setAttribute("d", level && q.left > p.left && q.left - p.right < 60 ? `M${X(p.right)} ${Y(p.top) + 22}H${X(q.left)}`
          : level ? `M${x1} ${Y(p.top)}V${y2}H${x2}V${top}`
          : y2 - y1 < 24 ? `M${x1} ${foot}V${y1}H${x2}V${top}` : `M${x1} ${foot}V${y1}H${side}V${y2}H${x2}V${top}`);
      }
    };
    const up = (i, s) => { needs(i).forEach(a => { if (!s.has(a)) { s.add(a); up(a, s); } }); return s; };
    const light = i => {
      const near = i ? new Set([i, ...up(i, new Set()), ...ties.filter(t => t.a === i).map(t => t.b)]) : null; box.classList.toggle("lit", !!i);
      for (const k in li) li[k].classList.toggle("near", !!near && near.has(k));
      for (const t of ties) t.path.classList.toggle("near", !!near && near.has(t.a) && near.has(t.b));
    };
    for (const k in li) { li[k].addEventListener("pointerenter", ev => ev.pointerType === "mouse" && light(k)); li[k].addEventListener("focusin", () => light(k)); }
    box.addEventListener("pointerleave", () => light("")); box.addEventListener("focusout", ev => { if (!box.contains(ev.relatedTarget)) light(""); });
    new ResizeObserver(draw).observe(box);
  }
  function index(view, D) {
    if (view.querySelector("svg")) return;
    const d = done(), next = onward(D), n = load(NOTES, {}), h2 = view.querySelector("h2");
    for (const li of all("[data-unit]", view)) if (d.has(li.dataset.unit)) { li.dataset.done = ""; li.querySelector("a").append(make("span", {className: "vh", textContent: " (finished)"})); }
    if (next) h2.before(goOn(next));
    if (Object.keys(n).length) {
      const names = D.learn.filter(u => n[u.id]), p = make("section", {className: "notes"}, make("h2", {textContent: "Your notes"}), make("p", {}, "Read or change what you wrote in ", ...names.flatMap((u, i) => [i ? ", " : "", make("a", {href: "#/learn/" + u.id + ":yours-" + Object.keys(n[u.id])[0].split("/")[0], textContent: u.title})]), "."));
      const wipe = button("Clear all", () => { if (confirm("Delete everything you have typed in the lessons? This can\u2019t be undone.")) { drop(NOTES); p.remove(); } });
      p.append(make("p", {className: "tools"}, button("Copy all", ev => copy(names.map(u => u.title + "\n" + Object.values(n[u.id]).join("\n")).join("\n\n"), ev.target)), wipe)); h2.before(p);
    }
    all(".goal", view).forEach(g => g.addEventListener("click", ev => { if (ev.target.closest("a")) goal(g.id); }));
    view.querySelector(".skills").addEventListener("click", ev => { if (ev.target.closest("a")) goal(""); });
    tree(view.querySelector(".skills"));
  }
  return {lesson, index, onward, goOn, done, goal};
})();
