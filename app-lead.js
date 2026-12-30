// Página de venda do Fator Leads. Preço, link, pixel e WhatsApp ficam em dados.js.
(function () {
  var $ = function (i) { return document.getElementById(i); }, Q = new URLSearchParams(location.search);
  var DEMO = {"frota": ["Seguro de frota", [["Rota Serrana Transportes", "Transporte de cargas", "8 anos"], ["Expresso Vila Nova", "Entregas", "4 anos"], ["Locadora Três Rios", "Locação de veículos", "11 anos"], ["Fretamento Bom Destino", "Transporte de passageiros", "6 anos"]], "Quantos veículos vocês têm hoje, e quando vence o seguro atual?"], "empresarial": ["Seguro empresarial", [["Mercado Dona Lina", "Supermercado", "9 anos"], ["Metalúrgica Pinhal", "Produtos de metal", "14 anos"], ["Restaurante Sabor da Praça", "Restaurante", "5 anos"], ["Pousada Recanto Verde", "Hospedagem", "7 anos"]], "O imóvel é próprio ou alugado, e o estoque já está segurado?"], "saude": ["Plano de saúde PME", [["Alfa Nove Sistemas", "Tecnologia", "6 anos"], ["Contábil Ponto Certo", "Contabilidade", "12 anos"], ["Escola Caminho Feliz", "Educação", "10 anos"], ["Projetos Linha Reta", "Engenharia", "3 anos"]], "Quantas pessoas entrariam no plano, e quando renova o atual?"], "pesados": ["Consórcio de caminhões", [["Terraplenagem Morro Alto", "Obras", "13 anos"], ["Transportes Dois Irmãos", "Transporte de cargas", "7 anos"], ["Fazenda Água Clara", "Agropecuária", "16 anos"], ["Loc Máquinas Planalto", "Locação de máquinas", "5 anos"]], "Vocês pensam em trocar ou comprar mais uma máquina nos próximos anos?"], "imovel": ["Consórcio de imóveis", [["Clínica Bem Viver", "Consultório", "8 anos"], ["Padaria Trigo Bom", "Padaria", "11 anos"], ["Advocacia Lima e Prado", "Advocacia", "9 anos"], ["Casa das Tintas Aurora", "Comércio", "15 anos"]], "Vocês pagam aluguel hoje ou já pensam em sede própria?"]}, VAR = {"seguros": ["Corretor, monte a sua lista de empresas para oferecer seguro", "Escolha o tipo de seguro e a cidade. O Fator Leads encontra transportadoras, comércios, clínicas e outras empresas do ramo certo, com telefone, e-mail e um roteiro de ligação.", "frota"], "consorcio": ["Encontre empresas para oferecer consórcio", "Caminhão, máquina, veículo ou imóvel: escolha o consórcio e a cidade. O Fator Leads encontra empresas do ramo certo, com telefone, e-mail e um roteiro de ligação.", "pesados"]};
  // Texto conforme o anúncio: /app-lead?para=seguros ou /app-lead?para=consorcio
  var v = VAR[Q.get("para")];
  if (v) { $("h").textContent = v[0]; $("s").textContent = v[1]; }
  function mostra(k) {
    var d = DEMO[k], u = $("rs"); u.textContent = "";
    d[1].forEach(function (x) {
      var li = document.createElement("li");
      [["b", x[0]], ["i", "(00) 0000-\u2022\u2022\u2022\u2022"], ["span", x[1]], ["i", x[2]]].forEach(function (p) { var e = document.createElement(p[0]); e.textContent = p[1]; li.appendChild(e); });
      u.appendChild(li);
    });
    $("pg").textContent = "O que perguntar: \u201c" + d[2] + "\u201d";
    document.querySelectorAll("#ch button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.k === k); });
  }
  Object.keys(DEMO).forEach(function (k) { var b = document.createElement("button"); b.type = "button"; b.dataset.k = k; b.textContent = DEMO[k][0]; b.onclick = function () { mostra(k); }; $("ch").appendChild(b); });
  mostra(v ? v[2] : "frota");
  // Conta de quantas vendas pagam a licença
  var preco = parseFloat((DADOS.precoLeads || "").replace(/[^0-9,]/g, "").replace(",", "."));
  function conta() {
    var c = parseFloat($("com").value.replace(/[^0-9,]/g, "").replace(",", "."));
    if (!(c > 0) || !preco) { $("cr").textContent = "Digite um valor para ver a conta."; return; }
    var n = Math.ceil(preco / c);
    $("cr").textContent = n === 1 ? "Com esse ganho, 1 venda nos 12 meses já cobre a licença." : "Com esse ganho, " + n + " vendas nos 12 meses cobrem a licença.";
  }
  $("com").oninput = conta; conta();
  // Leva a origem do anúncio para o relatório da Hotmart
  var o = [Q.get("utm_campaign"), Q.get("utm_content")].filter(Boolean).join("-").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 60);
  document.querySelectorAll("a[data-compra][href]").forEach(function (a) {
    if (o) { var u = new URL(a.href); u.searchParams.set("src", o); a.href = u.href; }
    a.addEventListener("click", function () { if (window.fbq) fbq("trackCustom", "CliqueComprar"); });
  });
  ["pdf", "pdf2"].forEach(function (i) { $(i).addEventListener("click", function () { if (window.fbq) fbq("trackCustom", "BaixouGuia"); }); });
  $("env").onclick = function () {
    var t = "Fator Leads, para abrir no computador", l = "https://fatorapps.com.br/app-lead" + (v ? "?para=" + Q.get("para") : "");
    if (navigator.share) navigator.share({ title: t, url: l }).catch(function () {});
    else location.href = "mailto:?subject=" + encodeURIComponent(t) + "&body=" + encodeURIComponent(l);
  };
  if (/^55\d{10,11}$/.test(DADOS.whatsLeads || "")) { $("zap").href = "https://wa.me/" + DADOS.whatsLeads + "?text=" + encodeURIComponent("Oi! Tenho uma dúvida sobre o Fator Leads."); $("zapb").hidden = false; }
  // Barra de compra no celular: some quando a oferta está na tela
  var of = $("preco"), he = document.querySelector(".hero");
  function barra() { var a = of.getBoundingClientRect(); $("fx").classList.toggle("on", he.getBoundingClientRect().bottom < 80 && !(a.top < innerHeight && a.bottom > 0)); }
  addEventListener("scroll", barra, { passive: true }); barra();
  // Pixel da Meta: só carrega com o número em dados.js e com o aceite do visitante
  var px = DADOS.pixelMeta || "";
  function guarda(x) { try { if (x === undefined) return localStorage.getItem("cookies-app-lead"); localStorage.setItem("cookies-app-lead", x); } catch (e) { return null; } }
  function liga() {
    if (window.fbq) return;
    var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    window._fbq = n; n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    var s = document.createElement("script"); s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js"; document.head.appendChild(s);
    fbq("init", px); fbq("track", "PageView"); fbq("track", "ViewContent", { content_name: "Fator Leads" });
  }
  if (/^\d{10,20}$/.test(px)) {
    $("rc").hidden = false; $("rc").onclick = function () { $("ck").hidden = false; };
    var e = guarda(); if (e === "sim") liga(); else if (e !== "nao") $("ck").hidden = false;
    $("ck").querySelectorAll("button").forEach(function (b) { b.onclick = function () { guarda(b.dataset.c); $("ck").hidden = true; if (b.dataset.c === "sim") liga(); else if (window.fbq) location.reload(); }; });
  }
})();
