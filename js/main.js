/* ============================================================
   THE ODD BEAR — main.js
   Vanilla JS, no dependencies:
   1. 8-bit sound effects (WebAudio, off by default)
   2. Scrollspy for the main menu
   3. Animated stat bars
   4. Insert-coin easter egg
   ============================================================ */
(function () {
  "use strict";

  /* ---------------- 1. Sound effects ---------------- */
  var audioCtx = null;
  var sfxOn = false;

  var toggle = document.getElementById("sfxToggle");

  function getCtx() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function blip(freq, duration, type) {
    if (!sfxOn) return;
    var ctx = getCtx();
    if (!ctx) return;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || "square";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  var sfx = {
    hover:  function () { blip(440, 0.06); },
    select: function () { blip(660, 0.08); setTimeout(function () { blip(880, 0.1); }, 70); },
    coin:   function () {
      blip(988, 0.08);
      setTimeout(function () { blip(1319, 0.22); }, 80);
    }
  };

  if (toggle) {
    toggle.addEventListener("click", function () {
      sfxOn = !sfxOn;
      toggle.setAttribute("aria-pressed", sfxOn ? "true" : "false");
      toggle.childNodes[toggle.childNodes.length - 1].textContent = "SOUND: " + (sfxOn ? "ON" : "OFF");
      if (sfxOn) sfx.select();
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-sfx]"), function (el) {
    el.addEventListener("mouseenter", sfx.hover);
    el.addEventListener("click", sfx.select);
  });

  /* ---------------- 2. Scrollspy ---------------- */
  var menuItems = document.querySelectorAll(".menu a.menu-item");
  var sections = [];
  Array.prototype.forEach.call(menuItems, function (a) {
    var target = document.querySelector(a.getAttribute("href"));
    if (target) sections.push({ link: a, section: target });
  });

  function spy() {
    var pos = window.scrollY + window.innerHeight * 0.35;
    var current = null;
    sections.forEach(function (s) {
      if (s.section.offsetTop <= pos) current = s;
    });
    sections.forEach(function (s) {
      s.link.classList.toggle("active", s === current);
    });
  }
  window.addEventListener("scroll", spy, { passive: true });
  spy();

  /* ---------------- 3. Stat bars ---------------- */
  var bars = document.querySelectorAll(".statbars li");
  if ("IntersectionObserver" in window && bars.length) {
    var barObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var li = entry.target;
          li.querySelector(".bar i").style.width = li.getAttribute("data-value") + "%";
          barObserver.unobserve(li);
        }
      });
    }, { threshold: 0.4 });
    Array.prototype.forEach.call(bars, function (li) { barObserver.observe(li); });
  } else {
    Array.prototype.forEach.call(bars, function (li) {
      li.querySelector(".bar i").style.width = li.getAttribute("data-value") + "%";
    });
  }

  /* ---------------- 4. Insert coin ---------------- */
  var credits = 0;
  var coinEl = document.getElementById("coinCounter");
  var coinHint = document.getElementById("coinHint");
  var hintShown = false;

  function pad(n) {
    var s = String(n);
    while (s.length < 6) s = "0" + s;
    return s;
  }

  document.addEventListener("keydown", function (e) {
    var key = e.key || e.keyCode;
    if (key === "c" || key === "C" || key === 67) {
      if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      credits++;
      if (coinEl) coinEl.textContent = "CREDITS: " + pad(credits);
      sfx.coin();
      if (coinHint && !hintShown) {
        coinHint.textContent = "1 credit = 1 good idea. Spend wisely.";
        hintShown = true;
      }
    }
  });
})();
