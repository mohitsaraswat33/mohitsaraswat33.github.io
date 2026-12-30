/* Builds the page from content.js. You should not need to edit this file. The 3D model is in scene.js. */
{
  const $ = id => document.getElementById(id);
  // If an old browser cannot run the 3D file, show the still picture version instead.
  addEventListener("error", e => { const c = document.documentElement.classList; if (/scene\.js/.test(e.filename || "") && !c.contains("ready")) c.add("flat"); });
  // Preview = on your own computer. Add ?live to the address to see what visitors will see.
  const preview = ["", "localhost", "127.0.0.1"].includes(location.hostname) && !new URLSearchParams(location.search).has("live");
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), phone = matchMedia("(max-width: 819px)");
  const isTodo = v => typeof v === "string" && v.startsWith("TODO");
  const ok = v => Boolean(v) && (preview || !isTodo(v));
  const t = v => (isTodo(v) ? v.replace(/^TODO\s*/, "") : v);
  const slug = v => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  // Text is always added as text, never as HTML.
  const el = (tag, cls, ...kids) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    n.append(...kids.flat(2).filter(Boolean));
    return n;
  };
  const say = (tag, cls, v) => ok(v) && el(tag, cls, t(v));
  const link = (label, url, cls) => {
    const a = el("a", cls, label);
    a.href = isTodo(url) ? "#top" : url;
    if (/^(https?:|files\/|resume)/.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  };
  const menu = (title, id) => $("nav").append(link(title, "#" + id));
  const view = (name, cls, ...kids) => {
    const s = el("section", "view " + cls, ...kids);
    s.dataset.view = name;
    $("main").append(s);
    return s;
  };
  const solid = (id, title, side, ...body) => {
    const s = el("section", "solid", el("div", "wrap", el("div", "side", el("h2", "", title), side), el("div", "", ...body)));
    if (id) s.id = id;
    $("main").append(s);
    return s;
  };
  const webLinks = SITE.links.filter(l => ok(l.url));
  const buttons = first => el("p", "actions", first, webLinks.map(l => link(l.label, l.url, "btn")));

  // Opening
  $("brand").append(t(SITE.name));
  let photo = null;
  if (SITE.photo) {
    photo = el("img", "photo");
    photo.src = SITE.photo; photo.alt = "Portrait of " + t(SITE.name); photo.width = photo.height = 200;
  }
  view("hero", "hero", el("h1", "name", t(SITE.name)),
    el("div", "block", photo, el("div", "who", say("p", "role", SITE.role), say("p", "", SITE.location)), say("p", "intro", SITE.intro),
      buttons(ok(SITE.resume) && link("View resume", SITE.resume, "btn main")))).id = "top";
  const about = SITE.about.filter(ok);
  if (about.length) {
    view("about", "", el("div", "panel", el("h2", "", "About"), about.map(p => el("p", "", t(p))))).id = "about";
    menu("About", "about");
  }

  // The project told on the map
  const projects = SITE.projects.filter(p => ok(p.title));
  const details = p => {
    const facts = [["My role", p.role], ["Result", p.result]].filter(f => ok(f[1])), skills = p.skills.filter(ok);
    return [
      facts.length && el("dl", "", facts.map(([k, v]) => [el("dt", "", k), el("dd", "", t(v))])),
      skills.length && el("p", "used", "Skills used: " + skills.map(t).join(", ")),
      p.images?.length && el("div", "images n" + p.images.length, p.images.map(i => {
        const img = el("img");
        img.loading = "lazy"; img.src = i.src; img.alt = i.alt;
        return el("figure", "", link(img, i.src), el("figcaption", "", i.caption));
      })),
      say("p", "note", p.note),
      el("p", "links", p.links.filter(l => ok(l.url)).map(l => link(l.label, l.url, "btn main"))),
    ];
  };
  const told = projects.find(p => p.scenes?.length);
  if (told) told.scenes.forEach((s, k) => {
    const v = view(s.view, "step", el("div", "panel", k === 0 && el("div", "title", el("h2", "", t(told.title)), say("p", "when", told.when), say("p", "", told.summary)), el("h3", "", s.title), el("p", "", s.text)));
    if (k === 0) { v.id = "air"; menu("Air quality", "air"); }
  });

  // Circular project view. Scrolling, dragging, the arrow keys and the buttons all turn the same ring.
  if (projects.length) {
    const N = projects.length;
    const cards = projects.map(p => {
      const img = p.cover && el("img");
      if (img) { img.src = p.cover; img.alt = ""; img.draggable = false; img.loading = "lazy"; }
      const a = link("", "#" + slug(p.title), "card" + (img ? "" : " plain"));
      a.append(...[img, el("span", "face", el("strong", "", t(p.title)), el("span", "", [p.method, p.when].filter(Boolean).join(", ")))].filter(Boolean));
      a.draggable = false;
      return a;
    });
    const back = el("button", "", "Previous"), next = el("button", "", "Next"), count = el("p", "count"), ring = el("div", "ring", cards);
    back.type = next.type = "button"; count.setAttribute("aria-live", "polite");
    const marks = projects.map(p => { const m = el("i", "mark"); if (p.view) m.dataset.view = p.view; return m; });
    const stage = el("div", "stage", el("h2", "", "Projects"), ring, el("div", "turn", back, count, next));
    const s = el("section", "projects", stage, marks);
    s.id = "projects"; s.setAttribute("aria-label", "Projects");
    $("main").append(s);
    menu("Projects", "projects");

    let shown = -1, at = 0, raf = 0;
    const row = () => phone.matches || calm.matches;
    const span = () => s.offsetHeight - innerHeight;
    const target = () => clamp(-s.getBoundingClientRect().top / Math.max(1, span())) * (N - 1);
    const clamp = v => Math.min(1, Math.max(0, v));
    const front = i => {
      if (i === shown) return;
      shown = i; count.replaceChildren(el("b", "", projects[i].place || ""), `${i + 1} of ${N}`);
      back.disabled = i === 0; next.disabled = i === N - 1;
    };
    const draw = () => {
      raf = 0;
      const goal = target(); at += (goal - at) * .16; if (Math.abs(goal - at) < .001) at = goal;
      const w = cards[0].offsetWidth, R = Math.min(innerWidth * .37, w * 1.34);
      stage.style.setProperty("--r", R.toFixed(0) + "px");
      cards.forEach((c, i) => {
        const a = (i - at) / N * Math.PI * 2, x = Math.sin(a) * R, z = (Math.cos(a) - 1) * R * .9, k = (Math.cos(a) + 1) / 2;
        c.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${((1 - k) * -46).toFixed(1)}px,${z.toFixed(1)}px) rotateY(${(Math.sin(a) * 34).toFixed(2)}deg)`;
        c.style.zIndex = Math.round(k * 100); c.style.setProperty("--dim", ((1 - k) * .55).toFixed(3));
        c.classList.toggle("front", k > .93);
      });
      front(Math.round(at));
      if (at !== goal) raf = requestAnimationFrame(draw);
    };
    const wake = () => { if (!row() && !raf) raf = requestAnimationFrame(draw); };
    const go = i => {
      i = Math.max(0, Math.min(N - 1, i));
      if (row()) return cards[i].scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", inline: "center", block: "nearest" });
      scrollTo({ top: s.offsetTop + span() * i / (N - 1), behavior: "smooth" });
    };
    const mode = () => {
      s.classList.toggle("row", phone.matches && !calm.matches); s.classList.toggle("list", calm.matches);
      s.style.height = row() ? "" : `calc(100vh + ${(N - 1) * 70}vh)`; if (!row()) s.style.height = `calc(100svh + ${(N - 1) * 70}vh)`;
      marks.forEach((m, i) => { m.style.top = row() ? "50%" : `calc(50vh + ${i * 70}vh)`; if (!row()) m.style.top = `calc(50svh + ${i * 70}vh)`; m.hidden = row() && i > 0; });
      if (row()) { cards.forEach(c => { c.style.transform = c.style.zIndex = ""; c.style.setProperty("--dim", 0); c.classList.add("front"); }); front(0); } else wake();
      document.dispatchEvent(new Event("ringchange"));
    };
    addEventListener("scroll", wake, { passive: true }); addEventListener("resize", mode); calm.addEventListener("change", mode);
    ring.addEventListener("scroll", () => { if (row()) front(Math.round(ring.scrollLeft / Math.max(1, ring.scrollWidth - ring.clientWidth) * (N - 1))); }, { passive: true });
    back.onclick = () => go(shown - 1); next.onclick = () => go(shown + 1);
    s.addEventListener("keydown", e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(shown + d); } });
    // Drag sideways. A drag must not count as a click.
    let drag = null, pulled = false;
    ring.addEventListener("pointerdown", e => { pulled = false; if (!row() && e.pointerType === "mouse" && e.button === 0) drag = { x: e.clientX, y: scrollY }; });
    addEventListener("pointermove", e => { if (!drag) return; const d = drag.x - e.clientX; if (Math.abs(d) > 6) { pulled = true; ring.classList.add("held"); } if (pulled) scrollTo({ top: Math.max(s.offsetTop, Math.min(s.offsetTop + span(), drag.y + d * span() / (N - 1) / 420)), behavior: "instant" }); });
    addEventListener("pointerup", () => { if (drag && pulled) go(Math.round(target())); drag = null; ring.classList.remove("held"); });
    cards.forEach((c, i) => {
      c.addEventListener("click", e => { if (pulled) { e.preventDefault(); pulled = false; } else if (!row() && i !== shown) { e.preventDefault(); go(i); } });
      c.addEventListener("focus", () => { if (c.matches(":focus-visible") && i !== shown) go(i); });
    });
    mode();
    projects.forEach(p => solid(slug(p.title), t(p.title), say("p", "when", [p.method, p.when].filter(Boolean).join(", ")), say("p", "lead", p.summary), ...details(p).filter(Boolean)));
  }

  // What I bring
  const st = SITE.strengths;
  if (st) solid("strengths", st.title, null, el("h3", "big", st.heading), el("p", "lead", st.intro),
    el("dl", "bring", st.items.map(i => [el("dt", "", i.title), el("dd", "", i.text)])), el("p", "lead", st.closing));

  const section = (id, title, body, short) => { if (body) { solid(id, title, null, body); menu(short || title, id); } };
  const entries = list => {
    const good = list.filter(e => ok(e.title));
    return good.length && el("div", "list", good.map(e => el("div", "entry",
      el("div", "head", el("h3", "", t(e.title)), say("span", "when", e.when)), say("p", "org", e.place),
      (e.points || []).filter(ok).map(p => el("p", "", t(p))))));
  };
  section("experience", "Experience", entries(SITE.experience));
  const groups = SITE.skills.map(g => ({ ...g, items: g.items.filter(ok) })).filter(g => g.items.length);
  section("skills", "Skills", groups.length && el("dl", "bring", groups.map(g => [el("dt", "", g.group), el("dd", "", g.items.map(t).join(", "))])));
  section("education", "Education", entries(SITE.education));
  const certs = entries(SITE.certifications);
  if (certs) solid("certifications", "Certifications", null, certs);

  // Contact
  view("contact", "contact", el("div", "panel", el("h2", "", "Contact"), el("p", "", "I am looking for an internship in urban planning or ESG. Email is the best way to reach me."),
    buttons(ok(SITE.email) && link(t(SITE.email), isTodo(SITE.email) ? "#top" : "mailto:" + SITE.email, "btn main")))).id = "contact";
  menu("Contact", "contact");
  if (SITE.mapNote) $("main").append(el("footer", "solid foot", el("p", "note", SITE.mapNote)));

  const lg = $("legend").querySelector("b"), name = () => { lg.textContent = $("legend").dataset.pri === "1" ? "Priority score" : "Burning score"; };
  new MutationObserver(name).observe($("legend"), { attributes: true, attributeFilter: ["data-pri"] }); name();

  // Blur the city behind text. Keep it sharp while a ward map finding is on screen.
  const maps = [...document.querySelectorAll(".view.step")];
  const soften = () => {
    const mid = innerHeight / 2;
    document.documentElement.classList.toggle("soft", !maps.some(m => { const r = m.getBoundingClientRect(); return r.top < mid && r.bottom > mid; }));
  };
  addEventListener("scroll", soften, { passive: true }); addEventListener("resize", soften); soften();

  const left = (JSON.stringify(SITE).match(/"TODO/g) || []).length;
  if (preview && left) { $("todo").hidden = false; $("todo").textContent = `Preview: ${left} items still need your details in content.js. Visitors will not see them.`; }
}
