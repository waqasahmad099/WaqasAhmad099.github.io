(function () {
  "use strict";

  // ---- Mobile nav toggle ----
  var navToggle = document.querySelector(".nav__toggle");
  var navMenu = document.getElementById("nav-menu");
  if (navToggle && navMenu) {
    var closeMenu = function () {
      navToggle.setAttribute("aria-expanded", "false");
      navMenu.classList.remove("is-open");
    };
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      navMenu.classList.toggle("is-open", !open);
    });
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  // ---- Lazy-load decorative illustrated frames below the fold ----
  var lazyFrames = document.querySelectorAll(".illustrated-frame[data-bg]");
  if ("IntersectionObserver" in window && lazyFrames.length) {
    var bgObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            el.style.backgroundImage = 'url("' + el.dataset.bg + '")';
            bgObserver.unobserve(el);
          }
        });
      },
      { rootMargin: "300px 0px" }
    );
    lazyFrames.forEach(function (el) {
      bgObserver.observe(el);
    });
  } else {
    lazyFrames.forEach(function (el) {
      el.style.backgroundImage = 'url("' + el.dataset.bg + '")';
    });
  }

  // ---- Countdown ----
  var countdownEl = document.getElementById("countdown");
  if (countdownEl) {
    var targetDate = new Date(countdownEl.dataset.weddingDate);
    var daysEl = document.getElementById("cd-days");
    var hoursEl = document.getElementById("cd-hours");
    var minutesEl = document.getElementById("cd-minutes");
    var secondsEl = document.getElementById("cd-seconds");
    var announceEl = document.getElementById("cd-announce");
    var lastAnnouncedMinute = null;

    var toUrduDigits = function (num) {
      var urdu = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
      return String(num).replace(/[0-9]/g, function (d) {
        return urdu[d];
      });
    };

    var tick = function () {
      var now = new Date();
      var diff = targetDate - now;

      if (isNaN(targetDate.getTime()) || diff <= 0) {
        [daysEl, hoursEl, minutesEl, secondsEl].forEach(function (el) {
          if (el) el.textContent = toUrduDigits(0);
        });
        if (announceEl && lastAnnouncedMinute !== "done") {
          announceEl.textContent = "شادی دا دن آ گیا اے";
          lastAnnouncedMinute = "done";
        }
        return;
      }

      var days = Math.floor(diff / (1000 * 60 * 60 * 24));
      var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      var minutes = Math.floor((diff / (1000 * 60)) % 60);
      var seconds = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = toUrduDigits(days);
      if (hoursEl) hoursEl.textContent = toUrduDigits(hours);
      if (minutesEl) minutesEl.textContent = toUrduDigits(minutes);
      if (secondsEl) secondsEl.textContent = toUrduDigits(seconds);

      // Throttle screen-reader announcements to once per minute change,
      // instead of every second, to avoid overwhelming assistive tech.
      var minuteKey = days + ":" + hours + ":" + minutes;
      if (announceEl && minuteKey !== lastAnnouncedMinute) {
        announceEl.textContent =
          toUrduDigits(days) + " دن، " + toUrduDigits(hours) + " گھنٹے، " +
          toUrduDigits(minutes) + " منٹ باقی نیں";
        lastAnnouncedMinute = minuteKey;
      }
    };

    tick();
    setInterval(tick, 1000);
  }

  // ---- Reveal on scroll ----
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
    // Safety net: never leave content permanently invisible.
    setTimeout(function () {
      revealEls.forEach(function (el) {
        el.classList.add("in-view");
      });
    }, 4000);
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in-view");
    });
  }
})();
