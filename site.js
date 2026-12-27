// Não altere este arquivo. Os preços e links ficam em dados.js.
(function () {
  document.querySelectorAll("[data-d]").forEach(function (e) { e.textContent = DADOS[e.getAttribute("data-d")] || ""; });
  document.querySelectorAll("[data-link]").forEach(function (e) {
    var link = DADOS[e.getAttribute("data-link")];
    if (/^https:\/\//.test(link)) { e.href = link; }
    else { e.removeAttribute("href"); e.classList.add("off"); e.textContent = e.getAttribute("data-espera") || "Em breve"; }
  });
})();
