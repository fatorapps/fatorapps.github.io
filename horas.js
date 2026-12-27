(function () {
  var el = function (i) { return document.getElementById(i); };
  function ler(i) { var m = /^(\d\d):(\d\d)/.exec(el(i).value); return m ? m[1] * 60 + +m[2] : null; }
  function txt(n) { var a = Math.abs(n); return (n < 0 ? "-" : "") + Math.floor(a / 60) + ":" + String(a % 60).padStart(2, "0"); }
  function par(a, b) {
    if (a === null || b === null) return [0, 0];
    var d = (b - a + 1440) % 1440, n = 0;
    for (var i = a; i < a + d; i++) { var h = i % 1440; if (h >= 1320 || h < 300) n++; }
    return [d, n];
  }
  function conta() {
    var h = ["e1", "s1", "e2", "s2"].map(ler), cg = ler("cg");
    var falta = (h[0] === null) !== (h[1] === null) || (h[2] === null) !== (h[3] === null) || (h[0] === null && h[2] === null);
    if (falta) { el("h-tot").textContent = "Incompleto"; el("h-sal").textContent = "?"; el("h-not").textContent = "?"; return; }
    var a = par(h[0], h[1]), b = par(h[2], h[3]), t = a[0] + b[0];
    el("h-tot").textContent = txt(t);
    el("h-not").textContent = txt(a[1] + b[1]);
    el("h-sal").textContent = cg === null ? "?" : txt(Math.abs(t - cg) <= 10 ? 0 : t - cg);
  }
  el("conta-horas").addEventListener("input", conta); conta();
})();
