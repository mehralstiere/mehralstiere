/* =========================================================
   Mehr als Tiere: shared script for every page
   - language switch (DE / EN)
   - links back to the start page
   - observation quiz
   - postcard carousel and download
   No cookies, no storage, no tracking.
   ========================================================= */

/* Address of the project page on the TU Dresden website (Site 0).
   Paste its full address between the quotation marks, for example
   "https://tu-dresden.de/.../mehr-als-tiere".
   While it is empty, the links to that page are hidden. */
var SITE0_URL = "";

(function () {
  "use strict";

  var root = document.documentElement;
  var base = root.getAttribute("data-root") || "./";

  /* ---------- Language ---------- */
  var hasGerman = !!document.querySelector('body [lang="de"]');
  var params = new URLSearchParams(window.location.search);
  var lang = params.get("lang");
  if (lang !== "de" && lang !== "en") lang = hasGerman ? "de" : "en";
  if (!hasGerman) lang = "en";

  function applyLang(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === l ? "true" : "false");
    });
    document.querySelectorAll("[data-alt-" + l + "]").forEach(function (img) {
      img.setAttribute("alt", img.getAttribute("data-alt-" + l));
    });
    document.querySelectorAll("a[data-keep-lang]").forEach(function (a) {
      var href = a.getAttribute("data-base-href") || a.getAttribute("href");
      a.setAttribute("data-base-href", href);
      a.setAttribute("href", l === "en" && hasGerman ? href + "?lang=en" : href);
    });
  }

  var switcher = document.querySelector(".lang-switch");
  if (switcher && !hasGerman) switcher.hidden = true;
  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-set-lang");
      applyLang(lang);
      var url = new URL(window.location.href);
      if (lang === "en") url.searchParams.set("lang", "en"); else url.searchParams.delete("lang");
      window.history.replaceState(null, "", url);
    });
  });
  applyLang(lang);

  /* ---------- Links to the project page on the TU Dresden website ---------- */
  document.querySelectorAll("a[data-link='site0']").forEach(function (a) {
    if (SITE0_URL) { a.setAttribute("href", SITE0_URL); }
    else { a.hidden = true; }
  });

  /* ---------- Quiz ---------- */
  document.querySelectorAll("[data-quiz]").forEach(function (quiz) {
    var options = quiz.querySelectorAll(".option");
    var wrong = quiz.querySelector("[data-feedback='wrong']");
    var right = quiz.querySelector("[data-feedback='right']");
    var reward = quiz.querySelector("[data-reward]");
    options.forEach(function (opt) {
      opt.addEventListener("click", function () {
        options.forEach(function (o) { o.classList.remove("is-right", "is-wrong"); o.removeAttribute("aria-pressed"); });
        opt.setAttribute("aria-pressed", "true");
        if (opt.getAttribute("data-correct") === "true") {
          opt.classList.add("is-right");
          if (wrong) wrong.hidden = true;
          if (right) right.hidden = false;
          if (reward) reward.hidden = false;
          if (right) right.focus({ preventScroll: true });
        } else {
          opt.classList.add("is-wrong");
          if (right) right.hidden = true;
          if (reward) reward.hidden = true;
          if (wrong) { wrong.hidden = false; wrong.focus({ preventScroll: true }); }
        }
      });
    });
  });

  /* ---------- Postcard carousel ---------- */
  var slides = document.querySelectorAll("[data-slides] .slide");
  if (slides.length) {
    var i = 0;
    var dots = document.querySelectorAll(".dots span");
    var download = document.querySelector("[data-download]");
    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.hidden = k !== i; });
      dots.forEach(function (d, k) { d.classList.toggle("active", k === i); });
      var img = slides[i].querySelector("img");
      if (download && img) {
        download.setAttribute("href", img.getAttribute("src"));
        download.setAttribute("download", img.getAttribute("data-filename") || "");
      }
    }
    var prev = document.querySelector("[data-prev]");
    var next = document.querySelector("[data-next]");
    if (prev) prev.addEventListener("click", function () { show(i - 1); });
    if (next) next.addEventListener("click", function () { show(i + 1); });
    show(0);
  }
})();
