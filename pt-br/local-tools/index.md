# MCP local para BaZi e Zi Wei · FatePal

Execute 18 ferramentas de BaZi, Zi Wei Dou Shu e astrologia ocidental com Node.js. Reproduza um exemplo e confira os campos que dão origem a cada interpretação.

[Guia de ferramentas](https://prcrecluse.github.io/fatepal/pt-br/local-tools/) · [Baixar ZIP offline](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [JSON](https://prcrecluse.github.io/fatepal/local-tools/catalog.json) · [Esquemas de entrada](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

## O que muda de um minuto para outro?

O exemplo usa a hora solar aparente em 4 de abril de 2024, a 120° L, UTC+08:00. Dez horários possíveis geram três versões de uma reflexão sobre trabalho. A pergunta final é a mesma, mas os dados que a sustentam mudam a cada minuto.

Na última entrega, quais etapas chamaram a atenção?

- A · 15:00–15:02 · Distribuir recursos limitados / Conferir uma decisão com um guia de confiança
- B · 15:03–15:05 · Fazer um rascunho que outros possam aproveitar / Conferir uma decisão com um guia de confiança
- C · 15:06–15:09 · Fazer um rascunho que outros possam aproveitar / Dividir uma tarefa igualmente com um colega

[Ver exemplo](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_birth_time_report)

## Privacidade e limites

Os exemplos são fictícios. O servidor funciona offline, mas o cliente pode guardar ou encaminhar informações. Use um cliente de confiança, peça consentimento e omita nomes. Os mapas servem para estudo cultural. Eles não permitem determinar a hora de nascimento nem prever acontecimentos.

## Qual ascendente corresponde às 23h30 em Cuiabá?

Cuiabá · 2019-02-16 · America/Cuiaba

O relógio marcou 23h30 duas vezes. Com UTC−03:00 o ascendente é Escorpião e com UTC−04:00 é Sagitário. Os quatro pilares seguem iguais. O registro sem indicação do fuso não permite escolher uma das duas cartas.

| Registro e fuso | Hora do BaZi | Quatro Pilares | Ascendente |
| --- | --- | --- | --- |
| Primeira · UTC−03 | 23:30:00 | 己亥 丙寅 甲申 丙子 | Scorpio |
| Segunda · UTC−04 | 23:30:00 | 己亥 丙寅 甲申 丙子 | Sagittarius |

Testar o exemplo local

```sh
node check.mjs --city cuiaba
```

[Ver o cálculo completo](https://prcrecluse.github.io/fatepal/pt-br/guides/) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/cities/cuiaba.jsonl) · [Solicitação · JSON](https://prcrecluse.github.io/fatepal/local-tools/cities.json) · [Código e dados de exemplo](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/guides/cities.mjs)

## Primeiros passos

Extraia o ZIP e abra o terminal nessa pasta. Use o Node.js 20 ou posterior para executar um exemplo ou verificar todos. Não é preciso instalar pacotes nem fornecer uma chave de API.

Executar um exemplo

```sh
node check.mjs local_birth_time_report
```

Verificar os 18 exemplos

```sh
node check.mjs
```

Leia os caminhos a partir de result.structuredContent. A contagem é o tamanho de uma lista. O comando exibe o resultado estruturado completo. Os campos originais mantêm o idioma da solicitação ou do mecanismo de cálculo. As 71 verificações valem para estes exemplos.

## Escolher ferramentas

A primeira opção autoriza a entrada local e ativa sete ferramentas básicas. Selecione outros grupos conforme a necessidade. Em um cliente stdio, informe os caminhos absolutos do Node e de fatepal.mjs e passe cada opção como argumento separado. Esta página só monta o comando.

```sh
node fatepal.mjs --allow-local-inputs
```

- Ferramentas básicas (7) · `--allow-local-inputs`
- Comparação pessoal (+1) · `--allow-personal-reports`
- Estudo dos mapas (+3) · `--allow-chart-studies`
- Ciclos e horários (+6) · `--allow-timing`
- Hora de nascimento incerta (+1) · `--allow-birth-time-report`

## Ferramentas básicas

### 01 · A qual 01:30 de Nova York o registro se refere?

Em 7 de novembro de 2021, o relógio marcou 01:30 duas vezes, às 05:30 e às 06:30 UTC. Mantenha as duas possibilidades até confirmar a diferença em relação ao UTC.

[`local_resolve_time`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_resolve_time)

Executar um exemplo

```sh
node check.mjs local_resolve_time
```

Campos esperados · `result.structuredContent`

- `/status` → `"fold"`
- `/candidates/0/utc` → `"2021-11-07T05:30:00Z"`
- `/candidates/1/utc` → `"2021-11-07T06:30:00Z"`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "local_resolve_time",
    "arguments": {
      "local": "2021-11-07T01:30",
      "timeZone": "America/New_York"
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Linha de origem 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L5) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_resolve_time.jsonl)

### 02 · É possível consultar um capítulo de Zi Wei sem dados de nascimento?

Sim. O catálogo contém 13 capítulos e 83 códigos de regras. O primeiro capítulo tem o identificador life. É possível escolher o capítulo antes de fornecer dados pessoais.

[`local_catalog`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_catalog)

Executar um exemplo

```sh
node check.mjs local_catalog
```

Campos esperados · `result.structuredContent`

- `/system` → `"ziwei"`
- Contagem `/chapters` → `13`
- Contagem `/rules` → `83`
- `/chapters/0/id` → `"life"`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_catalog",
    "arguments": {
      "system": "ziwei"
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Linha de origem 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L4) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_catalog.jsonl)

