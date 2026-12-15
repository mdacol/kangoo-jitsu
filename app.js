(function () {
  "use strict";

  const CHAVE_SALVO = "kangoo-jitsu-v1";
  const LETRAS = ["A", "B", "C", "D", "E"];
  const TEMPO_BONUS = { 3: 45, 4: 75, 5: 120 }; // segundos
  const BONUS = { 3: 1, 4: 1, 5: 2 };
  const SORTEIO = { 3: 2, 4: 2, 5: 1 }; // quantas questões de cada valor por rodada

  const AVATARES = [
    { e: "🦘", estrelas: 0 }, { e: "🐨", estrelas: 0 }, { e: "🐼", estrelas: 0 }, { e: "🦊", estrelas: 0 },
    { e: "🐯", estrelas: 2 }, { e: "🦁", estrelas: 3 }, { e: "🐸", estrelas: 4 }, { e: "🐙", estrelas: 5 },
    { e: "🦉", estrelas: 6 }, { e: "🐉", estrelas: 8 }, { e: "🦄", estrelas: 10 }, { e: "🤖", estrelas: 12 }
  ];

  const MEDALHAS = [
    { id: "primeira", nome: "Primeira fase", icone: "🥉", desc: "Ganhou estrela numa fase" },
    { id: "perfeito", nome: "Perfeito", icone: "🥇", desc: "5 acertos sem dica" },
    { id: "relampago", nome: "Relâmpago", icone: "⚡", desc: "Ganhou bônus de rapidez em todas as questões de uma rodada" },
    { id: "chefe", nome: "Caçador de chefes", icone: "👑", desc: "Venceu um chefe" },
    { id: "detetive", nome: "Detetive", icone: "🔍", desc: "3 estrelas no Detetive" },
    { id: "balanca", nome: "Mestre da balança", icone: "⚖️", desc: "3 estrelas na Balança Mágica" },
    { id: "cem", nome: "100 pontos", icone: "💯", desc: "Juntou 100 pontos" }
  ];

  // ---------- estado salvo ----------
  function carregar() {
    try { return JSON.parse(localStorage.getItem(CHAVE_SALVO)) || { jogadores: [], atual: null }; }
    catch (e) { return { jogadores: [], atual: null }; }
  }
  let salvo = carregar();
  function salvar() { localStorage.setItem(CHAVE_SALVO, JSON.stringify(salvo)); }
  function jogador() { return salvo.jogadores.find(j => j.id === salvo.atual) || null; }
  function totalEstrelas(j) { return Object.values(j.fases).reduce((s, f) => s + (f.estrelas || 0), 0); }

  // ---------- utilidades ----------
  const tela = document.getElementById("tela");
  function esc(t) { return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function embaralhar(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; }
    return a;
  }
  function estrelasHtml(n) {
    let s = "";
    for (let i = 0; i < 3; i++) s += i < n ? "★" : '<span class="vazia">★</span>';
    return `<span class="estrelas">${s}</span>`;
  }
  function nivelAtual() { const j = jogador(); return window.KANGOO_NIVEIS[(j && j.nivel) || "E"]; }

  function atualizarTopo() {
    const j = jogador();
    document.getElementById("jogador-atual").innerHTML = j
      ? `${j.avatar} ${esc(j.nome)} · ${j.pontos} pts <button data-acao="trocar">Trocar</button>`
      : "";
  }

  // ---------- telas ----------
  function telaInicio() {
    salvo.atual = null; salvar(); atualizarTopo();
    const perfis = salvo.jogadores.map(j =>
      `<button class="perfil" data-acao="escolher" data-id="${j.id}">
         <span class="avatar">${j.avatar}</span><strong>${esc(j.nome)}</strong>
         <small>${j.pontos} pontos · ${totalEstrelas(j)} ★</small>
       </button>`).join("");
    tela.innerHTML = `
      <h1>Quem vai treinar hoje?</h1>
      <p class="sub">Treino para o Canguru de Matemática, uma chave de resolução por fase.</p>
      <div class="grade">
        ${perfis}
        <button class="perfil" data-acao="novo"><span class="avatar">➕</span><strong>Novo jogador</strong></button>
      </div>
      ${salvo.jogadores.length > 1 ? '<div class="acoes"><button class="botao secundario" data-acao="ranking">🏆 Ranking</button></div>' : ""}`;
  }

  let avatarEscolhido = "🦘";
  function telaNovo() {
    const botoes = AVATARES.filter(a => a.estrelas === 0).map(a =>
      `<button data-acao="avatar-novo" data-e="${a.e}" class="${a.e === avatarEscolhido ? "sel" : ""}">${a.e}</button>`).join("");
    tela.innerHTML = `
      <h1>Novo jogador</h1>
      <div class="cartao">
        <label>Nome<br><input type="text" id="nome" maxlength="20" autocomplete="off"></label>
        <p>Escolha um avatar (outros são liberados com estrelas):</p>
        <div class="escolha-avatar">${botoes}</div>
        <p>Nível: <b>E</b> (5º e 6º anos). Outros níveis chegam em breve.</p>
        <div class="acoes">
          <button class="botao" data-acao="criar">Começar</button>
          <button class="botao secundario" data-acao="inicio">Voltar</button>
        </div>
      </div>`;
    document.getElementById("nome").focus();
  }

  function faseLiberada(fases, i, j) {
    if (fases[i].emBreve) return false;
    if (i === 0) return true;
    const anterior = fases[i - 1];
    return anterior.emBreve || ((j.fases[anterior.id] || {}).estrelas || 0) >= 1;
  }

  function telaMapa() {
    const j = jogador(); atualizarTopo();
    const nivel = nivelAtual();
    const cartoes = nivel.fases.map((f, i) => {
      const prog = j.fases[f.id] || {};
      const livre = faseLiberada(nivel.fases, i, j);
      const status = f.emBreve ? "<small>em breve</small>" : (livre ? estrelasHtml(prog.estrelas || 0) : "<small>🔒 ganhe 1 ★ na fase anterior</small>");
      return `<button class="fase ${livre ? "" : "bloqueada"}" ${livre ? `data-acao="licao" data-fase="${f.id}"` : "disabled"}>
          <span class="icone">${f.icone}</span><strong>${esc(f.nome)}</strong><small>${esc(f.chave)}</small>${status}
        </button>`;
    }).join("");
    tela.innerHTML = `
      <h1>${esc(nivel.nome)}: escolha uma fase</h1>
      <p class="sub">Cada fase treina uma chave de resolução. Total: ${totalEstrelas(j)} ★</p>
      <div class="grade">${cartoes}</div>
      <div class="acoes">
        <button class="botao secundario" data-acao="medalhas">🏅 Medalhas e avatares</button>
        <button class="botao secundario" data-acao="ranking">🏆 Ranking</button>
      </div>`;
  }

  // Mostra uma lista de passos ilustrados, um de cada vez, dentro do elemento "alvo".
  function stepper(alvo, passos, aoTerminar, rotuloFim) {
    let i = 0;
    const desenhar = () => {
      const p = passos[i];
      const ultimo = i === passos.length - 1;
      alvo.innerHTML = `
        <div class="passo">
          <div class="passo-num">Passo ${i + 1} de ${passos.length}</div>
          <div class="kangu-fala"><span class="kangu">🦘</span><div class="balao">${esc(p.texto)}</div></div>
          <div class="cena-box">${window.KangooCenas.desenhar(p.cena)}</div>
          <div class="acoes">
            ${i > 0 ? '<button class="botao secundario" data-passo="voltar">◀ Voltar</button>' : ""}
            ${ultimo ? (aoTerminar ? `<button class="botao" data-passo="fim">${rotuloFim}</button>` : "") : '<button class="botao" data-passo="proximo">Próximo passo ▶</button>'}
          </div>
        </div>`;
      alvo.querySelectorAll("[data-passo]").forEach(b => b.addEventListener("click", ev => {
        ev.stopPropagation();
        const a = b.dataset.passo;
        if (a === "proximo") { i++; desenhar(); }
        else if (a === "voltar") { i--; desenhar(); }
        else if (a === "fim" && aoTerminar) aoTerminar();
      }));
    };
    desenhar();
  }

  function telaLicao(faseId) {
    const f = nivelAtual().fases.find(x => x.id === faseId);
    tela.innerHTML = `
      <div class="cartao licao">
        <h1>${f.icone} ${esc(f.nome)}</h1>
        <p class="sub">Chave: ${esc(f.chave)}</p>
        <div class="truque">💡 ${esc(f.truque)}</div>
        <div id="licao-passos"></div>
        <div class="acoes"><button class="botao secundario" data-acao="mapa">Voltar ao mapa</button></div>
      </div>`;
    stepper(document.getElementById("licao-passos"), f.licao, () => iniciarRodada(f.id), "Vamos jogar! 🚀");
  }

  // ---------- rodada ----------
  let rodada = null;
  let relogio = null;

  function prepararQuestao(q) {
    // Alternativas numéricas ficam em ordem, como na prova. As outras são sorteadas,
    // mas "Não dá para saber" fica sempre por último.
    const numericas = q.opcoes.every(o => /^\d/.test(o));
    let ordem = [0, 1, 2, 3, 4];
    if (q.embaralhar || !numericas) {
      const fixas = ordem.filter(i => /^Não dá/.test(q.opcoes[i]));
      ordem = embaralhar(ordem.filter(i => !fixas.includes(i))).concat(fixas);
    }
    return { ...q, opcoes: ordem.map(i => q.opcoes[i]), certa: ordem.indexOf(q.certa) };
  }

  function iniciarRodada(faseId) {
    const f = nivelAtual().fases.find(x => x.id === faseId);
    let lista = [];
    [3, 4, 5].forEach(p => { lista = lista.concat(embaralhar(f.questoes.filter(q => q.pts === p)).slice(0, SORTEIO[p])); });
    lista = lista.map(q => prepararQuestao(q));
    lista.push({ ...prepararQuestao(f.chefe), chefe: true });
    rodada = { fase: f, lista, i: 0, pontos: 0, acertos: 0, semDica: 0, rapidas: 0, chefeVencido: false, resultados: [] };
    mostrarQuestao();
  }

  function mostrarQuestao() {
    const q = rodada.lista[rodada.i];
    const total = rodada.lista.length;
    rodada.inicio = Date.now();
    rodada.usouDica = false;
    rodada.respondida = false;
    const tag = q.chefe ? '<span class="pontos-tag chefe-tag">👑 CHEFE</span>' : `<span class="pontos-tag">${q.pts} pontos</span>`;
    tela.innerHTML = `
      <div class="barra"><span>${q.chefe ? "Chefe da fase" : `Questão ${rodada.i + 1} de ${total - 1}`}</span><span class="tempo" id="tempo"></span></div>
      <div class="cartao">
        ${tag}
        <p class="enunciado">${esc(q.texto)}</p>
        ${q.cena ? `<div class="cena-box" id="rascunho">${window.KangooCenas.desenhar(q.cena)}</div><p class="dica-rascunho">✏️ Rascunho: toque nos desenhos para riscar ou marcar.</p>` : ""}
        <div class="opcoes">${q.opcoes.map((o, k) => `<button class="opcao" data-acao="responder" data-k="${k}"><b>(${LETRAS[k]})</b>${esc(o)}</button>`).join("")}</div>
        <div id="extra"></div>
        <div class="acoes" id="acoes-questao"><button class="botao secundario" data-acao="dica">🦘 Pedir ajuda ao Kangu (vale metade)</button></div>
      </div>`;
    if (q.cena) window.KangooCenas.ativarRascunho(document.getElementById("rascunho"));
    clearInterval(relogio);
    const limite = TEMPO_BONUS[q.pts];
    const atualizar = () => {
      const passou = Math.floor((Date.now() - rodada.inicio) / 1000);
      const el = document.getElementById("tempo");
      if (!el) return;
      const resta = limite - passou;
      el.textContent = resta > 0 ? `⚡ bônus: ${resta}s` : `⏱ ${passou}s`;
      el.classList.toggle("esgotado", resta <= 0);
    };
    atualizar();
    relogio = setInterval(atualizar, 500);
  }

  function mostrarDica() {
    if (rodada.respondida || rodada.usouDica) return;
    rodada.usouDica = true;
    const q = rodada.lista[rodada.i];
    document.getElementById("extra").innerHTML = `<div class="kangu-fala"><span class="kangu">🦘</span><div class="balao">Pense assim: ${esc(q.dica)}</div></div>`;
    const b = document.querySelector('[data-acao="dica"]');
    if (b) b.disabled = true;
  }

  function responder(k) {
    if (rodada.respondida) return;
    rodada.respondida = true;
    clearInterval(relogio);
    const q = rodada.lista[rodada.i];
    const segundos = (Date.now() - rodada.inicio) / 1000;
    const certo = k === q.certa;
    let ganho = 0, rapido = false;
    if (certo) {
      ganho = q.pts;
      if (rodada.usouDica) ganho = Math.floor(q.pts / 2);
      else if (segundos <= TEMPO_BONUS[q.pts]) { ganho += BONUS[q.pts]; rapido = true; }
    }
    rodada.pontos += ganho;
    if (q.chefe) rodada.chefeVencido = certo;
    else {
      if (certo) rodada.acertos++;
      if (certo && !rodada.usouDica) rodada.semDica++;
      if (rapido) rodada.rapidas++;
    }
    rodada.resultados.push({ certo, ganho });

    document.querySelectorAll(".opcao").forEach((b, idx) => {
      b.disabled = true;
      if (idx === q.certa) b.classList.add("certa");
      else if (idx === k) b.classList.add("errada");
    });
    const titulo = certo ? `✅ Certo! +${ganho} pontos${rapido ? " (com bônus ⚡)" : ""}` : `❌ Não foi dessa vez. A resposta é (${LETRAS[q.certa]}).`;
    if (certo) festejar();
    const ultima = rodada.i === rodada.lista.length - 1;
    const rotulo = ultima ? "Ver resultado" : (rodada.lista[rodada.i + 1].chefe ? "Enfrentar o chefe 👑" : "Próxima questão");
    document.getElementById("extra").innerHTML = `<div class="solucao ${certo ? "ok" : "nao"}"><b>${titulo}</b></div>
      <h3 class="como-pensar">🧠 Como pensar</h3><div id="passos-solucao"></div>`;
    document.getElementById("acoes-questao").innerHTML = `<button class="botao secundario" data-acao="proxima">Pular para a ${ultima ? "pontuação" : "próxima"}</button>`;
    stepper(document.getElementById("passos-solucao"), q.passos || [{ texto: q.solucao || "" }], proxima, rotulo + " ▶");
    document.querySelector(".como-pensar").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function festejar() {
    const el = document.createElement("div");
    el.className = "festa";
    el.innerHTML = ["🦘", "⭐", "🎉", "✨", "⭐", "🎊"].map((e, i) => `<span style="left:${10 + i * 15}%;animation-delay:${i * 0.07}s">${e}</span>`).join("");
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1400);
  }

  function proxima() {
    if (rodada.i < rodada.lista.length - 1) { rodada.i++; mostrarQuestao(); }
    else finalizar();
  }

  function finalizar() {
    const j = jogador();
    const r = rodada;
    let estrelas = 0;
    if (r.acertos >= 3) estrelas = 1;
    if (r.acertos >= 4) estrelas = 2;
    if (r.semDica === 5) estrelas = 3;
    const prog = j.fases[r.fase.id] || { estrelas: 0, melhor: 0 };
    prog.estrelas = Math.max(prog.estrelas, estrelas);
    prog.melhor = Math.max(prog.melhor, r.pontos);
    j.fases[r.fase.id] = prog;
    j.pontos += r.pontos;

    const novas = [];
    const ganhar = id => { if (!j.medalhas.includes(id)) { j.medalhas.push(id); novas.push(id); } };
    if (estrelas >= 1) ganhar("primeira");
    if (r.semDica === 5) ganhar("perfeito");
    if (r.rapidas === 5) ganhar("relampago");
    if (r.chefeVencido) ganhar("chefe");
    if (r.fase.id === "logica" && estrelas === 3) ganhar("detetive");
    if (r.fase.id === "equacoes" && estrelas === 3) ganhar("balanca");
    if (j.pontos >= 100) ganhar("cem");
    salvar(); atualizarTopo();

    const medalhasHtml = novas.map(id => { const m = MEDALHAS.find(x => x.id === id); return `<span class="medalha nova">${m.icone} ${esc(m.nome)}</span>`; }).join("");
    tela.innerHTML = `
      <div class="cartao" style="text-align:center">
        <h1>${r.fase.icone} Fim da rodada!</h1>
        <div class="placar-grande">+${r.pontos} pontos</div>
        <p>${estrelasHtml(estrelas)}</p>
        <p>Acertos: ${r.acertos} de 5 · Chefe: ${r.chefeVencido ? "vencido 👑" : "não venceu ainda"}</p>
        ${novas.length ? `<h3>Medalhas novas!</h3><div class="medalhas" style="justify-content:center">${medalhasHtml}</div>` : ""}
        <div class="acoes" style="justify-content:center">
          <button class="botao" data-acao="jogar" data-fase="${r.fase.id}">Jogar de novo</button>
          <button class="botao secundario" data-acao="mapa">Mapa</button>
        </div>
      </div>`;
  }

  function telaMedalhas() {
    const j = jogador();
    const est = totalEstrelas(j);
    const med = MEDALHAS.map(m => `<span class="medalha ${j.medalhas.includes(m.id) ? "" : "apagada"}" title="${esc(m.desc)}">${m.icone} ${esc(m.nome)}</span>`).join("");
    const av = AVATARES.map(a => `<button data-acao="avatar" data-e="${a.e}" class="${a.e === j.avatar ? "sel" : ""}" ${est >= a.estrelas ? "" : "disabled"} title="${a.estrelas} ★">${a.e}</button>`).join("");
    tela.innerHTML = `
      <h1>Medalhas e avatares</h1>
      <div class="cartao"><h3>Medalhas</h3><div class="medalhas">${med}</div></div>
      <div class="cartao"><h3>Avatares</h3><p class="sub">Você tem ${est} ★. Cada avatar é liberado com estrelas.</p><div class="escolha-avatar">${av}</div></div>
      <div class="acoes"><button class="botao secundario" data-acao="mapa">Voltar</button></div>`;
  }

  function telaRanking() {
    const lista = salvo.jogadores.slice().sort((a, b) => b.pontos - a.pontos);
    const linhas = lista.map((j, i) => `<tr><td>${["🥇", "🥈", "🥉"][i] || i + 1}</td><td>${j.avatar} ${esc(j.nome)}</td><td>${j.pontos}</td><td>${totalEstrelas(j)} ★</td><td>${j.medalhas.length}</td></tr>`).join("");
    tela.innerHTML = `
      <h1>🏆 Ranking</h1>
      <div class="cartao"><table class="ranking"><tr><th></th><th>Jogador</th><th>Pontos</th><th>Estrelas</th><th>Medalhas</th></tr>${linhas}</table></div>
      <div class="acoes"><button class="botao secundario" data-acao="${jogador() ? "mapa" : "inicio"}">Voltar</button></div>`;
  }

  // ---------- eventos ----------
  document.addEventListener("click", ev => {
    const alvo = ev.target.closest("[data-acao]");
    if (!alvo || alvo.disabled) return;
    const d = alvo.dataset;
    switch (d.acao) {
      case "inicio": case "trocar": clearInterval(relogio); telaInicio(); break;
      case "novo": avatarEscolhido = "🦘"; telaNovo(); break;
      case "avatar-novo":
        avatarEscolhido = d.e;
        document.querySelectorAll('[data-acao="avatar-novo"]').forEach(b => b.classList.toggle("sel", b.dataset.e === d.e));
        break;
      case "criar": {
        const nome = document.getElementById("nome").value.trim();
        if (!nome) { document.getElementById("nome").focus(); return; }
        const j = { id: String(Date.now()), nome, nivel: "E", avatar: avatarEscolhido, pontos: 0, fases: {}, medalhas: [] };
        salvo.jogadores.push(j); salvo.atual = j.id; salvar(); telaMapa(); break;
      }
      case "escolher": salvo.atual = d.id; salvar(); telaMapa(); break;
      case "mapa": clearInterval(relogio); telaMapa(); break;
      case "licao": telaLicao(d.fase); break;
      case "jogar": iniciarRodada(d.fase); break;
      case "dica": mostrarDica(); break;
      case "responder": responder(Number(d.k)); break;
      case "proxima": proxima(); break;
      case "medalhas": telaMedalhas(); break;
      case "avatar": jogador().avatar = d.e; salvar(); atualizarTopo(); telaMedalhas(); break;
      case "ranking": telaRanking(); break;
    }
  });

  document.addEventListener("keydown", ev => {
    if (ev.key === "Enter" && document.getElementById("nome")) document.querySelector('[data-acao="criar"]').click();
  });

  if (jogador()) telaMapa(); else telaInicio();
})();
