# Kangoo-jitsu

Jogo de treino para o **Canguru de Matemática** (Kangourou sans Frontières), em português.

Cada fase treina uma **chave de resolução**, a ideia que destrava um tipo de questão da prova.
As chaves vieram da análise das provas de 2021 a 2026 dos níveis P e E.

## Como jogar

Não precisa instalar nada: abra o arquivo `index.html` no navegador.
O progresso de cada jogador fica salvo no próprio navegador.

## Como funciona uma fase

1. Lição curta com o truque da chave.
2. Cinco questões sorteadas de um banco de 15 (duas de 3 pontos, duas de 4 e uma de 5).
3. Um chefe no final.

- Bônus de rapidez: +1 ponto (3 e 4 pontos) ou +2 (5 pontos) se responder dentro do tempo.
- Dica: mostra o primeiro passo, mas a questão passa a valer metade.
- Estrelas: 1 com 3 acertos, 2 com 4 acertos, 3 com 5 acertos sem dica.
- Estrelas liberam a próxima fase e novos avatares. Há medalhas e ranking entre jogadores.

## Conteúdo

- `data/nivel-E.js`: fases e questões do nível E (5º e 6º anos).
- Todas as questões são originais, no estilo da prova. As provas oficiais têm direitos reservados
  e não fazem parte deste repositório.

## Situação

Protótipo. Prontas: Balança Mágica (equações com figuras) e Detetive (lógica com pistas), nível E.
As outras oito fases do nível E e os demais níveis estão em construção.
