document.addEventListener("click", function (ev) {
  var b = ev.target.closest(".cp");
  if (!b) return;
  var id = b.getAttribute("data-de"), t = id ? document.getElementById(id).textContent : b.getAttribute("data-c");
  var nome = b.getAttribute("data-n") || b.textContent;
  b.setAttribute("data-n", nome);
  function fim(ok) {
    b.textContent = ok ? "Copiado" : "Selecione e copie";
    b.classList.toggle("ok", ok);
    setTimeout(function () { b.textContent = nome; b.classList.remove("ok"); }, 1800);
  }
  function antigo() {
    var a = document.createElement("textarea");
    a.value = t; a.style.position = "fixed"; a.style.opacity = "0";
    document.body.appendChild(a); a.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    a.remove(); fim(ok);
  }
  if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { fim(true); }, antigo);
  else antigo();
});
