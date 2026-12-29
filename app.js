(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeMeta = document.getElementById("meta-theme-color");

  function applyTheme(theme) {
    const isLight = theme === "light";
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    if (themeBtn) {
      themeBtn.textContent = isLight ? "Dark" : "Light";
      themeBtn.setAttribute("aria-pressed", String(isLight));
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", isLight ? "#FAF8F4" : "#111110");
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

  // Screenshot tab switcher
  const tabBtns = Array.from(document.querySelectorAll(".tab-btn"));
  const img = document.getElementById("showcase-img");
  const caption = document.getElementById("showcase-caption");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      if (img) {
        img.src = btn.dataset.src || img.src;
        img.alt = btn.dataset.alt || img.alt;
      }
      if (caption) {
        caption.textContent = btn.dataset.caption || "";
      }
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
    copyBtn.addEventListener("click", async () => {
      const req = buildRequestText();
      try {
        await navigator.clipboard.writeText(`${req.title}\n\n${req.body}`);
        if (statusEl) statusEl.textContent = "Copied invite request to clipboard.";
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
        if (handleInput) handleInput.focus();
        if (statusEl) statusEl.textContent = "Please enter your name or GitHub handle.";
        return;
      }
      const req = buildRequestText();
      const url = `https://github.com/vupham2k7/ray-study-studio-pages/issues/new?title=${encodeURIComponent(req.title)}&body=${encodeURIComponent(req.body)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      if (statusEl) statusEl.textContent = "Opened pre-filled request on GitHub Issues.";
    });
  }

  // Word reveal
  function splitWordReveal(el) {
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
    el.classList.add("is-ready");
  }

  const reveals = Array.from(document.querySelectorAll("[data-word-reveal]"));
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-ready", "is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-visible");
          obs.unobserve(e.target);
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el) => {
      splitWordReveal(el);
      io.observe(el);
    });
  }
})();
