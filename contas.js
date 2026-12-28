(function () {
  var caixa = document.getElementById("calc"), tipo = caixa.getAttribute("data-tipo");
  function ler(id) {
    var t = document.getElementById(id).value.trim().replace(/\s|R\$|%/g, "");
    if (t === "") return NaN;
    if (t.indexOf(",") > -1) t = t.replace(/\./g, "").replace(",", ".");
    else if (/^[1-9]\d{0,2}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
    return Number(t);
  }
  var real = function (n) { return n.toLocaleString("pt-BR", {style: "currency", currency: "BRL"}); };
  var num = function (n, c) { return n.toLocaleString("pt-BR", {maximumFractionDigits: c}); };
  var pct = function (n) { return num(n * 100, 2) + "%"; };
  var meses = function (n) { return n + (n === 1 ? " mês" : " meses"); };
  function prazo(s, j, p) {
    if (p <= s * j) return null;
    var n = 0, juros = 0;
    while (s > 0.005 && n < 1200) { var x = s * j; juros += x; s = s + x - Math.min(p, s + x); n++; }
    return n < 1200 ? [n, juros] : null;
  }
  var contas = {
    caixa: function (v) {
      var r = v.b - v.c;
      if (r >= 0) return [real(r), "Não acaba", "Já empata"];
      return [real(r), v.a <= 0 ? "Já acabou" : meses(Math.floor(v.a / -r)), real(-r) + " por mês"];
    },
    mei: function (v) {
      if (v.b < 1 || v.c < v.b || v.c > 12 || v.b % 1 || v.c % 1 || v.d <= 0) return null;
      var lim = v.d / 12 * v.c, resta = Math.max(0, lim - v.a), falta = v.c - v.b;
      return [real(v.a / v.b * v.c), v.a > lim ? "Passou " + real(v.a - lim) : real(resta), falta ? real(resta / falta) : "Ano fechado"];
    },
    fat: function (v) {
      var t = v.a + v.b + v.c + v.d;
      return [real(v.a + v.b), real(v.c), t > 110000 ? "Passou " + real(t - 110000) : real(110000 - t)];
    },
    pessoal: function (v) {
      var a = prazo(v.a, v.b / 100, v.c), b = prazo(v.a, v.b / 100, v.c * 1.2);
      return [a ? meses(a[0]) : "Nunca acaba", a ? real(a[1]) : "Sem fim", b ? meses(b[0]) : "Nunca acaba"];
    },
    estoque: function (v) {
      var ponto = v.d + v.b * v.c, q = v.a <= ponto ? Math.max(0, Math.ceil(v.d + v.b * (v.c + v.e) - v.a - 1e-9)) : 0;
      return [v.b > 0 ? num(Math.floor(v.a / v.b), 0) + " dias" : "Sem vendas", num(ponto, 1) + " un.", q > 0 ? num(q, 0) + " un." : "Nada por enquanto"];
    },
    vendas: function (v) {
      var t = v.a - v.c, x = t * (v.d + v.e) / 100, l = t - v.b - x;
      if (t <= 0) return null;
      return [real(l), pct(l / t), real(x)];
    },
    obra: function (v) {
      if (v.f >= 100) return null;
      var b = (1 + (v.b + v.c) / 100) * (1 + v.d / 100) * (1 + v.e / 100) / (1 - v.f / 100) - 1;
      return [pct(b), real(v.a * (1 + b)), real(v.a * b)];
    }
  };
  function conta() {
    var v = {}, certo = true;
    caixa.querySelectorAll("input").forEach(function (e) { v[e.id] = ler(e.id); if (!(v[e.id] >= 0) && !(tipo === "caixa" && e.id === "a" && !isNaN(v[e.id]))) certo = false; });
    var r = certo ? contas[tipo](v) : null;
    document.getElementById("aviso").textContent = r ? "" : "Confira os números. Use só valores válidos.";
    for (var i = 0; i < 3; i++) document.getElementById("r" + i).textContent = r ? r[i] : "?";
  }
  caixa.addEventListener("input", conta); conta();
})();