### 03 · O que aparece ao escolher a primeira ocorrência?

Com UTC−04:00, os quatro pilares são 辛丑 戊戌 己未 乙丑, o Palácio da Vida fica em 戌 e o ascendente é Virgem.

[`local_chart`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_chart)

Executar um exemplo

```sh
node check.mjs local_chart
```

Campos esperados · `result.structuredContent`

- `/zoneChecks/input/occurrence` → `1`
- `/summary/pillars` → `"辛丑 戊戌 己未 乙丑"`
- `/summary/lifeBranch` → `"戌"`
- `/summary/ascendantSign` → `"Virgo"`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_chart",
    "arguments": {
      "input": {
        "date": "2021-11-07",
        "time": "01:30",
        "gender": "female",
        "longitude": -74.006,
        "latitude": 40.7128,
        "offset": -4,
        "solar": false,
        "midnight": true,
        "timeZone": "America/New_York"
      },
      "includeClocks": true,
      "includeCycle": true
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Linha de origem 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L7) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chart.jsonl)

### 04 · Por que o primeiro capítulo menciona duas estrelas?

O Palácio da Vida em 丑 contém 太陽 e 太陰. Os campos citados mostram o ramo e as duas estrelas. Consulte o identificador da regra para rastrear a leitura.

[`local_chapter`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_chapter)

Executar um exemplo

```sh
node check.mjs local_chapter
```

Campos esperados · `result.structuredContent`

- `/chapter` → `1`
- `/fields/~1palaces~111~1branch` → `"丑"`
- `/fields/~1palaces~111~1stars` → `["太陽","太陰"]`
- `/rule` → `"zw.life.seat.太陽+太陰.change"`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "local_chapter",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "ziwei",
      "chapter": 1,
      "language": "both"
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Linha de origem 8](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L8) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chapter.jsonl)

### 05 · Há um grande trígono neste mapa?

Não há nenhuma combinação válida. Mesmo a mais próxima falha em três verificações. É possível examinar cada condição que faltou.

[`local_rule`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_rule)

Executar um exemplo

```sh
node check.mjs local_rule
```

Campos esperados · `result.structuredContent`

- `/result/id` → `"grand-trine"`
- `/result/status` → `"miss"`
- Contagem `/result/instances` → `0`
- Contagem `/evidence/failedChecks` → `3`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 8,
  "method": "tools/call",
  "params": {
    "name": "local_rule",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "western",
      "rule": "grand-trine"
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Linha de origem 9](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L9) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_rule.jsonl)

### 06 · Quais ramos fundamentam a reflexão sobre relacionamentos?

O ramo do dia 丑 entra em choque com o da hora 未. O caminho aponta para essa interação em um único mapa. Ele não avalia a compatibilidade de um casal.

[`local_relationship`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_relationship)

Executar um exemplo

```sh
node check.mjs local_relationship
```

Campos esperados · `result.structuredContent`

