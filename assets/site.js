// Twelve24 Technologies — the live 12/24 dial and gentle reveals. No tracking, no cookies.
(function () {
  var dial = document.querySelector("[data-dial]");
  if (dial) {
    var h = dial.querySelector(".hand.h"), m = dial.querySelector(".hand.m"), d = dial.querySelector(".hand.d");
    var label = document.querySelector("[data-time]");
    var tick = function () {
      var now = new Date();
      var hrs = now.getHours(), min = now.getMinutes(), sec = now.getSeconds();
      h.style.transform = "rotate(" + ((hrs % 12) * 30 + min * 0.5) + "deg)";
      m.style.transform = "rotate(" + (min * 6 + sec * 0.1) + "deg)";
      d.style.transform = "rotate(" + (hrs * 15 + min * 0.25) + "deg)"; // the 24-hour hand
      if (label) {
        var hh = String(hrs).padStart(2, "0"), mm = String(min).padStart(2, "0");
        label.textContent = hh + ":" + mm;
      }
    };
    tick();
    setInterval(tick, 1000);
  }

  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach(function (el) { io.observe(el); });
})();
