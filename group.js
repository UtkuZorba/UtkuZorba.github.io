/* Research group section. To add or remove a member, edit the GROUPS list below. */
(function () {
  var GROUPS = [
    { en: "Theoretical Physics Group", tr: "Teorik Fizik Grubu",
      members: [
        { name: "Ertuğrul Ekiz", level: "phd",
          en: "Physics Engineering, Istanbul Technical University",
          tr: "Fizik Mühendisliği, İstanbul Teknik Üniversitesi" },
        { name: "Enes Bal", level: "msc",
          en: "Physics Engineering, Istanbul Technical University",
          tr: "Fizik Mühendisliği, İstanbul Teknik Üniversitesi" },
        { name: "Mete Yanpar", level: "msc",
          en: "Physics Engineering, Istanbul Technical University",
          tr: "Fizik Mühendisliği, İstanbul Teknik Üniversitesi" },
        { name: "Mert Acar", level: "bsc",
          en: "Physics, Yıldız Technical University",
          tr: "Fizik Bölümü, Yıldız Teknik Üniversitesi" }
      ] },
    { en: "Scientific Computing & AI Engineering Group", tr: "Bilimsel Hesaplama ve Yapay Zekâ Mühendisliği Grubu",
      den: "Reliable computational tools for scientific research, and efficient, checkable use of AI in research.",
      dtr: "Bilimsel araştırma için güvenilir hesaplama araçları ve yapay zekânın araştırmada verimli, denetlenebilir kullanımı.",
      members: [
        { name: "Aegis (Engineering Team)", nameTr: "Aegis (Mühendislik Ekibi)", level: "team", initials: "Ae",
          en: "Three computer engineering students and one electrical–electronics engineering student.",
          tr: "Üç bilgisayar mühendisliği ve bir elektrik-elektronik mühendisliği öğrencisi." }
      ] }
  ];

  var TR = (document.documentElement.lang || "").indexOf("tr") === 0;
  var T = TR ? {
    nav: "Grup", title: "Araştırma Grubu",
    intro: "Birlikte çalıştığım öğrenciler.",
    badge: { phd: "Doktora öğrencisi", msc: "Yüksek lisans öğrencisi", bsc: "Lisans öğrencisi", other: "Grup üyesi", team: "Öğrenci ekibi" },
    joinT: "Gruba katılın",
    joinP: "Lisans, yüksek lisans ve doktora öğrencileri için açık pozisyonlar →"
  } : {
    nav: "Group", title: "Research Group",
    intro: "Students I work with.",
    badge: { phd: "Ph.D. student", msc: "M.Sc. student", bsc: "Undergraduate student", other: "Group member", team: "Student team" },
    joinT: "Join the group",
    joinP: "Open positions for Bachelor's, Master's and PhD students →"
  };

  var research = document.getElementById("research");
  if (!research || document.getElementById("group")) return;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function initials(n) { return n.split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2); }

  var html = '<section id="group"><h2>' + T.title + '</h2><p class="group-intro">' + T.intro + '</p>';
  GROUPS.forEach(function (g, gi) {
    html += '<h3 class="sub">' + esc(TR ? g.tr : g.en) + '</h3>' +
      ((TR ? g.dtr : g.den) ? '<p class="group-desc">' + esc(TR ? g.dtr : g.den) + '</p>' : '') + '<div class="members">';
    g.members.forEach(function (m) {
      var name = (TR && m.nameTr) ? m.nameTr : m.name;
      var info = TR ? m.tr : m.en;
      html += '<div class="member ' + m.level + '">' +
        '<span class="avatar" aria-hidden="true">' + esc(m.initials || initials(name)) + '</span>' +
        '<div><span class="badge">' + T.badge[m.level] + '</span>' +
        '<h3>' + esc(name) + '</h3>' + (info ? '<p>' + esc(info) + '</p>' : '') + '</div></div>';
    });
    if (gi === GROUPS.length - 1) {
      html += '<a class="member join" href="#positions"><span class="avatar" aria-hidden="true">+</span>' +
        '<div><h3>' + T.joinT + '</h3><p>' + T.joinP + '</p></div></a>';
    }
    html += '</div>';
  });
  html += '</section>';
  research.insertAdjacentHTML("afterend", html);

  // menu link right after "Research"
  var navLink = document.querySelector('.nav a[href="#research"]');
  if (navLink) navLink.insertAdjacentHTML("afterend", '<a href="#group">' + T.nav + '</a>');

  // styles
  var st = document.createElement("style");
  st.textContent =
    '.group-intro{color:var(--muted);margin:0 0 18px}' +
    '#group h3.sub{margin:22px 0 12px}' +
    '.group-desc{color:var(--muted);margin:-4px 0 12px;font-size:.95rem}' +
    '.members{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}' +
    '.member{display:flex;gap:14px;align-items:flex-start;padding:18px;border-radius:14px;background:var(--surface);border:1px solid var(--line);transition:transform .25s ease,box-shadow .25s ease}' +
    '.member:hover{transform:translateY(-3px);box-shadow:0 10px 28px -14px color-mix(in srgb,var(--violet,#6b4fd6) 55%,transparent)}' +
    '.member h3{margin:6px 0 4px;font-size:1.08rem}' +
    '.member p{margin:0;font-size:.9rem;color:var(--muted);line-height:1.45}' +
    '.member .avatar{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font:600 1.05rem var(--sans);color:#fff;letter-spacing:.02em}' +
    '.member.phd .avatar{background:linear-gradient(135deg,var(--accent),var(--violet,#6b4fd6))}' +
    '.member.msc .avatar{background:linear-gradient(135deg,#2a8fb8,var(--accent))}' +
    '.member.bsc .avatar{background:linear-gradient(135deg,#d89a3c,#c0603a)}' +
    '.member.other .avatar{background:linear-gradient(135deg,#5a6b7d,#2a8fb8)}' +
    '.member.team .avatar{background:linear-gradient(135deg,#1f9d7a,#2a6fb8)}' +
    '.member .badge{display:inline-block;font-size:.7rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;padding:2px 8px;border-radius:999px;background:var(--accent-soft);color:var(--accent)}' +
    '.member.join{border-style:dashed;text-decoration:none;color:inherit}' +
    '.member.join:hover{text-decoration:none;border-color:var(--violet,#6b4fd6)}' +
    '.member.join .avatar{background:transparent;border:2px dashed var(--violet,#6b4fd6);color:var(--violet,#6b4fd6);font-size:1.5rem}' +
    '.member.join h3{color:var(--violet,#6b4fd6)}';
  document.head.appendChild(st);

  // gentle reveal, same as the other parts
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  var els = document.querySelectorAll("#group h2, #group .member");
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  [].forEach.call(els, function (e) {
    if (e.getBoundingClientRect().top < window.innerHeight) return;
    e.classList.add("reveal"); io.observe(e);
  });
})();
