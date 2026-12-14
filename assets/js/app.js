const D = window.KULIM_DATA || {};
const $ = (id) => document.getElementById(id);
const text = (v) => (v === null || v === undefined || v === "") ? "Belum diisi" : v;
const emptyCard = (title, msg) => `<div class="official-card"><div class="official-avatar">＋</div><h3>${title}</h3><p class="empty">${msg}</p></div>`;

$("year").textContent = new Date().getFullYear();
$("updatedAt").textContent = "Pembaruan data: " + text(D.updatedAt);

$("statsGrid").innerHTML = (D.stats || []).map(s => `
  <article class="stat-card" style="--accent:${s.color || '#2863dc'}">
    <div class="stat-value">${text(s.value)}</div><div class="stat-label">${s.label}</div>
    <div class="stat-note">${s.note || ""}</div>
  </article>`).join("");

const P = D.profile || {};
$("profileDescription").textContent = text(P.description);
$("geography").textContent = text(P.geography);
$("officeAddress").textContent = text(P.officeAddress);
$("contactInfo").textContent = text(P.contact);
$("profileDetails").innerHTML = (P.details || []).map(x => `<div class="profile-detail"><b>${text(x.value)}</b><small>${x.label}</small></div>`).join("");

function renderAreas(query = "") {
  const rows = (D.areas || []).filter(a => (a.name || "").toLowerCase().includes(query.toLowerCase()));
  $("areaCount").textContent = `${rows.length} kelurahan ditampilkan`;
  $("areaTable").innerHTML = rows.length ? rows.map(a => `<tr><td>${a.name}</td><td>${text(a.area)}</td><td>${text(a.rw)}</td><td>${text(a.rt)}</td><td>${text(a.note)}</td></tr>`).join("") : `<tr><td colspan="5" class="empty-row">Data kelurahan belum dimasukkan. Isi daftar pada assets/js/data.js.</td></tr>`;
}
renderAreas();
$("areaSearch").addEventListener("input", e => renderAreas(e.target.value));

const pop = D.population || {};
const total = Number(pop.total);
const male = Number(pop.male);
const female = Number(pop.female);
const validPop = Number.isFinite(total) && total > 0 && Number.isFinite(male) && Number.isFinite(female);
$("populationTotal").textContent = validPop ? total.toLocaleString("id-ID") + " jiwa" : "Belum diisi";
$("maleValue").textContent = validPop ? male.toLocaleString("id-ID") : "—";
$("femaleValue").textContent = validPop ? female.toLocaleString("id-ID") : "—";
$("genderBars").innerHTML = validPop ? `<div class="male" style="width:${male/total*100}%"></div><div class="female" style="width:${female/total*100}%"></div>` : "";
$("populationSource").textContent = "Sumber data: " + text(pop.source);

$("officialGrid").innerHTML = (D.officials || []).length ? D.officials.map(o => `<article class="official-card"><div class="official-avatar">${(o.role || "P").slice(0,1)}</div><div class="official-role">${o.role || "JABATAN"}</div><h3>${text(o.name)}</h3><p>${text(o.note)}</p></article>`).join("") : emptyCard("Data aparatur belum tersedia","Tambahkan nama dan jabatan pejabat di assets/js/data.js.");

$("serviceGrid").innerHTML = (D.services || []).map(s => `<article class="service-card"><div class="service-icon">${s.icon || "▣"}</div><h3>${s.title}</h3><p>${s.description}</p></article>`).join("");
$("potentialGrid").innerHTML = (D.potentials || []).map(s => `<article class="potential-card"><div class="potential-icon">${s.icon || "✦"}</div><h3>${s.title}</h3><p>${s.description}</p></article>`).join("");

const toggle = $("menuToggle"), nav = $("mainNav");
toggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
const links = [...document.querySelectorAll(".nav-link")];
const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
window.addEventListener("scroll", () => {
  let current = "beranda";
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 130) current = s.id; });
  links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
});
