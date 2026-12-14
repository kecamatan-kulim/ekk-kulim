
(() => {
  "use strict";

  const D = window.KULIM_DATA || {};
  const $ = id => document.getElementById(id);

  const safe = value =>
    value === null || value === undefined || value === ""
      ? "Belum diisi"
      : String(value);

  const escapeHTML = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const fmt = value => Number(value).toLocaleString("id-ID");

  const setText = (id, value) => {
    if ($(id)) $(id).textContent = safe(value);
  };

  // =====================================
  // TAHUN DAN INFORMASI PEMBARUAN
  // =====================================

  setText("year", new Date().getFullYear());
  setText("updatedAt", "Pembaruan data: " + safe(D.updatedAt));

  // =====================================
  // RINGKASAN KECAMATAN
  // =====================================

  if ($("statsGrid")) {
    $("statsGrid").innerHTML = (D.stats || []).map(stat => `
      <article class="stat-card"
        style="--accent:${escapeHTML(stat.color || "#2468a6")}">

        <div class="stat-value">
          ${escapeHTML(safe(stat.value))}
        </div>

        <div class="stat-label">
          ${escapeHTML(stat.label || "")}
        </div>

        <div class="stat-note">
          ${escapeHTML(stat.note || "")}
        </div>

      </article>
    `).join("");
  }

  // =====================================
  // PROFIL KECAMATAN
  // =====================================

  const profile = D.profile || {};

  setText("profileDescription", profile.description);
  setText("geography", profile.geography);
  setText("officeAddress", profile.officeAddress);
  setText("contactInfo", profile.contact);

  if ($("profileDetails")) {
    $("profileDetails").innerHTML = (profile.details || []).map(item => `
      <div class="profile-fact">
        <b>${escapeHTML(safe(item.value))}</b>
        <small>${escapeHTML(item.label || "")}</small>
      </div>
    `).join("");
  }

  // =====================================
  // DATA KELURAHAN
  // =====================================

  function renderAreas(query = "") {
    const areas = D.areas || [];

    const rows = areas.filter(area =>
      (area.name || "").toLowerCase().includes(query.toLowerCase())
    );

    if ($("areaCount")) {
      $("areaCount").textContent =
        `${rows.length} dari ${areas.length} kelurahan ditampilkan`;
    }

    if ($("areaTable")) {
      $("areaTable").innerHTML = rows.length
        ? rows.map(area => `
          <tr>
            <td>${escapeHTML(area.name)}</td>
            <td>${escapeHTML(safe(area.area))}</td>
            <td>${escapeHTML(safe(area.rw))}</td>
            <td>${escapeHTML(safe(area.rt))}</td>
            <td>${escapeHTML(safe(area.note))}</td>
          </tr>
        `).join("")
        : `
          <tr>
            <td colspan="5" class="empty-row">
              Data kelurahan tidak ditemukan.
            </td>
          </tr>
        `;
    }

    // Baris total hanya ditampilkan saat tidak sedang mencari
    if ($("areaFoot")) {
      if (query.trim() !== "") {
        $("areaFoot").innerHTML = "";
      } else {
        const totalRW = areas.reduce(
          (sum, area) => sum + (Number(area.rw) || 0), 0
        );

        const totalRT = areas.reduce(
          (sum, area) => sum + (Number(area.rt) || 0), 0
        );

        const totalArea = areas.reduce(
          (sum, area) => sum + (parseFloat(area.area) || 0), 0
        );

        $("areaFoot").innerHTML = `
          <tr>
            <td><strong>TOTAL</strong></td>
            <td><strong>${fmt(totalArea)} km²*</strong></td>
            <td><strong>${fmt(totalRW)}</strong></td>
            <td><strong>${fmt(totalRT)}</strong></td>
            <td>Jumlah rincian</td>
          </tr>
        `;
      }
    }
  }

  renderAreas();

  if ($("areaSearch")) {
    $("areaSearch").addEventListener("input", event => {
      renderAreas(event.target.value);
    });
  }

  // =====================================
  // INFORMASI PENDUDUK
  // =====================================

  const population = D.population || {};

  const total = Number(population.total);
  const male = Number(population.male);
  const female = Number(population.female);

  const validPopulation =
    Number.isFinite(total) &&
    Number.isFinite(male) &&
    Number.isFinite(female) &&
    total > 0 &&
    male >= 0 &&
    female >= 0 &&
    male + female <= total;

  setText(
    "populationTotal",
    validPopulation ? `${fmt(total)} jiwa` : "Belum diisi"
  );

  setText(
    "maleValue",
    validPopulation ? fmt(male) : "—"
  );

  setText(
    "femaleValue",
    validPopulation ? fmt(female) : "—"
  );

  if ($("genderBars")) {
    $("genderBars").innerHTML = validPopulation
      ? `
        <div class="male"
          style="width:${(male / total) * 100}%"></div>

        <div class="female"
          style="width:${(female / total) * 100}%"></div>
      `
      : "";
  }

  setText(
    "populationSource",
    "Sumber data: " + safe(population.source)
  );

  // =====================================
  // NAVIGASI DAN MENU MOBILE
  // =====================================

  const toggle = $("menuToggle");
  const nav = $("mainNav");

  if (toggle && nav) {
    toggle.setAttribute("aria-expanded", "false");

    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");

      toggle.setAttribute("aria-expanded", String(opened));
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // =====================================
  // NAVIGASI AKTIF SAAT SCROLL
  // =====================================

  const links = [...document.querySelectorAll(".nav-link")];

  const sections = links
    .map(link => {
      const target = link.getAttribute("href");
      return target && target.startsWith("#")
        ? $(target.substring(1))
        : null;
    })
    .filter(Boolean);

  function updateActiveNavigation() {
    let current = "beranda";

    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 140) {
        current = section.id;
      }
    });

    links.forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${current}`
      );
    });
  }

  window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
  );

  updateActiveNavigation();

})();
