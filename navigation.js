const siteMenu = document.querySelector(".sidebar-menu");
const menuToggle = document.querySelector(".menu-toggle");
const skipLink = document.querySelector(".skip-link");

if (skipLink) {
  const main = document.getElementById("main-content");
  skipLink.addEventListener("click", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }
    event.preventDefault();
    main.focus({ preventScroll: true });
    main.scrollIntoView({ block: "start" });
  });
}

if (siteMenu && menuToggle) {
  function setMenu(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    siteMenu.toggleAttribute("data-collapsed", !open);
  }

  setMenu(false);
  menuToggle.hidden = false;
  menuToggle.addEventListener("click", () => {
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  siteMenu.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!link || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }

    setMenu(false);
    if (link.hash === location.hash) {
      document.getElementById(link.hash.slice(1))?.querySelector("h1, h2")?.focus({ preventScroll: true });
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true" && menuToggle.offsetWidth) {
      setMenu(false);
      menuToggle.focus();
    }
  });
}

const profile = document.querySelector("#profile[data-view]");

if (profile) {
  const views = document.querySelectorAll("[data-view]");
  const sidebarLinks = document.querySelectorAll(".sidebar-menu a[href^='#']");
  const outlines = document.querySelectorAll(".page-outline");
  const language = document.querySelector(".language-link");
  const alternatePath = language.getAttribute("href");

  function showLocation(moveFocus) {
    const hash = location.hash;
    const target = document.getElementById(hash.slice(1));
    const panel = target?.closest("[data-view]");
    const view = panel || profile;
    const alternateHash = panel ? hash : "";

    for (const candidate of views) {
      candidate.hidden = candidate !== view;
    }
    for (const link of sidebarLinks) {
      if (link.hash === `#${view.id}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    }
    for (const outline of outlines) {
      const links = [...outline.querySelectorAll("a")];
      const current = outline.closest("[data-view]") === view
        ? links.find((link) => link.hash === alternateHash) || links[0]
        : null;
      for (const link of links) {
        const topic = document.getElementById(link.hash.slice(1));
        topic.hidden = link !== current;
        if (link === current) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    }

    language.setAttribute("href", alternatePath + alternateHash);

    if (moveFocus || panel) {
      const destination = panel ? target : view;
      if (moveFocus) {
        destination.querySelector("h1, h2, h3")?.focus({ preventScroll: true });
      }
      view.scrollIntoView({ block: "start" });
    }
  }

  showLocation(false);
  window.addEventListener("hashchange", () => showLocation(true));
}
