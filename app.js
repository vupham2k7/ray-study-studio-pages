(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeMeta = document.getElementById("meta-theme-color");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  function applyTheme(theme) {
    const isLight = theme === "light";
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    if (themeBtn) {
      themeBtn.textContent = isLight ? "Dark" : "Light";
      themeBtn.setAttribute("aria-pressed", String(isLight));
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", isLight ? "#f8f5ef" : "#121110");
    }
    try {
      localStorage.setItem("ray_landing_theme", theme);
    } catch {}
  }

  applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
    });
  }

  // Mobile menu
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileNav.hidden) {
        mobileNav.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.focus();
      }
    });
  }

  // Screenshot tab switcher with sliding indicator
  const tabBtns = Array.from(document.querySelectorAll(".tab-btn"));
  const indicator = document.querySelector(".tab-indicator");
  const img = document.getElementById("showcase-img");
  const caption = document.getElementById("showcase-caption");

  function moveIndicator(active) {
    if (!indicator || !active || !tabBtns.length) return;
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translateX(${active.offsetLeft - tabBtns[0].offsetLeft}px)`;
  }

  function selectTab(btn) {
    tabBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    moveIndicator(btn);
    if (img) {
      const nextSrc = btn.dataset.src || img.src;
      const nextAlt = btn.dataset.alt || img.alt;
      if (img.getAttribute("src") !== nextSrc) {
        img.classList.add("is-swapping");
        setTimeout(() => {
          img.src = nextSrc;
          img.alt = nextAlt;
          img.classList.remove("is-swapping");
        }, 120);
      }
    }
    if (caption) caption.textContent = btn.dataset.caption || "";
  }

  tabBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => selectTab(btn));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        const next = tabBtns[(idx + 1) % tabBtns.length];
        next.focus();
        selectTab(next);
      } else if (e.key === "ArrowLeft") {
        const prev = tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length];
        prev.focus();
        selectTab(prev);
      }
    });
  });

  requestAnimationFrame(() => moveIndicator(document.querySelector(".tab-btn.is-active")));
  window.addEventListener("resize", () => moveIndicator(document.querySelector(".tab-btn.is-active")));

  // Signature moment: Interactive SRS flashcard flip
  const fcCard = document.getElementById("fc-card");
  const fcStatus = document.getElementById("fc-status");
  const fcRates = Array.from(document.querySelectorAll(".fc-rate"));

  if (fcCard) {
    fcCard.addEventListener("click", () => {
      const flipped = fcCard.getAttribute("aria-pressed") === "true";
      fcCard.setAttribute("aria-pressed", String(!flipped));
      if (fcStatus) {
        fcStatus.textContent = !flipped ? "Rate your recall from 1 to 4." : "Flip the card to test the review rhythm.";
      }
    });
  }

  fcRates.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (fcStatus) fcStatus.textContent = `Scheduled next review: ${btn.dataset.rate}`;
      if (fcCard) fcCard.setAttribute("aria-pressed", "false");
    });
  });

  // Invite-only waitlist dialog (preserved GitHub Issues flow)
  const dialog = document.getElementById("waitlist-dialog");
  const openBtns = [
    document.getElementById("header-waitlist-btn"),
    document.getElementById("open-waitlist-btn"),
    document.getElementById("story-waitlist-btn"),
  ].filter(Boolean);
  const closeBtn = document.getElementById("close-waitlist-btn");
  const form = document.getElementById("waitlist-form");
  const handleInput = document.getElementById("wl-handle");
  const noteInput = document.getElementById("wl-note");
  const copyBtn = document.getElementById("copy-waitlist-btn");
  const statusEl = document.getElementById("waitlist-status");

  function openDialog() {
    if (!dialog || typeof dialog.showModal !== "function") return;
    if (statusEl) statusEl.textContent = "";
    if (handleInput) handleInput.classList.remove("is-invalid");
    dialog.showModal();
    if (handleInput) handleInput.focus();
  }

  function closeDialog() {
    if (dialog && dialog.open) dialog.close();
  }

  openBtns.forEach((btn) => btn.addEventListener("click", openDialog));
  if (closeBtn) closeBtn.addEventListener("click", closeDialog);
  if (dialog) {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) closeDialog();
    });
  }

  function buildRequestText() {
    const handle = (handleInput?.value || "").trim() || "(your GitHub handle)";
    const note = (noteInput?.value || "").trim() || "Interested in trying Ray Study Studio.";
    return {
      title: `Waitlist invite request: ${handle}`,
      body: `Handle: ${handle}\n\nNote:\n${note}\n`,
    };
  }

  if (copyBtn) {
    let copyTimer = null;
    const defaultLabel = copyBtn.textContent;
    copyBtn.addEventListener("click", async () => {
      const req = buildRequestText();
      try {
        await navigator.clipboard.writeText(`${req.title}\n\n${req.body}`);
        copyBtn.textContent = "Copied";
        if (statusEl) statusEl.textContent = "Copied invite request to clipboard.";
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyBtn.textContent = defaultLabel;
        }, 1600);
      } catch {
        if (statusEl) statusEl.textContent = "Could not copy automatically.";
      }
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const handle = (handleInput?.value || "").trim();
      if (!handle) {
        if (handleInput) {
          handleInput.classList.remove("is-invalid");
          void handleInput.offsetWidth;
          handleInput.classList.add("is-invalid");
          handleInput.focus();
        }
        if (statusEl) statusEl.textContent = "Please enter your name or GitHub handle.";
        return;
      }
      if (handleInput) handleInput.classList.remove("is-invalid");
      const req = buildRequestText();
      const url = `https://github.com/vupham2k7/ray-study-studio-pages/issues/new?title=${encodeURIComponent(req.title)}&body=${encodeURIComponent(req.body)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      if (statusEl) statusEl.textContent = "Opened pre-filled request on GitHub Issues.";
    });
  }

  // Word reveal
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    document.querySelectorAll("[data-word-reveal]").forEach((el) => {
      if (el.dataset.wordRevealReady === "true") return;
      const text = el.textContent || "";
      const parts = text.split(/(\s+)/);
      let idx = 0;
      el.textContent = "";
      el.setAttribute("aria-label", text.trim());
      parts.forEach((part) => {
        if (!part.trim()) {
          el.appendChild(document.createTextNode(part));
          return;
        }
        const s = document.createElement("span");
        s.className = "word-reveal__word";
        s.setAttribute("aria-hidden", "true");
        s.style.setProperty("--word-index", idx++);
        s.textContent = part;
        el.appendChild(s);
      });
      el.dataset.wordRevealReady = "true";
    });
  }
})();
