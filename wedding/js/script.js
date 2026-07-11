(function () {
  "use strict";

  // ---- Countdown ----
  var countdownEl = document.getElementById("countdown");
  if (countdownEl) {
    var targetDate = new Date(countdownEl.dataset.weddingDate);
    var daysEl = document.getElementById("cd-days");
    var hoursEl = document.getElementById("cd-hours");
    var minutesEl = document.getElementById("cd-minutes");
    var secondsEl = document.getElementById("cd-seconds");

    var toUrduDigits = function (num) {
      var urdu = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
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
