document.querySelectorAll(".mobile-menu a").forEach(function (a) {
  a.addEventListener("click", function () {
    a.closest("details").removeAttribute("open");
  });
});
