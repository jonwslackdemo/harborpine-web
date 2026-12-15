// Renders window.MENU into #menu-sections.
(function () {
  var root = document.getElementById("menu-sections");
  if (!root || !window.MENU) return;

  function formatPrice(price) {
    return "£" + Number(price).toFixed(2);
  }

  window.MENU.forEach(function (section) {
    var wrap = document.createElement("div");
    var heading = document.createElement("h2");
    heading.className = "font-display text-3xl mb-6 text-pine";
    heading.textContent = section.section;
    wrap.appendChild(heading);

    var list = document.createElement("ul");
    list.className = "space-y-5";
    section.items.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "flex justify-between gap-6 border-b border-ink/10 pb-4";
      li.innerHTML =
        '<div><p class="font-semibold"></p><p class="text-ink/60 text-sm"></p></div>' +
        '<p class="menu-price font-semibold text-copper"></p>';
      li.querySelector(".font-semibold").textContent = item.name;
      li.querySelector(".text-sm").textContent = item.description;
      li.querySelector(".menu-price").textContent = formatPrice(item.price);
      list.appendChild(li);
    });
    wrap.appendChild(list);
    root.appendChild(wrap);
  });
})();
