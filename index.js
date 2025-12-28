window.tailwind = window.tailwind || {};
window.tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: "#2d4a3e",
        accent: "#8fbc8f",
        earth: "#8b7355",
        light: "#f7f7f2",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["ui-serif", "Georgia", "serif"],
      },
    },
  },
};

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIcon = document.getElementById("menu-icon");
  let isMenuOpen = false;

  const updateMenu = (open) => {
    if (!mobileMenu || !menuIcon) {
      return;
    }
    if (open) {
      mobileMenu.classList.remove("hidden");
      menuIcon.setAttribute("data-lucide", "x");
    } else {
      mobileMenu.classList.add("hidden");
      menuIcon.setAttribute("data-lucide", "menu");
    }
    if (window.lucide) {
      lucide.createIcons();
    }
  };

  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      isMenuOpen = !isMenuOpen;
      updateMenu(isMenuOpen);
    });
  }

  window.scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      isMenuOpen = false;
      updateMenu(false);
    }
  };

  const sections = ["home", "education", "nature", "music", "contact"];
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  const updateActiveLink = (activeId) => {
    navLinks.forEach((link) => {
      if (link.dataset.target === activeId) {
        link.classList.add(
          "text-[#2d4a3e]",
          "font-bold",
          "border-b-2",
          "border-[#8b7355]"
        );
        link.classList.remove("text-[#6b6b6b]");
      } else {
        link.classList.remove(
          "text-[#2d4a3e]",
          "font-bold",
          "border-b-2",
          "border-[#8b7355]"
        );
        link.classList.add("text-[#6b6b6b]");
      }
    });

    mobileNavLinks.forEach((link) => {
      if (link.dataset.target === activeId) {
        link.classList.add("text-[#2d4a3e]", "font-bold");
        link.classList.remove("text-[#6b6b6b]");
      } else {
        link.classList.remove("text-[#2d4a3e]", "font-bold");
        link.classList.add("text-[#6b6b6b]");
      }
    });
  };

  const handleScroll = () => {
    const scrollPosition = window.scrollY + 200;

    sections.forEach((sectionId) => {
      const section = document.getElementById(sectionId);
      if (
        section &&
        section.offsetTop <= scrollPosition &&
        section.offsetTop + section.offsetHeight > scrollPosition
      ) {
        updateActiveLink(sectionId);
      }
    });
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll();
});
