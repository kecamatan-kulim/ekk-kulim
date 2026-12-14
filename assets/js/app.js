(() => {
  "use strict";
  const D = window.KULIM_DATA || {};
  const $ = id => document.getElementById(id);
  const safe = value => value === null || value === undefined || value === "" ? "Belum diisi" : String(value);
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const fmt = value => Number(value).toLocaleString("id-ID");
  const setText = (id, value) => { if ($(id)) $(id).textContent = safe(value); };

  setText("year", new Date().getFullYear());
  setText("updatedAt", "Pembaruan data: " + safe(D.updatedAt));

  if ($("statsGrid")) $("statsGrid").innerHTML = (D.stats || []).map(s => `
    <article class="stat-card" style="--accent:${escapeHTML(s.color || "#2468a6")}">
      <div class="stat-value">${escapeHTML(safe(s.value))}</div>
      <div class="stat-label">${escapeHTML(s.label || "")}</div>
      <div class="stat-note">${escapeHTML(s.note || "")}</div>
    </article>`).join("");

  const P = D.profile || {};
  setText("profileDescription", P.description);
  setText("geography", P.geography);
  setText("officeAddress", P.officeAddress);
  setText("contactInfo", P.contact);
  if ($("profileDetails")) $("profileDetails").innerHTML = (P.details || []).map(x => `
    <div class="profile-fact"><b>${escapeHTML(safe(x.value))}</b><small>${escapeHTML(x.label || "")}</small></div>`).join("");

  function renderAreas(query = "") {
    const rows = (D.areas || []).filter(a => (a.name || "").toLowerCase().includes(query.toLowerCase()));
    if ($("areaCount")) $("areaCount").textContent = `${rows.length} kelurahan ditampilkan`;
    if ($("areaTable")) $("areaTable").innerHTML = rows.length ? rows.map(a => `
      <tr><td>${escapeHTML(a.name)}</td><td>${escapeHTML(safe(a.area))}</td><td>${escapeHTML(safe(a.rw))}</td><td>${escapeHTML(safe(a.rt))}</td><td>${escapeHTML(safe(a.note))}</td></tr>`).join("") :
      `<tr><td colspan="5">Data kelurahan tidak ditemukan.</td></tr>`;
    if ($("areaFoot")) {
      const rw = rows.reduce((n,a) => n + (Number(a.rw) || 0), 0);
      const rt = rows.reduce((n,a) => n + (Number(a.rt) || 0), 0);
      $("areaFoot").innerHTML = query ? "" : `<tr><td>TOTAL</td><td>59,90 km²*</td><td>${rw}</td><td>${rt}</td><td>Jumlah rincian</td></tr>`;
    }
  }
  renderAreas();
  if ($("areaSearch")) $("areaSearch").addEventListener("input", e => renderAreas(e.target.value));

  const pop = D.population || {};
  const total = Number(pop.total), male = Number(pop.male), female = Number(pop.female);
  const validPop = Number.isFinite(total) && total > 0 && Number.isFinite(male) && Number.isFinite(female) && male >= 0 && female >= 0 && male + female <= total;
  setText("populationTotal", validPop ? `${fmt(total)} jiwa` : "Belum diisi");
  setText("maleValue", validPop ? fmt(male) : "—");
  setText("femaleValue", validPop ? fmt(female) : "—");
  if ($("genderBars")) $("genderBars").innerHTML = validPop
    ? `<div class="male" style="width:${male/total*100}%"></div><div class="female" style="width:${female/total*100}%"></div>` : "";
  setText("populationSource", "Sumber data: " + safe(pop.source));

  const officials = D.officials || [];
  if ($("officialGrid")) $("officialGrid").innerHTML = officials.length ? officials.map(o => `
    <article class="official-card"><div class="official-avatar">${escapeHTML((o.role || "P").slice(0,1))}</div>
    <div class="official-role">${escapeHTML(o.role || "JABATAN")}</div><h3>${escapeHTML(safe(o.name))}</h3>
    <p>${escapeHTML(safe(o.note))}</p></article>`).join("") : `
    <article class="official-card"><div class="official-avatar">＋</div><div class="official-role">DATA APARATUR</div>
    <h3>Data aparatur belum tersedia</h3><p>Tambahkan nama, jabatan, dan keterangan pejabat yang telah diverifikasi pada assets/js/data.js.</p></article>`;

  const renderCards = (id, items, kind) => {
    if (!$(id)) return;
    const iconClass = kind === "service" ? "service-icon" : "program-icon";
    const cardClass = kind === "service" ? "service-card" : "program-card";
    $(id).innerHTML = (items || []).map(item => `
      <article class="${cardClass}"><div class="${iconClass}">${escapeHTML(item.icon || "✦")}</div>
      <h3>${escapeHTML(item.title || "")}</h3><p>${escapeHTML(item.description || "")}</p></article>`).join("");
  };
  renderCards("serviceGrid", D.services, "service");
  renderCards("potentialGrid", D.potentials, "program");

  if ($("agendaGrid")) $("agendaGrid").innerHTML = (D.agenda || []).map(a => `
    <article class="agenda-card"><div class="agenda-date"><b>${escapeHTML(a.day || "")}</b><small>${escapeHTML(a.month || "")}</small></div>
    <div class="agenda-type">${escapeHTML(a.type || "AGENDA")}</div><h3>${escapeHTML(a.title || "")}</h3>
    <p>${escapeHTML(a.description || "")}</p><div class="agenda-meta">⌖ ${escapeHTML(a.place || "")}</div>
    <div class="agenda-meta">${escapeHTML(a.status || "")}</div></article>`).join("");

  if ($("newsGrid")) $("newsGrid").innerHTML = (D.news || []).map((n,i) => `
    <article class="news-card"><div class="news-visual">${String(i+1).padStart(2,"0")}</div><div class="news-body">
    <span class="news-category">${escapeHTML(n.category || "PUBLIKASI")}</span><h3>${escapeHTML(n.title || "")}</h3>
    <p>${escapeHTML(n.description || "")}</p><small>${escapeHTML(n.date || "")}</small></div></article>`).join("");

  const toggle = $("menuToggle"), nav = $("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(opened));
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }
  const links = [...document.querySelectorAll(".nav-link")];
  const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const updateActive = () => {
    let current = "beranda";
    sections.forEach(section => { if (window.scrollY >= section.offsetTop - 140) current = section.id; });
    links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  };
  window.addEventListener("scroll", updateActive, { passive: true });
  updateActive();
})();
