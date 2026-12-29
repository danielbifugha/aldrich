(function () {
  const revealItems = document.querySelectorAll("main .card, main .photo-card, main .section-head");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

    revealItems.forEach((item) => {
      item.classList.add("reveal-on-scroll");
      revealObserver.observe(item);
    });
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.getElementById("primary-navigation");
  if (menuToggle && primaryNav) {
    const setMenuOpen = (isOpen) => {
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      primaryNav.classList.toggle("is-open", isOpen);
    };

    menuToggle.addEventListener("click", () => {
      setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    primaryNav.querySelectorAll("a, button").forEach((item) => {
      item.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    });
  }

  const slideshow = document.querySelector(".hero-slideshow");
  if (slideshow) {
    const slides = Array.from(slideshow.querySelectorAll(".hero-slide"));
    const previousButton = slideshow.querySelector("[data-slide-previous]");
    const nextButton = slideshow.querySelector("[data-slide-next]");
    const toggleButton = slideshow.querySelector("[data-slide-toggle]");
    let activeSlide = 0;
    let timer = null;
    let paused = false;

    const showSlide = (index) => {
      activeSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeSlide;
        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", String(!isActive));
      });
    };

    const stopSlideshow = () => {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const startSlideshow = () => {
      stopSlideshow();
      if (!paused && slides.length > 1) {
        timer = window.setInterval(() => showSlide(activeSlide + 1), 6200);
      }
    };

    const updateToggleButton = () => {
      if (!toggleButton) return;
      toggleButton.textContent = paused ? "Play slideshow" : "Pause slideshow";
      toggleButton.setAttribute("aria-pressed", String(paused));
    };

    previousButton?.addEventListener("click", () => {
      showSlide(activeSlide - 1);
      startSlideshow();
    });

    nextButton?.addEventListener("click", () => {
      showSlide(activeSlide + 1);
      startSlideshow();
    });

    toggleButton?.addEventListener("click", () => {
      paused = !paused;
      updateToggleButton();
      startSlideshow();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopSlideshow();
      else startSlideshow();
    });

    showSlide(0);
    updateToggleButton();
    startSlideshow();
  }

  const modal = document.getElementById("whatsapp-modal");
  const closeBtn = document.getElementById("close-whatsapp");
  let lastTrigger = null;

  document.querySelectorAll("[data-open-whatsapp]").forEach((button) => {
    button.addEventListener("click", () => {
      lastTrigger = button;
      if (typeof modal?.showModal === "function") modal.showModal();
    });
  });

  closeBtn?.addEventListener("click", () => {
    modal.close();
    lastTrigger?.focus();
  });

  modal?.addEventListener("cancel", () => {
    setTimeout(() => lastTrigger?.focus(), 0);
  });

  document.getElementById("copy-phone")?.addEventListener("click", async () => {
    const status = document.getElementById("copy-status");
    try {
      await navigator.clipboard.writeText("+2348164807308");
      status.textContent = "WhatsApp number copied.";
    } catch {
      status.textContent = "Copy manually: +234 816 480 7308";
    }
  });

  document.querySelectorAll("[data-team-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.teamTab;
      document.querySelectorAll("[data-team-tab]").forEach((item) => {
        item.setAttribute("aria-selected", String(item === tab));
      });
      document.querySelectorAll("[data-team-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.teamPanel !== target;
      });
    });
  });

  const form = document.getElementById("inquiry-form");
  const formStatus = document.getElementById("form-status");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent("Project Inquiry: " + data.get("scope"));
    const body = encodeURIComponent(
      "Name/Organization: " + data.get("name") +
      "\nEmail: " + data.get("email") +
      "\n\nProject Details:\n" + data.get("details")
    );
    formStatus.textContent = "Preparing your email inquiry...";
    window.location.href =
      "mailto:Info@aldrichconstructionltd.com?subject=" + subject + "&body=" + body;
  });
})();
