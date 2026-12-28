# Signos inteiros e casas iguais

Compare as 12 cúspides e a posição de dez astros no mesmo mapa. Informe a data e a hora em UTC e as coordenadas. Sem local, calcule as longitudes geocêntricas. Tudo roda no navegador.

[Calculadora de casas por signos inteiros e casas iguais · FatePal](https://prcrecluse.github.io/fatepal/pt-br/houses/) · [English](https://prcrecluse.github.io/fatepal/houses/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/houses/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/houses/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/houses/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/houses/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/houses/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/houses/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/houses/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/houses/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/houses/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/houses/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/houses/index.md)

Converta a hora local para UTC e confira a data. Se o relógio voltou uma hora, identifique qual ocorrência do horário usar. O cálculo é local. Esta página não salva seus dados nem os inclui na URL.

## Taipé · Por que Vênus passa para a casa anterior?

Em Taipé, 9 de abril de 2024 às 02:00 (UTC+08:00) corresponde a 8 de abril às 18:00:00 UTC. Use 25.033° N e 121.5654° L. O Ascendente está em 307.73473863°, ou 7.73473863° de Aquário. O sistema de signos inteiros começa a primeira casa no início de Aquário, em 300°. O de casas iguais começa no próprio Ascendente.

A longitude de Vênus permanece em 4.42743609°. Em signos inteiros, a casa 3 começa em 0°. Em casas iguais, a casa 2 começa em 337.73473863°, atravessa 0° e termina logo antes de 7.73473863°. Vênus está nesse intervalo. Plutão passa da casa 1 para a 12. Os oito astros restantes mantêm suas casas.

| Astro | Longitude | Signo | Signos inteiros | Casas iguais |
| --- | --- | --- | --- | --- |
| Sol | 19.386169234202555° | Áries | 3 | 3 |
| Lua | 19.183407417781382° | Áries | 3 | 3 |
| Mercúrio | 24.804845298367695° | Áries | 3 | 3 |
| Vênus | 4.427436087322974° | Áries | 3 | 2 |
| Marte | 343.0402106413709° | Peixes | 2 | 2 |
| Júpiter | 49.04157185247101° | Touro | 4 | 4 |
| Saturno | 344.45219616504414° | Peixes | 2 | 2 |
| Urano | 51.170277139901884° | Touro | 4 | 4 |
| Netuno | 358.1927736424227° | Peixes | 2 | 2 |
| Plutão | 301.9671437120037° | Aquário | 1 | 12 |

Ascendente 307.7347386321086° · Meio do Céu 231.47417551575214°

### As 12 cúspides

Graus a partir de 0° de Áries. Cada intervalo inclui seu início e exclui o ponto final.

| Casa | Signos inteiros | Casas iguais |
| --- | --- | --- |
| 1 | 300° | 307.7347386321086° |
| 2 | 330° | 337.7347386321086° |
| 3 | 0° | 7.734738632108588° |
| 4 | 30° | 37.73473863210859° |
| 5 | 60° | 67.73473863210859° |
| 6 | 90° | 97.73473863210859° |
| 7 | 120° | 127.73473863210859° |
| 8 | 150° | 157.7347386321086° |
| 9 | 180° | 187.7347386321086° |
| 10 | 210° | 217.7347386321086° |
| 11 | 240° | 247.7347386321086° |
| 12 | 270° | 277.7347386321086° |

### Vênus · Campos de origem

Os caminhos em trace começam na raiz deste JSON. As referências dos aspectos dentro de chart têm como ponto de partida o próprio chart.

```
{
  "body": "Venus",
  "longitude": 4.427436087322974,
  "longitudeRef": "/chart/positions/3/longitude",
  "ascendant": 307.7347386321086,
  "ascendantRef": "/chart/angles/ascendant",
  "wholeSign": {
    "house": 3,
    "houseRef": "/comparison/positions/3/wholeSignHouse",
    "firstCusp": 300,
    "firstCuspRef": "/comparison/wholeSignCusps/0/longitude",
    "intervalHouse": 3,
    "formulaHouse": 3,
    "arcDegrees": 64.42743608732297,
    "nearestCuspDegrees": 4.427436087322974,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 0,
      "endExclusive": 30,
      "startRef": "/comparison/wholeSignCusps/2/longitude",
      "endRef": "/comparison/wholeSignCusps/3/longitude"
    }
  },
  "equal": {
    "house": 2,
    "houseRef": "/comparison/positions/3/equalHouse",
    "firstCusp": 307.7347386321086,
    "firstCuspRef": "/comparison/equalCusps/0/longitude",
    "intervalHouse": 2,
    "formulaHouse": 2,
    "arcDegrees": 56.692697455214386,
    "nearestCuspDegrees": 3.307302544785614,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 337.7347386321086,
      "endExclusive": 7.734738632108588,
      "startRef": "/comparison/equalCusps/1/longitude",
      "endRef": "/comparison/equalCusps/2/longitude"
    }
  },
  "changed": true
}
```

## Qual das duas ocorrências de 23:30 em Cuiabá usar?

Em Cuiabá, nas coordenadas −15.6°, −56.1°, o horário de 23:30 ocorreu duas vezes em 16 de fevereiro de 2019. Com UTC−03:00, o instante é 02:30 UTC do dia 17. Com UTC−04:00, é 03:30 UTC. Se faltar o fuso horário exato, examine as duas possibilidades.

O Ascendente passa de 225.376448° em Escorpião para 241.316977° em Sagitário. Mercúrio ocupa a casa 5 e depois a 4 em signos inteiros. Em casas iguais permanece na casa 4. Na primeira ocorrência, três astros mudam de casa ao trocar o sistema. Na segunda, os dez mantêm suas casas.

[Guia de horários de Cuiabá](https://prcrecluse.github.io/fatepal/pt-br/guides/) · [JSON](https://prcrecluse.github.io/fatepal/pt-br/guides/example.json)

### Cuiabá 23:30 · UTC−03

2019-02-16T23:30:00-03:00 = 2019-02-17T02:30:00Z

- Ascendente · 225.37644850616238°

- Mercúrio · Longitude · 341.89160852133955°

- Signos inteiros → Casas iguais · 5 → 4

- Mudanças · 3 / 10

```
printf '%s\n' '{"datetime":"2019-02-17T02:30:00Z","latitude":-15.6,"longitude":-56.1}' | node experiments/house-comparison/run.mjs --trace Mercury
```

### Cuiabá 23:30 · UTC−04

2019-02-16T23:30:00-04:00 = 2019-02-17T03:30:00Z

- Ascendente · 241.3169777449922°

- Mercúrio · Longitude · 341.9637171367675°

- Signos inteiros → Casas iguais · 4 → 4

- Mudanças · 0 / 10

```
printf '%s\n' '{"datetime":"2019-02-17T03:30:00Z","latitude":-15.6,"longitude":-56.1}' | node experiments/house-comparison/run.mjs --trace Mercury
```

## Como calcular as casas

Compare quantos graus o astro e o Ascendente avançaram a partir do início de seus respectivos signos. Se o grau do astro for menor, ele fica na casa anterior pelo sistema de casas iguais. Antes da casa 1 vem a 12. Perto da cúspide, confira os valores com a precisão original.

A é a longitude do Ascendente, L é a longitude do astro e h é o número da casa, de 1 a 12. Os ângulos são medidos em graus. O Ascendente é a interseção do horizonte com a eclíptica a leste. O Meio do Céu é calculado separadamente e pode diferir da cúspide da casa 10.

```
wrap(x) = ((x % 360) + 360) % 360
Signos inteiros · B = 30 × floor(A / 30)
Casas iguais · B = A
cusp(h) = wrap(B + 30 × (h − 1))
house(L) = 1 + floor(wrap(L − cusp(1)) / 30)
```

## E se eu só souber a data e a hora em UTC?

Desative o uso do local. Ainda será possível consultar as longitudes geocêntricas, os movimentos e os aspectos dos dez astros. O Ascendente, o Meio do Céu e as casas ficam indisponíveis. Digitar zero nas duas coordenadas indica o cruzamento da linha do Equador com o meridiano de Greenwich.

O formulário aceita datas do calendário gregoriano de 1900 a 2099 em UTC. Use graus decimais, positivos ao norte e a leste. As coordenadas aceitam vírgula ou ponto. A saída usa ponto decimal. A latitude deve estar estritamente entre −90° e +90°. A longitude inclui os extremos −180° e +180°. Se a interseção a leste ficar indeterminada, o cálculo com local é interrompido.

### Linha de data

Na latitude 5° N, 1º de janeiro de 2024 às 00:25 (UTC+14:00) e 31 de dezembro de 2023 às 00:25 (UTC−10:00) correspondem a 31 de dezembro de 2023 às 10:25 UTC. Teste +180° e −180°. São o mesmo meridiano e dão as mesmas posições. Quatro astros mudam de casa ao trocar o sistema.

## Quando quatro casas decimais escondem a diferença

Mantenha o instante UTC do exemplo de Taipé e use latitude 0°. Nas longitudes 166.5794380492573° L e 166.5794400492573° L, o leitor exibe o Ascendente em 4.4274°. Pelo sistema de casas iguais, Vênus fica na casa 1 no primeiro ponto e na 12 no segundo. As duas coordenadas foram escolhidas para testar o limite numérico.

Um ponto exatamente na cúspide pertence à casa que começa ali. Ao chegar a 360°, a contagem volta a 0°. A tabela corta as longitudes após a quarta casa decimal. O cálculo usa os valores originais e também verifica os intervalos. As duas verificações podem divergir no limite da precisão de ponto flutuante. O alerta de distância inferior a 0.0001° trata apenas da precisão da exibição.

## Refaça o cálculo de um dos 336 exemplos públicos

Os 168 pares simulados abrangem 232 instantes UTC. Alguns pares mudam apenas uma configuração do calendário chinês. Ao manter os dois lados, temos 336 linhas. Agrupando por instante, latitude e longitude, restam 288 mapas distintos. Cada um contribui com dez posições.

| Dados | Mapas | Posições | Mudaram | Iguais |
| --- | --- | --- | --- | --- |
| Todos | 336 | 3360 | 1659 | 1701 |
| Únicos | 288 | 2880 | 1375 | 1505 |

Em 42 das 336 linhas, incluindo FPX-007-A, todos os astros mantêm suas casas. Em outras 37, incluindo FPX-001-A, os dez mudam de casa. As contagens descrevem apenas esta seleção.

Com os valores de referência do Ascendente, do Sol e da Lua já registrados com Skyfield e DE421, as casas do Sol e da Lua coincidiram nas 1.344 verificações dos dois sistemas. Para os outros oito astros, só se compararam os resultados do motor de cálculo e dos intervalos. O teste avalia a distribuição nas casas, sem medir a precisão de previsões.

## Fontes e uso offline

O cálculo usa o zodíaco tropical e coordenadas geocêntricas na eclíptica verdadeira da data. Os cinco tipos de aspectos principais usam orbe de 6°. O leitor original conserva as casas por signos inteiros. O sistema de casas iguais serve para a comparação e não altera as interpretações nem os padrões identificados.

Antes de digitar dados pessoais, salve esta página como HTML apenas. Abra o arquivo em um navegador moderno com JavaScript ativado para calcular offline. Ao mudar de idioma, outra página abre com o exemplo de Taipé.

Na raiz do código-fonte, use Node.js 20 ou mais recente. Instale as dependências nas versões do arquivo de bloqueio e execute os comandos a seguir.

```
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
node experiments/house-comparison/run.mjs < experiments/house-comparison/instant.json
node experiments/house-comparison/verify.mjs
```

A equipe FatePal contributors adaptou datas, horários e coordenadas simuladas de Chart Pairs 1.0.0 para esta comparação. Dados e explicações sob CC BY 4.0, com crédito a FatePal contributors, OpenFate Engineering, OpenFate e Donald Cross. O software usa a licença MIT.

[Código-fonte](https://github.com/PRCrecluse/fatepal/tree/main/experiments/house-comparison) · [JSON](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/observations.json) · [CSV](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/placements.csv) · [Chart Pairs 1.0.0](https://prcrecluse.github.io/fatepal/data/) · [Verificação das posições (em inglês)](https://prcrecluse.github.io/fatepal/verification/) · [Conferir a hora local (em inglês)](https://prcrecluse.github.io/fatepal/birth-time/) · [OpenFate 0.3.0](https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6) · [Astronomy Engine 2.1.19](https://github.com/cosinekitty/astronomy) · [NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

