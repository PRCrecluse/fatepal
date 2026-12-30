# Quais datas correspondem a estes quatro pilares?

Consulte os minutos compatíveis com os Quatro Pilares a 120° L, UTC+08:00. Compare a hora solar aparente e a civil, com a virada do dia às 23h ou à meia-noite.

120° L · UTC+08:00 · Sem horário de verão

[Buscar intervalos](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/)

[Qingming · 3 min](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/#qingming) · [Início da primavera · 1 min](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/#lichun) · [Fim do dia na hora Zi](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/#zi) · [Junho · 2 h](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/#june) · [Dois intervalos de 14 min](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/#apart)

Estudo · 2024-04-04

## Por que só três minutos correspondem em 4 de abril de 2024?

**甲辰 丁卯 戊戌 庚申** · Hora solar aparente · 23:00

- 2024-04-04 15:03 – 15:05 · 3 min
- 2084-03-20 15:08 – 17:07 · 120 min

Hora civil, incluindo o primeiro e o último minuto.

Neste calendário, Qingming começa às 15:02:17. Às 15:03 do relógio civil, a hora solar é 15:00:07. A hora Shen já começou, mas o pilar do mês continua 丁卯. Às 15:05, o relógio solar marca 15:02:07, dez segundos antes da transição. Às 15:06, o mês já é 戊辰. A combinação se repete em 20 de março de 2084.

| Hora civil | Hora solar | Mês solar | Hora ajustada |
| --- | --- | --- | --- |
| 15:02 | 14:59:07 | 丁卯 | 己未 |
| 15:03 | 15:00:07 | 丁卯 | 庚申 |
| 15:04 | 15:01:07 | 丁卯 | 庚申 |
| 15:05 | 15:02:07 | 丁卯 | 庚申 |
| 15:06 | 15:03:07 | 戊辰 | 庚申 |

## O que escapa a doze amostras por dia?

Conferimos a amostra pública da OpenFate de 1º de janeiro de 1900 a 22 de novembro de 2026, a 120° L, com mudança de dia às 23h solares. Os 556.164 horários da amostra geram 402.736 combinações distintas. Nos 66.739.680 minutos do período, encontramos 403.429. Das 693 adicionais, 692 ficam junto à virada do mês solar e uma no fim do período. Só comparamos a cobertura da amostragem.

[OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0) · [693 intervalos adicionais](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)

## Como dois intervalos de 14 minutos podem não ter nenhum minuto em comum?

Em 8 de novembro de 1921, 辛酉 己亥 乙亥 己卯 corresponde a 06:30–06:43 pela hora solar aparente e a 06:46–06:59 pela hora civil. Cada intervalo dura 14 minutos. Há uma pausa de 2 minutos entre eles.

Com a mudança de dia às 23:00, o índice de 1900 a 2099 contém 497.270 combinações dos Quatro Pilares com o mesmo número de minutos nos dois métodos. Em apenas 6.533 delas, todos os horários também coincidem.

[Dois intervalos de 14 min](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/#apart) · [Método e dados](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

## Cada busca encontra 123 minutos. Quantos aparecem nas duas?

Para 甲辰 丁卯 戊戌 庚申, tanto a busca pela hora civil quanto a busca pela hora solar aparente retornam 123 minutos. Como 112 aparecem nas duas, há 134 minutos distintos ao todo.

[Conferir as cinco linhas originais](https://prcrecluse.github.io/fatepal/pt-br/datasets/#intervals) · [JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

## Os pilares revelam a hora exata do nascimento?

A mesma combinação pode se repetir décadas depois. O índice usa um deslocamento fixo e o segundo zero de cada minuto. O relógio escolhido também define a virada do mês solar. Outras longitudes, mudanças históricas de fuso e transições dentro de um minuto exigem cálculos à parte. Uma correspondência não confirma a identidade de alguém nem a hora real do nascimento.

[Comparar horários de nascimento no FatePal](https://fatepal.ai/pt-br/tools/birth-hour)

## FatePal Pillar Index 1.0.0

As quatro opções cobrem 105.190.560 minutos em 1.866.256 linhas. Para contar os intervalos de uma coluna, una os resultados consecutivos.

- [Baixar tabela](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip)
- [Parquet](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet)
- [Código e testes](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/experiments/pillar-index)
- [FatePal Pillar Index 1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)
- [693 intervalos adicionais](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)
- [JSON](https://prcrecluse.github.io/fatepal/pillar-index/summary.json)
- [OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0)
- [Créditos e licença](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/attribution.txt)
- [Outros locais](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/pillar-index/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/) · [日本語](https://prcrecluse.github.io/fatepal/ja/pillar-index/) · [한국어](https://prcrecluse.github.io/fatepal/ko/pillar-index/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/pillar-index/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/pillar-index/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/) · [Español](https://prcrecluse.github.io/fatepal/es/pillar-index/) · [Français](https://prcrecluse.github.io/fatepal/fr/pillar-index/) · [Deutsch](https://prcrecluse.github.io/fatepal/de/pillar-index/) · [Italiano](https://prcrecluse.github.io/fatepal/it/pillar-index/)
