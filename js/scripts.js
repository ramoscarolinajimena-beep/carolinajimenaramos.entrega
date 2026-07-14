const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const modelScene = document.querySelector(".color-model-scene");
const modelImage = document.querySelector("#model-image");
const modelTitle = document.querySelector("#model-title");
const modelDescription = document.querySelector("#model-description");
const modelButtons = document.querySelectorAll("[data-model]");

const modelContent = {
  white: {
    title: "<span>Eleg&iacute; el color que mejor</span><span>combine con tu espacio</span>",
    description: "Limpio, luminoso y facil de combinar con espacios calidos.",
    image: "assets/img/model-scene-white-wide.png",
    alt: "Canon SELPHY CP1500 blanca sobre una mesa clara",
  },
  black: {
    title: "<span>Mas sobria, ideal para</span><span>escritorios, estudios y rincones tecnicos.</span>",
    description: "Elegante, compacta y facil de integrar en espacios oscuros.",
    image: "assets/img/model-scene-black-wide.png",
    alt: "Canon SELPHY CP1500 negra sobre escritorio oscuro",
  },
  pink: {
    title: "<span>Suave y expresivo para</span><span>setups creativos o decoracion personal.</span>",
    description: "Un tono calido para escritorios, rincones creativos y espacios personales.",
    image: "assets/img/model-scene-pink-wide.png",
    alt: "Canon SELPHY CP1500 rosa sobre escritorio rosado",
  },
};

if (modelScene && modelImage && modelTitle && modelDescription) {
  modelButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.model;
      const content = modelContent[key];

      if (!content) return;

      modelScene.dataset.activeModel = key;
      modelTitle.innerHTML = content.title;
      modelDescription.textContent = content.description;
      modelImage.src = content.image;
      modelImage.alt = content.alt;

      modelButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
    });
  });
}

const featureLabel = document.querySelector("#feature-label");
const featureDetail = document.querySelector("#feature-detail");
const featurePoints = document.querySelectorAll(".feature-point");

if (featureLabel && featureDetail && featurePoints.length) {
  featurePoints.forEach((point) => {
    point.addEventListener("click", () => {
      featureLabel.textContent = point.dataset.feature;
      featureDetail.textContent = point.dataset.detail;
      featurePoints.forEach((item) => item.classList.toggle("is-active", item === point));
    });
  });
}

const navLinks = document.querySelectorAll(".site-nav a[href^='#']");
const observedSections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (navLinks.length && observedSections.length) {
  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  };

  const updateActiveNav = () => {
    const headerHeight = document.querySelector(".site-header")?.offsetHeight || 0;
    const marker = window.scrollY + headerHeight + window.innerHeight * 0.22;
    let activeSection = observedSections[0];

    observedSections.forEach((section) => {
      if (section.offsetTop <= marker) {
        activeSection = section;
      }
    });

    setActiveNav(activeSection.id);
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  window.addEventListener("resize", updateActiveNav);
  updateActiveNav();
}
