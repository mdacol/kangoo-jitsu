// Conteúdo do nível E (Ecolier, 5º e 6º anos).
// Todas as questões são originais, no estilo Canguru. Nenhuma questão das provas oficiais é copiada.
//
// Cada questão tem:
//   pts       3, 4 ou 5
//   texto     enunciado
//   cena      desenho da questão (ver cenas.js); a criança pode usá-lo como rascunho
//   opcoes    5 alternativas; as que não são números são sorteadas pelo jogo,
//             e "Não dá para saber" fica sempre por último
//   certa     índice (0 a 4) da alternativa correta
//   dica      pergunta do Kangu que puxa o primeiro passo
//   passos    solução ilustrada, mostrada passo a passo depois da resposta
//   fichas    (opcional) fichas que a criança arrasta até as casas "?" do desenho, no modo iniciante
//   fichasRepetir  (opcional) true quando a mesma ficha pode ir em várias casas
//
// A lição de cada fase também é uma lista de passos com desenhos.

window.KANGOO_NIVEIS = window.KANGOO_NIVEIS || {};

window.KANGOO_NIVEIS.E = {
  nome: "Nível E",
  descricao: "5º e 6º anos",
  fases: [
    {
      id: "equacoes",
      nome: "Balança Mágica",
      chave: "Equações com figuras",
      icone: "⚖️",
      truque: "Risque o que é igual dos dois lados. O que sobra mostra a resposta.",
      licao: [
        { texto: "Uma mochila e um estojo pesam 5 kg. A mesma mochila e DOIS estojos pesam 6 kg.",
          cena: { tipo: "balancas", balancas: [{ esq: ["🎒", "✏️"], dir: "5 kg" }, { esq: ["🎒", "✏️", "✏️"], dir: "6 kg" }] } },
        { texto: "Risque o que aparece nas DUAS balanças: a mochila e um estojo.",
          cena: { tipo: "balancas", balancas: [{ esq: ["~🎒", "~✏️"], dir: "5 kg" }, { esq: ["~🎒", "~✏️", "*✏️"], dir: "6 kg" }] } },
        { texto: "Sobrou um estojo, e o peso subiu 1 kg. Então o estojo pesa 1 kg!",
          cena: { tipo: "balancas", balancas: [{ esq: ["*✏️"], dir: "1 kg" }] } },
        { texto: "Quando não há balança, desenhe BARRAS: cada coisa vira um pedaço, e pedaços iguais têm o mesmo tamanho.",
          cena: { tipo: "barras", linhas: [{ nome: "Ana", partes: [{ rot: "?", w: 3 }, { rot: "4", w: 1, cor: "b" }] }, { nome: "Beto", partes: [{ rot: "?", w: 3 }] }], total: "Juntos: 20" } }
      ],
      questoes: [
        { pts: 3, texto: "Um gato e um cachorro pesam juntos 15 kg. Dois gatos e o mesmo cachorro pesam 19 kg. Quanto pesa o gato?",
          cena: { tipo: "balancas", balancas: [{ esq: ["🐱", "🐶"], dir: "15 kg" }, { esq: ["🐱", "🐱", "🐶"], dir: "19 kg" }] },
          opcoes: ["3 kg", "4 kg", "5 kg", "6 kg", "7 kg"], certa: 1,
          dica: "O que a segunda balança tem a MAIS que a primeira?",
          passos: [
            { texto: "Risque o que é igual nas duas balanças: um gato e o cachorro.",
              cena: { tipo: "balancas", balancas: [{ esq: ["~🐱", "~🐶"], dir: "15 kg" }, { esq: ["~🐱", "*🐱", "~🐶"], dir: "19 kg" }] } },
            { texto: "Sobrou um gato, que faz o peso subir de 15 para 19. O gato pesa 4 kg.",
              cena: { tipo: "balancas", balancas: [{ esq: ["*🐱"], dir: "4 kg" }] } }
          ] },
        { pts: 3, texto: "Duas maçãs iguais pesam 8 gramas. Uma maçã e uma banana pesam 10 gramas. Quanto pesa a banana?",
          cena: { tipo: "balancas", balancas: [{ esq: ["🍎", "🍎"], dir: "8 g" }, { esq: ["🍎", "🍌"], dir: "10 g" }] },
          opcoes: ["2 g", "4 g", "5 g", "6 g", "8 g"], certa: 3,
          dica: "Quanto pesa UMA maçã?",
          passos: [
            { texto: "Duas maçãs pesam 8 g, então cada maçã pesa 4 g.",
              cena: { tipo: "balancas", balancas: [{ esq: ["🍎"], dir: "4 g" }] } },
            { texto: "Troque a maçã da segunda balança por 4 g: a banana pesa 10 − 4 = 6 g.",
              cena: { tipo: "balancas", balancas: [{ esq: ["~🍎", "*🍌"], dir: "10 − 4 = 6 g" }] } }
          ] },
        { pts: 3, texto: "Uma caixa e 2 livros iguais pesam 9 kg. A mesma caixa e 5 livros iguais pesam 15 kg. Quanto pesa cada livro?",
          cena: { tipo: "balancas", balancas: [{ esq: ["📦", "📕", "📕"], dir: "9 kg" }, { esq: ["📦", "📕", "📕", "📕", "📕", "📕"], dir: "15 kg" }] },
          opcoes: ["1 kg", "2 kg", "3 kg", "4 kg", "5 kg"], certa: 1,
          dica: "Quantos livros a mais tem a segunda balança? E quantos quilos a mais?",
          passos: [
            { texto: "Risque a caixa e 2 livros, que estão nas duas balanças.",
              cena: { tipo: "balancas", balancas: [{ esq: ["~📦", "~📕", "~📕"], dir: "9 kg" }, { esq: ["~📦", "~📕", "~📕", "*📕", "*📕", "*📕"], dir: "15 kg" }] } },
            { texto: "Sobram 3 livros, que valem 15 − 9 = 6 kg.",
              cena: { tipo: "balancas", balancas: [{ esq: ["📕", "📕", "📕"], dir: "6 kg" }] } },
            { texto: "6 dividido por 3: cada livro pesa 2 kg.",
              cena: { tipo: "balancas", balancas: [{ esq: ["*📕"], dir: "2 kg" }] } }
          ] },
        { pts: 3, texto: "Ana tem 4 figurinhas a mais que Beto. Juntos, eles têm 20 figurinhas. Quantas figurinhas tem Ana?",
          cena: { tipo: "barras", linhas: [{ nome: "Ana", partes: [{ rot: "?", w: 3 }, { rot: "4", w: 1, cor: "b" }] }, { nome: "Beto", partes: [{ rot: "?", w: 3 }] }], total: "Juntos: 20" },
          fichas: ["4", "6", "8", "10", "12"], fichasRepetir: true,
          opcoes: ["8", "10", "12", "14", "16"], certa: 2,
          dica: "E se você tirasse as 4 figurinhas a mais da Ana?",
          passos: [
            { texto: "Tire o pedaço de 4: sobram 20 − 4 = 16, em dois pedaços iguais.",
              cena: { tipo: "barras", linhas: [{ nome: "Ana", partes: [{ rot: "8", w: 3 }, { rot: "~4", w: 1, cor: "b" }] }, { nome: "Beto", partes: [{ rot: "8", w: 3 }] }], total: "Sem o 4: 16 = 8 + 8" } },
            { texto: "Agora devolva o 4 para a Ana: 8 + 4 = 12.",
              cena: { tipo: "barras", linhas: [{ nome: "Ana", partes: [{ rot: "8", w: 3 }, { rot: "4", w: 1, cor: "b" }], fim: "= 12" }, { nome: "Beto", partes: [{ rot: "8", w: 3 }], fim: "= 8" }] } }
          ] },
        { pts: 3, texto: "Uma estrela pesa o mesmo que duas bolinhas. Cada bolinha pesa 3. Quanto pesam estrela + estrela + bolinha?",
          cena: { tipo: "balancas", balancas: [{ esq: ["⭐"], dir: ["⚪", "⚪"] }, { esq: ["⚪"], dir: "3" }] },
          opcoes: ["9", "12", "15", "18", "21"], certa: 2,
          dica: "Troque cada estrela por duas bolinhas. Quantas bolinhas ficam?",
          passos: [
            { texto: "Troque cada estrela por duas bolinhas.",
              cena: { tipo: "balancas", balancas: [{ esq: ["⭐", "⭐", "⚪"], dir: ["⚪", "⚪", "⚪", "⚪", "⚪"] }] } },
            { texto: "São 5 bolinhas de 3: 5 × 3 = 15.",
              cena: { tipo: "fila", itens: ["⚪|3", "⚪|3", "⚪|3", "⚪|3", "⚪|3"], legenda: "3 + 3 + 3 + 3 + 3 = 15" } }
          ] },
        { pts: 4, texto: "Uma caneta custa 3 reais a mais que um lápis. Juntos, custam 11 reais. Quanto custa o lápis?",
          cena: { tipo: "barras", linhas: [{ nome: "Caneta", partes: [{ rot: "lápis", w: 3 }, { rot: "3", w: 1, cor: "b" }] }, { nome: "Lápis", partes: [{ rot: "lápis", w: 3 }] }], total: "Juntos: 11 reais" },
          opcoes: ["3 reais", "4 reais", "5 reais", "7 reais", "8 reais"], certa: 1,
          dica: "Olhe as barras: o que sobra se você tirar o pedaço de 3?",
          passos: [
            { texto: "Tire o pedaço de 3: sobram 11 − 3 = 8 reais em dois pedaços iguais.",
              cena: { tipo: "barras", linhas: [{ nome: "Caneta", partes: [{ rot: "4", w: 3 }, { rot: "~3", w: 1, cor: "b" }] }, { nome: "Lápis", partes: [{ rot: "4", w: 3 }] }], total: "8 = 4 + 4" } },
            { texto: "Cada pedaço vale 4. O lápis custa 4 reais (e a caneta, 7).",
              cena: { tipo: "barras", linhas: [{ nome: "Caneta", partes: [{ rot: "4", w: 3 }, { rot: "3", w: 1, cor: "b" }], fim: "= 7" }, { nome: "Lápis", partes: [{ rot: "4", w: 3 }], fim: "= 4" }] } }
          ] },
        { pts: 4, texto: "No sítio há galinhas e cabras. Ao todo são 10 cabeças e 28 pernas. Quantas cabras há?",
          cena: { tipo: "fila", itens: ["❓", "❓", "❓", "❓", "❓", "❓", "❓", "❓", "❓", "❓"], passo: 52, tam: 34, legenda: "10 animais, 28 pernas" },
          fichas: ["🐔|2 pernas", "🐐|4 pernas"], fichasRepetir: true,
          opcoes: ["2", "3", "4", "5", "6"], certa: 2,
          dica: "Imagine que os 10 animais são galinhas. Quantas pernas seriam?",
          passos: [
            { texto: "Imagine que todos são galinhas: 10 × 2 = 20 pernas. Faltam 28 − 20 = 8 pernas.",
              cena: { tipo: "fila", itens: ["🐔|2", "🐔|2", "🐔|2", "🐔|2", "🐔|2", "🐔|2", "🐔|2", "🐔|2", "🐔|2", "🐔|2"], passo: 52, tam: 34, legenda: "20 pernas: faltam 8" } },
            { texto: "Trocar uma galinha por uma cabra dá 2 pernas a mais. Para ganhar 8 pernas, troque 4.",
              cena: { tipo: "fila", itens: ["*🐐|4", "*🐐|4", "*🐐|4", "*🐐|4", "🐔|2", "🐔|2", "🐔|2", "🐔|2", "🐔|2", "🐔|2"], passo: 52, tam: 34, legenda: "16 + 12 = 28 pernas ✓" } }
          ] },
        { pts: 4, texto: "Numa sala há bancos de 2 lugares e bancos de 3 lugares. São 7 bancos e 17 lugares ao todo. Quantos bancos têm 3 lugares?",
          cena: { tipo: "fila", itens: ["?", "?", "?", "?", "?", "?", "?"], passo: 60, legenda: "7 bancos, 17 lugares" },
          fichas: ["2", "3"], fichasRepetir: true,
          opcoes: ["2", "3", "4", "5", "6"], certa: 1,
          dica: "Imagine que todos os bancos têm 2 lugares. Quantos lugares faltam?",
          passos: [
            { texto: "Se todos tivessem 2 lugares: 7 × 2 = 14. Faltam 17 − 14 = 3 lugares.",
              cena: { tipo: "fila", itens: ["2", "2", "2", "2", "2", "2", "2"], passo: 60, legenda: "14 lugares: faltam 3" } },
            { texto: "Cada banco de 3 tem 1 lugar a mais. Para ganhar 3 lugares, são 3 bancos de 3.",
              cena: { tipo: "fila", itens: ["*3", "*3", "*3", "2", "2", "2", "2"], passo: 60, legenda: "9 + 8 = 17 ✓" } }
          ] },
        { pts: 4, texto: "Pedro tem o dobro da idade de Luísa. Daqui a 4 anos, a soma das idades dos dois será 23. Quantos anos Luísa tem hoje?",
          cena: { tipo: "barras", linhas: [{ nome: "Luísa", partes: [{ rot: "L", w: 2 }] }, { nome: "Pedro", partes: [{ rot: "L", w: 2 }, { rot: "L", w: 2 }] }], total: "Hoje: quanto é a soma?" },
          opcoes: ["4", "5", "6", "7", "8"], certa: 1,
          dica: "Daqui a 4 anos, CADA um terá 4 anos a mais. Qual é a soma hoje?",
          passos: [
            { texto: "Daqui a 4 anos, os dois juntos ganham 4 + 4 = 8 anos. Hoje a soma é 23 − 8 = 15.",
              cena: { tipo: "barras", linhas: [{ nome: "Luísa", partes: [{ rot: "L", w: 2 }] }, { nome: "Pedro", partes: [{ rot: "L", w: 2 }, { rot: "L", w: 2 }] }], total: "Hoje: 3 pedaços = 15" } },
            { texto: "São 3 pedaços iguais que somam 15. Cada pedaço vale 5: Luísa tem 5 anos.",
              cena: { tipo: "barras", linhas: [{ nome: "Luísa", partes: [{ rot: "5", w: 2 }], fim: "= 5" }, { nome: "Pedro", partes: [{ rot: "5", w: 2 }, { rot: "5", w: 2 }], fim: "= 10" }] } }
          ] },
        { pts: 4, texto: "Três bonecas e duas bolas custam 26 reais. Uma boneca e duas bolas custam 14 reais. Quanto custa uma bola?",
          cena: { tipo: "balancas", balancas: [{ esq: ["🪆", "🪆", "🪆", "⚽", "⚽"], dir: "26" }, { esq: ["🪆", "⚽", "⚽"], dir: "14" }] },
          opcoes: ["3 reais", "4 reais", "5 reais", "6 reais", "7 reais"], certa: 1,
          dica: "Risque o que é igual nas duas compras. O que sobra?",
          passos: [
            { texto: "Risque 1 boneca e 2 bolas nas duas. Sobram 2 bonecas, que custam 26 − 14 = 12.",
              cena: { tipo: "balancas", balancas: [{ esq: ["~🪆", "*🪆", "*🪆", "~⚽", "~⚽"], dir: "26" }, { esq: ["~🪆", "~⚽", "~⚽"], dir: "14" }] } },
            { texto: "Cada boneca custa 6. Na segunda compra: 2 bolas = 14 − 6 = 8.",
              cena: { tipo: "balancas", balancas: [{ esq: ["⚽", "⚽"], dir: "8" }] } },
            { texto: "Uma bola custa 4 reais.",
              cena: { tipo: "balancas", balancas: [{ esq: ["*⚽"], dir: "4" }] } }
          ] },
        { pts: 5, texto: "Três caixas A, B e C são pesadas de duas em duas. A e B pesam 12 kg. B e C pesam 14 kg. A e C pesam 10 kg. Quanto pesa a caixa B?",
          cena: { tipo: "balancas", balancas: [{ esq: ["A", "B"], dir: "12" }, { esq: ["B", "C"], dir: "14" }, { esq: ["A", "C"], dir: "10" }] },
          opcoes: ["4 kg", "6 kg", "7 kg", "8 kg", "9 kg"], certa: 3,
          dica: "E se você colocasse tudo numa balança gigante?",
          passos: [
            { texto: "Junte as três pesagens: cada caixa aparece 2 vezes, e o peso é 12 + 14 + 10 = 36.",
              cena: { tipo: "balancas", balancas: [{ esq: ["A", "A", "B", "B", "C", "C"], dir: "36" }] } },
            { texto: "Metade de tudo: A, B e C juntas pesam 18.",
              cena: { tipo: "balancas", balancas: [{ esq: ["A", "B", "C"], dir: "18" }] } },
            { texto: "A e C juntas pesam 10. Risque as duas: B = 18 − 10 = 8 kg.",
              cena: { tipo: "balancas", balancas: [{ esq: ["~A", "*B", "~C"], dir: "18 − 10" }] } }
          ] },
        { pts: 5, texto: "Um copo cheio de suco pesa 500 gramas. Com metade do suco, o copo pesa 300 gramas. Quanto pesa o copo vazio?",
          cena: { tipo: "barras", unidade: 50, linhas: [{ nome: "Cheio", partes: [{ rot: "copo", w: 2, cor: "b" }, { rot: "½ suco", w: 3 }, { rot: "½ suco", w: 3 }], fim: "500" }, { nome: "Metade", partes: [{ rot: "copo", w: 2, cor: "b" }, { rot: "½ suco", w: 3 }], fim: "300" }] },
          opcoes: ["50 g", "100 g", "150 g", "200 g", "250 g"], certa: 1,
          dica: "Qual é a diferença entre as duas barras?",
          passos: [
            { texto: "A diferença é meio suco: 500 − 300 = 200 g.",
              cena: { tipo: "barras", unidade: 50, linhas: [{ nome: "Cheio", partes: [{ rot: "~copo", w: 2, cor: "b" }, { rot: "~½ suco", w: 3 }, { rot: "200", w: 3, cor: "c" }], fim: "500" }, { nome: "Metade", partes: [{ rot: "~copo", w: 2, cor: "b" }, { rot: "~½ suco", w: 3 }], fim: "300" }] } },
            { texto: "No copo com metade: copo + 200 = 300. O copo vazio pesa 100 g.",
              cena: { tipo: "barras", unidade: 50, linhas: [{ nome: "Metade", partes: [{ rot: "100", w: 2, cor: "b" }, { rot: "200", w: 3 }], fim: "= 300" }] } }
          ] },
        { pts: 5, texto: "Num jogo, cada acerto vale 5 pontos e cada erro tira 2 pontos. Luana respondeu 10 perguntas e fez 29 pontos. Quantas perguntas ela acertou?",
          cena: { tipo: "fila", itens: ["?", "?", "?", "?", "?", "?", "?", "?", "?", "?"], passo: 52, tam: 34, legenda: "10 perguntas, 29 pontos" },
          fichas: ["✅|+5", "❌|−2"], fichasRepetir: true,
          opcoes: ["5", "6", "7", "8", "9"], certa: 2,
          dica: "Teste uma alternativa: com 7 acertos, quantos erros? Quantos pontos?",
          passos: [
            { texto: "Teste 7 acertos: 7 × 5 = 35 pontos.",
              cena: { tipo: "fila", itens: ["✅", "✅", "✅", "✅", "✅", "✅", "✅", "?", "?", "?"], passo: 52, tam: 34, legenda: "7 acertos: +35" } },
            { texto: "São 3 erros: 3 × 2 = 6 pontos a menos. 35 − 6 = 29. Confere!",
              cena: { tipo: "fila", itens: ["✅", "✅", "✅", "✅", "✅", "✅", "✅", "❌", "❌", "❌"], passo: 52, tam: 34, legenda: "35 − 6 = 29 ✓" } }
          ] },
        { pts: 5, texto: "Triângulo + quadrado = 10. Quadrado + círculo = 13. Triângulo + círculo = 11. Quanto vale o quadrado?",
          cena: { tipo: "balancas", balancas: [{ esq: ["🔺", "🟦"], dir: "10" }, { esq: ["🟦", "🟢"], dir: "13" }, { esq: ["🔺", "🟢"], dir: "11" }] },
          opcoes: ["4", "5", "6", "7", "8"], certa: 2,
          dica: "Junte as três balanças numa só. Quantas vezes aparece cada figura?",
          passos: [
            { texto: "Juntando tudo, cada figura aparece 2 vezes: 10 + 13 + 11 = 34.",
              cena: { tipo: "balancas", balancas: [{ esq: ["🔺", "🔺", "🟦", "🟦", "🟢", "🟢"], dir: "34" }] } },
            { texto: "Metade: triângulo + quadrado + círculo = 17.",
              cena: { tipo: "balancas", balancas: [{ esq: ["🔺", "🟦", "🟢"], dir: "17" }] } },
            { texto: "Triângulo + círculo = 11. Risque os dois: quadrado = 17 − 11 = 6.",
              cena: { tipo: "balancas", balancas: [{ esq: ["~🔺", "*🟦", "~🟢"], dir: "17 − 11" }] } }
          ] },
        { pts: 5, texto: "Numa loja, 2 camisetas e 1 boné custam 50 reais. 1 camiseta e 2 bonés custam 40 reais. Quanto custam 1 camiseta e 1 boné juntos?",
          cena: { tipo: "balancas", balancas: [{ esq: ["👕", "👕", "🧢"], dir: "50" }, { esq: ["👕", "🧢", "🧢"], dir: "40" }] },
          opcoes: ["25 reais", "30 reais", "35 reais", "40 reais", "45 reais"], certa: 1,
          dica: "Junte as duas compras. Quantas camisetas e quantos bonés você tem?",
          passos: [
            { texto: "Juntando as duas compras: 3 camisetas e 3 bonés por 50 + 40 = 90.",
              cena: { tipo: "balancas", balancas: [{ esq: ["👕", "🧢", "👕", "🧢", "👕", "🧢"], dir: "90" }] } },
            { texto: "Separe em 3 pares iguais de camiseta e boné: cada par custa 90 ÷ 3 = 30.",
              cena: { tipo: "balancas", balancas: [{ esq: ["*👕", "*🧢"], dir: "30" }] } }
          ] }
      ],
      chefe: { pts: 5, texto: "No planeta Zog há dois tipos de robôs. Um tipo tem 2 antenas e 3 rodas. O outro tem 1 antena e 5 rodas. Ao todo, os robôs têm 8 antenas e 26 rodas. Quantos robôs têm só 1 antena?",
        cena: { tipo: "fila", itens: ["🤖|2 antenas, 3 rodas", "👾|1 antena, 5 rodas"], passo: 190, legenda: "Total: 8 antenas e 26 rodas" },
        opcoes: ["1", "2", "3", "4", "5"], certa: 3,
        dica: "Teste as alternativas: com 4 robôs de 1 antena, quantas antenas sobram?",
        passos: [
          { texto: "Teste 4 robôs de 1 antena: usam 4 antenas. Sobram 8 − 4 = 4 antenas, que são 2 robôs de 2 antenas.",
            cena: { tipo: "fila", itens: ["👾|1", "👾|1", "👾|1", "👾|1", "🤖|2", "🤖|2"], passo: 66, legenda: "antenas: 4 + 4 = 8 ✓" } },
          { texto: "Agora as rodas: 4 × 5 + 2 × 3 = 20 + 6 = 26. Confere! São 4 robôs de 1 antena.",
            cena: { tipo: "fila", itens: ["*👾|5", "*👾|5", "*👾|5", "*👾|5", "🤖|3", "🤖|3"], passo: 66, legenda: "rodas: 20 + 6 = 26 ✓" } }
        ] }
    },
    {
      id: "logica",
      nome: "Detetive",
      chave: "Lógica com pistas",
      icone: "🔍",
      truque: "Comece pela pista que decide alguma coisa, e risque o que não pode.",
      licao: [
        { texto: "Ana, Bia e Caio têm um gato, um cachorro e um peixe, um animal cada. Monte uma tabela de detetive.",
          cena: { tipo: "tabela", linhas: ["Ana", "Bia", "Caio"], colunas: ["🐱", "🐶", "🐟"] } },
        { texto: "Pista: Ana não tem cachorro nem peixe. Marque ✗ e o que sobra é ✓: Ana tem o gato!",
          cena: { tipo: "tabela", linhas: ["Ana", "Bia", "Caio"], colunas: ["🐱", "🐶", "🐟"], marcas: { "0,0": "v", "0,1": "x", "0,2": "x", "1,0": "x", "2,0": "x" } } },
        { texto: "Pista: Bia não tem peixe. Então Bia tem o cachorro, e o peixe é do Caio.",
          cena: { tipo: "tabela", linhas: ["Ana", "Bia", "Caio"], colunas: ["🐱", "🐶", "🐟"], marcas: { "0,0": "v", "0,1": "x", "0,2": "x", "1,0": "x", "1,1": "v", "1,2": "x", "2,0": "x", "2,1": "x", "2,2": "v" } } },
        { texto: "Se a pista fala de ordem (antes, depois, acima), desenhe uma fila. Se alguém mente, teste um culpado de cada vez.",
          cena: { tipo: "fila", itens: ["🧒|1º", "👧|2º", "🧑|3º", "👦|4º"] } }
      ],
      questoes: [
        { pts: 3, texto: "Quatro amigos estão numa fila. Fábio é o primeiro. Duda está logo atrás de Eli. Gabi não é a última. Quem é o último da fila?",
          cena: { tipo: "fila", itens: ["🧒|Fábio", "?", "?", "?"], legenda: "1º  →  último" },
          fichas: ["👧|Duda", "👦|Eli", "👩|Gabi"],
          opcoes: ["Fábio", "Gabi", "Eli", "Duda", "Não dá para saber"], certa: 3,
          dica: "Eli e Duda andam sempre grudados. Onde cabe a Gabi?",
          passos: [
            { texto: "Tentativa 1: Eli e Duda logo depois do Fábio. Aí a Gabi seria a última. Não pode!",
              cena: { tipo: "fila", itens: ["🧒|Fábio", "👦|Eli", "👧|Duda", "~👩|Gabi"] } },
            { texto: "Tentativa 2: Gabi em 2º, depois Eli e Duda. Funciona! O último é Duda.",
              cena: { tipo: "fila", itens: ["🧒|Fábio", "👩|Gabi", "👦|Eli", "*👧|Duda"] } }
          ] },
        { pts: 3, texto: "Três crianças usam camisetas azul, verde e vermelha. Léo não usa azul. Mia usa verde. Qual é a cor da camiseta de Nico?",
          cena: { tipo: "tabela", linhas: ["Léo", "Mia", "Nico"], colunas: ["🔵", "🟢", "🔴"] },
          fichas: ["✓", "✗"], fichasRepetir: true,
          opcoes: ["Azul", "Verde", "Vermelha", "Azul ou vermelha", "Não dá para saber"], certa: 0,
          dica: "Comece pela pista que já decide alguma coisa: a da Mia.",
          passos: [
            { texto: "Mia usa verde: ✓ no verde da Mia e ✗ no resto da linha e da coluna.",
              cena: { tipo: "tabela", linhas: ["Léo", "Mia", "Nico"], colunas: ["🔵", "🟢", "🔴"], marcas: { "1,1": "v", "1,0": "x", "1,2": "x", "0,1": "x", "2,1": "x" } } },
            { texto: "Léo não usa azul, então usa vermelha. Sobra o azul para o Nico.",
              cena: { tipo: "tabela", linhas: ["Léo", "Mia", "Nico"], colunas: ["🔵", "🟢", "🔴"], marcas: { "1,1": "v", "1,0": "x", "1,2": "x", "0,1": "x", "2,1": "x", "0,0": "x", "0,2": "v", "2,2": "x", "2,0": "v" } } }
          ] },
        { pts: 3, texto: "Bruno é mais alto que Caio. Caio é mais alto que Davi. Quem é o mais baixo dos três?",
          cena: { tipo: "fila", itens: ["?", "?", "?"], legenda: "mais alto  →  mais baixo" },
          fichas: ["🧑|Bruno", "👦|Caio", "🧒|Davi"],
          opcoes: ["Bruno", "Caio", "Davi", "Caio ou Davi", "Não dá para saber"], certa: 2,
          dica: "Coloque os três numa fila, do mais alto para o mais baixo.",
          passos: [
            { texto: "Bruno vem antes de Caio, e Caio antes de Davi. O mais baixo é Davi.",
              cena: { tipo: "fila", itens: ["🧑|Bruno", "👦|Caio", "*🧒|Davi"], legenda: "mais alto  →  mais baixo" } }
          ] },
        { pts: 3, texto: "Num prédio de 4 andares mora uma pessoa por andar. Rita mora acima de Tom e abaixo de Uli. Vera mora no último andar. Quem mora no primeiro andar?",
          cena: { tipo: "fila", vertical: true, itens: ["?", "?", "?", "?"], andares: ["4º", "3º", "2º", "1º"] },
          fichas: ["👧|Rita", "👦|Tom", "🧑|Uli", "👩|Vera"],
          opcoes: ["Rita", "Tom", "Uli", "Vera", "Não dá para saber"], certa: 1,
          dica: "Comece pela Vera: onde ela mora?",
          passos: [
            { texto: "Vera mora no último andar, o 4º.",
              cena: { tipo: "fila", vertical: true, itens: ["👩|Vera", "?", "?", "?"], andares: ["4º", "3º", "2º", "1º"] } },
            { texto: "Uli fica acima de Rita, e Rita acima de Tom. Tom mora no 1º andar.",
              cena: { tipo: "fila", vertical: true, itens: ["👩|Vera", "🧑|Uli", "👧|Rita", "*👦|Tom"], andares: ["4º", "3º", "2º", "1º"] } }
          ] },
        { pts: 3, texto: "Ana tirou nota maior que Bruna. Carla tirou nota menor que Dora e maior que Ana. Quem tirou a segunda maior nota?",
          cena: { tipo: "fila", itens: ["?", "?", "?", "?"], legenda: "menor nota  →  maior nota" },
          fichas: ["👩|Ana", "👧|Bruna", "🧒|Carla", "👱|Dora"],
          opcoes: ["Ana", "Bruna", "Carla", "Dora", "Não dá para saber"], certa: 2,
          dica: "Monte a fila das notas, da menor para a maior.",
          passos: [
            { texto: "Bruna, depois Ana, depois Carla, depois Dora. A segunda maior nota é da Carla.",
              cena: { tipo: "fila", itens: ["👧|Bruna", "👩|Ana", "*🧒|Carla", "👱|Dora"], legenda: "menor nota  →  maior nota" } }
          ] },
        { pts: 4, texto: "Três caixas têm etiquetas: \"balas\", \"chicletes\" e \"misturado\". Todas as etiquetas estão erradas. A caixa com etiqueta \"balas\" tem só chicletes. O que tem a caixa com etiqueta \"chicletes\"?",
          cena: { tipo: "tabela", margem: 150, linhas: ["etiqueta balas", "etiqueta chicletes", "etiqueta misturado"], colunas: ["só 🍬", "só 🟣", "🍬+🟣"] },
          fichas: ["✓", "✗"], fichasRepetir: true,
          opcoes: ["Só balas", "Só chicletes", "Balas e chicletes misturados", "Está vazia", "Não dá para saber"], certa: 2,
          dica: "O que a caixa com etiqueta \"misturado\" NÃO pode ter?",
          passos: [
            { texto: "A caixa \"balas\" tem só chicletes. Como toda etiqueta está errada, marque ✗ onde a etiqueta diria a verdade.",
              cena: { tipo: "tabela", margem: 150, linhas: ["etiqueta balas", "etiqueta chicletes", "etiqueta misturado"], colunas: ["só 🍬", "só 🟣", "🍬+🟣"], marcas: { "0,1": "v", "0,0": "x", "0,2": "x", "1,1": "x", "2,1": "x", "2,2": "x" } } },
            { texto: "A caixa \"misturado\" só pode ter balas. Sobra a mistura para a caixa \"chicletes\".",
              cena: { tipo: "tabela", margem: 150, linhas: ["etiqueta balas", "etiqueta chicletes", "etiqueta misturado"], colunas: ["só 🍬", "só 🟣", "🍬+🟣"], marcas: { "0,1": "v", "0,0": "x", "0,2": "x", "1,1": "x", "2,1": "x", "2,2": "x", "2,0": "v", "1,0": "x", "1,2": "v" } } }
          ] },
        { pts: 4, texto: "Neste quadriculado, cada linha e cada coluna deve ter os números 1, 2 e 3. Qual número vai na casa amarela?",
          cena: { tipo: "grade", celulas: [["1", "", ""], ["", "3", ""], ["", "", "2"]], destaque: [[2, 0]] },
          fichas: ["1", "2", "3"], fichasRepetir: true,
          opcoes: ["1", "2", "3", "Pode ser 1 ou 3", "Não dá para saber"], certa: 2,
          dica: "Olhe a casa do canto de cima à direita: a linha já tem 1, e a coluna já tem 2.",
          passos: [
            { texto: "Canto de cima à direita: não pode ser 1 (linha) nem 2 (coluna). É 3! A linha de cima fica 1, 2, 3.",
              cena: { tipo: "grade", celulas: [["1", "2", "3"], ["", "3", ""], ["", "", "2"]], destaque: [[0, 2]] } },
            { texto: "Coluna do meio: já tem 2 e 3, então embaixo vai 1. A linha de baixo fica ?, 1, 2: a casa amarela é 3.",
              cena: { tipo: "grade", celulas: [["1", "2", "3"], ["", "3", ""], ["3", "1", "2"]], destaque: [[2, 0]] } }
          ] },
        { pts: 4, texto: "Um dos três irmãos comeu o bolo. Léo diz: \"Foi a Mia.\" Mia diz: \"Não fui eu.\" Nico diz: \"Não fui eu.\" Só um deles diz a verdade. Quem comeu o bolo?",
          cena: { tipo: "tabela", margem: 130, linhas: ["Se foi Léo", "Se foi Mia", "Se foi Nico"], colunas: ["Léo", "Mia", "Nico"] },
          fichas: ["✓", "✗"], fichasRepetir: true,
          opcoes: ["Léo", "Mia", "Nico", "Léo ou Nico", "Não dá para saber"], certa: 2,
          dica: "Teste um culpado de cada vez. Quantos estariam dizendo a verdade?",
          passos: [
            { texto: "Para cada suspeito, marque ✓ em quem diria a verdade e ✗ em quem mentiria.",
              cena: { tipo: "tabela", margem: 130, linhas: ["Se foi Léo", "Se foi Mia", "Se foi Nico"], colunas: ["Léo", "Mia", "Nico"], marcas: { "0,0": "x", "0,1": "v", "0,2": "v", "1,0": "v", "1,1": "x", "1,2": "v", "2,0": "x", "2,1": "v", "2,2": "x" } } },
            { texto: "Só na linha do Nico aparece exatamente UM ✓. Foi o Nico!",
              cena: { tipo: "fila", itens: ["🧒|Léo", "👧|Mia", "*🍰|Nico"] } }
          ] },
        { pts: 4, texto: "Quatro crianças sentam numa mesa redonda com 4 cadeiras. Ana está em frente a Beto. Caio está à direita de Ana. Quem está à esquerda de Ana?",
          cena: { tipo: "roda", lugares: ["👩|Ana", "?", "?", "?"] },
          fichas: ["🧑|Beto", "🧒|Caio", "👦|Davi"],
          opcoes: ["Beto", "Caio", "Davi", "Beto ou Davi", "Não dá para saber"], certa: 2,
          dica: "Quem está em frente de Ana pode estar ao lado dela?",
          passos: [
            { texto: "Beto fica em frente a Ana. Os dois lugares ao lado de Ana ficam para Caio e Davi.",
              cena: { tipo: "roda", lugares: ["👩|Ana", "?", "🧑|Beto", "?"] } },
            { texto: "Ana senta olhando para a mesa. Caio está à direita dela, então Davi fica do outro lado: à esquerda da Ana.",
              cena: { tipo: "roda", lugares: ["👩|Ana", "*👦|Davi", "🧑|Beto", "🧒|Caio"], nota: "Ana olha para a mesa" } }
          ] },
        { pts: 4, texto: "Quatro times jogaram um campeonato. O Azul ficou à frente do Verde. O Amarelo ficou logo atrás do Azul. O Vermelho não foi nem o primeiro nem o último. Quem ficou em último?",
          cena: { tipo: "fila", itens: ["?|1º", "?|2º", "?|3º", "?|4º"] },
          fichas: ["🔵|Azul", "🟢|Verde", "🟡|Amarelo", "🔴|Vermelho"],
          opcoes: ["Azul", "Verde", "Amarelo", "Vermelho", "Não dá para saber"], certa: 1,
          dica: "Quem pode ficar em 1º lugar? Teste cada time.",
          passos: [
            { texto: "Verde e Amarelo ficam atrás do Azul, e o Vermelho não é o 1º. Só o Azul pode ser o primeiro, com o Amarelo logo atrás.",
              cena: { tipo: "fila", itens: ["🔵|1º", "🟡|2º", "?|3º", "?|4º"] } },
            { texto: "O Vermelho não é o último, então fica em 3º. O Verde é o último.",
              cena: { tipo: "fila", itens: ["🔵|1º", "🟡|2º", "🔴|3º", "*🟢|4º"] } }
          ] },
        { pts: 5, texto: "Lia, Mel e Nina têm 8, 9 e 10 anos, não nessa ordem. Lia é mais velha que Mel e mais velha que Nina. Nina não tem 8 anos. Quantos anos tem Mel?",
          cena: { tipo: "tabela", linhas: ["Lia", "Mel", "Nina"], colunas: ["8", "9", "10"] },
          fichas: ["✓", "✗"], fichasRepetir: true,
          opcoes: ["8", "9", "10", "8 ou 9", "Não dá para saber"], certa: 0,
          dica: "Lia é mais velha que as outras duas. Quantos anos ela tem?",
          passos: [
            { texto: "Lia é a mais velha de todas: Lia tem 10.",
              cena: { tipo: "tabela", linhas: ["Lia", "Mel", "Nina"], colunas: ["8", "9", "10"], marcas: { "0,2": "v", "0,0": "x", "0,1": "x", "1,2": "x", "2,2": "x" } } },
            { texto: "Nina não tem 8, então Nina tem 9. Sobra o 8 para a Mel.",
              cena: { tipo: "tabela", linhas: ["Lia", "Mel", "Nina"], colunas: ["8", "9", "10"], marcas: { "0,2": "v", "0,0": "x", "0,1": "x", "1,2": "x", "2,2": "x", "2,0": "x", "2,1": "v", "1,1": "x", "1,0": "v" } } }
          ] },
        { pts: 5, texto: "Cinco corredores, A, B, C, D e E, terminaram uma corrida sem empates. A chegou antes de B, mas depois de C. D chegou logo depois de B. E não foi nem o primeiro nem o último. Quem ganhou a corrida?",
          cena: { tipo: "fila", itens: ["?|1º", "?|2º", "?|3º", "?|4º", "?|5º"], passo: 70 },
          fichas: ["A", "B", "C", "D", "E"],
          opcoes: ["A", "B", "C", "D", "E"], certa: 2,
          dica: "Quem chegou antes de todos os outros? Risque quem não pode ser o 1º.",
          passos: [
            { texto: "Monte o trem: C vem antes de A, A antes de B, e D grudado logo depois de B.",
              cena: { tipo: "fila", itens: ["C", "A", "B", "D"], passo: 70, legenda: "C → A → B D" } },
            { texto: "E não pode ser o 1º. Então o primeiro é C! (O E entra no meio do trem.)",
              cena: { tipo: "fila", itens: ["*C|1º", "A|2º", "E|3º", "B|4º", "D|5º"], passo: 70, legenda: "uma das ordens possíveis: C sempre vence" } }
          ] },
        { pts: 5, texto: "Numa ilha, os cavaleiros sempre dizem a verdade e os patifes sempre mentem. Pedro diz: \"Eu e o Rui somos patifes.\" O que são Pedro e Rui?",
          cena: { tipo: "fila", itens: ["🤴|Pedro", "🧑|Rui"], passo: 120, legenda: "Pedro: \"Nós dois somos patifes.\"" },
          opcoes: ["Pedro é patife e Rui é cavaleiro", "Pedro é cavaleiro e Rui é patife", "Os dois são cavaleiros", "Os dois são patifes", "Não dá para saber"], certa: 0,
          dica: "Um cavaleiro poderia dizer \"eu sou patife\"?",
          passos: [
            { texto: "Se Pedro fosse cavaleiro, a frase seria verdade e ele seria patife. Impossível! Pedro é patife.",
              cena: { tipo: "tabela", margem: 170, largura: 150, linhas: ["Pedro cavaleiro?", "Pedro patife?"], colunas: ["a frase é..."], marcas: { "0,0": "x", "1,0": "mentira" } } },
            { texto: "Patife mente: então NÃO são os dois patifes. Como Pedro é patife, Rui é cavaleiro.",
              cena: { tipo: "fila", itens: ["🦹|Pedro", "*🛡️|Rui"], passo: 120 } }
          ] },
        { pts: 5, texto: "Cinco cartas com os números 1, 2, 3, 4 e 5 estão numa fila. A soma das duas primeiras é 3. A carta do meio é par. A última carta é maior que a quarta. Qual é o número da quarta carta?",
          cena: { tipo: "fila", itens: ["?|1ª", "?|2ª", "?|3ª", "?|4ª", "?|5ª"], passo: 70 },
          fichas: ["1", "2", "3", "4", "5"],
          opcoes: ["1", "2", "3", "4", "5"], certa: 2,
          dica: "Quais duas cartas somam 3?",
          passos: [
            { texto: "Só 1 + 2 dá 3. As duas primeiras são 1 e 2.",
              cena: { tipo: "fila", itens: ["1|1ª", "2|2ª", "?|3ª", "?|4ª", "?|5ª"], passo: 70 } },
            { texto: "Sobram 3, 4 e 5. A do meio é par: 4. A última é maior que a quarta: 3 e depois 5.",
              cena: { tipo: "fila", itens: ["1|1ª", "2|2ª", "4|3ª", "*3|4ª", "5|5ª"], passo: 70 } }
          ] },
        { pts: 5, texto: "Igor, Júlia, Kátia e Léo têm um animal cada: gato, cão, peixe e pássaro. O animal de Igor não tem pelos. O animal de Júlia voa. Kátia não tem gato. Quem tem o cão?",
          cena: { tipo: "tabela", linhas: ["Igor", "Júlia", "Kátia", "Léo"], colunas: ["🐱", "🐶", "🐟", "🐦"] },
          fichas: ["✓", "✗"], fichasRepetir: true,
          opcoes: ["Igor", "Júlia", "Kátia", "Léo", "Não dá para saber"], certa: 2,
          dica: "Comece pela Júlia: qual animal voa?",
          passos: [
            { texto: "Júlia tem o pássaro. Igor tem animal sem pelos, e o pássaro já foi: Igor tem o peixe.",
              cena: { tipo: "tabela", linhas: ["Igor", "Júlia", "Kátia", "Léo"], colunas: ["🐱", "🐶", "🐟", "🐦"], marcas: { "1,3": "v", "1,0": "x", "1,1": "x", "1,2": "x", "0,2": "v", "0,0": "x", "0,1": "x", "0,3": "x", "2,2": "x", "3,2": "x", "2,3": "x", "3,3": "x" } } },
            { texto: "Kátia não tem gato, então tem o cão. Léo fica com o gato.",
              cena: { tipo: "tabela", linhas: ["Igor", "Júlia", "Kátia", "Léo"], colunas: ["🐱", "🐶", "🐟", "🐦"], marcas: { "1,3": "v", "1,0": "x", "1,1": "x", "1,2": "x", "0,2": "v", "0,0": "x", "0,1": "x", "0,3": "x", "2,2": "x", "3,2": "x", "2,3": "x", "3,3": "x", "2,0": "x", "2,1": "v", "3,0": "v", "3,1": "x" } } }
          ] }
      ],
      chefe: { pts: 5, texto: "Ana, Beto, Caio, Duda e Eva sentam em volta de uma mesa redonda. Ana está ao lado de Beto. Caio não está ao lado de Ana. Duda não está ao lado de Beto. Eva não está ao lado de Ana nem de Beto. Quem está ao lado de Eva?",
        cena: { tipo: "roda", lugares: ["👩|Ana", "🧑|Beto", "?", "?", "?"] },
        fichas: ["🧒|Caio", "👧|Duda", "👱|Eva"],
        opcoes: ["Ana e Beto", "Beto e Caio", "Caio e Duda", "Ana e Duda", "Beto e Duda"], certa: 2,
        dica: "Ana tem dois vizinhos. Um é o Beto. Quem pode ser o outro?",
        passos: [
          { texto: "O outro vizinho de Ana não pode ser Caio nem Eva. Então é Duda.",
            cena: { tipo: "roda", lugares: ["👩|Ana", "🧑|Beto", "?", "?", "*👧|Duda"] } },
          { texto: "Eva não pode ficar ao lado de Beto, então fica ao lado de Duda. Caio fica entre Beto e Eva.",
            cena: { tipo: "roda", lugares: ["👩|Ana", "🧑|Beto", "🧒|Caio", "*👱|Eva", "👧|Duda"] } }
        ] }
    },
    { id: "espacial", nome: "Mundo dos Cubos", chave: "Visão espacial 3D", icone: "🧊", emBreve: true },
    { id: "pecas", nome: "Quebra-Cabeça", chave: "Montar e encaixar peças", icone: "🧩", emBreve: true },
    { id: "caminhos", nome: "Labirinto", chave: "Caminhos e medidas", icone: "🗺️", emBreve: true },
    { id: "contas", nome: "Contas Rápidas", chave: "Contas e sentido numérico", icone: "🔢", emBreve: true },
    { id: "padroes", nome: "Ciclos", chave: "Padrões, ciclos e simulação", icone: "🔁", emBreve: true },
    { id: "espelho", nome: "Espelho Mágico", chave: "Espelhar, girar, dobrar", icone: "🪞", emBreve: true },
    { id: "igualar", nome: "Divide e Iguala", chave: "Igualar, total e casos", icone: "🤝", emBreve: true },
    { id: "contagem", nome: "Conta Tudo", chave: "Contar com organização", icone: "🧮", emBreve: true }
  ]
};
