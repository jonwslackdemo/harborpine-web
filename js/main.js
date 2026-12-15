// Site-wide behaviour: mobile navigation and the footer year.
(function () {
  var toggle = document.getElementById("mobile-menu-btn");
  var menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("hidden") === false;
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  var year = document.getElementById("copyright-year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
