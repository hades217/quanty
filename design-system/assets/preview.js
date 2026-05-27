/* Quanty Design System — preview.js
   - data-theme  : "dark" | "light"
   - data-palette: "asia" | "us"
   - data-copy   : click to copy attribute value → toast
*/

(function () {
  const html = document.documentElement;
  const LS_THEME = "qds.theme";
  const LS_PAL = "qds.palette";

  // ---- restore from localStorage ----
  const savedTheme = localStorage.getItem(LS_THEME) || "dark";
  const savedPal = localStorage.getItem(LS_PAL) || "asia";
  html.setAttribute("data-theme", savedTheme);
  html.setAttribute("data-palette", savedPal);

  function syncToggleState() {
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.setAttribute(
        "aria-pressed",
        btn.dataset.setTheme === html.dataset.theme ? "true" : "false"
      );
    });
    document.querySelectorAll("[data-set-palette]").forEach((btn) => {
      btn.setAttribute(
        "aria-pressed",
        btn.dataset.setPalette === html.dataset.palette ? "true" : "false"
      );
    });
  }

  // ---- delegated click handler ----
  document.addEventListener("click", (e) => {
    const themeBtn = e.target.closest("[data-set-theme]");
    if (themeBtn) {
      html.setAttribute("data-theme", themeBtn.dataset.setTheme);
      localStorage.setItem(LS_THEME, themeBtn.dataset.setTheme);
      syncToggleState();
      return;
    }

    const palBtn = e.target.closest("[data-set-palette]");
    if (palBtn) {
      html.setAttribute("data-palette", palBtn.dataset.setPalette);
      localStorage.setItem(LS_PAL, palBtn.dataset.setPalette);
      syncToggleState();
      return;
    }

    // copy-to-clipboard from any [data-copy] element OR descendant click triggers parent
    const copyHost = e.target.closest("[data-copy]");
    if (copyHost) {
      const value = copyHost.getAttribute("data-copy");
      const label = copyHost.getAttribute("data-copy-label") || value;
      copyToClipboard(value, label);
    }
  });

  function copyToClipboard(text, label) {
    if (!navigator.clipboard) {
      // very old browsers
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      document.body.removeChild(ta);
      showToast("已复制", label);
      return;
    }
    navigator.clipboard.writeText(text).then(
      () => showToast("已复制", label),
      () => showToast("复制失败", text)
    );
  }

  function showToast(title, detail) {
    let stack = document.querySelector(".toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "toast-stack";
      document.body.appendChild(stack);
    }
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = `<div>${escapeHtml(title)}</div><small>${escapeHtml(detail)}</small>`;
    stack.appendChild(t);
    setTimeout(() => {
      t.style.transition = "opacity 200ms ease, transform 200ms ease";
      t.style.opacity = "0";
      t.style.transform = "translateX(20px)";
      setTimeout(() => t.remove(), 220);
    }, 2200);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // initial sync after DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncToggleState);
  } else {
    syncToggleState();
  }
})();
