// Teste de nível do nível E: 6 desafios originais, do mais fácil ao mais difícil.
// Peso no resultado: questão de 3 pontos vale 1, de 4 pontos vale 2, de 5 pontos vale 3 (total 12).
// 0 a 4: iniciante · 5 a 8: médio · 9 a 12: avançado.

window.KANGOO_TESTES = window.KANGOO_TESTES || {};

window.KANGOO_TESTES.E = [
  { pts: 3, texto: "Três peras iguais pesam 12 kg. Quanto pesam duas dessas peras?",
    cena: { tipo: "balancas", balancas: [{ esq: ["🍐", "🍐", "🍐"], dir: "12 kg" }] },
    opcoes: ["4 kg", "6 kg", "8 kg", "10 kg", "12 kg"], certa: 2 },
  { pts: 3, texto: "Três crianças estão numa fila. Rui está na frente de Lia. Teo está atrás de Lia. Quem está no meio da fila?",
    cena: { tipo: "fila", itens: ["?", "?", "?"], legenda: "frente  →  fim" },
    opcoes: ["Rui", "Lia", "Teo", "Rui ou Teo", "Não dá para saber"], certa: 1 },
  { pts: 4, texto: "Joana e Lucas têm 18 balas juntos. Joana tem o dobro das balas de Lucas. Quantas balas Lucas tem?",
    cena: { tipo: "barras", linhas: [{ nome: "Joana", partes: [{ rot: "?", w: 2 }, { rot: "?", w: 2 }] }, { nome: "Lucas", partes: [{ rot: "?", w: 2 }] }], total: "Juntos: 18" },
    opcoes: ["3", "6", "9", "12", "15"], certa: 1 },
  { pts: 4, texto: "Bia, Caio e Dani praticam natação, futebol e judô, um esporte cada. Bia não faz natação. Caio joga futebol. Quem faz judô?",
    cena: { tipo: "tabela", linhas: ["Bia", "Caio", "Dani"], colunas: ["🏊", "⚽", "🥋"] },
    opcoes: ["Bia", "Caio", "Dani", "Bia ou Dani", "Não dá para saber"], certa: 0 },
  { pts: 5, texto: "Num estacionamento há carros e motos. São 9 veículos e 26 rodas ao todo. Quantas motos há?",
    cena: { tipo: "fila", itens: ["❓", "❓", "❓", "❓", "❓", "❓", "❓", "❓", "❓"], passo: 56, tam: 34, legenda: "9 veículos, 26 rodas" },
    opcoes: ["3", "4", "5", "6", "7"], certa: 2 },
  { pts: 5, texto: "Quatro amigos sentam em 4 cadeiras numa fila. Beto senta na cadeira 1. Ana senta ao lado de Beto. Caio não senta ao lado de Ana. Em qual cadeira senta Davi?",
    cena: { tipo: "fila", itens: ["🪑|1", "🪑|2", "🪑|3", "🪑|4"] },
    opcoes: ["Cadeira 1", "Cadeira 2", "Cadeira 3", "Cadeira 4", "Não dá para saber"], certa: 2 }
];
