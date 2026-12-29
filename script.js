var bell = document.getElementById("bell");
var animateButton = document.getElementById("animateButton");

function toggleBadge() {
  var open = bell.getAttribute("data-badge-open") === "true";
  var nextOpen = String(!open);

  bell.setAttribute("data-badge-open", nextOpen);
  bell.setAttribute("aria-pressed", nextOpen);
  animateButton.setAttribute("aria-pressed", nextOpen);
}

bell.addEventListener("click", toggleBadge);
animateButton.addEventListener("click", toggleBadge);
