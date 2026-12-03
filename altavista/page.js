// Página white label: marca vem de window.BRAND; textos vêm de window.I18N (i18n/pt.js | en.js | es.js). Sem nome de cliente nem texto fixo aqui.
(async function () {
  const B = window.BRAND, I = window.I18N, C = B.colors, st = document.documentElement.style;
  const set = (k, v) => v != null && v !== "" && st.setProperty(k, v);
  document.documentElement.lang = I.htmlLang || I.lang;
  set("--bg", C.bg); set("--bg2", C.bg2); set("--bg3", C.bg3 || C.bg2); set("--ink", C.ink); set("--accent", C.accent);
  set("--display", B.fonts.display); set("--body", B.fonts.body);
  // medidas do site do cliente (BRAND.type, geradas por tools/extrair_marca.py) viram variáveis CSS
  const T = B.type || {}, px = (n) => (n == null ? null : n + "px"), em = (n) => (n == null ? null : n + "em");
  const fonte = (p, o) => { if (!o) return; set(`--${p}-size`, px(o.size)); set(`--${p}-lh`, o.lh); set(`--${p}-ls`, em(o.ls)); set(`--${p}-w`, o.w); set(`--${p}-color`, o.cor); set(`--${p}-size-m`, px(o.m)); };
  fonte("h1", T.h1); fonte("h2", T.h2); fonte("lead", T.lead); fonte("ct", T.cardTitulo); fonte("cd", T.cardDesc); fonte("lb", T.rotulo);
  if (T.link) { set("--nav-size", px(T.link.size)); set("--nav-w", T.link.w); set("--nav-color", T.link.cor); }
  if (T.ativo) { set("--act-bg", T.ativo.bg); set("--act-color", T.ativo.cor); set("--act-border", T.ativo.borda); set("--act-radius", px(T.ativo.raio)); set("--act-padv", px(T.ativo.padV)); set("--act-padh", px(T.ativo.padH)); }
  if (T.cta) { set("--cta-bg", T.cta.bg); set("--cta-color", T.cta.cor); set("--cta-radius", px(T.cta.raio)); set("--cta-padv", px(T.cta.padV)); set("--cta-padh", px(T.cta.padH)); }
  if (T.card) { set("--card-bg", T.card.bg); set("--card-border", T.card.borda); set("--card-radius", px(T.card.raio)); set("--card-padv", px(T.card.padV)); set("--card-padh", px(T.card.padH)); set("--card-gap", px(T.card.gap)); }
  if (T.nav) { set("--hbar-bg", T.nav.bg); set("--hbar-border", T.nav.borda); set("--hbar-radius", px(T.nav.raio)); set("--hbar-h", px(T.nav.alt)); set("--hbar-top", px(T.nav.topo)); set("--hbar-side", px(T.nav.esq)); set("--hbar-gap", px(T.nav.gapLogo));
    const bl = /blur\(([\d.]+)px\)/.exec(T.nav.blur || ""); bl && set("--hbar-blur", bl[1] + "px"); /^\d/.test(T.nav.maxw || "") && set("--hbar-maxw", T.nav.maxw); }
  set("--sec-pad", px(T.secPad)); set("--container", /^\d/.test(T.container || "") ? T.container : null); set("--logo-h", px(T.logoAltura));
  // fontes do cliente: arquivos locais (BRAND.fontFiles). Sem arquivo, cai no fallback da pilha.
  if (B.fontFiles) {
    const fmtF = { ttf: "truetype", otf: "opentype", woff: "woff", woff2: "woff2" };
    const css = B.fontFiles.map((f) => `@font-face{font-family:"${f.family}";font-weight:${f.weight};font-style:${f.style || "normal"};font-display:swap;` +
      (f.range ? `unicode-range:${f.range};` : "") + `src:url("${B.fontDir}${f.file}") format("${fmtF[f.file.split(".").pop().toLowerCase()] || "truetype"}")}`).join("");
    document.head.insertAdjacentHTML("beforeend", `<style id="brand-fonts">${css}</style>`);
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- textos: idioma + marcadores ({nome}, {advisor}, {Advisor}, {cur}) ----------
  const cur = B.currency || I.currency, locale = B.locale || I.locale;
  const advRaw = (B.advisorLabel || I.content.advisorLabel).replace(/\{nome\}/g, B.name);
  const fill = (s) => s.replace(/\{nome\}/g, B.name).replace(/\{Advisor\}/g, advRaw.charAt(0).toUpperCase() + advRaw.slice(1)).replace(/\{advisor\}/g, advRaw).replace(/\{cur\}/g, cur);
  const deep = (o) => (typeof o === "string" ? fill(o) : Array.isArray(o) ? o.map(deep) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, deep(v)])) : o);
  const L = deep(I.ui), K = deep(Object.assign({}, I.content, ["products", "gestao", "nota", "hero"].reduce((a, k) => (B[k] ? Object.assign(a, { [k]: B[k] }) : a), {})));
  K.advisor = advRaw;
  document.title = L.activeItem + " | " + (B.fullName || B.name);

  // apresentação ao lado (caixa do "i"): só existe se houver a versão no idioma da página
  const deckPath = I.lang === "pt" ? "apresentacao/index.html" : `apresentacao/${I.lang}/index.html`;
  const temDeck = await fetch(deckPath, { method: "HEAD" }).then((r) => r.ok).catch(() => false);

  document.getElementById("hdr").innerHTML =
    (B.logo ? `<img class="logo" src="${B.logo}" alt="${esc(B.fullName || B.name)}">` : `<span class="wordmark">${esc(B.name)}</span>`) +
    `<nav aria-label="${esc(L.nav)}">${(() => {
      const act = `<a class="on" href="#main" aria-current="page"><span class="full">${esc(L.activeItem)}</span><span class="short">${esc(L.activeShort || L.activeItem)}</span></a>`;
      const i = B.menu.indexOf(B.activeAfter), links = B.menu.map((m) => `<a href="#">${esc(m)}</a>`);
      i >= 0 ? links.splice(i + 1, 0, act) : links.push(act);   // item ativo entra depois de "activeAfter"
      return links.join("");
    })()}</nav>` + (B.cta ? `<a class="cta" href="#">${esc(B.cta)}</a>` : "");

  const meter = (n) => `<div class="meter" aria-hidden="true">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= n ? "f" : ""}"></i>`).join("")}</div>`;
  // botão "i": abre a apresentação (trilha) que explica o tema; dentro dela há sempre o botão de voltar ao site
  const info = (k, label, cls = "") => (!temDeck ? "" : `<button type="button" class="info ${cls}" data-i="${k}" aria-label="${esc(label)}" title="${esc(label)}">i</button>`);
  const cards = K.products.map((p) => `
    <article class="card">
      <span class="tagp">${esc(p.profile)}</span>
      <div class="trow"><h3>${esc(p.name)}</h3>${info("gestao", L.info.gestaoCard)}</div>
      <p>${esc(p.invests)}</p>
      <div class="kv"><small>${esc(L.card.goal)}</small><strong>${esc(p.goal)}</strong></div>
      <div class="kv"><small>${esc(L.card.vol)} ${info("volatilidade", L.info.vol, "sm")}</small>${meter(p.vol)}<strong>${esc(p.volLabel)}</strong><span class="risk-number"><span>${esc(L.card.risk)}:</span> <b class="risk-value risk-${esc(p.risk)}">${esc(p.risk)}</b></span>${p.volNote ? `<p class="vnote">${esc(p.volNote)}</p>` : ""}</div>
      <button class="btn" data-pick="${p.id}">${esc(L.card.pick)}</button>
    </article>`).join("");
  // seções de conteúdo (gestão e nota), do arquivo de idioma; só aparecem se existirem
  const bloco = (id, o, chave, rotulo) => !o ? "" : `
  <section id="${id}"><div class="wrap reveal">
    <p class="eyebrow">${esc(o.eyebrow)}</p><div class="hrow"><h2>${esc(o.title)}</h2>${info(chave, rotulo)}</div><p class="sub">${esc(o.sub)}</p>
    <div class="cards">${o.cards.map((c) => `<article class="card"><h3>${esc(c.t)}</h3><p>${esc(c.p)}</p></article>`).join("")}</div>
    ${o.rodape ? `<p class="foot">${esc(o.rodape)}</p>` : ""}
  </div></section>`;

  // QR do Risk Number: basta colocar o arquivo brands/<cliente>/qr.png (ou qr.jpg/qr.svg). Sem arquivo, mostra o espaço reservado.
  const rn = B.riskNumber || {}, slugBrand = (B.logo || "").split("/")[1] || (B.fontDir || "").split("/")[1] || "", qrCand = rn.qrImage ? [rn.qrImage] : ["png", "jpg", "jpeg", "svg"].map((e) => `brands/${slugBrand}/qr.${e}`);
  const qr = `<div class="qr" id="qrbox" role="img" aria-label="${esc(L.risk.qrAria)}">${L.risk.qrPlaceholder}</div>`;
  const opts = K.products.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join("");
  const A = L.agir, tabNames = A.tabs;

  document.getElementById("main").innerHTML = `
  <section class="hero"><div class="wrap reveal">
    <p class="eyebrow">${esc(L.activeItem)}</p>
    <h1>${esc(K.hero.title)}</h1>
    <p class="lead">${esc(K.hero.lead)}</p>
    <p style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap">
      <a class="btn" href="#perfil">${esc(L.heroBtn1)}</a><a class="btn ghost" href="#estrategias">${esc(L.heroBtn2)}</a></p>
  </div></section>

  <section id="estrategias"><div class="wrap reveal">
    <p class="eyebrow">${esc(L.estr.eyebrow)}</p>
    <div class="hrow"><h2>${esc(L.estr.title)}</h2>${info("perfis", L.info.perfis)}</div>
    <p class="sub">${esc(L.estr.sub)}</p>
    <div class="cards">${cards}</div>
  </div></section>
  <section id="perfil"><div class="wrap reveal">
    <div class="risk">
      <div><p class="eyebrow">${esc(L.risk.eyebrow)}</p>
        <h2>${esc(L.risk.title)}</h2>
        <p class="sub" style="margin:0 0 20px">${esc(L.risk.sub)}</p>
        <ol class="mini"><li>${L.risk.l1}</li><li>${L.risk.l2}</li><li>${L.risk.l3}</li></ol>
        <p class="consent">${esc(L.risk.consent)}</p>
      </div>
      ${qr}
    </div>
  </div></section>

  <section id="metas"><div class="wrap reveal">
    <p class="eyebrow">${esc((L.metas || {}).eyebrow || "Sua meta financeira")}</p>
    <h2>${esc((L.metas || {}).title || "Defina o investimento, o prazo e o resultado esperado.")}</h2>
    <p class="sub">${esc((L.metas || {}).sub || "Com seu Risk Number em mãos, simule a meta para calibrar a combinação de portfólios.")}</p>
    <div class="goal-panel">
      <label>${esc((L.metas || {}).initial || "Quanto você vai investir?")}<input id="goal-initial" type="number" min="0" step="1000" value="100000" inputmode="decimal"></label>
      <div class="goal-field"><span class="goal-label">${esc((L.metas || {}).horizon || "Horizonte")}</span><div class="goal-horizons" role="group" aria-label="Horizonte de investimento"><button type="button" class="horizon-btn" data-horizon="3">3 anos</button><button type="button" class="horizon-btn active" data-horizon="5">5 anos</button><button type="button" class="horizon-btn" data-horizon="10">10 anos</button></div></div>
      <label>${esc((L.metas || {}).target || "Resultado esperado ao final")}<input id="goal-target" type="number" min="0" step="1000" value="150000" inputmode="decimal"></label>
      <div class="goal-result"><small>${esc((L.metas || {}).returnLabel || "Taxa interna de retorno anualizada")}</small><strong id="goal-return">—</strong><span>${esc((L.metas || {}).returnNote || "Referência matemática para calibrar os portfólios; não é promessa de rentabilidade.")}</span></div>
    </div>
  </div></section>

  <section id="agir"><div class="wrap reveal">
    <p class="eyebrow">${esc(A.eyebrow)}</p>
    <h2>${esc(A.title)}</h2>
    <div class="tabs" role="tablist" aria-label="${esc(A.tabsAria)}">
      ${["escolher", "alocar", "comprar", "indicar", "rebalancear"].map((k, i) => `<button role="tab" id="t-${k}" aria-controls="p-${k}" aria-selected="${i === 0}" data-tab="${k}">${esc(tabNames[k])}</button>`).join("")}
    </div>

    <form class="panel" id="p-escolher" role="tabpanel" aria-labelledby="t-escolher">
      <label>${esc(A.escolher.qual)}<select id="f-prod">${opts}</select></label>
      <label>${esc(A.escolher.perfil)}<input id="f-perfil" readonly></label>
      <label class="full">${esc(A.escolher.email)}
        <input type="email" placeholder="${esc(A.escolher.emailPh)}" autocomplete="email"></label>
      <button class="btn full" type="submit">${esc(A.escolher.btn)}</button>
    </form>

    <form class="panel" id="p-alocar" role="tabpanel" aria-labelledby="t-alocar" hidden>
      <label>${esc(A.alocar.rn)}<input id="a-rn" type="number" min="1" max="99" inputmode="numeric" placeholder="${esc(A.alocar.rnPh)}"></label>
      <label>${esc(A.alocar.pat)}<input id="a-pat" type="number" min="0" step="1000" value="1000000" inputmode="numeric"></label>
      <label>${esc(A.alocar.pct)} <span class="out" id="a-pct-out">20%</span>
        <input id="a-pct" type="range" min="0" max="60" step="5" value="20" aria-label="${esc(A.alocar.pctAria)}"></label>
      <div class="full">${esc(A.alocar.val)} <span class="out" id="a-val"></span></div>
      <button class="btn full" type="submit">${esc(A.alocar.btn)}</button>
    </form>

    <form class="panel" id="p-comprar" role="tabpanel" aria-labelledby="t-comprar" hidden>
      <label>${esc(A.comprar.estr)}<select>${opts}</select></label>
      <label>${esc(A.comprar.valor)}<input type="number" min="0" step="1000" inputmode="numeric" placeholder="${esc(A.comprar.valorPh)}"></label>
      <label class="full">${esc(A.comprar.nome)}<input type="text" autocomplete="name"></label>
      <button class="btn full" type="submit">${esc(A.comprar.btn)}</button>
    </form>

    <form class="panel" id="p-indicar" role="tabpanel" aria-labelledby="t-indicar" hidden>
      <label>${esc(A.indicar.nome)}<input type="text"></label>
      <label>${esc(A.indicar.contato)}<input type="text"></label>
      <button class="btn full" type="submit">${esc(A.indicar.btn)}</button>
    </form>

    <form class="panel" id="p-rebalancear" role="tabpanel" aria-labelledby="t-rebalancear" hidden>
      <label>${esc(A.rebal.estr)}<select>${opts}</select></label>
      <label>${esc(A.rebal.peso)} <span class="out" id="r-out">30%</span>
        <input id="r-pct" type="range" min="0" max="100" step="5" value="30" aria-label="${esc(A.rebal.pesoAria)}"></label>
      <button class="btn full" type="submit">${esc(A.rebal.btn)}</button>
    </form>
    <p class="demo">${esc(A.demo)}</p>
  </div></section>

  <section id="advisor"><div class="wrap reveal advisor">
    <p class="eyebrow">${esc(L.advisor.eyebrow)}</p>
    <h2>${esc(L.advisor.title)}</h2>
    <p class="sub">${esc(L.advisor.sub)}</p>
    <button class="btn" id="go-adv">${esc(L.advisor.btn)}</button>
  </div></section>

  ${temDeck ? `<section id="por-tras"><div class="wrap reveal advisor">
    <p class="eyebrow">${esc(L.porTras.eyebrow)}</p>
    <h2>${esc(L.porTras.title)}</h2>
    <p class="sub">${L.porTras.sub}</p>
    <button type="button" class="btn" data-i="visao">${esc(L.porTras.btn)}</button>
  </div></section>` : ""}

  <footer class="legal"><div class="wrap">${esc(L.legal)}</div></footer>`;

  // tenta carregar o QR; se existir, troca o espaço reservado (e vira link, se houver rn.url)
  (function tentaQr(i) {
    if (i >= qrCand.length) return;
    const im = new Image(); im.onload = () => { const box = document.getElementById("qrbox"); if (!box) return;
      box.removeAttribute("role"); box.removeAttribute("aria-label"); box.innerHTML = ""; im.alt = L.risk.qrAlt;
      if (rn.url) { const a = document.createElement("a"); a.href = rn.url; a.target = "_blank"; a.rel = "noopener"; a.appendChild(im); box.appendChild(a); } else box.appendChild(im);
      box.style.border = "0"; box.style.padding = "0"; };
    im.onerror = () => tentaQr(i + 1); im.src = qrCand[i];
  })(0);
  // itens do menu do site do cliente são só visuais nesta demonstração: não pulam para o topo
  document.querySelectorAll('header a[href="#"]').forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));
  // interações
  const $ = (s) => document.querySelector(s), toast = $("#toast");
  const say = (m) => { toast.textContent = m; toast.hidden = false; clearTimeout(say.t); say.t = setTimeout(() => (toast.hidden = true), 3500); };
  const tabs = [...document.querySelectorAll("[data-tab]")];
  const show = (k) => { tabs.forEach((b) => b.setAttribute("aria-selected", b.dataset.tab === k)); document.querySelectorAll("form.panel").forEach((f) => (f.hidden = f.id !== "p-" + k)); };
  tabs.forEach((b, i) => { b.onclick = () => show(b.dataset.tab);
    b.onkeydown = (e) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); show(n.dataset.tab); } }; });
  const prod = $("#f-prod"), perfil = $("#f-perfil");
  const sync = () => (perfil.value = K.products.find((p) => p.id === prod.value).profile); prod.onchange = sync; sync();
  document.querySelectorAll("[data-pick]").forEach((b) => (b.onclick = () => { prod.value = b.dataset.pick; sync(); show("escolher"); $("#agir").scrollIntoView({ behavior: "smooth" }); }));
  const fmt = (n) => cur + (cur.length > 1 ? " " : "") + Math.round(n).toLocaleString(locale);
  const calc = () => { $("#a-pct-out").textContent = $("#a-pct").value + "%"; $("#a-val").textContent = fmt(($("#a-pat").value || 0) * $("#a-pct").value / 100); };
  $("#a-pat").oninput = calc; $("#a-pct").oninput = calc; calc();
  $("#r-pct").oninput = () => ($("#r-out").textContent = $("#r-pct").value + "%");
  const goalInitial = $("#goal-initial"), goalTarget = $("#goal-target"), goalReturn = $("#goal-return"), horizonBtns = [...document.querySelectorAll("[data-horizon]")];
  let goalHorizon = 5;
  const calcGoal = () => { const initial = Number(goalInitial.value), target = Number(goalTarget.value); const annual = initial > 0 && target >= 0 ? Math.pow(target / initial, 1 / goalHorizon) - 1 : NaN; goalReturn.textContent = Number.isFinite(annual) ? (annual * 100).toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "% a.a." : "—"; };
  horizonBtns.forEach((b) => (b.onclick = () => { goalHorizon = Number(b.dataset.horizon); horizonBtns.forEach((x) => x.classList.toggle("active", x === b)); calcGoal(); }));
  goalInitial.oninput = calcGoal; goalTarget.oninput = calcGoal; calcGoal();
  document.querySelectorAll("form.panel").forEach((f) => (f.onsubmit = (e) => { e.preventDefault(); say(A.toast); }));
  $("#go-adv").onclick = () => { show("comprar"); $("#agir").scrollIntoView({ behavior: "smooth" }); };
  // caixa da apresentação: o "i" abre a apresentação por cima do site (o site fica como estava: rolagem e formulários); ela avisa quando é para voltar
  if (temDeck) (() => {
    const ovl = document.createElement("div"); ovl.id = "ovl"; ovl.hidden = true; ovl.setAttribute("role", "dialog"); ovl.setAttribute("aria-modal", "true"); ovl.setAttribute("aria-label", L.overlayAria);
    document.body.appendChild(ovl);
    let gatilho = null, fr = null;
    const carregaDeck = (k) => {
      ovl.innerHTML = ""; fr = document.createElement("iframe"); fr.title = L.frameTitle;
      fr.src = `${deckPath}?t=${encodeURIComponent(k)}&voltar=${encodeURIComponent(B.name)}&lang=${encodeURIComponent(I.lang)}`;
      fr.addEventListener("load", () => { try { fr.contentWindow.focus(); } catch (e) {} });
      ovl.appendChild(fr);
    };
    const abre = (k, el) => {
      gatilho = el; ovl.hidden = false; document.documentElement.classList.add("ovl-on");
      if (k !== "visao") { carregaDeck(k); return; }
      ovl.innerHTML = `<div class="presentation-intro" role="document"><button type="button" class="presentation-close" aria-label="Fechar">×</button><div class="presentation-kicker">Antes do roteiro técnico</div><h2><span>De uma vez só,</span><span>a empresa passa a ter uma</span><span>solução completa no exterior.</span></h2><p class="presentation-lead">A Alta Vista passa a ter um produto próprio, uma arquitetura patrimonial e uma operação de gestão que pode trabalhar junto com o time de asset allocation.</p><div class="presentation-benefits"><div><b>Produto próprio</b><span>Nota estruturada com o nome da empresa, listada no exterior.</span></div><div><b>Proteção patrimonial</b><span>Emissão, custódia, execução, gestão e acompanhamento separados.</span></div><div><b>Diferimento e sucessão</b><span>Instrumento mais simples de organizar e transferir.</span></div><div><b>Liquidez e preço</b><span>Listagem, liquidez operacional e preço diário na Bloomberg.</span></div><div><b>Gestão compartilhada</b><span>A Harpian trabalha com a equipe atual, construindo estratégias a quatro mãos.</span></div><div><b>Estratégias e modelos</b><span>Modelos próprios, metodologia registrada e decisão rastreável.</span></div><div><b>Relatórios</b><span>Relatórios do portfólio adaptáveis à marca do escritório.</span></div><div><b>Acompanhamento</b><span>Terminal, metodologia, posições, decisões e riscos visíveis.</span></div></div><div class="presentation-result"><strong>O resultado</strong><span>um produto exclusivo, uma arquitetura patrimonial e uma camada completa de gestão e transparência.</span></div><p class="presentation-disclaimer">Tese comercial sujeita à validação jurídica, tributária, regulatória e de compliance em cada jurisdição. Não é promessa de resultado, liquidez ou tratamento fiscal.</p><button type="button" class="btn presentation-continue">Ver as cinco camadas <span aria-hidden="true">→</span></button></div>`;
      ovl.querySelector(".presentation-close").onclick = fecha;
      ovl.querySelector(".presentation-continue").onclick = () => carregaDeck("visao");
    };
    const fecha = () => { if (ovl.hidden) return; ovl.hidden = true; ovl.innerHTML = ""; fr = null; document.documentElement.classList.remove("ovl-on"); gatilho && gatilho.focus({ preventScroll: true }); };
    document.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) abre(b.dataset.i, b); });
    addEventListener("message", (e) => { if (e.origin === location.origin && fr && e.source === fr.contentWindow && e.data && e.data.tipo === "voltar-hotsite") fecha(); });
    addEventListener("keydown", (e) => { if (e.key === "Escape") fecha(); });
  })();
  // contraste por cartão: o mesmo cartão aparece em seções claras e escuras. Para cada um, usa o fundo real da seção onde está;
  // se o texto medido no site não chegar a 4,5:1, troca pela cor de texto ou de fundo do site (a que contrastar mais). O acento só é usado se chegar a 3:1.
  (() => {
    const rgb = (c) => { const m = /rgba?\(([^)]+)\)/.exec(c || ""); if (m) { const p = m[1].split(",").map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] == null ? 1 : p[3] }; }
      const h = /^#?([0-9a-f]{6})$/i.exec(c || ""); if (h) { const n = parseInt(h[1], 16); return { r: n >> 16, g: (n >> 8) & 255, b: n & 255, a: 1 }; } return null; };
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    const lum = (c) => 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
    const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const mix = (fg, b) => ({ r: fg.r * fg.a + b.r * (1 - fg.a), g: fg.g * fg.a + b.g * (1 - fg.a), b: fg.b * fg.a + b.b * (1 - fg.a), a: 1 });
    const pagina = rgb(C.bg), ink = rgb(C.ink), ac = rgb(C.accent), cardBg = rgb((T.card || {}).bg);
    if (!pagina || !ink) return;
    // seções de fundo alternado: se o texto do site não contrasta com o fundo da seção, usa a outra cor do site (texto <-> fundo)
    document.querySelectorAll("section").forEach((s) => {
      const sb = rgb(getComputedStyle(s).backgroundColor), base = sb && sb.a > 0 ? mix(sb, pagina) : pagina;
      const melhor = cr(ink, base) >= cr(pagina, base) ? C.ink : C.bg;
      if (cr(ink, base) < 4.5) { s.style.setProperty("--ink", melhor); s.style.color = melhor; }
      const lb = rgb((T.rotulo || {}).cor || C.accent);
      if (lb && cr(mix(lb, base), base) < 3) s.style.setProperty("--lb-color", ac && cr(ac, base) >= 3 ? C.accent : melhor);
    });
    document.querySelectorAll(".card, .risk, form.panel").forEach((el) => {
      const sec = el.closest("section"), sb = rgb(sec && getComputedStyle(sec).backgroundColor), base = sb && sb.a > 0 ? mix(sb, pagina) : pagina;
      const surf = cardBg ? mix(cardBg, base) : base;
      const trocar = (cor) => { const c = rgb(cor); if (c && cr(mix(c, surf), surf) >= 4.5) return null; return cr(ink, surf) >= cr(pagina, surf) ? C.ink : C.bg; };
      const ct = trocar((T.cardTitulo || {}).cor || "#fff"), cd = trocar((T.cardDesc || {}).cor || C.ink);
      ct && el.style.setProperty("--ct-color", ct); cd && el.style.setProperty("--cd-color", cd);
      const tf = rgb(ct || (T.cardTitulo || {}).cor || "#fff") || ink;
      if (ac && cr(ac, surf) < 3) el.style.setProperty("--emph", `rgb(${tf.r}, ${tf.g}, ${tf.b})`);
    });
  })();
  // o item novo no menu pode estourar a largura do cabeçalho: aperta o espaçamento só o necessário (padding dos links, depois o vão do logo)
  const encaixa = () => {
    const h = document.querySelector("header.site"), nav = h.querySelector("nav"), cta = h.querySelector(".cta"), rs = document.documentElement.style;
    rs.removeProperty("--nav-px"); const gap0 = getComputedStyle(document.documentElement).getPropertyValue("--hbar-gap");
    const sobra = () => { const hr = h.getBoundingClientRect(), ult = (cta || nav.lastElementChild).getBoundingClientRect(); return ult.right - (hr.right - 19); };
    if (getComputedStyle(nav.querySelector("a:not(.on)") || nav).display === "none") return;      // celular: links escondidos
    for (let px = 12; sobra() > 0.5 && px > 5; px--) rs.setProperty("--nav-px", px - 1 + "px");
    for (let g = parseFloat(gap0) || 60; sobra() > 0.5 && g > 24; g -= 4) rs.setProperty("--hbar-gap", g + "px");
  };
  document.fonts.ready.then(encaixa); addEventListener("resize", encaixa);
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));
})();
