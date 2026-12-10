"use strict";

/* =========================================
   PIXELCRAFT - MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* =====================================
     1. PAGE LOADER
  ===================================== */

  const loader = document.getElementById("loader");

  function hideLoader() {
    if (loader) {
      loader.classList.add("hidden");
    }
  }

  window.addEventListener("load", hideLoader);

  // Fallback in case the load event has already fired.
  if (document.readyState === "complete") {
    hideLoader();
  }

  /* =====================================
     2. MOBILE NAVIGATION
  ===================================== */

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

      const isOpen = navLinks.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    // Close menu after selecting a navigation link.
    navLinks.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", closeMenu);

    });

    // Close menu using Escape.
    document.addEventListener("keydown", function (event) {

      if (event.key === "Escape") {
        closeMenu();
      }

    });

    // Close menu when tapping outside it.
    document.addEventListener("click", function (event) {

      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }

    });

  }

  /* =====================================
     3. HEADER SCROLL EFFECT
  ===================================== */

  const header = document.getElementById("header");

  function updateHeader() {

    if (!header) return;

    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();

  /* =====================================
     4. AUTOMATIC COPYRIGHT YEAR
  ===================================== */

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /* =====================================
     5. SCROLL REVEAL ANIMATIONS
  ===================================== */

  const revealElements = document.querySelectorAll(".reveal");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {

    revealElements.forEach(function (element) {
      element.classList.add("active");
    });

  } else {

    const observer = new IntersectionObserver(
      function (entries, observerInstance) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observerInstance.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    revealElements.forEach(function (element) {
      observer.observe(element);
    });

  }

  /* =====================================
     6. SMOOTH SCROLL FOR PAGE ANCHORS
  ===================================== */

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start"
        });

      }

    });

  });

  /* =====================================
     7. BUTTON CLICK FEEDBACK
  ===================================== */

  document.querySelectorAll(".btn").forEach(function (button) {

    button.addEventListener("click", function () {

      button.classList.add("clicked");

      setTimeout(function () {
        button.classList.remove("clicked");
      }, 180);

    });

  });

});
                                       
