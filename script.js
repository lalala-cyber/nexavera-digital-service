const intro = document.getElementById("intro");
const enterBtn = document.getElementById("enterBtn");
const themeToggle = document.getElementById("themeToggle");
const topBtn = document.getElementById("topBtn");
const nav = document.querySelector(".navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

const INTRO_FADE_MS = 600;

const showMain = () => {
  if (document.body.classList.contains("show-main")) {
    return;
  }

  document.body.classList.add("show-main");

  if (intro) {
    setTimeout(() => {
      intro.style.display = "none";
    }, INTRO_FADE_MS);
  }
};

if (enterBtn) {
  enterBtn.addEventListener("click", showMain);
} else {
  showMain();
}

const setThemeLabel = () => {
  if (!themeToggle) {
    return;
  }

  themeToggle.textContent = document.body.classList.contains("light")
    ? "Dark Mode"
    : "Light Mode";
};

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    setThemeLabel();
  });

  setThemeLabel();
}

if (topBtn) {
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

let lastScroll = 0;
const handleScroll = () => {
  const current = window.scrollY;

  if (topBtn) {
    topBtn.style.display = current > 400 ? "block" : "none";
  }

  if (nav) {
    if (current > lastScroll && current > 100) {
      nav.classList.add("hide");
    } else {
      nav.classList.remove("hide");
    }
  }

  lastScroll = current;
};

window.addEventListener("scroll", handleScroll);
handleScroll();

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

const addReveal = (element, delay = 0) => {
  if (!element) {
    return;
  }
  element.classList.add("reveal");
  element.style.setProperty("--delay", `${delay}ms`);
};

const setupReveal = () => {
  document.querySelectorAll("section").forEach((section) => {
    const heading = section.querySelector("h2");
    if (heading) {
      addReveal(heading, 0);
    }

    section.querySelectorAll(".card").forEach((card, index) => {
      addReveal(card, 120 + index * 80);
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  if (revealItems.length === 0) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
  );

  revealItems.forEach((item) => observer.observe(item));
};

setupReveal();
