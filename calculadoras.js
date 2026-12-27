(function () {
  var real = function (n) { return n.toLocaleString("pt-BR", {style: "currency", currency: "BRL"}); };
  var pct = function (n) { return (n * 100).toLocaleString("pt-BR", {maximumFractionDigits: 1}) + "%"; };
  function ler(id) {
    var t = document.getElementById(id).value.trim().replace(/\s|R\$|%/g, "");
    if (t === "") return NaN;
    if (t.indexOf(",") > -1) t = t.replace(/\./g, "").replace(",", ".");
    else if (/^[1-9]\d{0,2}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
    return Number(t);
  }
  function por(id, texto) { document.getElementById(id).textContent = texto; }
  function ligar(raiz, conta) { raiz.addEventListener("input", conta); conta(); }
  var teto = function (n) { return Math.ceil(n * 100 - 1e-6) / 100; };

  // Página inicial: preço = custo / (1 - margem - taxas)
  var geral = document.getElementById("conta-geral");
  if (geral) ligar(geral, function () {
    var c = ler("custo"), m = ler("margem") / 100, t = ler("taxa") / 100, el = document.getElementById("leitura");
    el.classList.remove("erro");
    if (!(c > 0) || !(m >= 0) || !(t >= 0) || m + t >= 1) {
      por("preco", "R$ ?"); el.classList.add("erro");
      el.textContent = m + t >= 1 ? "Margem e taxas somam 100% ou mais. Reduza uma delas." : "Preencha as três células amarelas com números.";
      return;
    }
    var p = teto(c / (1 - m - t)), errado = c * (1 + m), sobra = errado * (1 - t) - c;
    por("preco", real(p));
    el.innerHTML = "Vendendo a <strong>" + real(p) + "</strong>, você paga " + real(p * t) + " de taxas e fica com <strong>" + real(p * (1 - t) - c) + "</strong>. " +
      (m > 0 ? "Se só somasse " + pct(m) + " ao custo, venderia a " + real(errado) + (sobra >= 0 ? " e ficaria com " + real(sobra) + "." : " e perderia " + real(-sobra) + ".") : "");
  });

  // Impressão 3D. Taxas consultadas em 27/12/2026.
  var SHOPEE = [[0, .7, 0], [9, .2, 4.5], [80, .14, 16], [100, .14, 20], [200, .14, 26]];
  var ML = [[0, .62, 0], [11.3, .12, 5.65], [19, .12, 6.85], [49, .12, 8.15], [79, .12, 12.95], [100, .12, 14.95], [120, .12, 16.95], [150, .12, 19.05], [200, .12, 21.65]];
  function preco(custo, margem, faixas) {
    var melhor = Infinity;
    faixas.forEach(function (f, i) {
      var d = 1 - f[1] - margem;
      if (d <= 0) return;
      var p = teto(Math.max(f[0], (custo + f[2]) / d)), fim = i + 1 < faixas.length ? faixas[i + 1][0] : Infinity;
      if (p < fim && p < melhor) melhor = p;
    });
    return melhor;
  }
  var tres = document.getElementById("conta-3d");
  if (tres) ligar(tres, function () {
    var g = ler("g"), kg = ler("kg"), h = ler("h"), min = ler("min"), hora = ler("hora"), m = ler("m") / 100, av = document.getElementById("aviso");
    var ok = g > 0 && kg > 0 && h > 0 && min >= 0 && hora >= 0 && m >= 0 && m < 1;
    av.textContent = ok ? "" : "Preencha todas as células amarelas. A margem precisa ser menor que 100%.";
    var mat = g * kg / 1000, ene = h * .12 * .95, des = h * .61, fal = (mat + ene + des) * (1 / .92 - 1), tra = min / 60 * hora, tot = mat + ene + des + fal + tra;
    [["r-mat", mat], ["r-ene", ene], ["r-des", des], ["r-fal", fal], ["r-tra", tra], ["r-tot", tot],
     ["p-pix", preco(tot, m, [[0, 0, 0]])], ["p-sho", preco(tot, m, SHOPEE)], ["p-ml", preco(tot, m, ML)]].forEach(function (x) {
      por(x[0], !ok ? "R$ ?" : isFinite(x[1]) ? real(x[1]) : "Margem alta");
    });
  });
})();
