/* ============================================================
   Five Years, One Story — behaviour
   No dependencies. Reads everything from CONFIG (data.js).
   ============================================================ */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     1. Populate content from CONFIG
     --------------------------------------------------------- */
  const names = `${CONFIG.yourName} & ${CONFIG.herName}`;

  $("gateHint").textContent = CONFIG.gateHint;
  $("heroKicker").textContent = CONFIG.heroKicker;
  $("heroNames").textContent = names;
  $("heroSubtitle").textContent = CONFIG.heroSubtitle;
  $("reasonsTitle").textContent = CONFIG.reasonsTitle;
  $("letterGreeting").textContent = CONFIG.letterGreeting;
  $("letterSignoff").textContent = CONFIG.letterSignoff;
  $("letterName").textContent = CONFIG.yourName;
  $("finaleTitle").textContent = CONFIG.finaleTitle;
  $("finaleText").textContent = CONFIG.finaleText;
  $("replay").textContent = CONFIG.finaleButton;
  $("footerNames").textContent = names;
  document.title = `${CONFIG.finaleTitle} — ${names}`;

  /* ---- stats ---- */
  const start = new Date(CONFIG.startDate + "T00:00:00");
  const days = Math.max(0, Math.floor((Date.now() - start) / 86400000));
  const stats = [
    [days.toLocaleString(), "days together"],
    [Math.floor(days / 30.44).toLocaleString(), "months"],
    [(days * 24).toLocaleString(), "hours"],
    ["∞", "still counting"]
  ];
  $("stats").innerHTML = stats
    .map(([v, l]) => `<li><b>${v}</b><small>${l}</small></li>`)
    .join("");

  /* ---- helper: build a photo frame ---- */
  function frame(photo, label, index, caption) {
    const btn = document.createElement("button");
    btn.className = "frame";
    btn.type = "button";
    btn.dataset.label = label || "a photo goes here";
    btn.dataset.index = index;
    btn.setAttribute("aria-label", `Open photo: ${label || "photo"}`);
    // Feeds the blurred backdrop fill that colours the letterbox gutters.
    btn.style.setProperty("--frame-bg", `url("${photo}")`);

    const img = document.createElement("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = label || "";
    img.addEventListener("error", () => btn.classList.add("is-missing"), { once: true });
    img.src = photo;
    btn.appendChild(img);

    if (caption) {
      const cap = document.createElement("span");
      cap.className = "frame__cap";
      cap.textContent = caption;
      btn.appendChild(cap);
    }
    return btn;
  }

  /* ---- lightbox source list (timeline photos + gallery) ---- */
  const shots = [];

  /* ---- timeline ---- */
  const tl = $("tl");
  CONFIG.timeline.forEach((item) => {
    const li = document.createElement("li");
    li.className = "tl__item reveal";
    li.innerHTML = `
      <p class="tl__label">${item.label}</p>
      <p class="tl__date">${item.date}</p>
      <h3 class="tl__title">${item.title}</h3>
      <p class="tl__text">${item.text}</p>`;

    if (item.photo) {
      const i = shots.push({ photo: item.photo, caption: item.title }) - 1;
      li.appendChild(frame(item.photo, item.title, i));
    }
    tl.appendChild(li);
  });

  /* ---- gallery ---- */
  const grid = $("grid");
  CONFIG.gallery.forEach((g) => {
    const i = shots.push({ photo: g.photo, caption: g.caption }) - 1;
    const f = frame(g.photo, g.caption, i, g.caption);
    f.classList.add("reveal");
    grid.appendChild(f);
  });

  /* ---- reason cards ---- */
  const cards = $("cards");
  CONFIG.reasons.forEach((text, i) => {
    const card = document.createElement("button");
    card.className = "card reveal";
    card.type = "button";
    card.setAttribute("aria-label", `Reason ${i + 1}. Tap to reveal`);
    card.innerHTML = `
      <span class="card__inner">
        <span class="card__face card__face--front">${String(i + 1).padStart(2, "0")}<small>tap</small></span>
        <span class="card__face card__face--back">${text}</span>
      </span>`;
    card.addEventListener("click", () => card.classList.toggle("is-flipped"));
    cards.appendChild(card);
  });

  /* ---------------------------------------------------------
     2. Reveal on scroll
     --------------------------------------------------------- */
  const revealables = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, n) => {
          if (!e.isIntersecting) return;
          e.target.style.transitionDelay = `${Math.min(n * 70, 350)}ms`;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealables.forEach((el) => io.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------------------------------------------------------
     3. Scroll progress
     --------------------------------------------------------- */
  const bar = $("progressBar");
  addEventListener(
    "scroll",
    () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    },
    { passive: true }
  );

  /* ---------------------------------------------------------
     4. The letter — typewriter
     --------------------------------------------------------- */
  const letterBody = $("letterBody");
  const paragraphs = CONFIG.letter.trim().split(/\n\s*\n/).map((p) => p.trim());

  function renderLetter(instant) {
    letterBody.innerHTML = "";
    if (instant) {
      letterBody.innerHTML = paragraphs.map((p) => `<p>${p}</p>`).join("");
      return;
    }
    letterBody.classList.add("is-typing");
    let pi = 0;
    (function nextParagraph() {
      if (pi >= paragraphs.length) {
        letterBody.classList.remove("is-typing");
        return;
      }
      const text = paragraphs[pi++];
      const p = document.createElement("p");
      letterBody.appendChild(p);
      let ci = 0;
      const timer = setInterval(() => {
        p.textContent = text.slice(0, ++ci);
        if (ci >= text.length) {
          clearInterval(timer);
          setTimeout(nextParagraph, 420);
        }
      }, 22);
    })();
  }

  let letterDone = false;
  if ("IntersectionObserver" in window && !reduceMotion) {
    new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !letterDone) {
            letterDone = true;
            renderLetter(false);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    ).observe($("letter"));
  } else {
    renderLetter(true);
  }

  /* ---------------------------------------------------------
     5. Lightbox
     --------------------------------------------------------- */
  const lb = $("lightbox");
  const lbImg = $("lbImg");
  const lbCap = $("lbCap");
  let current = 0;
  let lastFocus = null;

  function openLb(i) {
    current = (i + shots.length) % shots.length;
    const s = shots[current];
    lbImg.src = s.photo;
    lbImg.alt = s.caption || "";
    lbCap.textContent = s.caption || "";
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add("is-in"));
    document.body.style.overflow = "hidden";
    $("lbClose").focus();
  }
  function closeLb() {
    lb.classList.remove("is-in");
    document.body.style.overflow = "";
    setTimeout(() => (lb.hidden = true), 320);
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener("click", (e) => {
    const f = e.target.closest(".frame");
    if (f && !f.classList.contains("is-missing")) {
      lastFocus = f;
      openLb(+f.dataset.index);
    }
  });

  $("lbClose").addEventListener("click", closeLb);
  $("lbPrev").addEventListener("click", () => openLb(current - 1));
  $("lbNext").addEventListener("click", () => openLb(current + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });

  addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") openLb(current - 1);
    if (e.key === "ArrowRight") openLb(current + 1);
  });

  /* ---------------------------------------------------------
     6. Music
     --------------------------------------------------------- */
  const audio = $("audio");
  const musicBtn = $("music");
  let musicReady = false;

  if (CONFIG.music) {
    audio.src = CONFIG.music;
    $("musicLabel").textContent = CONFIG.musicTitle;
    musicBtn.hidden = false;
    musicReady = true;

    musicBtn.addEventListener("click", () => {
      if (audio.paused) {
        audio.volume = 0;
        audio.play().then(fadeIn).catch(() => {});
        musicBtn.setAttribute("aria-pressed", "true");
      } else {
        audio.pause();
        musicBtn.setAttribute("aria-pressed", "false");
      }
    });
  }

  function fadeIn() {
    const target = 0.55;
    const step = setInterval(() => {
      audio.volume = Math.min(target, audio.volume + 0.03);
      if (audio.volume >= target) clearInterval(step);
    }, 90);
  }

  /* ---------------------------------------------------------
     7. The gate
     --------------------------------------------------------- */
  const gate = $("gate");
  const envelope = $("envelope");
  let opened = false;

  function openStory() {
    if (opened) return;
    opened = true;
    envelope.classList.add("is-open");

    if (musicReady) {
      audio.volume = 0;
      audio.play().then(() => {
        fadeIn();
        musicBtn.setAttribute("aria-pressed", "true");
      }).catch(() => {});
    }

    setTimeout(() => {
      gate.classList.add("is-gone");
      document.body.classList.remove("is-locked");
      document.body.classList.add("is-open");
      setTimeout(() => { gate.style.display = "none"; }, 950);
    }, reduceMotion ? 100 : 900);
  }

  // The whole gate is tappable, not just the envelope graphic, so the
  // "tap to open" label and the space around it work too.
  gate.addEventListener("click", openStory);

  /* ---------------------------------------------------------
     8. Floating hearts
     --------------------------------------------------------- */
  const heartCanvas = $("hearts");
  const hctx = heartCanvas.getContext("2d");
  let hearts = [];
  let dpr = 1;

  function sizeCanvas(c) {
    dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = innerWidth * dpr;
    c.height = innerHeight * dpr;
  }

  function heartPath(ctx, x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.3);
    ctx.bezierCurveTo(x, y, x - s / 2, y, x - s / 2, y + s * 0.3);
    ctx.bezierCurveTo(x - s / 2, y + s * 0.65, x, y + s * 0.85, x, y + s * 1.1);
    ctx.bezierCurveTo(x, y + s * 0.85, x + s / 2, y + s * 0.65, x + s / 2, y + s * 0.3);
    ctx.bezierCurveTo(x + s / 2, y, x, y, x, y + s * 0.3);
    ctx.closePath();
  }

  function spawnHearts() {
    const count = innerWidth < 700 ? 14 : 26;
    hearts = Array.from({ length: count }, () => ({
      x: Math.random() * innerWidth,
      y: innerHeight + Math.random() * innerHeight,
      s: 5 + Math.random() * 13,
      vy: 0.15 + Math.random() * 0.5,
      drift: (Math.random() - 0.5) * 0.35,
      a: 0.05 + Math.random() * 0.25,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.01
    }));
  }

  function drawHearts() {
    hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    hctx.clearRect(0, 0, innerWidth, innerHeight);
    hearts.forEach((h) => {
      h.y -= h.vy;
      h.x += h.drift + Math.sin(h.y / 90) * 0.25;
      h.rot += h.vr;
      if (h.y < -40) {
        h.y = innerHeight + 30;
        h.x = Math.random() * innerWidth;
      }
      hctx.save();
      hctx.translate(h.x, h.y);
      hctx.rotate(h.rot);
      hctx.globalAlpha = h.a;
      hctx.fillStyle = Math.random() > 0.5 ? "#e8879f" : "#e8c07d";
      heartPath(hctx, 0, 0, h.s);
      hctx.fill();
      hctx.restore();
    });
    requestAnimationFrame(drawHearts);
  }

  /* ---------------------------------------------------------
     9. Confetti finale
     --------------------------------------------------------- */
  const confCanvas = $("confetti");
  const cctx = confCanvas.getContext("2d");
  let bits = [];
  let confettiRunning = false;

  function burst() {
    const colors = ["#e8879f", "#e8c07d", "#f6eef2", "#c77e9b"];
    for (let i = 0; i < 130; i++) {
      bits.push({
        x: innerWidth / 2 + (Math.random() - 0.5) * innerWidth * 0.5,
        y: innerHeight * 0.45 + (Math.random() - 0.5) * 80,
        vx: (Math.random() - 0.5) * 11,
        vy: -6 - Math.random() * 9,
        w: 4 + Math.random() * 7,
        h: 3 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        color: colors[(Math.random() * colors.length) | 0],
        life: 1
      });
    }
    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(drawConfetti);
    }
  }

  function drawConfetti() {
    cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cctx.clearRect(0, 0, innerWidth, innerHeight);
    bits = bits.filter((b) => b.life > 0 && b.y < innerHeight + 60);
    bits.forEach((b) => {
      b.vy += 0.22;
      b.vx *= 0.99;
      b.x += b.vx;
      b.y += b.vy;
      b.rot += b.vr;
      b.life -= 0.004;
      cctx.save();
      cctx.translate(b.x, b.y);
      cctx.rotate(b.rot);
      cctx.globalAlpha = Math.max(0, b.life);
      cctx.fillStyle = b.color;
      cctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
      cctx.restore();
    });
    if (bits.length) {
      requestAnimationFrame(drawConfetti);
    } else {
      confettiRunning = false;
      cctx.clearRect(0, 0, innerWidth, innerHeight);
    }
  }

  if ("IntersectionObserver" in window && !reduceMotion) {
    new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) burst(); }),
      { threshold: 0.6 }
    ).observe($("finale"));
  }

  $("replay").addEventListener("click", () => {
    if (!reduceMotion) burst();
  });

  /* ---------------------------------------------------------
     10. Boot
     --------------------------------------------------------- */
  function resizeAll() {
    sizeCanvas(heartCanvas);
    sizeCanvas(confCanvas);
    spawnHearts();
  }

  resizeAll();
  addEventListener("resize", resizeAll);

  if (!reduceMotion) drawHearts();
})();
