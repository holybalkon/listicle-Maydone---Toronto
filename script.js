document.documentElement.classList.remove("no-js");
document.documentElement.classList.add("js");
document.querySelectorAll(".faq-item").forEach(function (item) {
  var btn = item.querySelector(".faq-trigger");
  if (!btn) return;
  item.classList.add("collapsed");
  btn.setAttribute("aria-expanded", "false");
  btn.addEventListener("click", function () {
    var open = item.classList.toggle("collapsed") === false;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
});
