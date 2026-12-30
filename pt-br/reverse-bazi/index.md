# Encontre horários pelos Quatro Pilares

Em quais minutos os pilares do ano, do mês, do dia e da hora coincidem? Escolha um período e confira o cálculo nas duas pontas de cada intervalo encontrado.

[Abrir a busca](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/) · [English](https://prcrecluse.github.io/fatepal/reverse-bazi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/reverse-bazi/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/reverse-bazi/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/reverse-bazi/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/reverse-bazi/index.md)

FatePal Pillar Index · [Encontrar datas pelos Quatro Pilares do BaZi, 1900–2099 · 120° L · UTC+08:00 · Sem horário de verão](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/)

## Dados da consulta

Informe os pares na ordem ano, mês, dia e hora. Use uma longitude de −180° a 180°, negativa a oeste. Escolha uma diferença fixa para UTC, como −04:00, já com o ajuste do horário de verão quando aplicável, ou um fuso como America/Cuiaba.

O período inclui o primeiro e o último minuto. Escolha até 366 dias entre 1901 e 2098. Para conferir um minuto específico, escolha um horário dentro do período.

Preencha o período e o minuto opcional pela hora civil local. O BaZi usa a hora escolhida para o cálculo. É por esse relógio que o dia começa à meia-noite ou às 23h. A entrada de um novo termo solar pode mudar o pilar do ano ou do mês dentro da mesma hora.

Os intervalos seguem a ordem de UTC. Quando muda a diferença para UTC, a ordem da ocorrência ou o número de possibilidades, começa outro intervalo. A função chart() confere o instante em UTC, a hora do BaZi e os quatro pilares nas duas pontas e em cada ocorrência calculável do minuto escolhido. Os campos de gênero e latitude exigidos pela função recebem valores fixos de teste. Esses dois valores não influenciam os pilares aqui.

Quando o relógio atrasa, o mesmo minuto local pode corresponder a dois instantes em UTC. Contamos esse minuto local uma vez. Um minuto pulado não tem instante correspondente.

## Em Cuiabá, qual das duas ocorrências de 23h30 combina com os quatro pilares?

No exemplo de 16 de fevereiro de 2019, procuramos 己亥 丙寅 甲申 丙子 entre 23h e 23h59, em um ponto de Cuiabá a 56,1° O. Usamos a hora civil e a mudança de dia à meia-noite. Primeiro escolhemos America/Cuiaba. Depois testamos a hipótese de um deslocamento fixo de UTC−04:00.

| Fuso usado | Minutos locais | Instantes UTC |
| --- | --- | --- |
| America/Cuiaba | 60 | 120 |
| UTC−04:00 | 60 | 60 |

As duas ocorrências de 23h30 têm os mesmos pilares. Com UTC−03:00, o instante é 02h30 UTC de 17 de fevereiro. Com UTC−04:00, é 03h30 UTC do mesmo dia. Fixar o segundo deslocamento deixa a primeira ocorrência de fora. Se o documento não traz o deslocamento, mantenha as duas possibilidades.

### Repetir os dois cálculos no Bash

Na raiz do projeto FatePal, com as dependências instaladas nas versões fixadas pelo projeto, execute os comandos a seguir com Node.js 20 ou superior.

```bash
node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "己亥 丙寅 甲申 丙子",
  "from": "2019-02-16T23:00",
  "to": "2019-02-16T23:59",
  "longitude": -56.1,
  "solar": false,
  "midnight": true,
  "probe": "2019-02-16T23:30",
  "timeZone": "America/Cuiaba"
}
JSON

node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "己亥 丙寅 甲申 丙子",
  "from": "2019-02-16T23:00",
  "to": "2019-02-16T23:59",
  "longitude": -56.1,
  "solar": false,
  "midnight": true,
  "probe": "2019-02-16T23:30",
  "offset": -4
}
JSON
```

## Exemplo calculado

Em 15 de junho de 1995, na longitude 120° L e com UTC+08:00, as 09:37 da hora civil correspondem a 09:36:44 na hora solar verdadeira. Buscamos 乙亥 壬午 丁丑 乙巳 com a virada do dia às 23h.

```json
{
  "pillars": "乙亥 壬午 丁丑 乙巳",
  "from": "1995-06-15T08:30",
  "to": "1995-06-15T11:30",
  "longitude": 120,
  "solar": false,
  "midnight": false,
  "offset": 8,
  "probe": "1995-06-15T09:37"
}
```

### Recalcular o primeiro e o último minuto

| Hora local | UTC | Hora do BaZi | Quatro Pilares |
| --- | --- | --- | --- |
| 1995-06-15 09:00 | 1995-06-15 01:00:00Z | 1995-06-15 09:00:00 | 乙亥 壬午 丁丑 乙巳 |
| 1995-06-15 10:59 | 1995-06-15 02:59:00Z | 1995-06-15 10:59:00 | 乙亥 壬午 丁丑 乙巳 |

## O que muda o resultado?

### Uma diferença de 16 segundos muda o primeiro minuto

| Hora usada no BaZi | Intervalo local | Cálculo às 09:37 |
| --- | --- | --- |
| Hora civil | 09:00–10:59 | 09:37:00 |
| Hora solar verdadeira | 09:01–11:00 | 09:36:44 |

O teste é feito no segundo zero de cada minuto. Se considerarmos apenas horas cheias ao longo de 1995, na hora civil, encontramos 09:00 e 10:00. Ao conferir cada minuto, encontramos 120 possibilidades. Os quatro pilares não dão preferência às 09:37 escolhidas no exemplo.

### Por que há dois horários de 01:30?

Em Nova York, em 3 de novembro de 2024, o relógio marcou 01:30 duas vezes. Na hora civil, ambas as ocorrências dão 甲辰 甲戌 辛未 己丑. Na hora solar verdadeira, com longitude 74,006° O, o pilar da hora muda na primeira ocorrência.

| Diferença para UTC | UTC | Hora solar verdadeira | Pilar da hora |
| --- | --- | --- | --- |
| UTC−04:00 | 05:30 | 00:50:27 | 戊子 |
| UTC−05:00 | 06:30 | 01:50:27 | 己丑 |

Entre 00:30 e 03:15, a busca pela hora civil encontra 120 minutos locais e 180 instantes em UTC. Na hora solar verdadeira, são 100 minutos e 120 instantes. Em 10 de março daquele ano, o relógio pulou as 02:30. Uma diferença fixa para UTC não detecta nenhuma dessas mudanças.

## Dados de fuso e precisão

O navegador fornece o histórico de fusos, mas não informa a versão da base nesta página. Os resultados podem variar entre dispositivos. Para exigir a mesma versão em outra execução, use requiredTzdb na linha de comando. O cálculo consulta amostras a cada 30 minutos nas 36 horas anteriores e posteriores a cada horário. Uma mudança de duração muito curta pode passar despercebida.

A diferença para UTC precisa estar entre −12 e +14 horas, em minutos inteiros. Diferenças históricas com segundos ficam registradas sem arredondamento e sem cálculo do BaZi. A ferramenta usa a longitude e o fuso informados, sem localizar ou conferir o endereço. Uma coincidência no segundo zero pode não se manter pelo resto do minuto.

## Uso offline e privacidade

Salve o arquivo HTML original antes de preencher os campos para usá-lo sem internet. O navegador faz o cálculo em segundo plano. Se estiver compartilhando a tela, limpe os dados ao terminar. Os links de idioma, Markdown e código-fonte abrem outras páginas sem levar suas respostas.

Os exemplos são fictícios. Uma coincidência de calendário não determina o minuto exato de nascimento nem identifica uma pessoa. Use a comparação para estudar calendários e tradições culturais.

## Reproduzir a busca anual

Na raiz do projeto FatePal, com as dependências instaladas nas versões fixadas pelo projeto, execute os comandos a seguir com Node.js 20 ou superior.

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
node experiments/pillar-reverse/verify.mjs
```

## Fontes e créditos de código aberto

Os colaboradores do FatePal ampliaram a busca por horas cheias do OpenFate para uma busca minuto a minuto e incluíram o recálculo nos extremos dos intervalos. O código segue a licença MIT. Exemplos, explicações e campos adaptados do mapa estão disponíveis sob CC BY 4.0.

FatePal Chart Lab 1.5.0 · OpenFate Engineering / OpenFate · BaZi Engine 2.2.0 · True Solar Time 4.0.2 · 6tail / lunar-javascript 1.7.7

- [Código-fonte · reversePillars](https://github.com/PRCrecluse/fatepal/tree/main/experiments/pillar-reverse)
- [Registro dos cálculos](https://github.com/PRCrecluse/fatepal/blob/main/experiments/pillar-reverse/observations.json)
- [Exemplo original de Cuiabá (português do Brasil)](https://github.com/PRCrecluse/fatepal/blob/main/README.pt-BR.md)
- [OpenFate MCP 0.8.0](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L138-L184)
- [FatePal · NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [Comparar um intervalo de nascimento (em inglês)](https://prcrecluse.github.io/fatepal/birth-time/)
