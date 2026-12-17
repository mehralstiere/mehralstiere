/* =========================================================
   Mehr als Tiere – shared logic for all station pages
   Nothing is stored or sent anywhere: no cookies, no tracking.
   ========================================================= */

/* ---- SETTINGS: change these in one place for all pages ---- */
var SITE1_URL = "https://www.tu-dresden.de/PLATZHALTER-STARTSEITE-MEHR-ALS-TIERE";
/* ------------------------------------------------------------ */

(function () {
  var root = document.documentElement;

  /* ---------- Language (German default, English via ?lang=en) ---------- */
  function currentLang() {
    var params = new URLSearchParams(window.location.search);
    return params.get("lang") === "en" ? "en" : "de";
  }

  function applyLang(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.setLang === lang ? "true" : "false");
    });
    // Keep the chosen language when moving between our own pages
    document.querySelectorAll("a[data-keep-lang]").forEach(function (a) {
      if (!a.dataset.baseHref) { a.dataset.baseHref = a.getAttribute("href"); }
      a.setAttribute("href", a.dataset.baseHref + (lang === "en" ? "?lang=en" : ""));
    });
    // Images with a translated description
    document.querySelectorAll("img[data-alt-" + lang + "]").forEach(function (img) {
      img.alt = img.getAttribute("data-alt-" + lang);
    });
  }

  document.querySelectorAll(".lang-switch button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.dataset.setLang;
      var url = new URL(window.location.href);
      if (lang === "en") { url.searchParams.set("lang", "en"); } else { url.searchParams.delete("lang"); }
      history.replaceState(null, "", url.pathname + url.search + url.hash);
      applyLang(lang);
    });
  });

  /* ---------- Link to site 1 (TUD webspace) ---------- */
  document.querySelectorAll("a[data-link='site1']").forEach(function (a) {
    a.href = SITE1_URL;
  });

  applyLang(currentLang());

  /* ---------- Quiz ---------- */
  var quiz = document.querySelector("[data-quiz]");
  if (quiz) {
    var options = quiz.querySelectorAll(".option");
    var wrongBox = quiz.querySelector("[data-feedback='wrong']");
    var rightBox = quiz.querySelector("[data-feedback='right']");
    var reward = document.querySelector("[data-reward]");

    options.forEach(function (option) {
      option.addEventListener("click", function () {
        if (option.dataset.correct === "true") {
          options.forEach(function (o) { o.disabled = true; o.classList.remove("is-wrong"); });
          option.classList.add("is-correct");
          wrongBox.hidden = true;
          rightBox.hidden = false;
          if (reward) {
            reward.hidden = false;
            reward.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        } else {
          option.classList.add("is-wrong");
          wrongBox.hidden = false;
        }
      });
    });
  }

  /* ---------- Postcard carousel ---------- */
  var track = document.querySelector("[data-slides]");
  if (track) {
    var slides = track.querySelectorAll(".slide");
    var dots = document.querySelectorAll(".dots span");
    var download = document.querySelector("[data-download]");
    var index = 0;

    function show(i) {
      index = Math.max(0, Math.min(slides.length - 1, i));
      var slide = slides[index];
      track.scrollTo({ left: slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2, behavior: "smooth" });
    }

    function update() {
      // Find the slide closest to the centre of the track
      var centre = track.scrollLeft + track.clientWidth / 2;
      var best = 0, bestDist = Infinity;
      slides.forEach(function (s, i) {
        var d = Math.abs(s.offsetLeft + s.clientWidth / 2 - centre);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      index = best;
      dots.forEach(function (d, i) { d.classList.toggle("active", i === index); });
      var img = slides[index].querySelector("img");
      download.href = img.getAttribute("src");
      download.setAttribute("download", img.dataset.filename || "postkarte.jpg");
    }

    var ticking = false;
    track.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(function () { update(); ticking = false; }); }
    });
    document.querySelector("[data-prev]").addEventListener("click", function () { show(index - 1); });
    document.querySelector("[data-next]").addEventListener("click", function () { show(index + 1); });
    update();
  }
})();
