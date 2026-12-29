/* Builds the page from content.js. You should not need to edit this file. The 3D scenes are in scene.js. */
{
  const $ = id => document.getElementById(id);
  // Preview = on your own computer. Add ?live to the address to see what visitors will see.
  const preview = ["", "localhost", "127.0.0.1"].includes(location.hostname) && !new URLSearchParams(location.search).has("live");
  const isTodo = v => typeof v === "string" && v.startsWith("TODO");
  const ok = v => Boolean(v) && (preview || !isTodo(v));
  const t = v => (isTodo(v) ? v.replace(/^TODO\s*/, "") : v);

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
  const webLinks = SITE.links.filter(l => ok(l.url));
  const buttons = first => el("p", "actions", first, webLinks.map(l => link(l.label, l.url, "btn")));

  // Top
  $("brand").append(t(SITE.name));
  let photo = null;
  if (SITE.photo) {
    const img = el("img");
    img.src = SITE.photo;
    img.alt = "Portrait of " + t(SITE.name);
    img.width = img.height = 200;
    photo = el("div", "photo tilt", img);
  }
  view("hero", "hero", el("div", "intro", photo, el("h1", "", t(SITE.name)), say("p", "role", SITE.role), say("p", "lead", SITE.intro), say("p", "place", SITE.location),
    buttons(ok(SITE.resume) && link("View resume", SITE.resume, "btn main")))).id = "top";
  const about = SITE.about.filter(ok);
  if (about.length) {
    view("about", "", el("div", "panel", el("h2", "", "About"), about.map(p => el("p", "", t(p))))).id = "about";
    menu("About", "about");
  }

  // What I bring
  const st = SITE.strengths;
  if (st) $("main").append(el("section", "solid", el("div", "wrap", el("h2", "", st.title), el("div", "bring",
    el("h3", "", st.heading), el("p", "lead", st.intro),
    el("div", "tiles", st.items.map(i => el("div", "tile tilt", el("h3", "", i.title), el("p", "", i.text)))),
    el("p", "closing", st.closing)))));

  // Projects. Those with scenes play in 3D; the others are shown as text.
  const projects = SITE.projects.filter(p => ok(p.title));
  const details = p => {
    const facts = [["My role", p.role], ["Result", p.result]].filter(f => ok(f[1]));
    const skills = p.skills.filter(ok);
    return [
      facts.length && el("dl", "", facts.map(([k, v]) => [el("dt", "", k), el("dd", "", t(v))])),
      skills.length && el("p", "used", "Skills used: " + skills.map(t).join(", ")),
      p.images?.length && el("div", "images", p.images.map(i => {
        const img = el("img");
        img.loading = "lazy"; img.src = i.src; img.alt = i.alt;
        return el("figure", "", link(img, i.src), el("figcaption", "", i.caption));
      })),
      say("p", "note", p.note),
      el("p", "links", p.links.filter(l => ok(l.url)).map(l => link(l.label, l.url, "btn main"))),
    ];
  };
  projects.forEach((p, i) => {
    const head = [el("h2", "", t(p.title)), say("p", "when", p.when), say("p", "", p.summary)];
    if (p.scenes?.length) {
      p.scenes.forEach((s, k) => {
        const v = view(s.view, "step", el("div", "panel", k === 0 && el("div", "title", head), el("h3", "", s.title), el("p", "", s.text)));
        if (i === 0 && k === 0) v.id = "projects";
      });
      $("main").append(el("section", "solid", el("div", "wrap", el("h2", "", "How I did it"), el("div", "", details(p)))));
    } else {
      const s = el("section", "solid", el("div", "wrap", el("div", "", el("h2", "", t(p.title)), say("p", "when", p.when)), el("div", "", say("p", "lead", p.summary), details(p))));
      if (i === 0) s.id = "projects";
      $("main").append(s);
    }
  });
  if (projects.length) menu("Projects", "projects");

  // Solid sections
  const section = (id, title, body) => {
    if (!body) return;
    const s = el("section", "solid", el("div", "wrap", el("h2", "", title), body));
    s.id = id;
    $("main").append(s);
    menu(title, id);
  };
  const entries = list => {
    const good = list.filter(e => ok(e.title));
    return good.length && el("div", "list", good.map(e => el("div", "entry",
      el("div", "head", el("h3", "", t(e.title)), say("span", "when", e.when)),
      say("p", "org", e.place),
      (e.points || []).filter(ok).map(p => el("p", "", t(p))))));
  };
  section("experience", "Experience", entries(SITE.experience));
  const groups = SITE.skills.map(g => ({ ...g, items: g.items.filter(ok) })).filter(g => g.items.length);
  section("skills", "Skills", groups.length && el("div", "tiles", groups.map(g =>
    el("div", "tile tilt", el("h3", "", g.group), el("ul", "", g.items.map(i => el("li", "", t(i))))))));
  section("education", "Education", entries(SITE.education));
  section("certifications", "Certifications", entries(SITE.certifications));

  // Contact
  const c = view("contact", "contact", el("div", "panel", el("h2", "", "Contact"), el("p", "", "Email is the best way to reach me."),
    buttons(ok(SITE.email) && link(t(SITE.email), isTodo(SITE.email) ? "#top" : "mailto:" + SITE.email, "btn main"))));
  c.id = "contact";
  menu("Contact", "contact");

  // Cards tilt towards the mouse
  if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches)
    for (const e of document.querySelectorAll(".tilt")) {
      e.addEventListener("pointermove", m => {
        const r = e.getBoundingClientRect(), x = (m.clientX - r.left) / r.width - .5, y = (m.clientY - r.top) / r.height - .5;
        e.style.transform = `perspective(700px) rotateX(${-y * 16}deg) rotateY(${x * 16}deg) translateZ(14px)`;
      });
      e.addEventListener("pointerleave", () => { e.style.transform = ""; });
    }

  const left = (JSON.stringify(SITE).match(/"TODO/g) || []).length;
  if (preview && left) {
    $("todo").hidden = false;
    $("todo").textContent = `Preview: ${left} items still need your details in content.js. Visitors will not see them.`;
  }
}
