# Qual conjunto de dados do FatePal responde à minha pergunta?

Compare sete conjuntos de dados abertos de BaZi, Zi Wei Dou Shu e astrologia ocidental. Confira uma linha específica antes de baixar a tabela inteira.

Escolha um cálculo, examine as linhas de origem e execute o exemplo com Python ou Hugging Face Datasets. Todos os exemplos usam dados sintéticos.

[Guia dos conjuntos de dados](https://prcrecluse.github.io/fatepal/pt-br/datasets/) · [Código-fonte](https://github.com/PRCrecluse/fatepal) · [Baixar as referências de todas as tabelas](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [Versão anterior com seis conjuntos](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

7 conjuntos de dados · 15 tabelas de teste · 1.990.194 linhas no total

O mesmo mapa pode aparecer em várias tabelas. A soma inclui todas as linhas, inclusive as que se referem ao mesmo mapa. Esses dados servem para testar o software e não comprovam a precisão de previsões.

[Como encontrar um mapa nas dez tabelas de origem?](https://prcrecluse.github.io/fatepal/pt-br/case-rows/) · FPX-025-B

FatePal Pillar Index · [Encontrar datas pelos Quatro Pilares do BaZi, 1900–2099 · 120° L · UTC+08:00 · Sem horário de verão](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/) · [Conferir as cinco linhas originais](https://prcrecluse.github.io/fatepal/pt-br/datasets/#intervals)

## Escolher por pergunta

- [O que muda quando o dia começa às 23:00?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#pairs) · `pairs`
- [O programa aceita uma entrada com três pilares?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#checks) · `checks`
- [A quantos instantes um único intervalo de horário pode corresponder?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#windows) · `windows`
- [Em Nova York, o relógio marca 01:30 duas vezes. A qual delas a linha se refere?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#observations) · `observations`
- [Por que o horário de início do primeiro ciclo de sorte está indisponível?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#inputs) · `inputs`
- [Com que frequência a classificação no padrão “Direct Officer” fica em aberto?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#rules) · `rules`
- [Mudar o início do dia altera o resultado da regra?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#evaluations) · `evaluations`
- [Como duas buscas encontram 41 correspondências em um intervalo de 21 minutos?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#pillar_reverse) · `pillar_reverse`
- [Um palácio sem estrelas principais pode ter uma transformação?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#ziwei_borrowing) · `ziwei_borrowing`
- [Por que Saturno fica na casa 7 em um sistema e na casa 6 no outro?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#house_placements) · `house_placements`
- [Usar só o ano pode levar à escolha do ciclo de dez anos errado?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#endpoints) · `endpoints`
- [Um segundo pode adiantar o início teórico do ciclo em quase uma hora?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#birth_seconds) · `birth_seconds`
- [Uma estrela tem a mesma transformação em todos os níveis temporais?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#ziwei_layers) · `ziwei_layers`
- [Vênus está dentro do limite de 6°?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#transit_aspects) · `transit_aspects`
- [Cada busca encontra 123 minutos. Quantos aparecem nas duas?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#intervals) · `intervals`

## FatePal Chart Pairs · Pares de mapas

Versão `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar o guia de campos](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [Código-fonte](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Baixar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### O que muda quando o dia começa às 23:00?

Em FPX-001, o horário de nascimento continua às 23:55. Mudar o início do dia altera o pilar do dia e a data usada no Zi Wei.

Um par de mapas em que se altera um único parâmetro.

[pairs](https://prcrecluse.github.io/fatepal/pt-br/datasets/#pairs) · [Abrir o programa correspondente (EN)](https://prcrecluse.github.io/fatepal/compare/)

- Arquivo · `fatepal-chart-pairs/test.parquet`
- Linhas 168 · Partição `test` · Configuração `default`
- Campos de busca · `id`
- Nomes das colunas · `id`, `topic`, `a`, `b`, `zone`, `guide`, `version`, `changedInputs`, `left`, `right`, `changed`, `stable`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 1**

- `id` = `FPX-001`
- `a.time` = `23:55`
- `changedInputs` = `["midnight"]`
- `left.day` = `癸亥`
- `right.day` = `甲子`
- `left.ziweiDate` = `2024-02-29`
- `right.ziweiDate` = `2024-03-01`

**O que conferir** · Compare os dois mapas do par antes de atribuir uma diferença ao horário.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("test.parquet").resolve(strict=True)
digest = "3806248de9c9e48d10a5fe0d3d9f7309b5751c7500e4346aa7e6aadcbd0a9679"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 168
fields = [
    "id",
    "a.time",
    "changedInputs",
    "left.day",
    "right.day",
    "left.ziweiDate",
    "right.ziweiDate",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Four Pillars Checks · Validação dos Quatro Pilares

Versão `1.0.0` · [MIT](https://opensource.org/license/mit) · [Consultar o guia de campos](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-four-pillars-checks.md.in) · [Código-fonte](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Baixar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### O programa aceita uma entrada com três pilares?

FP-013 contém três pilares. A verificação do formato falha antes que o programa possa conferir o mês ou a hora.

Um texto informado e o resultado da validação.

[checks](https://prcrecluse.github.io/fatepal/pt-br/datasets/#checks) · [Abrir o programa correspondente (EN)](https://prcrecluse.github.io/fatepal/data/four-pillars/)

- Arquivo · `fatepal-four-pillars-checks/test.parquet`
- Linhas 48 · Partição `test` · Configuração `default`
- Campos de busca · `id`
- Nomes das colunas · `id`, `synthetic`, `category`, `title`, `input`, `pillars`, `ok`, `exit_code`, `failed`, `skipped`, `expected_month`, `expected_hour`, `note`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 13**

- `id` = `FP-013`
- `input` = `壬午 庚戌 壬申`
- `ok` = `false`
- `failed` = `["format"]`
- `skipped` = `[]`
- `expected_month` = `null`
- `expected_hour` = `null`

**O que conferir** · Diferencie uma verificação que não chegou a ser executada de uma que falhou.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("test.parquet").resolve(strict=True)
digest = "2c140bb7427b9d41c79316d2f1c57c6c268cab6649c114fb962595928a1d4c0d"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 48
fields = [
    "id",
    "input",
    "ok",
    "failed",
    "skipped",
    "expected_month",
    "expected_hour",
]
for i in [12]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Birth Time Windows · Intervalos de horário de nascimento

Versão `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar o guia de campos](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/windows/fields.md.in) · [Código-fonte](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Baixar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Birth-Time-Windows.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `a21f4aa55ce0dd7abe89c5ea7ec9344f22c7caf67e0c8c26bc57079867aed2ab`

### A quantos instantes um único intervalo de horário pode corresponder?

Em FPW-003, o relógio de Nova York marca 21 minutos distintos. Como a mesma hora se repete, o total chega a 42 observações.

Um intervalo em horário local com os parâmetros de cálculo e um resumo dos resultados.

[windows](https://prcrecluse.github.io/fatepal/pt-br/datasets/#windows) · [Abrir o programa correspondente (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- Arquivo · `fatepal-birth-time-windows/windows.parquet`
- Linhas 17 · Partição `test` · Configuração `windows`
- Campos de busca · `id`
- Nomes das colunas · `id`, `version`, `input`, `clock`, `stats`, `segments`, `chapters`, `values`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 3**

- `id` = `FPW-003`
- `input.date` = `2021-11-07`
- `input.zone` = `America/New_York`
- `input.from` = `01:20`
- `input.to` = `01:40`
- `clock.wallMinutes` = `21`
- `stats.observations` = `42`

**O que conferir** · Conte separadamente os minutos indicados pelo relógio local e os instantes em UTC.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("windows.parquet").resolve(strict=True)
digest = "bc917719be998d408cb057ebd9f171f3938e6562129b5125385b6cf3d4aef51b"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 17
fields = [
    "id",
    "input.date",
    "input.zone",
    "input.from",
    "input.to",
    "clock.wallMinutes",
    "stats.observations",
]
for i in [2]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Em Nova York, o relógio marca 01:30 duas vezes. A qual delas a linha se refere?

Em FPW-003, o horário de 01:30 corresponde a 05:30 UTC na primeira vez e a 06:30 UTC na segunda.

Uma ocorrência de um minuto no relógio local, com a diferença conhecida em relação ao UTC.

[observations](https://prcrecluse.github.io/fatepal/pt-br/datasets/#observations) · [Abrir o programa correspondente (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- Arquivo · `fatepal-birth-time-windows/observations.parquet`
- Linhas 1.841 · Partição `test` · Configuração `observations`
- Campos de busca · `case + row`
- Nomes das colunas · `case`, `row`, `local`, `offset`, `utc`, `occurrence`, `candidates`, `year`, `month`, `day`, `hour`, `ziweiDate`, `lifeBranch`, `lifeStars`, `bodyBranch`, `ascendantSign`, `mcSign`, `sunSign`, `moonSign`, `ascendant`, `midheaven`, `sun`, `moon`, `baziClock`, `ziweiClock`, `clockDeltaSeconds`, `daySplit`, `hourSplit`, `termDifferences`, `instantYear`, `instantMonth`, `onsetStatus`, `onsetReason`, `cycleStart`, `cycleDirection`, `firstCycle`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 73**

- `case` = `FPW-003`
- `row` = `10`
- `local` = `2021-11-07T01:30`
- `offset` = `-04:00`
- `utc` = `2021-11-07T05:30:00Z`
- `occurrence` = `1`
- `candidates` = `2`

**Linha 94**

- `case` = `FPW-003`
- `row` = `31`
- `local` = `2021-11-07T01:30`
- `offset` = `-05:00`
- `utc` = `2021-11-07T06:30:00Z`
- `occurrence` = `2`
- `candidates` = `2`

**O que conferir** · Ao agrupar as linhas por horário local, mantenha a diferença em relação ao UTC e o número da ocorrência.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("observations.parquet").resolve(strict=True)
digest = "d6f4722a1d761e41fb1d282821ecd6da2e2f38245282bc910bee4e1f323dfad5"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1841
fields = [
    "case",
    "row",
    "local",
    "offset",
    "utc",
    "occurrence",
    "candidates",
]
for i in [72, 93]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Rule Evidence · Regras de padrões e evidências

Versão `v1.5.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar o guia de campos](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/rule-evidence/FIELDS.md) · [Código-fonte](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Baixar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640`

### Por que o horário de início do primeiro ciclo de sorte está indisponível?

Em FPX-049, o horário usado para calcular o mapa dá 戊戌 como pilar do mês. O instante de nascimento é posterior à mudança de termo solar e dá 己亥. Por isso, o programa não informa o início do ciclo.

Um dos mapas de um par, com as duas leituras de horário.

[inputs](https://prcrecluse.github.io/fatepal/pt-br/datasets/#inputs) · [Abrir o programa correspondente (EN)](https://prcrecluse.github.io/fatepal/compare/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Arquivo · `fatepal-rule-evidence/inputs.parquet`
- Linhas 336 · Partição `test` · Configuração `inputs`
- Campos de busca · `id + side`
- Nomes das colunas · `id`, `side`, `topic`, `changed_input`, `date`, `time`, `gender`, `longitude`, `latitude`, `offset`, `zone`, `fold`, `solar`, `midnight`, `instant`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `clock_delta_seconds`, `four_pillars`, `instant_pillars`, `term_differences`, `onset_status`, `onset_reason`, `onset_fallback`, `source_resource`, `input_pointer`, `case_url`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 97**

- `id` = `FPX-049`
- `side` = `a`
- `instant` = `2021-11-07T05:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**Linha 98**

- `id` = `FPX-049`
- `side` = `b`
- `instant` = `2021-11-07T06:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**O que conferir** · Se faltar o horário, confira o motivo no campo onset_reason antes de concluir que o resultado está vazio.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("inputs.parquet").resolve(strict=True)
digest = "aa9331a0b837d7773029d90d643a0d1127d09f1064abef068deaad05a5b1618c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "id",
    "side",
    "instant",
    "four_pillars",
    "instant_pillars",
    "onset_status",
    "onset_reason",
]
for i in [96, 97]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Com que frequência a classificação no padrão “Direct Officer” fica em aberto?

A regra de BaZi para 正官格 dá 12 resultados positivos, 320 negativos e 4 inconclusivos.

Uma regra para identificar um padrão e a contagem dos resultados de todos os mapas de entrada.

[rules](https://prcrecluse.github.io/fatepal/pt-br/datasets/#rules) · [Abrir o programa correspondente (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Arquivo · `fatepal-rule-evidence/rules.parquet`
- Linhas 147 · Partição `test` · Configuração `rules`
- Campos de busca · `system + rule`
- Nomes das colunas · `system`, `rule`, `name`, `group`, `aliases`, `english`, `positive_sides`, `negative_sides`, `unresolved_sides`, `changed_pairs`, `observed_statuses`, `description`, `engine_source`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 1**

- `system` = `bazi`
- `rule` = `officer`
- `name` = `正官格`
- `positive_sides` = `12`
- `negative_sides` = `320`
- `unresolved_sides` = `4`

**O que conferir** · Esses números descrevem um conjunto selecionado de testes. Eles não permitem estimar a frequência do padrão na população.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("rules.parquet").resolve(strict=True)
digest = "7689c1d5421e56f4f5d689fec5b084784c34ed73463a9f876b568ee6547628fe"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 147
fields = [
    "system",
    "rule",
    "name",
    "positive_sides",
    "negative_sides",
    "unresolved_sides",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Mudar o início do dia altera o resultado da regra?

Em FPX-001, o mapa A atende às condições da regra 傷官格. O mapa B fica fora dessas condições.

A avaliação de uma regra em um dos mapas de um par.

[evaluations](https://prcrecluse.github.io/fatepal/pt-br/datasets/#evaluations) · [Abrir o programa correspondente (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Arquivo · `fatepal-rule-evidence/evaluations.parquet`
- Linhas 49.392 · Partição `test` · Configuração `evaluations`
- Campos de busca · `id + side + system + rule`
- Nomes das colunas · `id`, `side`, `system`, `rule`, `name`, `status`, `outcome`, `basis`, `field_count`, `status_changed`, `other_status`, `is_witness`, `topic`, `date`, `time`, `offset`, `solar`, `midnight`, `instant`, `timing_warning`, `instance_count`, `has_closest`, `fields`, `scope`, `root_document`, `root_sha256`, `replay`, `result_json`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 8**

- `id` = `FPX-001`
- `side` = `a`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `match`
- `other_status` = `outside`
- `status_changed` = `true`

**Linha 155**

- `id` = `FPX-001`
- `side` = `b`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `outside`
- `other_status` = `match`
- `status_changed` = `true`

**O que conferir** · A mudança aparece nos dois mapas. Conte cada combinação de par e regra uma única vez.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("evaluations.parquet").resolve(strict=True)
digest = "cabf42d37f626b44c61e96b2289784667e69baded66d8939e88adb13b8c4727f"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 49392
fields = [
    "id",
    "side",
    "system",
    "rule",
    "name",
    "status",
    "other_status",
    "status_changed",
]
for i in [7, 154]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Chart Studies · Busca inversa, palácios e casas

Versão `reports-v1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar o guia de campos](https://github.com/PRCrecluse/fatepal/blob/reports-v1.0.0/huggingface/studies/FIELDS.md) · [Código-fonte](https://github.com/PRCrecluse/fatepal/tree/reports-v1.0.0/huggingface)

[Baixar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/SHA256SUMS)

SHA-256 · `fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b`

### Como duas buscas encontram 41 correspondências em um intervalo de 21 minutos?

A busca FPW-004.1 encontra 20 minutos distintos no relógio local e a FPW-004.2 encontra 21. Juntas, elas cobrem 42 instantes em UTC.

Uma busca inversa com um alvo e um intervalo de horário definidos.

[pillar_reverse](https://prcrecluse.github.io/fatepal/pt-br/datasets/#pillar_reverse) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Arquivo · `fatepal-chart-studies/pillar_reverse.parquet`
- Linhas 73 · Partição `test` · Configuração `pillar_reverse`
- Campos de busca · `id`
- Nomes das colunas · `id`, `source`, `window_id`, `query_json`, `status`, `error_code`, `cli_exit`, `target`, `solar`, `midnight`, `wall_minutes`, `gap_minutes`, `fold_minutes`, `instants`, `checked`, `unsupported`, `matching_minutes`, `matching_instants`, `probe_status`, `probe_candidates`, `segments`, `anomalies`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 16**

- `id` = `FPW-004.1`
- `target` = `辛丑 戊戌 己未 甲子`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `20`
- `matching_instants` = `20`

**Linha 17**

- `id` = `FPW-004.2`
- `target` = `辛丑 戊戌 己未 乙丑`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `21`
- `matching_instants` = `22`

**O que conferir** · Um mesmo minuto no relógio pode corresponder aos dois alvos. Somar os resultados conta duas vezes os minutos em comum.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("pillar_reverse.parquet").resolve(strict=True)
digest = "bc1046e44fb243e7b9679b88b6fba19206b9e3d5e23b0e2f37c45c83afca8ddd"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 73
fields = [
    "id",
    "target",
    "wall_minutes",
    "instants",
    "matching_minutes",
    "matching_instants",
]
for i in [15, 16]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Um palácio sem estrelas principais pode ter uma transformação?

Em FPX-002-B e FPX-020-B, o Palácio do Casal toma emprestadas as estrelas principais do palácio oposto. Só no segundo caso há uma transformação no próprio Palácio do Casal.

Um palácio e a fonte usada na sua leitura.

[ziwei_borrowing](https://prcrecluse.github.io/fatepal/pt-br/datasets/#ziwei_borrowing) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal/pt-br/palaces/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Arquivo · `fatepal-chart-studies/ziwei_borrowing.parquet`
- Linhas 1.500 · Partição `test` · Configuração `ziwei_borrowing`
- Campos de busca · `chart_id + palace_index`
- Nomes das colunas · `chart_id`, `aliases`, `chart_sha256`, `palace_index`, `palace`, `native_name`, `stem`, `branch`, `is_life`, `is_body`, `empty`, `trines`, `opposite`, `major_stars`, `minor_stars`, `auxiliary_stars`, `local_change_refs`, `chapter`, `chapter_id`, `rule`, `mode`, `source_index`, `source_pointer`, `source_names`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 47**

- `chart_id` = `FPX-002-B`
- `palace_index` = `10`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `4`
- `source_names` = `["天同","太陰"]`
- `local_change_refs` = `[]`

**Linha 472**

- `chart_id` = `FPX-020-B`
- `palace_index` = `3`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `9`
- `source_names` = `["廉貞","貪狼"]`
- `local_change_refs` = `["/palaces/3/minorStars/0/transformation"]`

**O que conferir** · Separe o palácio em análise daquele em que ficam as estrelas emprestadas.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("ziwei_borrowing.parquet").resolve(strict=True)
digest = "4cd41e85b9869e7ef93d3b12046757aa7d7d6fc27ffb0cd1f7762018903bd02c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1500
fields = [
    "chart_id",
    "palace_index",
    "palace",
    "native_name",
    "empty",
    "source_index",
    "source_names",
    "local_change_refs",
]
for i in [46, 471]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Por que Saturno fica na casa 7 em um sistema e na casa 6 no outro?

Em FPX-051-A, Saturno fica na casa 7 pelo sistema de signos inteiros. Com casas iguais, fica na casa 6, logo antes da cúspide seguinte.

A posição de um astro no mesmo mapa em dois sistemas de casas.

[house_placements](https://prcrecluse.github.io/fatepal/pt-br/datasets/#house_placements) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal/pt-br/houses/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Arquivo · `fatepal-chart-studies/house_placements.parquet`
- Linhas 2.880 · Partição `test` · Configuração `house_placements`
- Campos de busca · `chart_id + body`
- Nomes das colunas · `chart_id`, `aliases`, `utc`, `latitude`, `longitude`, `body`, `body_index`, `changed`, `asc_deg`, `body_deg`, `whole_house`, `equal_house`, `whole_margin_deg`, `equal_margin_deg`, `reference_asc_deg`, `reference_body_deg`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 527**

- `chart_id` = `FPX-051-A`
- `body` = `Saturn`
- `asc_deg` = `150.51489059931964`
- `body_deg` = `330.51340970589524`
- `whole_house` = `7`
- `equal_house` = `6`

**O que conferir** · Use a longitude sem arredondar para conferir se o astro já cruzou a cúspide.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("house_placements.parquet").resolve(strict=True)
digest = "a4b5769ffb96b3f0afcf6a8ad3ab46f85729998de67feca11e35c3f906ad5d91"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2880
fields = [
    "chart_id",
    "body",
    "asc_deg",
    "body_deg",
    "whole_house",
    "equal_house",
]
for i in [526]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Timing · Ciclos de sorte, níveis temporais e trânsitos

Versão `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar o guia de campos](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/huggingface/timing/FIELDS.md) · [Código-fonte](https://github.com/PRCrecluse/fatepal/tree/timing-data-v1.0.0/huggingface)

[Baixar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/SHA256SUMS)

SHA-256 · `f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684`

Todas as tabelas de cálculos temporais usam como referência 9 de agosto de 2025 às 12:00 (UTC+08:00). Os segundos do horário de nascimento só variam na tabela que percorre o minuto segundo a segundo.

### Usar só o ano pode levar à escolha do ciclo de dez anos errado?

Em FPX-103-A, a tabela anual indica o ciclo 2. Se considerarmos o instante exato da mudança, o ciclo 1 ainda está em vigor na data de referência.

Um registro de nascimento avaliado na data de referência comum.

[endpoints](https://prcrecluse.github.io/fatepal/pt-br/datasets/#endpoints) · [Abrir o programa correspondente (EN)](https://prcrecluse.github.io/fatepal/luck-cycle/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Arquivo · `fatepal-timing/endpoints.parquet`
- Linhas 336 · Partição `test` · Configuração `endpoints`
- Campos de busca · `endpoint_id`
- Nomes das colunas · `endpoint_id`, `pair_id`, `side`, `topic`, `birth_date`, `birth_time`, `offset_min`, `zone`, `gender`, `longitude`, `latitude`, `solar`, `midnight`, `birth_utc`, `fold_occurrence`, `candidate_offsets_min`, `pillar_clock`, `pillars`, `seconds_calculated`, `distinct_onsets`, `runs`, `cycle_status`, `cycle_reason`, `first_onset`, `cycle_table`, `annual_pair`, `cycle_phase`, `cycle_index`, `active_cycle`, `year_cycle_index`, `year_label_matches`, `cycle_basis`, `branch_ids`, `ziwei_clock`, `placement_date`, `lunar_year`, `lunar_month`, `lunar_day`, `leap`, `hour_index`, `nominal_age`, `ziwei`, `natal`, `in_orb_count`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**[Linha 205](https://prcrecluse.github.io/fatepal/timing-data/#FPX-103-A/cycle)**

- `endpoint_id` = `FPX-103-A`
- `first_onset` = `2015-09-05 16:22:00`
- `cycle_phase` = `ACTIVE`
- `year_cycle_index` = `2`
- `cycle_index` = `1`
- `active_cycle` = `甲申`

**O que conferir** · O ano de início não especifica o mês, o dia nem a hora da mudança de ciclo.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("endpoints.parquet").resolve(strict=True)
digest = "efda68c553ce91f5dd04630c42b915bb10d03c76a84acabbc3f3f44a06192624"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "endpoint_id",
    "first_onset",
    "cycle_phase",
    "year_cycle_index",
    "cycle_index",
    "active_cycle",
]
for i in [204]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Um segundo pode adiantar o início teórico do ciclo em quase uma hora?

Em FPX-002-A, mudar o segundo do nascimento de 10 para 11 antecipa o início do ciclo das 20:08:10 para as 19:08:11 do mesmo dia.

Um segundo possível dentro do minuto de nascimento registrado.

[birth_seconds](https://prcrecluse.github.io/fatepal/pt-br/datasets/#birth_seconds) · [Abrir o programa correspondente (EN)](https://prcrecluse.github.io/fatepal/birth-seconds/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Arquivo · `fatepal-timing/birth_seconds.parquet`
- Linhas 20.160 · Partição `test` · Configuração `birth_seconds`
- Campos de busca · `endpoint_id + second`
- Nomes das colunas · `endpoint_id`, `pair_id`, `side`, `second`, `run_index`, `local`, `utc`, `pillar_clock`, `pillars`, `status`, `reason`, `jie`, `jie_utc`, `interval_seconds`, `remainder_seconds`, `forward`, `years`, `months`, `days`, `hours`, `onset`, `first_cycle`, `engine_start_age`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**[Linha 131](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/10)**

- `endpoint_id` = `FPX-002-A`
- `second` = `10`
- `interval_seconds` = `401670`
- `remainder_seconds` = `0`
- `onset` = `2001-09-15 20:08:10`

**[Linha 132](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/11)**

- `endpoint_id` = `FPX-002-A`
- `second` = `11`
- `interval_seconds` = `401669`
- `remainder_seconds` = `29`
- `onset` = `2001-09-15 19:08:11`

**O que conferir** · A conversão descarta qualquer resto inferior a 30 segundos. O horário de nascimento registrado também avança um segundo.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("birth_seconds.parquet").resolve(strict=True)
digest = "949dc0d0489c5b0fbe1616c156cc2db89cba6170491e291ab225a4702e6ce3b1"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 20160
fields = [
    "endpoint_id",
    "second",
    "interval_seconds",
    "remainder_seconds",
    "onset",
]
for i in [130, 131]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Uma estrela tem a mesma transformação em todos os níveis temporais?

Em FPX-002-A, a estrela 武曲 tem a transformação 權 no mapa natal e 科 no nível mensal.

Uma transformação em um nível temporal do Zi Wei.

[ziwei_layers](https://prcrecluse.github.io/fatepal/pt-br/datasets/#ziwei_layers) · [Abrir o programa correspondente (EN)](https://prcrecluse.github.io/fatepal/ziwei-timing/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Arquivo · `fatepal-timing/ziwei_layers.parquet`
- Linhas 6.720 · Partição `test` · Configuração `ziwei_layers`
- Campos de busca · `endpoint_id + layer + mark`
- Nomes das colunas · `endpoint_id`, `pair_id`, `side`, `target_date`, `nominal_age`, `layer`, `state`, `layer_pair`, `seat_index`, `seat_name`, `seat_branch`, `seat_ref`, `proof_json`, `mark`, `star`, `star_key`, `star_index`, `natal_palace`, `layer_palace`, `natal_mark`, `star_ref`, `natal_mark_ref`, `rule_ref`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**[Linha 42](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/natal/quan)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `natal`
- `mark` = `權`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `命宮`

**[Linha 59](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/monthly/ke)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `monthly`
- `mark` = `科`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `田宅`

**O que conferir** · Ao comparar os nomes dos palácios, mantenha tanto a estrela quanto o nível temporal.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("ziwei_layers.parquet").resolve(strict=True)
digest = "a85795aebdea695a8a7227d31d74f4d059a582fc2cc20266e1a5a0ce09e56180"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 6720
fields = [
    "endpoint_id",
    "layer",
    "mark",
    "target_date",
    "star",
    "natal_palace",
    "layer_palace",
]
for i in [41, 58]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Vênus está dentro do limite de 6°?

No aspecto entre Vênus em trânsito e Saturno natal, FPX-082-B fica logo abaixo do limite e FPX-034-A, logo acima. Os dois desvios arredondados dão 6,000°.

Um astro em trânsito associado a um ponto fixo do mapa natal.

[transit_aspects](https://prcrecluse.github.io/fatepal/pt-br/datasets/#transit_aspects) · [Abrir o programa correspondente (EN)](https://prcrecluse.github.io/fatepal/transit-aspects/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Arquivo · `fatepal-timing/transit_aspects.parquet`
- Linhas 40.320 · Partição `test` · Configuração `transit_aspects`
- Campos de busca · `endpoint_id + transit + natal`
- Nomes das colunas · `endpoint_id`, `pair_id`, `side`, `row_index`, `target_utc`, `transit`, `natal`, `aspect`, `angle_deg`, `transit_deg`, `natal_deg`, `separation_deg`, `signed_error_deg`, `deviation_deg`, `margin_deg`, `in_orb`, `nearest_tie`, `motion`, `speed_deg_day`, `orb_rate_deg_day`, `trend`, `phase`, `refs`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**[Linha 19.590](https://prcrecluse.github.io/fatepal/timing-data/#FPX-082-B/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-082-B`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `5.999993658385904`
- `in_orb` = `true`
- `phase` = `applying`

**[Linha 7.944](https://prcrecluse.github.io/fatepal/timing-data/#FPX-034-A/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-034-A`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `6.000308333624105`
- `in_orb` = `false`
- `phase` = `null`

**O que conferir** · Compare o desvio sem arredondar com o limite antes de formatar o valor para exibição. O próprio limite está incluído.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("transit_aspects.parquet").resolve(strict=True)
digest = "439fd5df15c9fc5b3d3b2734be22b47616302f8634f5e7ac4a25e4ff74b8a748"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 40320
fields = [
    "endpoint_id",
    "transit",
    "natal",
    "aspect",
    "deviation_deg",
    "in_orb",
    "phase",
]
for i in [19589, 7943]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Pillar Index · Índice dos Quatro Pilares por minuto

Versão `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar o guia de campos](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/FIELDS.md) · [Código-fonte](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/huggingface)

[Baixar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/SHA256SUMS)

SHA-256 · `2491052e252f5969feaa967e8392eb84410fab93c05b075841f6093d49490467`

### Cada busca encontra 123 minutos. Quantos aparecem nas duas?

Para 甲辰 丁卯 戊戌 庚申, tanto a busca pela hora civil quanto a busca pela hora solar aparente retornam 123 minutos. Como 112 aparecem nas duas, há 134 minutos distintos ao todo.

Um intervalo contínuo em que os Quatro Pilares de cada uma das quatro configurações permanecem iguais.

[intervals](https://prcrecluse.github.io/fatepal/pt-br/datasets/#intervals) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/#qingming) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/FatePal-Clock-Overlap.ipynb)

- Arquivo · `fatepal-pillar-index/intervals.parquet`
- Linhas 1.866.256 · Partição `test` · Configuração `intervals`
- Campos de busca · `start`
- Nomes das colunas · `start`, `stop`, `minutes`, `solar_23`, `solar_00`, `civil_23`, `civil_00`

#### Comparar os dois horários

1900–2099 · 120° L · UTC+08:00 · Mudança de dia às 23:00 · Sem horário de verão

O gráfico usa a hora civil. O primeiro e o último minuto indicados entram na contagem.

| Comparar os dois horários | 2024-04-04 | 2084-03-20 | min |
| --- | --- | --- | ---: |
| Hora civil | 15:00–15:02 | 15:00–16:59 | 123 |
| Hora solar aparente | 15:03–15:05 | 15:08–17:07 | 123 |
| Nas duas buscas | — | 15:08–16:59 | 112 |
| Em pelo menos uma | 15:00–15:05 | 15:00–17:07 | 134 |
| Em apenas uma | 15:00–15:05 | 15:00–15:07 · 17:00–17:07 | 22 |

Em 4 de abril de 2024, os dois intervalos de 3 minutos são consecutivos e não se sobrepõem. Em 20 de março de 2084, os resultados coincidem das 15:08 às 16:59, num total de 112 minutos.

[Comparar os dois horários · JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 1.159.606**

- `start` = `2024-04-04T15:00`
- `stop` = `2024-04-04T15:03`
- `minutes` = `3`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Linha 1.159.607**

- `start` = `2024-04-04T15:03`
- `stop` = `2024-04-04T15:06`
- `minutes` = `3`
- `civil_23` = `甲辰 戊辰 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 戊辰 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Linha 1.719.053**

- `start` = `2084-03-20T15:00`
- `stop` = `2084-03-20T15:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Linha 1.719.054**

- `start` = `2084-03-20T15:08`
- `stop` = `2084-03-20T17:00`
- `minutes` = `112`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Linha 1.719.055**

- `start` = `2084-03-20T17:00`
- `stop` = `2084-03-20T17:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 辛酉`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 辛酉`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**O que conferir** · A tabela original inclui o minuto inicial start e exclui o minuto final stop. Em 20 de março de 2084, o pilar da hora muda às 17:00 pela hora civil. Pela hora solar aparente, ainda há correspondência até as 17:07.

[Como dois intervalos de 14 minutos podem não ter nenhum minuto em comum?](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/#apart) · [Método e dados](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("intervals.parquet").resolve(strict=True)
digest = "2355fde83d117c7036f718edc829cb9b79eb5b4fd15719c90bb5595c017f48e2"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1866256
fields = [
    "start",
    "stop",
    "minutes",
    "civil_23",
    "solar_23",
    "civil_00",
    "solar_00",
]
for i in [1159605, 1159606, 1719052, 1719053, 1719054]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)

import pyarrow.compute as pc

table = ds.with_format("arrow")[:]
target = "甲辰 丁卯 戊戌 庚申"
civil = pc.equal(table["civil_23"], target)
solar = pc.equal(table["solar_23"], target)
either = pc.or_(civil, solar)
both = pc.and_(civil, solar)
assert pc.indices_nonzero(either).to_pylist() == [
    1159605, 1159606, 1719052, 1719053, 1719054
]
def minutes(mask):
    return pc.sum(pc.filter(table["minutes"], mask)).as_py()

counts = [
    minutes(civil), minutes(solar), minutes(both),
    minutes(either), minutes(pc.xor(civil, solar))
]
assert counts == [123, 123, 112, 134, 22]
print(counts)
```

## Como combinar as tabelas

Em Rule Evidence, os valores do campo side estão em letras minúsculas. Converta-os para maiúsculas para cruzá-los com os dados de tempo. Em Chart Studies, crie uma linha para cada item da lista aliases antes de combinar as tabelas. Os intervalos de horário de nascimento têm um sistema próprio de identificadores.

## Fonte e reutilização

Antes de executar um script, verifique a integridade do arquivo com SHA256SUMS. Leia os avisos sobre materiais de terceiros.

Cite o nome do conjunto de dados, a versão, a configuração, os identificadores das linhas e a fonte original. Se o resultado depender do horário, informe também o fuso horário e as configurações do cálculo.

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [Código-fonte](https://github.com/PRCrecluse/fatepal)