- `/rule/ruleId` → `"day-hour-clash"`
- `/selected/0/id` → `"CLASH:day:丑|hour:未"`
- `/selected/0/pointer` → `"/interactions/0/id"`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 11,
  "method": "tools/call",
  "params": {
    "name": "local_relationship",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "13:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      }
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Linha de origem 12](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L12) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_relationship.jsonl)

### 07 · O texto pode se manter quando a base muda?

Ao trocar 09:37 por 13:37, mudam os caminhos e os valores citados no capítulo em inglês sobre relacionamentos no BaZi. A redação é a mesma.

[`local_compare_chapter`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_compare_chapter)

Executar um exemplo

```sh
node check.mjs local_compare_chapter
```

Campos esperados · `result.structuredContent`

- `/id` → `"love"`
- `/readings/en/kind` → `"evidence-only"`
- `/readings/en/changed/reading` → `false`
- `/readings/en/changed/evidence` → `true`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 13,
  "method": "tools/call",
  "params": {
    "name": "local_compare_chapter",
    "arguments": {
      "left": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "right": {
        "date": "1995-06-15",
        "time": "13:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "bazi",
      "chapter": 4,
      "language": "en"
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Linha de origem 14](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L14) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_chapter.jsonl)

## Comparação pessoal

### 08 · O que muda se o dia começa às 23h em vez de à meia-noite?

Ao comparar o mesmo instante, 23:36, o relatório sobre trabalho mantém cinco observações e altera outras cinco. O tronco do dia passa de 壬 para 癸.

[`local_personal_report`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_personal_report)

Executar um exemplo

```sh
node check.mjs local_personal_report
```

Campos esperados · `result.structuredContent`

- `/comparison/changedInputs` → `["midnight"]`
- Contagem `/comparison/stable` → `5`
- Contagem `/comparison/changed` → `5`
- `/comparison/changed/0` → `"日干 · 壬 → 癸"`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_personal_report",
    "arguments": {
      "topic": "work",
      "language": "zh-CN",
      "left": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": true
      },
      "right": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": false
      }
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-personal-reports
```

[Linha de origem 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-personal-report.jsonl#L4) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_personal_report.jsonl)

## Estudo dos mapas

### 09 · Quais minutos correspondem aos quatro pilares?

Dos 181 minutos de 08:30 a 11:30, incluindo as pontas, 120 correspondem. Contando a partir de 0, as posições 30 a 149 vão de 09:00 a 10:59, inclusive.

[`local_reverse_pillars`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_reverse_pillars)

Executar um exemplo

```sh
node check.mjs local_reverse_pillars
```

Campos esperados · `result.structuredContent`

- `/coverage/checked` → `181`
- `/coverage/matchingMinutes` → `120`
- `/matches/0/fromMinute` → `30`
- `/matches/0/toMinute` → `149`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_reverse_pillars",
    "arguments": {
      "input": {
        "pillars": "乙亥 壬午 丁丑 乙巳",
        "from": "1995-06-15T08:30",
        "to": "1995-06-15T11:30",
        "longitude": 120,
        "solar": false,
        "midnight": false,
        "offset": 8,
        "probe": "1995-06-15T09:37"
      },
      "language": "en"
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Linha de origem 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L4) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_reverse_pillars.jsonl)

### 10 · Os palácios da Vida e do Corpo coincidem?

Ambos têm índice 4. A lista começa em 0. O quinto item traz o ramo 午 e a estrela principal 七殺.

[`local_ziwei_palaces`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_ziwei_palaces)

Executar um exemplo

```sh
node check.mjs local_ziwei_palaces
```

Campos esperados · `result.structuredContent`

- `/lifePalaceIndex` → `4`
- `/bodyPalaceIndex` → `4`
- `/palaces/4/branch` → `"午"`
- `/palaces/4/majorStars/0/name` → `"七殺"`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_ziwei_palaces",
    "arguments": {
      "input": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": true
      },
      "language": "en"
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Linha de origem 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L7) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_palaces.jsonl)

### 11 · Vênus se desloca quando mudo o sistema de casas?

A longitude de Vênus permanece a mesma. Pelo sistema de signos inteiros, está na casa 3. Por casas iguais, está na casa 2 devido à mudança da cúspide inicial.

[`local_compare_houses`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_compare_houses)

Executar um exemplo

```sh
node check.mjs local_compare_houses
```

Campos esperados · `result.structuredContent`

- `/trace/body` → `"Venus"`
- `/trace/wholeSign/house` → `3`
- `/trace/equal/house` → `2`
- `/trace/changed` → `true`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "local_compare_houses",
    "arguments": {
      "input": {
        "datetime": "2024-04-09T02:00:00+08:00",
        "latitude": 25.033,
        "longitude": 121.5654
      },
      "language": "en",
      "body": "Venus"
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Linha de origem 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L10) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_houses.jsonl)

## Ciclos e horários

### 12 · Por que o cálculo de 2002 tem três períodos?

O ano passa de 辛巳 para 壬午 antes do início do primeiro ciclo de sorte, 癸未. Os dois marcos dividem o ano em três períodos.

[`local_luck_cycle`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_luck_cycle)

Executar um exemplo

```sh
node check.mjs local_luck_cycle
```

Campos esperados · `result.structuredContent`

- `/study/bazi/status` → `"CALCULATED"`
- `/study/bazi/first/ganZhi` → `"癸未"`
- `/study/bazi/first/version` → `"DAYUN_SECOND_V2"`
- Contagem `/study/bazi/segments` → `3`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_luck_cycle",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "query": {
        "year": 2002,
        "termOffset": 8
      }
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Linha de origem 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L4) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_luck_cycle.jsonl)

### 13 · Qual é a camada mensal de 8 de agosto de 2025?

Aos 31 anos pela contagem tradicional, a camada mensal tem índice 9 e o par 癸未. Leia esse par separadamente do palácio natal com o mesmo índice.

[`local_ziwei_timing`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_ziwei_timing)

Executar um exemplo

```sh
node check.mjs local_ziwei_timing
```

Campos esperados · `result.structuredContent`

- `/study/ziwei/nominalAge` → `31`
- `/study/ziwei/layers/monthly/index` → `9`
- `/study/ziwei/layers/monthly/stem` → `"癸"`
- `/study/ziwei/layers/monthly/branch` → `"未"`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "local_ziwei_timing",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "date": "2025-08-08",
      "language": "zh-TW"
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Linha de origem 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L5) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_timing.jsonl)

### 14 · O Sol em trânsito se aproxima de Júpiter natal?

Sim. O Sol já está dentro da orbe de conjunção. A fase applying indica que a distância angular ainda diminui.

[`local_transit_aspects`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_transit_aspects)

Executar um exemplo

```sh
node check.mjs local_transit_aspects
```

Campos esperados · `result.structuredContent`

- `/study/western/rows/0/id` → `"Sun:conjunction:Jupiter"`
- `/study/western/rows/0/inOrb` → `true`
- `/study/western/rows/0/phase` → `"applying"`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "local_transit_aspects",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "target": {
        "date": "2002-12-01",
        "time": "13:00:00",
        "offset": 8,
        "transit": "Sun",
        "natal": "Jupiter",
        "aspect": "conjunction",
        "orb": 6
      },
      "language": "en"
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Linha de origem 6](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L6) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_transit_aspects.jsonl)

### 15 · O que permanece igual com uma diferença de quatro horas?

Entre 09:37 e 13:37, mudam os quatro pilares e o índice mensal de Zi Wei. O primeiro ciclo de sorte e o aspecto selecionado permanecem iguais.

[`local_timing_report`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_timing_report)

Executar um exemplo

```sh
node check.mjs local_timing_report
```

Campos esperados · `result.structuredContent`

- `/study/equal/pillars` → `false`
- `/study/equal/firstCycle` → `true`
- `/study/equal/monthlyIndex` → `false`
- `/study/equal/aspect` → `true`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_timing_report",
    "arguments": {
      "left": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "right": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "13:37"
      },
      "target": {
        "date": "2002-12-01",
        "time": "13:00:00",
        "offset": 8,
        "transit": "Sun",
        "natal": "Jupiter",
        "aspect": "conjunction",
        "orb": 6
      },
      "language": "zh-CN"
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Linha de origem 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L7) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_timing_report.jsonl)

### 16 · Alguma interação exige tanto o ramo do ciclo quanto o anual?

Das nove interações em seis posições, uma usa os dois ramos, no índice 5. Conte cada posição mesmo que os caracteres se repitam.

[`local_branch_interactions`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_branch_interactions)

Executar um exemplo

```sh
node check.mjs local_branch_interactions
```

Campos esperados · `result.structuredContent`

- Contagem `/study/branchStudy/supplied` → `6`
- Contagem `/study/branchStudy/interactions` → `9`
- Contagem `/study/branchStudy/indices/joint` → `1`
- `/study/branchStudy/indices/joint/0` → `5`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "local_branch_interactions",
    "arguments": {
      "branches": {
        "yearBranch": "亥",
        "monthBranch": "午",
        "dayBranch": "丑",
        "hourBranch": "未",
        "dayunBranch": "未",
        "annualBranch": "午"
      },
      "language": "zh-CN"
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Linha de origem 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L10) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_branch_interactions.jsonl)

### 17 · Os segundos podem mudar o início de um ciclo?

Nos 60 segundos de 09:37 os quatro pilares são os mesmos, mas o cálculo fornece 60 horários de início distintos. O minuto por si só não identifica qual deles usar.

[`local_bazi_seconds`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_bazi_seconds)

Executar um exemplo

```sh
node check.mjs local_bazi_seconds
```

Campos esperados · `result.structuredContent`

- `/study/precision/counts/seconds` → `60`
- `/study/precision/counts/calculated` → `60`
- `/study/precision/counts/distinctPillars` → `1`
- `/study/precision/counts/distinctOnsets` → `60`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "method": "tools/call",
  "params": {
    "name": "local_bazi_seconds",
    "arguments": {
      "birth": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "language": "zh-CN",
      "includeClocks": true
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Linha de origem 15](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L15) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_bazi_seconds.jsonl)

## Hora de nascimento incerta

### 18 · O que se mantém no relatório entre 15:00 e 15:09?

A reflexão muda às 15:03 e às 15:06. A pergunta final mantém uma única redação com dez conjuntos de dados diferentes. Duração e repetição não revelam a hora de nascimento.

[`local_birth_time_report`](https://prcrecluse.github.io/fatepal/pt-br/local-tools/#local_birth_time_report)

Executar um exemplo

```sh
node check.mjs local_birth_time_report
```

Campos esperados · `result.structuredContent`

- `/coverage/calculated` → `10`
- `/prompts/1/id` → `"finding"`
- `/prompts/1/distinct` → `3`
- `/prompts/4/id` → `"check2"`
- `/prompts/4/distinct` → `1`
- `/prompts/4/bases` → `10`

Solicitação

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_birth_time_report",
    "arguments": {
      "input": {
        "date": "2024-04-04",
        "offset": 8,
        "latitude": 30.25,
        "longitude": 120,
        "gender": "female",
        "solar": true,
        "midnight": false,
        "from": "15:00",
        "to": "15:09"
      },
      "topic": "work",
      "language": "zh-CN",
      "line": "finding"
    }
  }
}
```

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-birth-time-report
```

[Linha de origem 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-birth-time-report.jsonl#L4) · [Arquivo para reprodução · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_birth_time_report.jsonl)

## Como citar

Ao citar, inclua o nome da ferramenta, a linha de entrada da versão utilizada e os campos consultados. Em comparações, indique também o fuso e a regra de mudança de dia. A versão do ZIP é 1.0.0. O servidor informa a versão 1.5.0 do aplicativo compartilhado.

[Fontes e licenças](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/NOTICE.md) · [Método](https://github.com/PRCrecluse/fatepal/tree/local-guide-v1.0.0/web/local-tools) · [Guia de ferramentas · JSON](https://prcrecluse.github.io/fatepal/local-tools/answers.json) · [Arquivo para reprodução · 18](https://prcrecluse.github.io/fatepal/local-tools/requests.jsonl) · [Guia de desenvolvimento](https://fatepal.ai/pt-br/developers) · [Conjuntos de dados](https://prcrecluse.github.io/fatepal/pt-br/datasets/) · [MCP 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) · [stdio](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) · [tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

## Idioma

[English](https://prcrecluse.github.io/fatepal/local-tools/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/local-tools/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/local-tools/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/local-tools/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/local-tools/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/local-tools/index.md) · [Português do Brasil](https://prcrecluse.github.io/fatepal/pt-br/local-tools/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/local-tools/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/local-tools/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/local-tools/index.md)
