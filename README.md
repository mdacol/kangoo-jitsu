# Kangoo-jitsu

Jogo de treino para o **Canguru de Matemática** (Kangourou sans Frontières), em português.

Cada fase treina uma **chave de resolução**, a ideia que destrava um tipo de questão da prova.
As chaves vieram da análise das provas de 2021 a 2026 dos níveis P e E.

## Como jogar

Não precisa instalar nada: abra o arquivo `index.html` no navegador.
O progresso de cada jogador fica salvo no próprio navegador.

## Teste de nível

Depois de digitar o nome, o jogador faz 6 desafios curtos (sem pontos). O resultado escolhe o modo:

- 🌱 Iniciante (0 a 4 de 12): lição completa, ajuda do Kangu grátis, solução sempre aberta, mais tempo.
- 🌿 Médio (5 a 8): lição completa, ajuda vale metade, solução depois de cada questão.
- 🌳 Avançado (9 a 12): lição resumida, desenho só se pedir, solução só se errar ou pedir, menos tempo.

O modo pode ser trocado no mapa, ou o teste refeito.

No modo 🌱 Iniciante a questão é apresentada para ensinar a organizar o pensamento:

- **O que se pede** aparece em destaque no alto: a criança lê primeiro o que precisa descobrir.
- As outras frases do enunciado viram **pistas numeradas**. Ao tocar numa pista, ela fica marcada como usada.
- Nas questões de ordem, fila, prédio ou mesa, há **fichas para arrastar** (os nomes, cores, cartas ou animais)
  até as casas "?" do desenho. Também dá para tocar na ficha e depois na casa.
  Nas tabelas de detetive as fichas são ✓ e ✗, no quadriculado são números, e nas barras são valores.
  Na balança, o raciocínio continua sendo riscar o que é igual dos dois lados.
- As alternativas ficam num quadro pequeno, no canto, sem destaque.

## Como funciona uma fase

1. Lição ilustrada, passo a passo, com o truque da chave e o mascote Kangu.
2. Cinco questões sorteadas de um banco de 15 (duas de 3 pontos, duas de 4 e uma de 5).
3. Um chefe no final.

Cada questão vem com um desenho (balanças, barras, filas, mesas, tabelas de detetive) que a criança
usa como rascunho: tocar nos itens risca, arrastar muda de lugar, tocar nas casas marca ✓ ou ✗,
e o botão "↺ Recomeçar" volta o desenho ao início. Depois de responder, a solução
aparece em passos ilustrados ("Como pensar").

- Bônus de rapidez: +1 ponto (3 e 4 pontos) ou +2 (5 pontos) se responder dentro do tempo.
- Ajuda do Kangu: uma pergunta que puxa o primeiro passo, mas a questão passa a valer metade.
- Estrelas: 1 com 3 acertos, 2 com 4 acertos, 3 com 5 acertos sem dica.
- Estrelas liberam a próxima fase e novos avatares. Há medalhas e ranking entre jogadores.

## Conteúdo

- `data/nivel-E.js`: fases e questões do nível E (5º e 6º anos), com desenhos e passos.
- `data/teste-E.js`: os 6 desafios do teste de nível E.
- `cenas.js`: desenha as cenas (balanças, barras, filas, prédio, mesa redonda, tabela, quadriculado).
- Todas as questões são originais, no estilo da prova. As provas oficiais têm direitos reservados
  e não fazem parte deste repositório.

## Situação

Protótipo. Prontas: Balança Mágica (equações com figuras) e Detetive (lógica com pistas), nível E.
As outras oito fases do nível E e os demais níveis estão em construção.
