(() => {
  "use strict";

  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav-menu");

  const closeNav = () => {
    nav?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Buka menu navigasi");
  };

  navToggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
  });

  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));

  document.addEventListener("click", (event) => {
    if (nav?.classList.contains("is-open") && !nav.contains(event.target) && !navToggle.contains(event.target)) {
      closeNav();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });

  const stages = [
    {
      title: "Cerita singkat",
      text: "Claude hanya menanyakan yang belum diketahui: nama brand, masalah audiens, janji utama, bukti nyata, ajakan, dan rasio layar. Anda tidak perlu menulis brief panjang atau paham istilah produksi.",
      result: "Brief ringkas & arah promosi yang jelas",
    },
    {
      title: "Naskah teratur",
      text: "Ide dipecah menjadi adegan-adegan pendek yang mengalir alami. Penonton menangkap masalah, janji, dan ajakan tanpa merasa dibombardir teks.",
      result: "Cerita yang runut dan mudah diikuti",
    },
    {
      title: "Gaya yang pas",
      text: "Tampilan disesuaikan dengan produk Anda: editorial untuk pesan lugas berbasis bukti, atau studio untuk demo produk yang terasa hidup. Claude juga bisa menyarankan pilihannya.",
      result: "Visual yang cocok dengan identitas brand",
    },
    {
      title: "Cek tampilan",
      text: "Sebelum video jadi, tiap adegan bisa diperiksa lebih dulu agar teks terbaca, tidak terpotong, dan tetap berada di area aman layar ponsel.",
      result: "Yakin dengan hasil sebelum dipublikasikan",
    },
    {
      title: "Siap dibagikan",
      text: "Video selesai dalam rasio yang Anda butuhkan, siap diunggah ke Reels, TikTok, atau kanal lain. Promosi berikutnya bisa dibuat dengan langkah yang sama tanpa mulai dari nol.",
      result: "Video promosi siap pakai, kapan saja",
    },
  ];

  const wfButtons = Array.from(document.querySelectorAll(".wf-btn"));
  const wfDetail = document.querySelector(".workflow-detail");

  const renderStage = (index) => {
    const stage = stages[index];
    if (!stage || !wfDetail) return;
    wfButtons.forEach((btn, i) => {
      btn.classList.toggle("is-active", i === index);
      btn.setAttribute("aria-selected", String(i === index));
    });
    wfDetail.innerHTML = `
      <div class="wf-detail-copy">
        <span class="wf-label">TAHAP ${String(index + 1).padStart(2, "0")} / ${String(stages.length).padStart(2, "0")}</span>
        <h3>${stage.title}</h3>
        <p>${stage.text}</p>
      </div>
      <div class="wf-detail-meta">
        <p class="meta-title">YANG ANDA DAPAT</p>
        <span>${stage.result}</span>
      </div>`;
  };

  wfButtons.forEach((button) => {
    button.addEventListener("click", () => renderStage(Number(button.dataset.step)));
    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const current = Number(button.dataset.step);
      const next = (current + (event.key === "ArrowRight" ? 1 : -1) + stages.length) % stages.length;
      renderStage(next);
      wfButtons[next].focus();
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((el) => revealObserver.observe(el));

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = Array.from(document.querySelectorAll(".nav a"));
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle("is-current", link.getAttribute("href") === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }
})();
