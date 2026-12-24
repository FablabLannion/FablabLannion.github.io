/* =========================================================
   NAVBAR — thème persistant entre les pages via localStorage
   Priorité : localStorage > prefers-color-scheme
========================================================= */

(function () {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* stockage indisponible */ }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));
})();

class NavBar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header class="navbar">
        <div class="navbar-container">
          <a href="index.html" class="logo">
            <img src="image/logo/logo-texte.webp" alt="FabLab Lannion – accueil" class="logo-img logo-img--clair" width="831" height="128">
            <img src="image/logo/logo-texte-sombre.webp" alt="FabLab Lannion – accueil" class="logo-img logo-img--sombre" width="831" height="128">
          </a>

          <!-- Bouton placé juste avant le menu : en mobile, Tab entre dans le menu ouvert -->
          <button class="hamburger" id="hamburger" aria-expanded="false" aria-controls="nav-links" aria-label="Menu">
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav class="nav-links" id="nav-links" aria-label="Navigation principale">
            <a href="index.html">Accueil</a>
            <a href="actualites.html">Actualités</a>
            <a href="tarifs.html">Tarifs</a>
            <a href="partenaires.html">Partenaires</a>
            <a href="contacts.html">Contacts</a>
            <a href="https://wiki.fablab-lannion.org/" target="_blank" rel="noopener noreferrer" class="lien-externe">Wiki<span class="sr-only"> (nouvel onglet)</span></a>
            <div class="nav-theme-row" id="mobile-theme-row">
              <span class="nav-theme-label" id="mobile-theme-label">Mode sombre</span>
              <button id="mobile-theme-toggle" class="pill-switch" aria-label="Mode sombre" aria-pressed="false">
                <span class="pill-track">
                  <span class="pill-thumb">
                    <span class="pill-icon"></span>
                  </span>
                </span>
              </button>
            </div>
          </nav>

          <div class="navbar-right">
            <button id="desktop-theme-toggle" class="pill-switch" aria-label="Mode sombre" aria-pressed="false">
              <span class="pill-track">
                <span class="pill-thumb">
                  <span class="pill-icon"></span>
                </span>
              </span>
            </button>
          </div>
        </div>
      </header>
    `;

    const html    = document.documentElement;
    const label   = this.querySelector("#mobile-theme-label");
    const toggles = [
      this.querySelector("#desktop-theme-toggle"),
      this.querySelector("#mobile-theme-toggle"),
    ];

    const isDark = () => html.getAttribute("data-theme") === "dark";

    const syncUI = () => {
      const dark = isDark();
      toggles.forEach(btn => {
        btn.classList.toggle("is-light", !dark);
        btn.setAttribute("aria-pressed", String(dark));
      });
      if (label) label.textContent = dark ? "Mode sombre" : "Mode clair";
    };

    syncUI();

    toggles.forEach(btn => {
      btn.addEventListener("click", () => {
        const next = isDark() ? "light" : "dark";
        html.setAttribute("data-theme", next);
        try { localStorage.setItem("theme", next); } catch (e) { /* stockage indisponible */ }
        syncUI();
      });
    });

    /* Thème changé dans un autre onglet */
    window.addEventListener("storage", e => {
      if (e.key === "theme" && (e.newValue === "dark" || e.newValue === "light")) {
        html.setAttribute("data-theme", e.newValue);
        syncUI();
      }
    });

    const hamburger = this.querySelector("#hamburger");
    const navLinks  = this.querySelector("#nav-links");

    /* PAGE COURANTE */
    const courante = decodeURIComponent(location.pathname.split("/").pop() || "index.html");
    navLinks.querySelectorAll('a[href]:not([target])').forEach(a => {
      if (a.getAttribute("href") === courante) a.setAttribute("aria-current", "page");
    });

    /* HAMBURGER */
    hamburger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", isOpen);
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.focus();
      }
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }
}

customElements.define("nav-bar", NavBar);
