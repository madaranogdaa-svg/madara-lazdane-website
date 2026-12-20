/* Google Analytics — loads ONLY after the visitor clicks "Piekrist" / "Accept" (GDPR).
   The choice is kept in localStorage ("consent" = "granted" | "denied").
   Any element with data-consent-reset (e.g. on privatuma.html) reopens the choice. */
(function () {
  "use strict";
  var GA_ID = "G-VDG0NG2P6X";
  var KEY = "consent";

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadGA() {
    if (window.__gaLoaded) return;
    window.__gaLoaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
  }

  function clearGACookies() {
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (/^_ga/.test(name)) {
        ["", "; domain=" + location.hostname, "; domain=." + location.hostname.replace(/^www\./, "")].forEach(function (d) {
          document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
        });
      }
    });
  }

  function texts() {
    var lv = (document.documentElement.lang || "lv") !== "en";
    return lv
      ? { text: "Ar tavu piekrišanu izmantoju Google Analytics sīkdatnes, lai redzētu, cik cilvēku apmeklē lapu. Vairāk: ", link: "Privātuma politika", yes: "Piekrist", no: "Atteikties" }
      : { text: "With your consent I use Google Analytics cookies to see how many people visit the site. More: ", link: "Privacy policy", yes: "Accept", no: "Decline" };
  }

  function showBanner() {
    if (document.querySelector(".consent")) return;
    var t = texts();
    var el = document.createElement("div");
    el.className = "consent";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-live", "polite");
    el.innerHTML =
      '<p class="consent__text">' + t.text + '<a href="privatuma.html#sikdatnes">' + t.link + "</a>.</p>" +
      '<div class="consent__btns">' +
      '<button type="button" class="btn btn--ghost btn--noarrow" data-consent="denied">' + t.no + "</button>" +
      '<button type="button" class="btn btn--dark btn--noarrow" data-consent="granted">' + t.yes + "</button>" +
      "</div>";
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-consent]");
      if (!b) return;
      var v = b.getAttribute("data-consent");
      set(v);
      el.remove();
      if (v === "granted") loadGA(); else clearGACookies();
    });
    document.body.appendChild(el);
  }

  function init() {
    var c = get();
    if (c === "granted") loadGA();
    else if (c !== "denied") showBanner();

    document.addEventListener("click", function (e) {
      if (!e.target.closest("[data-consent-reset]")) return;
      e.preventDefault();
      try { localStorage.removeItem(KEY); } catch (err) {}
      clearGACookies();
      showBanner();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
