/* Auto-inject sidebar + topbar.
   Each page sets <body data-page="..." data-title="...">.
*/
(function () {
  const NAV = [
    { section: "总览" },
    { id: "home",       label: "首页 / Overview", num: "00", href: "index" },
    { id: "brand",      label: "品牌身份",        num: "01", href: "pages/brand" },

    { section: "Tokens" },
    { id: "colors",     label: "色彩",            num: "02", href: "pages/colors" },
    { id: "typography", label: "字体",            num: "03", href: "pages/typography" },
    { id: "spacing",    label: "间距/圆角/阴影",  num: "04", href: "pages/spacing" },

    { section: "组件" },
    { id: "components", label: "通用组件",        num: "05", href: "pages/components" },
    { id: "finance",    label: "金融业务样例",    num: "06", href: "pages/finance" },

    { section: "品牌资产" },
    { id: "logo",       label: "Logo",            num: "07", href: "pages/logo" },
    { id: "mascot",     label: "吉祥物 · 量小白", num: "08", href: "pages/mascot" },
  ];

  function buildSidebar(activeId, basePath) {
    const aside = document.createElement("aside");
    aside.className = "sidebar";

    aside.innerHTML = `
      <a class="sidebar-brand" href="${basePath}index.html">
        <span class="logo-mark">Q</span>
        <span>Quanty <span style="color:var(--fg-tertiary);font-weight:400">· DS</span></span>
      </a>
    `;

    NAV.forEach((item) => {
      if (item.section) {
        const h = document.createElement("div");
        h.className = "sidebar-section";
        h.textContent = item.section;
        aside.appendChild(h);
        return;
      }
      const a = document.createElement("a");
      a.className = "sidebar-item" + (item.id === activeId ? " active" : "");
      a.href = basePath + item.href + ".html";
      a.innerHTML = `<span class="num">${item.num}</span><span>${item.label}</span>`;
      aside.appendChild(a);
    });

    return aside;
  }

  function buildTopbar(pageTitle) {
    const bar = document.createElement("div");
    bar.className = "topbar";
    bar.innerHTML = `
      <div class="topbar-title"><strong>Quanty Design System</strong>${pageTitle ? " · " + pageTitle : ""}</div>
      <div style="display:flex; align-items:center;">
        <div class="toggle-group" role="group" aria-label="主题">
          <button class="toggle-btn" data-set-theme="dark"  aria-pressed="false">深色</button>
          <button class="toggle-btn" data-set-theme="light" aria-pressed="false">浅色</button>
        </div>
        <div class="toggle-group" role="group" aria-label="涨跌配色">
          <button class="toggle-btn" data-set-palette="asia" aria-pressed="false">
            <span class="toggle-dot" style="background:#FF453A"></span>红涨绿跌
          </button>
          <button class="toggle-btn" data-set-palette="us" aria-pressed="false">
            <span class="toggle-dot" style="background:#22C55E"></span>绿涨红跌
          </button>
        </div>
      </div>
    `;
    return bar;
  }

  function init() {
    const body = document.body;
    const page = body.dataset.page || "home";
    const title = body.dataset.title || "";
    // basePath: index.html lives at root, pages/* live one level deep
    const basePath = page === "home" ? "" : "../";

    const main = body.querySelector("main");
    if (!main) return;

    const shell = document.createElement("div");
    shell.className = "shell";

    const sidebar = buildSidebar(page, basePath);

    const content = document.createElement("div");
    content.style.minWidth = "0";
    const topbar = buildTopbar(title);
    content.appendChild(topbar);

    // Detach main from body and append into content
    body.removeChild(main);
    content.appendChild(main);

    shell.appendChild(sidebar);
    shell.appendChild(content);
    body.insertBefore(shell, body.firstChild);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
