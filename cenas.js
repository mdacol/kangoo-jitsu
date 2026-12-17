// Desenhos das questões ("cenas"). Cada cena é um objeto com "tipo" e é desenhada em SVG.
// Convenções para itens:
//   "🐱"          um item
//   "~🐱"         item riscado (já foi descartado no raciocínio)
//   "🧒|Ana"      item com legenda embaixo
//   "*🧒|Ana"     item destacado (a resposta ou o foco do passo)
// Nas cenas interativas, a criança pode tocar nos itens para riscar e nas casas para marcar.

(function () {
  "use strict";

  function esc(t) { return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  function lerItem(s) {
    let txt = String(s), riscado = false, destaque = false;
    for (;;) {
      if (txt[0] === "~") { riscado = true; txt = txt.slice(1); }
      else if (txt[0] === "*") { destaque = true; txt = txt.slice(1); }
      else break;
    }
    const [rot, leg] = txt.split("|");
    return { rot, leg: leg || "", riscado, destaque };
  }

  // Um item desenhado: emoji ou texto curto, com legenda opcional.
  function item(x, y, s, tam) {
    const it = lerItem(s);
    tam = tam || 34;
    const ehTexto = /^[A-Za-z0-9?]+$/.test(it.rot) || it.rot.length > 3;
    const conteudo = ehTexto
      ? `<rect x="${x - tam / 2}" y="${y - tam / 2}" width="${tam}" height="${tam}" rx="8" class="ficha"/>
         <text x="${x}" y="${y + tam * 0.16}" text-anchor="middle" font-size="${tam * (it.rot.length > 2 ? 0.34 : 0.5)}" font-weight="800" class="ficha-txt">${esc(it.rot)}</text>`
      : `<text x="${x}" y="${y + tam * 0.33}" text-anchor="middle" font-size="${tam}">${esc(it.rot)}</text>`;
    const leg = it.leg ? `<text x="${x}" y="${y + tam / 2 + 18}" text-anchor="middle" font-size="14" font-weight="700" class="legenda">${esc(it.leg)}</text>` : "";
    const risco = `<g class="risco"><line x1="${x - tam / 2}" y1="${y - tam / 2}" x2="${x + tam / 2}" y2="${y + tam / 2}"/><line x1="${x + tam / 2}" y1="${y - tam / 2}" x2="${x - tam / 2}" y2="${y + tam / 2}"/></g>`;
    const brilho = it.destaque ? `<circle cx="${x}" cy="${y}" r="${tam * 0.72}" class="brilho"/>` : "";
    // Casas vazias ("?" ou "❓") podem receber fichas arrastadas (modo iniciante).
    const vaga = it.rot === "?" || it.rot === "❓"
      ? ` data-vaga="1" data-x="${x}" data-y="${y}" data-tam="${tam}" data-leg="${esc(it.leg)}"` : "";
    return `<g class="item ${it.riscado ? "riscado" : ""}" data-riscavel="1"${vaga}>${brilho}${conteudo}${leg}${risco}</g>`;
  }

  // Desenho de uma casa vazia ou com uma ficha. A legenda da casa (ex.: "1º") sobe para cima da ficha.
  function desenhoVaga(g, valor, semLegenda) {
    const x = Number(g.dataset.x), y = Number(g.dataset.y), tam = Number(g.dataset.tam), leg = g.dataset.leg || "";
    if (!valor) return item(x, y, "?" + (leg ? "|" + leg : ""), tam);
    if (semLegenda) valor = lerItem(valor).rot;
    const topo = leg ? `<text x="${x}" y="${y - tam / 2 - 8}" text-anchor="middle" font-size="13" font-weight="700" class="legenda-vaga">${esc(leg)}</text>` : "";
    return `<circle cx="${x}" cy="${y}" r="${tam * 0.7}" class="vaga-cheia"/>${item(x, y, valor, tam)}${topo}`;
  }

  // ---------- balança ----------
  function balanca(b, x0, larg) {
    const cx = x0 + larg / 2, prato = Math.min(150, larg / 2 - 12);
    const esq = b.esq || [], dir = Array.isArray(b.dir) ? b.dir : null;
    const pilha = (lista, cx2) => {
      const porLinha = Math.max(1, Math.floor(prato / 38));
      return lista.map((s, i) => {
        const lin = Math.floor(i / porLinha), col = i % porLinha;
        const n = Math.min(porLinha, lista.length - lin * porLinha);
        return item(cx2 - (n - 1) * 19 + col * 38, 92 - lin * 38, s, 32);
      }).join("");
    };
    const xe = cx - prato / 2 - 10, xd = cx + prato / 2 + 10;
    const pw = dir ? 0 : Math.max(96, String(b.dir).length * 12 + 28);
    const direita = dir
      ? pilha(dir, xd)
      : `<rect x="${xd - pw / 2}" y="72" width="${pw}" height="40" rx="10" class="peso"/><text x="${xd}" y="99" text-anchor="middle" font-size="19" font-weight="800" class="peso-txt">${esc(b.dir)}</text>`;
    return `
      <g>
        <polygon points="${cx},128 ${cx - 26},176 ${cx + 26},176" class="base"/>
        <rect x="${cx - 60}" y="174" width="120" height="8" rx="4" class="base"/>
        <line x1="${xe}" y1="128" x2="${xd}" y2="128" class="braco"/>
        <circle cx="${cx}" cy="128" r="7" class="base"/>
        <path d="M ${xe - prato / 2} 118 Q ${xe} 136 ${xe + prato / 2} 118" class="prato"/>
        <path d="M ${xd - prato / 2} 118 Q ${xd} 136 ${xd + prato / 2} 118" class="prato"/>
        ${pilha(esq, xe)}
        ${direita}
      </g>`;
  }
  function cenaBalancas(c) {
    const n = c.balancas.length;
    const larg = n === 1 ? 460 : n === 2 ? 380 : 300;
    const W = larg * n;
    return `<svg viewBox="0 0 ${W} 195" class="cena">${c.balancas.map((b, i) => balanca(b, i * larg, larg)).join("")}</svg>`;
  }

  // ---------- barras (modelo de barras) ----------
  const CORES = { a: "barra-a", b: "barra-b", c: "barra-c" };
  function cenaBarras(c) {
    const u = c.unidade || 56, x0 = 110, h = 44, gap = 18;
    let y = 16, svg = "";
    let maxW = 0;
    c.linhas.forEach(l => {
      let x = x0;
      svg += `<text x="${x0 - 12}" y="${y + h / 2 + 6}" text-anchor="end" font-size="17" font-weight="800" class="legenda">${esc(l.nome)}</text>`;
      l.partes.forEach(p => {
        const w = (p.w || 1) * u;
        const riscado = String(p.rot)[0] === "~";
        const rot = riscado ? String(p.rot).slice(1) : p.rot;
        const vaga = rot === "?" ? ' data-vaga="texto"' : "";
        svg += `<g class="item ${riscado ? "riscado" : ""}" data-riscavel="1"${vaga}><rect x="${x}" y="${y}" width="${w - 3}" height="${h}" rx="8" class="${CORES[p.cor || "a"]}"/>
          <text x="${x + w / 2}" y="${y + h / 2 + 7}" text-anchor="middle" font-size="18" font-weight="800" class="barra-txt">${esc(rot)}</text>
          <g class="risco"><line x1="${x + 4}" y1="${y + 4}" x2="${x + w - 7}" y2="${y + h - 4}"/></g></g>`;
        x += w;
      });
      if (l.fim) svg += `<text x="${x + 10}" y="${y + h / 2 + 6}" font-size="17" font-weight="800" class="destaque-txt">${esc(l.fim)}</text>`;
      maxW = Math.max(maxW, x + (l.fim ? 160 : 20));
      y += h + gap;
    });
    if (c.total) {
      svg += `<text x="${x0}" y="${y + 8}" font-size="17" font-weight="800" class="destaque-txt">${esc(c.total)}</text>`;
      y += 22;
    }
    return `<svg viewBox="0 0 ${Math.max(maxW, 420)} ${y + 4}" class="cena">${svg}</svg>`;
  }

  // ---------- fila (horizontal) ou prédio (vertical) ----------
  function cenaFila(c) {
    const n = c.itens.length;
    if (c.vertical) {
      const H = n * 62 + 20;
      let svg = `<rect x="90" y="6" width="200" height="${H - 12}" rx="12" class="predio"/>`;
      c.itens.forEach((s, i) => {
        const y = 40 + i * 62;
        const andar = c.andares ? c.andares[i] : "";
        svg += `<text x="80" y="${y + 6}" text-anchor="end" font-size="14" class="legenda">${esc(andar)}</text>`;
        svg += item(190, y, s, 34);
      });
      return `<svg viewBox="0 0 330 ${H}" class="cena">${svg}</svg>`;
    }
    const passo = c.passo || 76, W = Math.max(360, n * passo + 40);
    let svg = "";
    c.itens.forEach((s, i) => { svg += item(40 + passo / 2 + i * passo - 20, 44, s, c.tam || 40); });
    if (c.legenda) svg += `<text x="20" y="112" font-size="15" class="legenda">${esc(c.legenda)}</text>`;
    return `<svg viewBox="0 0 ${W} ${c.legenda ? 122 : 100}" class="cena">${svg}</svg>`;
  }

  // ---------- mesa redonda ----------
  function cenaRoda(c) {
    const n = c.lugares.length, cx = 170, cy = 150, r = 100;
    let svg = `<circle cx="${cx}" cy="${cy}" r="62" class="mesa"/>`;
    c.lugares.forEach((s, i) => {
      const ang = -Math.PI / 2 + i * 2 * Math.PI / n;
      svg += item(cx + r * Math.cos(ang), cy + r * Math.sin(ang) - 8, s, 34);
    });
    if (c.nota) svg += `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="13" class="legenda">${esc(c.nota)}</text>`;
    return `<svg viewBox="0 0 340 300" class="cena">${svg}</svg>`;
  }

  // ---------- tabela de detetive ----------
  function cenaTabela(c) {
    const cw = c.largura || 96, rh = 46, x0 = c.margem || 120, y0 = 50;
    const W = x0 + c.colunas.length * cw + 10, H = y0 + c.linhas.length * rh + 10;
    let svg = "";
    c.colunas.forEach((col, j) => {
      const fs = [...col].length <= 2 ? 26 : 15;
      svg += `<text x="${x0 + j * cw + cw / 2}" y="${y0 - 14}" text-anchor="middle" font-size="${fs}" font-weight="800" class="legenda">${esc(col)}</text>`;
    });
    c.linhas.forEach((lin, i) => {
      svg += `<text x="${x0 - 10}" y="${y0 + i * rh + rh / 2 + 6}" text-anchor="end" font-size="15" font-weight="800" class="legenda">${esc(lin)}</text>`;
      c.colunas.forEach((col, j) => {
        const v = (c.marcas || {})[`${i},${j}`] || "";
        const simb = v === "v" ? "✓" : v === "x" ? "✗" : v;
        const cls = v === "v" ? "sim" : v === "x" ? "nao" : (v ? "txt" : "");
        svg += `<g class="casa ${cls}" data-casa="1"><rect x="${x0 + j * cw + 2}" y="${y0 + i * rh + 2}" width="${cw - 4}" height="${rh - 4}" rx="8"/>
          <text x="${x0 + j * cw + cw / 2}" y="${y0 + i * rh + rh / 2 + 8}" text-anchor="middle" font-size="${simb.length > 2 ? 14 : 22}" font-weight="800">${esc(simb)}</text></g>`;
      });
    });
    return `<svg viewBox="0 0 ${W} ${H}" class="cena">${svg}</svg>`;
  }

  // ---------- quadriculado de números ----------
  function cenaGrade(c) {
    const t = 64, n = c.celulas.length, W = n * t + 20;
    let svg = "";
    c.celulas.forEach((linha, i) => linha.forEach((v, j) => {
      const dest = (c.destaque || []).some(d => d[0] === i && d[1] === j);
      svg += `<g class="casa ${dest ? "foco" : ""} ${v ? "fixa" : ""}" data-casa="${v ? "" : "num"}"><rect x="${10 + j * t}" y="${10 + i * t}" width="${t - 4}" height="${t - 4}" rx="10"/>
        <text x="${10 + j * t + t / 2 - 2}" y="${10 + i * t + t / 2 + 9}" text-anchor="middle" font-size="28" font-weight="800">${esc(v)}</text></g>`;
    }));
    return `<svg viewBox="0 0 ${W} ${W}" class="cena cena-pequena">${svg}</svg>`;
  }

  const TIPOS = { balancas: cenaBalancas, barras: cenaBarras, fila: cenaFila, roda: cenaRoda, tabela: cenaTabela, grade: cenaGrade };

  function desenhar(cena) {
    if (!cena) return "";
    const f = TIPOS[cena.tipo];
    return f ? f(cena) : "";
  }

  // Rascunho: tocar num item risca; arrastar um item muda ele de lugar;
  // tocar numa casa marca ✓ / ✗ / vazio; tocar numa casa de número troca o número.
  function ativarRascunho(raiz, valores) {
    raiz.querySelectorAll("svg").forEach(svg => { svg.style.touchAction = "none"; });
    raiz.querySelectorAll('[data-riscavel="1"]').forEach(g => {
      g.style.cursor = "grab";
      let ini = null;
      g.addEventListener("pointerdown", ev => {
        const svg = g.ownerSVGElement;
        const esc = 1 / (svg.getScreenCTM().a || 1);
        ini = { x: ev.clientX, y: ev.clientY, dx: Number(g.dataset.dx || 0), dy: Number(g.dataset.dy || 0), esc, moveu: false };
        g.setPointerCapture(ev.pointerId);
      });
      g.addEventListener("pointermove", ev => {
        if (!ini) return;
        const mx = ev.clientX - ini.x, my = ev.clientY - ini.y;
        if (!ini.moveu && Math.hypot(mx, my) < 6) return;
        if (!ini.moveu) { ini.moveu = true; g.classList.add("arrastando"); g.ownerSVGElement.appendChild(g); }
        const dx = ini.dx + mx * ini.esc, dy = ini.dy + my * ini.esc;
        g.dataset.dx = dx; g.dataset.dy = dy;
        g.setAttribute("transform", `translate(${dx} ${dy})`);
      });
      const soltar = () => {
        if (!ini) return;
        if (!ini.moveu) g.classList.toggle("riscado");
        g.classList.remove("arrastando");
        ini = null;
      };
      g.addEventListener("pointerup", soltar);
      g.addEventListener("pointercancel", soltar);
    });
    raiz.querySelectorAll('[data-casa="1"]').forEach(g => {
      const txt = g.querySelector("text");
      if (txt.textContent) return; // casas já preenchidas pelo enunciado não mudam
      g.style.cursor = "pointer";
      g.addEventListener("click", () => {
        const ordem = ["", "✓", "✗"];
        const prox = ordem[(ordem.indexOf(txt.textContent) + 1) % 3];
        txt.textContent = prox;
        g.classList.toggle("sim", prox === "✓");
        g.classList.toggle("nao", prox === "✗");
      });
    });
    raiz.querySelectorAll('[data-casa="num"]').forEach(g => {
      g.style.cursor = "pointer";
      const txt = g.querySelector("text");
      const ordem = [""].concat(valores || ["1", "2", "3"]);
      g.addEventListener("click", () => { txt.textContent = ordem[(ordem.indexOf(txt.textContent) + 1) % ordem.length]; });
    });
  }

  // Fichas para arrastar até as casas "?" do desenho.
  //   raiz     elemento com o desenho (svg)
  //   bandeja  elemento onde as fichas ficam esperando
  //   fichas   lista de itens no formato de item ("👧|Rita", "3", "🐔")
  //   repetir  true quando a mesma ficha pode ir em várias casas (contar galinhas e cabras)
  // Com repetir, a legenda da ficha (ex.: "2 pernas") aparece só na bandeja, para não encavalar no desenho.
  // Arrastar uma ficha até uma casa encaixa; arrastar de uma casa para outra muda de lugar (ou troca);
  // arrastar para fora ou tocar numa casa cheia devolve a ficha. Também dá para tocar na ficha e depois na casa.
  function ativarFichas(raiz, bandeja, fichas, repetir) {
    // Três tipos de casa: item "?" (fila, prédio, mesa), parte "?" das barras e casa vazia de tabela ou quadriculado.
    const vagas = [...raiz.querySelectorAll('[data-vaga], [data-casa="1"], [data-casa="num"]')]
      .filter(v => !v.dataset.casa || !v.querySelector("text").textContent);
    if (!vagas.length || !fichas || !fichas.length) return;
    let selecionada = null;

    vagas.forEach(v => {
      if (v.dataset.casa) { v.dataset.casa = "ficha"; v.dataset.vaga = "texto"; } // o toque para trocar ✓/✗ dá lugar às fichas
      if (v.dataset.vaga === "texto") v.dataset.vazio = v.querySelector("text").textContent;
      v.dataset.riscavel = "0"; v.classList.add("vaga"); v.style.cursor = "pointer";
    });
    bandeja.innerHTML = fichas.map((f, i) => {
      const it = lerItem(f);
      return `<button type="button" class="ficha-solta" data-i="${i}"><span class="ficha-rot">${esc(it.rot)}</span>${it.leg ? `<span class="ficha-leg">${esc(it.leg)}</span>` : ""}</button>`;
    }).join("");
    const botoes = [...bandeja.querySelectorAll(".ficha-solta")];

    const usada = i => vagas.some(v => v.dataset.ficha === String(i));
    function atualizar() {
      botoes.forEach(b => {
        b.classList.toggle("usada", !repetir && usada(b.dataset.i));
        b.classList.toggle("selecionada", selecionada === b.dataset.i);
      });
      vagas.forEach(v => v.classList.toggle("convida", selecionada !== null && !v.dataset.ficha));
    }
    function por(v, i) {
      if (v.dataset.vaga === "texto") {
        const vazia = i === null || i === undefined;
        const rot = vazia ? v.dataset.vazio : lerItem(fichas[i]).rot;
        if (vazia) delete v.dataset.ficha; else v.dataset.ficha = String(i);
        v.querySelector("text").textContent = rot;
        v.classList.toggle("cheia", !vazia);
        v.classList.toggle("sim", rot === "✓");
        v.classList.toggle("nao", rot === "✗");
      } else if (i === null || i === undefined) { delete v.dataset.ficha; v.classList.remove("cheia"); v.innerHTML = desenhoVaga(v, ""); }
      else { v.dataset.ficha = String(i); v.classList.add("cheia"); v.innerHTML = desenhoVaga(v, fichas[i], repetir); }
      v.classList.add("encaixou");
      setTimeout(() => v.classList.remove("encaixou"), 250);
    }
    function colocar(v, i, origem) {
      const antes = v.dataset.ficha;
      if (!repetir) vagas.forEach(o => { if (o !== v && o.dataset.ficha === String(i)) por(o, null); });
      por(v, i);
      if (origem && origem !== v) por(origem, antes !== undefined && !repetir ? antes : null);
      selecionada = null;
      atualizar();
    }

    // Arrasto com uma cópia flutuante que segue o dedo ou o mouse.
    function arrastar(ev, i, origem, aoTocar) {
      ev.preventDefault();
      const x0 = ev.clientX, y0 = ev.clientY;
      let voando = null, alvo = null;
      const achar = (x, y) => {
        const el = document.elementFromPoint(x, y);
        const v = el && el.closest && el.closest("[data-vaga]");
        return v && raiz.contains(v) ? v : null;
      };
      const mover = e => {
        if (!voando) {
          if (Math.hypot(e.clientX - x0, e.clientY - y0) < 6) return;
          const it = lerItem(fichas[i]);
          voando = document.createElement("div");
          voando.className = "ficha-voando";
          voando.innerHTML = `<span class="ficha-rot">${esc(it.rot)}</span>${it.leg ? `<span class="ficha-leg">${esc(it.leg)}</span>` : ""}`;
          document.body.appendChild(voando);
        }
        voando.style.left = e.clientX + "px";
        voando.style.top = e.clientY + "px";
        const v = achar(e.clientX, e.clientY);
        if (v !== alvo) { if (alvo) alvo.classList.remove("alvo"); alvo = v; if (alvo) alvo.classList.add("alvo"); }
      };
      const soltar = e => {
        window.removeEventListener("pointermove", mover);
        window.removeEventListener("pointerup", soltar);
        window.removeEventListener("pointercancel", soltar);
        if (alvo) alvo.classList.remove("alvo");
        if (!voando) { aoTocar(); return; }
        voando.remove();
        const v = e.type === "pointercancel" ? null : achar(e.clientX, e.clientY);
        if (v) { if (v !== origem) colocar(v, i, origem); }
        else if (origem) { por(origem, null); atualizar(); }
      };
      window.addEventListener("pointermove", mover);
      window.addEventListener("pointerup", soltar);
      window.addEventListener("pointercancel", soltar);
    }

    botoes.forEach(b => {
      b.style.touchAction = "none";
      b.addEventListener("pointerdown", ev => {
        if (b.classList.contains("usada")) return;
        arrastar(ev, Number(b.dataset.i), null, () => {
          selecionada = selecionada === b.dataset.i ? null : b.dataset.i;
          atualizar();
        });
      });
    });
    vagas.forEach(v => {
      v.addEventListener("pointerdown", ev => {
        if (v.dataset.ficha !== undefined) {
          arrastar(ev, Number(v.dataset.ficha), v, () => { por(v, null); atualizar(); });
        } else if (selecionada !== null) {
          ev.preventDefault();
          colocar(v, Number(selecionada), null);
        }
      });
    });
    atualizar();
  }

  window.KangooCenas = { desenhar, ativarRascunho, ativarFichas };
})();
