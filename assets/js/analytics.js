/* ---------------------------------------------------------------
   Google Analytics 4 — SINGLE INSERTION POINT for the whole site.
   Every page loads this file, so you only edit it here.

   1. In Google Analytics, create a Web data stream for waypostsd.org.
   2. Copy the Measurement ID (looks like G-ABC1234XYZ).
   3. Paste it below, replacing G-XXXXXXXXXX. Save. Upload. Done.

   Until a real ID is set, nothing is loaded and no requests are made —
   safe to ship as-is.

   Privacy note for a victim-services site: GA4 is configured below with
   IP anonymisation implied (GA4 does not log full IPs), Google Signals
   OFF by default, and no ad personalisation. Do not add remarketing
   tags to this site.
--------------------------------------------------------------- */
(function () {
  var MEASUREMENT_ID = "G-XXXXXXXXXX"; // <-- replace me

  if (!MEASUREMENT_ID || MEASUREMENT_ID.indexOf("XXXX") !== -1) return;

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", MEASUREMENT_ID, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
})();
