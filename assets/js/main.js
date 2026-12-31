/* ==========================================================================
   GFOOD'S — site behaviour
   - Renders contact details / links from assets/js/site-config.js
   - Sticky nav state, mobile menu close-on-click
   - Hero parallax (desktop, respects reduced motion)
   - Scroll reveal
   - Footer year
   No dependencies. Loaded after site-config.js.
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.GFOOD_CONFIG || {};
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------- helpers */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* -------------------------------------------------- 1. Render contact details */
  function renderContactDetails() {
    $all("[data-contact]").forEach(function (node) {
      var key = node.getAttribute("data-contact");
      var value = CFG[key];

      /* The value goes into the text-bearing node; the link target goes on
         the nearest anchor, so icons and labels survive. */
      var anchor = node.tagName === "A" ? node : node.closest("a");

      if (key === "whatsapp") {
        if (anchor) anchor.href = CFG.whatsappUrl;
        var wrap = node.closest(".contact-item");
        if (!value) {
          if (wrap) wrap.hidden = true;
          return;
        }
        node.textContent = value;
        if (wrap) wrap.hidden = false;
        return;
      }

      if (key === "address") {
        if (CFG.address) node.textContent = CFG.address;
        return;
      }

      if (value) {
        if (key === "phone" && anchor) anchor.href = CFG.telUrl;
        else if (key === "email" && anchor) anchor.href = CFG.mailUrl;
        node.textContent = value;
      }
    });
  }

  /* -------------------------------------------------- 2. Render social buttons */
  function renderSocial() {
    var social = CFG.social || {};
    var icons = {
      instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s0 3.6-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.6 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.5.01-4.74.07-.9.04-1.38.2-1.71.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.12.33-.28.81-.32 1.71-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.04.9.2 1.38.32 1.71.17.43.37.74.69 1.06.32.32.63.52 1.06.69.33.12.81.28 1.71.32 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c.9-.04 1.38-.2 1.71-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.12-.33.28-.81.32-1.71.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.04-.9-.2-1.38-.32-1.71a2.85 2.85 0 0 0-.69-1.06 2.85 2.85 0 0 0-1.06-.69c-.33-.12-.81-.28-1.71-.32C15.5 4.01 15.15 4 12 4Zm0 3.06A4.94 4.94 0 1 1 7.06 12 4.94 4.94 0 0 1 12 7.06Zm0 8.14A3.2 3.2 0 1 0 8.8 12 3.2 3.2 0 0 0 12 15.2Zm6.2-8.34a1.15 1.15 0 1 1-1.15-1.15 1.15 1.15 0 0 1 1.15 1.15Z"/></svg>',
      facebook:  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z"/></svg>',
      x:         '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18.24 3.75h3.04l-6.6 7.48 7.68 10.27h-6.16l-4.82-6.38-5.47 6.38H1.6l7.03-8.03L1.1 3.75h6.22l4.32 5.73 4.6-5.73Zm-1.07 17.19h1.66L7.01 5.42H5.22l11.95 15.52Z"/></svg>',
      tiktok:    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.6 5.82a4.28 4.28 0 0 1-1.06-2.82h-3.1v12.13A2.5 2.5 0 1 1 10 15.5V9.1a7.36 7.36 0 0 0-.96.07A7.16 7.16 0 1 0 17.5 9.06v-2.8a4.28 4.28 0 0 1-.9-.44Z"/></svg>'
    };

    var host = $("#js-social");
    if (!host) return;

    var order = ["instagram", "facebook", "x", "tiktok"];
    var html = "";
    order.forEach(function (key) {
      var url = social[key];
      if (!url) return;
      html += '<a class="social-btn" href="' + url + '" rel="noopener noreferrer" target="_blank" aria-label="' + key.charAt(0).toUpperCase() + key.slice(1) + '">' + (icons[key] || "") + "</a>";
    });
    host.innerHTML = html;
  }

  /* -------------------------------------------------- 3. Structured data
     Built from the same config the rest of the site uses, so search engines
     and the visible page never disagree about contact details.            */
  function renderStructuredData() {
    var host = $("#js-structured-data");
    if (!host || !CFG.businessName) return;

    var data = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "name": CFG.businessName,
      "description": CFG.tagline || undefined
    };
    if (CFG.phone) data.telephone = CFG.phone;
    if (CFG.email) data.email = CFG.email;
    if (CFG.address) data.address = { "@type": "PostalAddress", "streetAddress": CFG.address };
    if (CFG.whatsapp) data.contactPoint = { "@type": "ContactPoint", "contactType": "whatsapp", "telephone": CFG.whatsapp };

    var json = JSON.stringify(data);
    host.textContent = json;
  }

  /* -------------------------------------------------- 4. Contact form
     There is no backend on a static site, so the form cannot POST. Instead it
     opens the visitor's email client with the details pre-filled via mailto:,
     which is a genuinely working action rather than a dead button.        */
  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var bs = window.bootstrap;
    if (bs && bs.Validation) bs.Validation.getOrCreateInstance(form).validate();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.classList.contains("was-validated") === false && bs && bs.Validation) {
        bs.Validation.getOrCreateInstance(form).validate();
      }
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }

      var name = (form.elements["name"] && form.elements["name"].value) || "";
      var email = (form.elements["email"] && form.elements["email"].value) || "";
      var message = (form.elements["message"] && form.elements["message"].value) || "";

      var subject = encodeURIComponent("Website message from " + name);
      var body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\n\n" + message
      );

      if (CFG.email) {
        var win = window.open("mailto:" + CFG.email + "?subject=" + subject + "&body=" + body, "_blank");
        if (!win) {
          window.location.href = "mailto:" + CFG.email + "?subject=" + subject + "&body=" + body;
        }
      }
      form.reset();
      form.classList.remove("was-validated");
    });
  }

  /* -------------------------------------------------- 5. Navbar scroll state */
  function initNav() {
    var navbar = $("#siteNav");
    if (!navbar) return;

    var onScroll = function () {
      if (window.scrollY > 8) navbar.classList.add("scrolled");
      else navbar.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* Close the mobile menu once a link is tapped */
    $all(".navbar .nav-link, .navbar-brand").forEach(function (link) {
      link.addEventListener("click", function () {
        var collapse = navbar.querySelector(".collapse.show");
        if (collapse) {
          var bs = window.bootstrap;
          if (bs && bs.Collapse) bs.Collapse.getOrCreateInstance(collapse).hide();
        }
      });
    });

    /* Drop the underline indicator onto the active nav link */
    var indicator = $("#navIndicator");
    var setActive = function () {
      var active = $(".navbar .nav-link.active") || $(".navbar .nav-link[aria-current='page']");
      if (indicator && active) {
        indicator.style.left = active.offsetLeft + "px";
        indicator.style.width = active.offsetWidth + "px";
      }
    };
    if (indicator) {
      setActive();
      window.addEventListener("resize", setActive);
    }
  }

  /* -------------------------------------------------- 6. Hero parallax */
  function initHero() {
    var media = $(".hero-media");
    if (!media || prefersReduced || window.innerWidth < 768) return;
    if (!("requestAnimationFrame" in window)) return;

    var hero = media.closest(".hero");
    if (!hero) return;

    var ticking = false;
    var update = function () {
      var rect = hero.getBoundingClientRect();
      var progress = Math.max(0, Math.min(1, -rect.top / rect.height));
      media.style.transform = "scale(1.06) translate3d(0," + (progress * 40) + "px,0)";
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* -------------------------------------------------- 7. Scroll reveal */
  function initReveal() {
    var els = $all("[data-reveal]");
    if (!els.length) return;

    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = el.getAttribute("data-reveal-delay");
          if (delay) el.style.setProperty("--reveal-delay", delay + "ms");
          el.classList.add("is-visible");
          io.unobserve(el);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* -------------------------------------------------- 8. Footer year */
  function initYear() {
    $all("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* -------------------------------------------------- 9. Reflow readiness */
  /* Reflow renders asynchronously; run after it has had a chance to paint. */
  function initReflow() {
    function run() {
      if (window.Reflow) {
        if (window.Reflow.refresh) { try { window.Reflow.refresh(); } catch (e) {} }
      } else {
        setTimeout(run, 250);
      }
    }
    if (document.readyState === "complete") setTimeout(run, 300);
    else window.addEventListener("load", function () { setTimeout(run, 300); });
  }

  /* -------------------------------------------------- boot */
  document.addEventListener("DOMContentLoaded", function () {
    renderContactDetails();
    renderSocial();
    renderStructuredData();
    initContactForm();
    initNav();
    initHero();
    initReveal();
    initYear();
    initReflow();
  });
})();
