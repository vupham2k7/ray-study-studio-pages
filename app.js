(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const iconSun = document.getElementById("icon-sun");
  const iconMoon = document.getElementById("icon-moon");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const isLight = theme === "light";
    if (iconSun) iconSun.hidden = isLight;
    if (iconMoon) iconMoon.hidden = !isLight;
    if (themeMeta) themeMeta.setAttribute("content", isLight ? "#fafafa" : "#141415");
    try {
      localStorage.setItem("ray_landing_theme", theme);
    } catch {}
  }

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("ray_landing_theme") || "dark";
  } catch {}
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
    });
  }

  // Screenshot tab switcher
  const tabBtns = Array.from(document.querySelectorAll(".tab-btn"));
  const img = document.getElementById("showcase-img");
  const caption = document.getElementById("showcase-caption");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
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

  // Invite-only waitlist dialog
  const dialog = document.getElementById("waitlist-dialog");
  const openBtns = [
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
})();
