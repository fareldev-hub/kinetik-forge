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

  const player = document.getElementById("results-player");
  const video = document.getElementById("results-video");

  if (player && video) {
    const seek = player.querySelector(".player-seek");
    const timeLabel = player.querySelector(".player-time");
    const toggleBtn = player.querySelector('[data-action="toggle"]');
    const muteBtn = player.querySelector('[data-action="mute"]');

    const formatTime = (seconds) => {
      if (!Number.isFinite(seconds)) return "0:00";
      const m = Math.floor(seconds / 60);
      const s = Math.floor(seconds % 60);
      return `${m}:${String(s).padStart(2, "0")}`;
    };

    const syncPlayState = () => {
      const paused = video.paused || video.ended;
      player.classList.toggle("is-paused", paused);
      if (toggleBtn) toggleBtn.setAttribute("aria-label", paused ? "Putar video" : "Jeda video");
    };

    const syncMuteState = () => {
      player.classList.toggle("is-muted", video.muted || video.volume === 0);
      if (muteBtn) muteBtn.setAttribute("aria-label", video.muted ? "Nyalakan suara" : "Matikan suara");
    };

    const syncProgress = () => {
      const ratio = video.duration ? video.currentTime / video.duration : 0;
      if (seek) {
        seek.value = String(Math.round(ratio * 1000));
        seek.style.setProperty("--seek", `${ratio * 100}%`);
      }
      if (timeLabel) timeLabel.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
    };

    const togglePlay = () => {
      if (video.paused || video.ended) video.play().catch(() => {});
      else video.pause();
    };

    video.addEventListener("play", syncPlayState);
    video.addEventListener("pause", syncPlayState);
    video.addEventListener("loadedmetadata", syncProgress);
    video.addEventListener("timeupdate", syncProgress);
    video.addEventListener("volumechange", syncMuteState);
    video.addEventListener("click", togglePlay);

    toggleBtn?.addEventListener("click", togglePlay);

    muteBtn?.addEventListener("click", () => {
      video.muted = !video.muted;
      if (!video.muted && video.volume === 0) video.volume = 1;
    });

    seek?.addEventListener("input", () => {
      if (!video.duration) return;
      const ratio = Number(seek.value) / 1000;
      video.currentTime = ratio * video.duration;
      seek.style.setProperty("--seek", `${ratio * 100}%`);
    });

    syncPlayState();
    syncMuteState();
    syncProgress();
  }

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
