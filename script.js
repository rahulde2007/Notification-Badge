var bell = document.getElementById("bell");
var badge = document.getElementById("bellBadge");

bell.addEventListener("click", function () {
  var open = badge.getAttribute("data-open") === "true";
  badge.setAttribute("data-open", String(!open));
  bell.setAttribute("aria-pressed", String(!open));
});
