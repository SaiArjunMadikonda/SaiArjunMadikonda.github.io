(function () {
  var root = document.documentElement;
  root.classList.add("js");

  // Theme toggle (initial theme is set inline in <head>)
  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  }

  // Mobile menu
  var navBtn = document.getElementById("nav-toggle");
  var links = document.getElementById("nav-links");
  if (navBtn && links) {
    navBtn.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      navBtn.setAttribute("aria-expanded", open ? "true" : "false");
      navBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  // Nav border once the page scrolls
  var nav = document.getElementById("site-nav");
  function onScroll() { if (nav) nav.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Project filters: show one category's section (or all)
  var filters = document.querySelectorAll(".filter");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-filter");
      filters.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      document.querySelectorAll(".project-group").forEach(function (g) {
        g.hidden = !(cat === "all" || g.getAttribute("data-group") === cat);
        if (!g.hidden) g.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
      });
    });
  });
})();
