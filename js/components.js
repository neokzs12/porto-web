const SITE = {
  name: "Nicholas",

  nav: [
    { label: "Home", href: "index.html" },
    { label: "About", href: "about.html" },
    { label: "Skills", href: "skills.html" },
    { label: "Projects", href: "projects.html" },
    { label: "Contact", href: "contact.html" },
  ],

  socials: [
    {
      label: "GitHub",
      href: "https://github.com/neokzs12",
      icon: "fa-brands fa-github",
      description: "Explore my repositories and projects.",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nicholas-nicholas-0b4375447",
      icon: "fa-brands fa-linkedin-in",
      description: "Connect with me professionally.",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/niok5193",
      icon: "fa-brands fa-instagram",
      description: "Get to know more about me.",
    },
  ],
};

function pageName(path) {
  const last = path
    .split("/")
    .pop()
    .replace(/\.html$/, "");
  return last || "index";
}

const currentPage = pageName(location.pathname);

function headerTemplate() {
  const links = SITE.nav
    .map(({ label, href }) => {
      const active = pageName(href) === currentPage ? ' class="active"' : "";
      return `<a href="${href}"${active}>${label}</a>`;
    })
    .join("\n");

  return `
    <header class="navbar">
      <a href="index.html" class="logo">${SITE.name.toUpperCase()}<span>.</span></a>

      <nav class="nav-menu" id="navMenu">
        ${links}
      </nav>

      <div class="nav-actions">
        <button id="themeToggle" class="theme-toggle" aria-label="Toggle theme">☾</button>
        <button
          id="menuToggle"
          class="menu-toggle"
          aria-label="Open menu"
          aria-controls="navMenu"
          aria-expanded="false">☰</button>
      </div>
    </header>`;
}

function footerTemplate() {
  const icons = SITE.socials
    .map(
      ({ label, href, icon }) => `
        <a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${label}">
          <i class="${icon}"></i>
        </a>`,
    )
    .join("");

  return `
    <footer class="footer">
      <span class="footer-copy">© ${new Date().getFullYear()} ${SITE.name.toUpperCase()}. ALL RIGHTS RESERVED.</span>
      <div class="social-links">${icons}
      </div>
    </footer>`;
}

function contactCardsTemplate() {
  return SITE.socials
    .map(
      ({ label, href, icon, description }) => `
      <a href="${href}" target="_blank" rel="noopener noreferrer" class="card contact-card">
        <div class="icon-box contact-icon">
          <i class="${icon}"></i>
        </div>

        <div class="contact-card-info">
          <h3>${label}</h3>
          <p>${description}</p>
        </div>

        <i class="fa-solid fa-arrow-up-right-from-square contact-arrow"></i>
      </a>`,
    )
    .join("");
}

function replaceComponent(name, html) {
  document.querySelectorAll(`[data-component="${name}"]`).forEach((el) => {
    el.insertAdjacentHTML("beforebegin", html);
    el.remove();
  });
}

function fillComponent(name, html) {
  document.querySelectorAll(`[data-component="${name}"]`).forEach((el) => {
    el.innerHTML = html;
  });
}

replaceComponent("header", headerTemplate());
replaceComponent("footer", footerTemplate());
fillComponent("contact-cards", contactCardsTemplate());
