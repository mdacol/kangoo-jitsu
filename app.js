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

  // Estilos de aprendizado, definidos pelo teste de nível.
  const ESTILOS = {
    iniciante: { icone: "🌱", titulo: "Iniciante", guiada: true, tempo: 1.5, dicaGratis: true, desenhoAberto: true, solucaoAberta: true, licaoCompleta: true,
      desc: "Lição completa com desenhos, ajuda do Kangu sem perder pontos e solução passo a passo sempre aberta. Mais tempo para o bônus." },
    medio: { icone: "🌿", titulo: "Médio", tempo: 1, dicaGratis: false, desenhoAberto: true, solucaoAberta: true, licaoCompleta: true,
      desc: "Lição com desenhos, ajuda do Kangu vale metade dos pontos e solução passo a passo depois de cada questão." },
    avancado: { icone: "🌳", titulo: "Avançado", tempo: 0.75, dicaGratis: false, desenhoAberto: false, solucaoAberta: false, licaoCompleta: false,
      desc: "Vai direto ao truque. Desenho e solução aparecem só se pedir, e o tempo do bônus é menor." }
  };
  function estilo() { const j = jogador(); return ESTILOS[(j && j.estilo) || "medio"]; }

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
    const est = j.estilo ? ESTILOS[j.estilo] : null;
    const faixa = est
      ? `<div class="faixa-estilo">${est.icone} Modo <b>${est.titulo}</b> <button class="botao secundario mini" data-acao="estilo">mudar</button></div>`
      : `<div class="faixa-estilo aviso">🦘 Faça o teste de nível para o Kangu saber como ensinar você. <button class="botao mini" data-acao="teste">Fazer teste</button></div>`;
    tela.innerHTML = `
      <h1>${esc(nivel.nome)}: escolha uma fase</h1>
      ${faixa}
      <p class="sub">Cada fase treina uma chave de resolução. Total: ${totalEstrelas(j)} ★</p>
      <div class="grade">${cartoes}</div>
      <div class="acoes">
        <button class="botao secundario" data-acao="medalhas">🏅 Medalhas e avatares</button>
        <button class="botao secundario" data-acao="ranking">🏆 Ranking</button>
      </div>`;
  }

  // Mostra uma lista de passos ilustrados, um de cada vez, dentro do elemento "alvo".
  function stepper(alvo, passos, aoTerminar, rotuloFim, titulo) {
    let i = 0;
    const desenhar = () => {
      const p = passos[i];
      const ultimo = i === passos.length - 1;
      alvo.innerHTML = `
        <div class="passo">
          <div class="passo-num">${titulo ? `<span class="como-pensar">${titulo}</span> · ` : ""}Passo ${i + 1} de ${passos.length}</div>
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
      ajustarAltura();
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
    const alvo = document.getElementById("licao-passos");
    if (estilo().licaoCompleta) stepper(alvo, f.licao, () => iniciarRodada(f.id), "Vamos jogar! 🚀");
    else {
      alvo.innerHTML = `<div class="acoes"><button class="botao" data-acao="jogar" data-fase="${f.id}">Vamos jogar! 🚀</button>
        <button class="botao secundario" id="ver-licao">Ver exemplo passo a passo</button></div>`;
      document.getElementById("ver-licao").addEventListener("click", () => stepper(alvo, f.licao, () => iniciarRodada(f.id), "Vamos jogar! 🚀"));
    }
  }

  // Desenho de rascunho com botão de recomeçar. Itens podem ser riscados (toque) ou arrastados.
  // Com "fichas" (modo iniciante), aparece uma bandeja de fichas para arrastar até as casas "?".
  function montarRascunho(alvo, cena, fichas) {
    const comFichas = !!(fichas && fichas.lista && fichas.lista.length);
    alvo.innerHTML = `<div class="cena-box" id="rascunho">${window.KangooCenas.desenhar(cena)}</div>
      ${comFichas ? '<p class="dica-rascunho dica-fichas">👆 Arraste cada ficha para o lugar certo, seguindo as pistas.</p><div class="bandeja" id="bandeja"></div>' : ""}
      <div class="rascunho-barra"><p class="dica-rascunho">✏️ Rascunho: ${comFichas ? "toque numa ficha colocada para tirar." : "toque para riscar ou marcar, arraste para mudar de lugar."}</p>
      <button class="botao secundario mini" id="reset-rascunho">↺ Recomeçar</button></div>`;
    const raiz = document.getElementById("rascunho");
    if (comFichas) window.KangooCenas.ativarFichas(raiz, document.getElementById("bandeja"), fichas.lista, fichas.repetir);
    window.KangooCenas.ativarRascunho(raiz);
    document.getElementById("reset-rascunho").addEventListener("click", () => montarRascunho(alvo, cena, fichas));
    ajustarAltura();
  }

  // Separa o enunciado em pistas (as frases com informação) e o que se pede (a frase com "?").
  function partesEnunciado(texto) {
    const frases = texto.split(/(?<=[.?!]["”]?)\s+(?=["“]?[A-ZÀ-Ý0-9])/).map(f => f.trim()).filter(Boolean);
    const ehPergunta = f => /\?["”]?$/.test(f);
    let perguntas = frases.filter(ehPergunta);
    let pistas = frases.filter(f => !ehPergunta(f));
    if (!perguntas.length && frases.length) { perguntas = [frases[frases.length - 1]]; pistas = frases.slice(0, -1); }
    return { pergunta: perguntas.join(" "), pistas };
  }

  function leituraGuiada(q) {
    const { pergunta, pistas } = partesEnunciado(q.texto);
    return `<div class="o-que-pede"><span class="rotulo">🎯 O que se pede</span><p>${esc(pergunta)}</p></div>
      ${pistas.length ? `<p class="rotulo-pistas">🔎 Pistas: leia uma de cada vez. Toque na pista quando já tiver usado.</p>
      <ol class="pistas">${pistas.map((p, i) => `<li><button type="button" class="pista" data-pista="${i}"><span class="pista-num">${i + 1}</span><span class="pista-txt">${esc(p)}</span></button></li>`).join("")}</ol>` : ""}`;
  }

  // ---------- teste de nível ----------
  let teste = null;

  function telaTesteIntro() {
    atualizarTopo();
    const j = jogador();
    tela.innerHTML = `
      <div class="cartao" style="text-align:center">
        <div class="kangu-grande">🦘</div>
        <h1>Oi, ${esc(j.nome)}! Eu sou o Kangu.</h1>
        <p>Antes de começar, vamos fazer <b>6 desafios rapidinhos</b>, do mais fácil ao mais difícil.</p>
        <p class="sub">Não vale ponto e não tem problema errar: é só para eu saber como explicar as coisas para você. Use os desenhos como rascunho!</p>
        <div class="acoes" style="justify-content:center">
          <button class="botao" data-acao="teste-comecar">Começar os desafios</button>
          <button class="botao secundario" data-acao="estilo">Pular e escolher o modo</button>
        </div>
      </div>`;
  }

  function iniciarTeste() {
    const lista = (window.KANGOO_TESTES || {})[jogador().nivel] || [];
    teste = { lista: lista.map(q => prepararQuestao(q)), i: 0, peso: 0 };
    mostrarTeste();
  }

  function mostrarTeste() {
    const q = teste.lista[teste.i];
    const pontinhos = teste.lista.map((_, k) => `<span class="pontinho ${k < teste.i ? "feito" : k === teste.i ? "atual" : ""}"></span>`).join("");
    tela.innerHTML = `
      <div class="barra"><span>Desafio ${teste.i + 1} de ${teste.lista.length}</span><span class="pontinhos">${pontinhos}</span></div>
      <div class="cartao questao">
        <div class="q-esq">
          <p class="enunciado">${esc(q.texto)}</p>
          <div id="area-desenho"></div>
        </div>
        <div class="q-dir">
          <div class="opcoes">${q.opcoes.map((o, k) => `<button class="opcao" data-acao="teste-responder" data-k="${k}"><b>(${LETRAS[k]})</b>${esc(o)}</button>`).join("")}</div>
          <div id="extra"></div>
        </div>
      </div>`;
    if (q.cena) montarRascunho(document.getElementById("area-desenho"), q.cena);
  }

  function responderTeste(k) {
    const q = teste.lista[teste.i];
    if (q.respondida) return;
    q.respondida = true;
    const certo = k === q.certa;
    if (certo) { teste.peso += q.pts - 2; festejar(); }
    document.querySelectorAll(".opcao").forEach((b, idx) => {
      b.disabled = true;
      if (idx === k) b.classList.add(certo ? "certa" : "escolhida");
    });
    const ultimo = teste.i === teste.lista.length - 1;
    document.getElementById("extra").innerHTML = `
      <div class="kangu-fala"><span class="kangu">🦘</span><div class="balao">${certo ? "Mandou bem!" : "Anotado! Esse tipo de desafio a gente vai treinar junto."}</div></div>
      <div class="acoes"><button class="botao" data-acao="teste-proximo">${ultimo ? "Ver meu modo" : "Próximo desafio ▶"}</button></div>`;
    ajustarAltura();
  }

  function resultadoTeste() {
    const p = teste.peso;
    const chave = p <= 4 ? "iniciante" : p <= 8 ? "medio" : "avancado";
    const j = jogador();
    j.estilo = chave; j.teste = { peso: p, data: new Date().toISOString().slice(0, 10) };
    salvar();
    const e = ESTILOS[chave];
    tela.innerHTML = `
      <div class="cartao" style="text-align:center">
        <div class="kangu-grande">${e.icone}</div>
        <h1>Seu modo: ${e.titulo}</h1>
        <p>${esc(e.desc)}</p>
        <p class="sub">Você fez ${p} de 12 pontos no teste. Dá para mudar o modo quando quiser, no mapa.</p>
        <div class="acoes" style="justify-content:center"><button class="botao" data-acao="mapa">Ir para o mapa 🗺️</button></div>
      </div>`;
  }

  function telaEstilo() {
    const j = jogador();
    const cards = Object.entries(ESTILOS).map(([k, e]) => `
      <button class="perfil ${j.estilo === k ? "sel-estilo" : ""}" data-acao="escolher-estilo" data-estilo="${k}">
        <span class="avatar">${e.icone}</span><strong>${e.titulo}</strong><small>${esc(e.desc)}</small>
      </button>`).join("");
    tela.innerHTML = `
      <h1>Como o Kangu deve ensinar?</h1>
      <p class="sub">Escolha um modo ou refaça o teste.</p>
      <div class="grade">${cards}</div>
      <div class="acoes">
        <button class="botao" data-acao="teste-comecar">Refazer o teste</button>
        <button class="botao secundario" data-acao="mapa">Voltar</button>
      </div>`;
  }

  // ---------- rodada ----------
  let rodada = null;
  let relogio = null;

  function prepararQuestao(q) {
    // Alternativas numéricas ficam em ordem, como na prova. As outras são sorteadas,
    // mas "Não dá para saber" fica sempre por último.
    const numericas = q.opcoes.every(o => /\d/.test(o) || /^Não dá/.test(o));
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
    const guiada = !!estilo().guiada;
    const botaoDica = `<button class="botao secundario" data-acao="dica">🦘 Pedir ajuda ao Kangu ${estilo().dicaGratis ? "(grátis)" : "(vale metade)"}</button>`;
    const opcoesHtml = q.opcoes.map((o, k) => `<button class="opcao" data-acao="responder" data-k="${k}"><b>(${LETRAS[k]})</b>${esc(o)}</button>`).join("");
    if (guiada) {
      // Modo iniciante: o foco é ler o que se pede e organizar as pistas.
      // As alternativas ficam pequenas, no canto.
      tela.innerHTML = `
      <div class="barra"><span>${q.chefe ? "Chefe da fase" : `Questão ${rodada.i + 1} de ${total - 1}`}</span><span class="tempo" id="tempo"></span></div>
      <div class="cartao questao guiada">
        <div class="q-esq">
          ${tag}
          ${leituraGuiada(q)}
          <div id="extra"></div>
          <div class="acoes" id="acoes-questao">${botaoDica}</div>
        </div>
        <div class="q-dir">
          <div id="area-desenho"></div>
          <div class="respostas-canto"><span class="rotulo-respostas">Quando souber, responda:</span><div class="opcoes">${opcoesHtml}</div></div>
        </div>
      </div>`;
      tela.querySelectorAll(".pista").forEach(b => b.addEventListener("click", () => b.classList.toggle("usada")));
    } else tela.innerHTML = `
      <div class="barra"><span>${q.chefe ? "Chefe da fase" : `Questão ${rodada.i + 1} de ${total - 1}`}</span><span class="tempo" id="tempo"></span></div>
      <div class="cartao questao">
        <div class="q-esq">
          ${tag}
          <p class="enunciado">${esc(q.texto)}</p>
          <div id="area-desenho"></div>
        </div>
        <div class="q-dir">
          <div class="opcoes">${opcoesHtml}</div>
          <div id="extra"></div>
          <div class="acoes" id="acoes-questao">${botaoDica}</div>
        </div>
      </div>`;
    const area = document.getElementById("area-desenho");
    if (q.cena) {
      const fichas = guiada && q.fichas ? { lista: q.fichas, repetir: !!q.fichasRepetir } : null;
      if (estilo().desenhoAberto) montarRascunho(area, q.cena, fichas);
      else {
        area.innerHTML = '<div class="acoes" style="margin:6px 0 14px"><button class="botao secundario mini" id="abrir-desenho">✏️ Mostrar desenho</button></div>';
        document.getElementById("abrir-desenho").addEventListener("click", () => montarRascunho(area, q.cena));
      }
    }
    clearInterval(relogio);
    const limite = Math.round(TEMPO_BONUS[q.pts] * estilo().tempo);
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
    ajustarAltura();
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
      if (rodada.usouDica) { if (!estilo().dicaGratis) ganho = Math.floor(q.pts / 2); }
      else if (segundos <= TEMPO_BONUS[q.pts] * estilo().tempo) { ganho += BONUS[q.pts]; rapido = true; }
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
    document.getElementById("extra").innerHTML = `<div class="solucao ${certo ? "ok" : "nao"}"><b>${titulo}</b></div>`;
    const acoes = document.getElementById("acoes-questao");
    const passos = q.passos || [{ texto: q.solucao || "" }];
    // a solução passo a passo ocupa o lugar do rascunho, ao lado das opções
    const abrirSolucao = () => {
      const area = document.getElementById("area-desenho");
      area.innerHTML = `<div id="passos-solucao"></div>`;
      stepper(document.getElementById("passos-solucao"), passos, proxima, rotulo + " ▶", "🧠 Como pensar");
      acoes.innerHTML = `<button class="botao secundario" data-acao="proxima">Pular para a ${ultima ? "pontuação" : "próxima"}</button>`;
      if (!telaLarga()) area.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    if (estilo().solucaoAberta || !certo) abrirSolucao();
    else {
      acoes.innerHTML = `<button class="botao" data-acao="proxima">${rotulo} ▶</button><button class="botao secundario" id="ver-solucao">Ver passo a passo</button>`;
      document.getElementById("ver-solucao").addEventListener("click", abrirSolucao);
      ajustarAltura();
    }
  }

  const telaLarga = () => window.matchMedia("(min-width: 900px)").matches;

  // Em telas largas, encolhe o desenho da coluna da esquerda até a questão caber sem rolar a página.
  function ajustarAltura() {
    const svgs = [...document.querySelectorAll(".questao #area-desenho svg.cena")];
    svgs.forEach(s => { s.style.maxHeight = ""; });
    if (!telaLarga() || !svgs.length) return;
    const sobra = document.documentElement.scrollHeight - window.innerHeight;
    if (sobra <= 0) return;
    const svg = svgs[svgs.length - 1];
    svg.style.maxHeight = Math.max(110, svg.getBoundingClientRect().height - sobra - 2) + "px";
  }
  window.addEventListener("resize", ajustarAltura);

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
        salvo.jogadores.push(j); salvo.atual = j.id; salvar(); telaTesteIntro(); break;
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
      case "teste": telaTesteIntro(); break;
      case "teste-comecar": iniciarTeste(); break;
      case "teste-responder": responderTeste(Number(d.k)); break;
      case "teste-proximo": if (teste.i < teste.lista.length - 1) { teste.i++; mostrarTeste(); } else resultadoTeste(); break;
      case "estilo": telaEstilo(); break;
      case "escolher-estilo": jogador().estilo = d.estilo; salvar(); telaMapa(); break;
    }
  });

  document.addEventListener("keydown", ev => {
    if (ev.key === "Enter" && document.getElementById("nome")) document.querySelector('[data-acao="criar"]').click();
  });

  if (jogador()) telaMapa(); else telaInicio();
})();
