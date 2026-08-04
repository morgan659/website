/* Waypost — shared site behaviour.
   Everything here is progressive enhancement: with JavaScript disabled the
   pages are still readable, the nav dropdowns still open (<details>), and every
   phone number and link still works. */
(function () {
  "use strict";

  /* ---------------------------------------------------------------
     1. Quick exit / panic exit
     Best practice (NNEDV / Safety Net): send the visitor away
     immediately AND leave a plausible page in this tab's history —
     an empty history can itself look suspicious. We open a neutral
     site in a new tab and replace this page so Back doesn't return
     here. It cannot clear browser history; your-safety-online.html
     explains that honestly.
  --------------------------------------------------------------- */
  var NEUTRAL = "https://www.weather.com/";

  function quickExit() {
    try { window.open(NEUTRAL, "_blank", "noopener"); } catch (e) {}
    window.location.replace(NEUTRAL);
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-quick-exit]");
    if (t) { e.preventDefault(); quickExit(); }
  });

  /* ---------------------------------------------------------------
     2. Header navigation (<details> based — works without JS)
  --------------------------------------------------------------- */
  var header = document.querySelector(".site-header");
  var navItems = Array.prototype.slice.call(document.querySelectorAll("details.nav-item"));

  function closeAllPanels() {
    var closed = false;
    navItems.forEach(function (d) { if (d.open) { d.open = false; closed = true; } });
    return closed;
  }

  navItems.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      navItems.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav-item") && !e.target.closest(".nav-toggle")) closeAllPanels();
  });

  var navToggle = document.querySelector(".nav-toggle");
  if (navToggle && header) {
    navToggle.addEventListener("click", function () {
      var open = header.hasAttribute("data-nav-open");
      if (open) { header.removeAttribute("data-nav-open"); closeAllPanels(); }
      else header.setAttribute("data-nav-open", "");
      navToggle.setAttribute("aria-expanded", String(!open));
    });
  }

  /* Esc: close an open menu first; if nothing is open, exit the site. */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (closeAllPanels()) return;
    if (header && header.hasAttribute("data-nav-open")) {
      header.removeAttribute("data-nav-open");
      if (navToggle) navToggle.setAttribute("aria-expanded", "false");
      return;
    }
    quickExit();
  });

  /* ---------------------------------------------------------------
     3. Icons (Lucide). Decorative only — text never depends on them.
  --------------------------------------------------------------- */
  function drawIcons() { if (window.lucide && window.lucide.createIcons) window.lucide.createIcons(); }
  if (document.readyState !== "loading") drawIcons();
  document.addEventListener("DOMContentLoaded", drawIcons);
  window.addEventListener("load", drawIcons);

  /* ---------------------------------------------------------------
     4. Contact form → Google Apps Script (same endpoint as the
        approved prototype). Falls back to a mailto: link if JS is off
        (see the <noscript> block on contact.html).
  --------------------------------------------------------------- */
  var form = document.querySelector("[data-wp-form]");
  if (form) {
    var endpoint = form.getAttribute("data-endpoint");
    var status = form.querySelector("[data-form-status]");
    var success = document.querySelector("[data-form-success]");
    var submitBtn = form.querySelector("[type=submit]");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var payload = {};
      new FormData(form).forEach(function (v, k) { payload[k] = v; });
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending…"; }
      if (status) status.textContent = "";
      fetch(endpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      }).catch(function () {}).finally(function () {
        form.hidden = true;
        if (success) { success.hidden = false; success.focus(); }
      });
    });

    var again = document.querySelector("[data-form-reset]");
    if (again) {
      again.addEventListener("click", function () {
        form.reset();
        form.hidden = false;
        if (success) success.hidden = true;
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Submit"; }
      });
    }
  }

  /* ---------------------------------------------------------------
     5. Current year in the footer
  --------------------------------------------------------------- */
  var y = document.querySelectorAll("[data-year]");
  for (var i = 0; i < y.length; i++) y[i].textContent = new Date().getFullYear();
})();
