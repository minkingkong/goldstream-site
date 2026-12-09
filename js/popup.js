/* Home page: the 신인 배우 공개 오디션 notice. Opens once the intro logo has settled (~3s),
   closes on ×, 닫기, the backdrop or Esc, and "오늘 하루 보지 않기" hides it until tomorrow (this browser only). */
(function () {
  "use strict";
  var box = document.getElementById("ap");
  if (!box) return;
  var KEY = "gs_audition_hide_until", DELAY = 3000, last = null;

  function hiddenToday() {
    try { return +localStorage.getItem(KEY) > Date.now(); } catch (e) { return false; }
  }
  function open() {
    last = document.activeElement;
    box.hidden = false;
    document.documentElement.classList.add("ap-open");
    requestAnimationFrame(function () { box.classList.add("is-in"); });
    box.querySelector(".ap__x").focus();
  }
  function close() {
    box.classList.remove("is-in");
    document.documentElement.classList.remove("ap-open");
    box.hidden = true;
    if (last && last.focus) last.focus();
  }
  box.addEventListener("click", function (e) {
    var t = e.target.closest("[data-close], [data-today]");
    if (!t) return;
    if (t.hasAttribute("data-today")) {
      var end = new Date(); end.setHours(24, 0, 0, 0); // until local midnight
      try { localStorage.setItem(KEY, String(end.getTime())); } catch (err) {}
    }
    close();
  });
  document.addEventListener("keydown", function (e) {
    if (box.hidden) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key !== "Tab") return; // keep focus inside the notice
    var f = box.querySelectorAll("a[href], button"), first = f[0], end = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
    else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
  });
  if (!hiddenToday()) setTimeout(open, DELAY);
})();
