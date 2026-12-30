# Qual conjunto de dados do FatePal responde à minha pergunta?

Compare dez conjuntos de dados abertos de BaZi, Zi Wei Dou Shu e astrologia ocidental. Confira uma linha específica antes de baixar a tabela inteira.

Escolha um cálculo, examine as linhas de origem e execute o exemplo com Python ou Hugging Face Datasets. Todos os exemplos usam dados sintéticos.

[Guia dos conjuntos de dados](https://prcrecluse.github.io/fatepal/pt-br/datasets/) · [Código-fonte](https://github.com/PRCrecluse/fatepal) · [Baixar as referências de todas as tabelas](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [Edição anterior com sete conjuntos](https://github.com/PRCrecluse/fatepal/blob/repeated-time-v1.0.0/web/datasets/catalog.json) · [Versão anterior com seis conjuntos](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

10 conjuntos de dados · 31 tabelas de teste · 2.008.589 linhas no total

O mesmo mapa pode aparecer em várias tabelas. A soma inclui todas as linhas, inclusive as que se referem ao mesmo mapa. Esses dados servem para testar o software e não comprovam a precisão de previsões.

[Como encontrar um mapa nas dez tabelas de origem?](https://prcrecluse.github.io/fatepal/pt-br/case-rows/) · FPX-025-B

FatePal Pillar Index · [Encontrar datas pelos Quatro Pilares do BaZi, 1900–2099 · 120° L · UTC+08:00 · Sem horário de verão](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/) · [Conferir as cinco linhas originais](https://prcrecluse.github.io/fatepal/pt-br/datasets/#intervals)

[Como o mesmo pilar da hora pode deixar duas opções ou nenhuma?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#mcp_checks) · [Baixar os dez conjuntos · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [dataset-guide-v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0)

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
- [É possível mudar a hora sem alterar os palácios da Vida e do Corpo?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#hours) · `hours`
- [O que acontece se trocarmos os pilares da hora entre os mapas?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#side_checks) · `side_checks`
- [Quando o pilar da hora no BaZi pode excluir uma opção no Zi Wei?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#mcp_checks) · `mcp_checks`
- [BaZi e Zi Wei usam o mesmo segundo?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#clock_settings) · `clock_settings`
- [Como localizar o perfil de um dos mapas do par?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#clock_references) · `clock_references`
- [Os três mapas mudam quando o relógio atrasa uma hora?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#repeat_comparisons) · `repeat_comparisons`
- [Quais minutos aparecem duas vezes quando o relógio é atrasado?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#repeat_windows) · `repeat_windows`
- [Qual das duas ocorrências de 01:00 entrou no cálculo?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#repeat_readings) · `repeat_readings`
- [Por que o ascendente muda de signo se o relógio marca a mesma hora?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#repeat_reference) · `repeat_reference`
- [Onde fica Wen Chang para um mês e um ramo da hora específicos?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#placements) · `placements`
- [Os palácios da Vida e do Corpo bastam para identificar a hora?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#life_body) · `life_body`
- [Qual opção resta ao incluir a posição de Wen Chang?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#triplets) · `triplets`
- [Quais dois campos distinguem as 144 configurações?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#observation_pairs) · `observation_pairs`
- [Quando são necessárias as três pistas?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#minimal_triples) · `minimal_triples`
- [O mês de posicionamento pode mudar sem alterar o ramo da hora?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#palace_reference) · `palace_reference`
- [Qual mudança desloca Wen Chang?](https://prcrecluse.github.io/fatepal/pt-br/datasets/#palace_charts) · `palace_charts`

## FatePal Chart Pairs · Pares de mapas

Versão `1.2.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar o guia de campos](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/HOURS.md) · [Código-fonte](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Baixar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Extraia o arquivo completo antes de começar. Cada pasta contém a descrição dos dados, os termos da licença e as somas de verificação dos arquivos.

[Pares de mapas originais · 1.0.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [Consultar o guia de campos](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [Código-fonte](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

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

### É possível mudar a hora sem alterar os palácios da Vida e do Corpo?

Com a Vida em 丑 e o Corpo em 卯, o ramo 丑 leva a ZW-01-01. Já 未 leva a ZW-07-07. Wen Chang em 酉 exclui a segunda opção.

Uma configuração conhecida testada com um dos 12 ramos da hora.

[hours](https://prcrecluse.github.io/fatepal/pt-br/datasets/#hours) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal-mcp/pt-br/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- Arquivo · `fatepal-chart-pairs/hours.parquet`
- Linhas 1.728 · Partição `test` · Configuração `hours`
- Campos de busca · `id`
- Nomes das colunas · `id`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `probePillar`, `probeBranch`, `offset`, `result`, `selected`, `withWenchang`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 14**

- `id` = `ZW-01-01-01`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `乙丑`
- `result` = `original`
- `selected` = `ZW-01-01`
- `withWenchang` = `ZW-01-01`

**Linha 20**

- `id` = `ZW-01-01-07`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `辛未`
- `result` = `alternative`
- `selected` = `ZW-07-07`
- `withWenchang` = `null`

**Linha 15**

- `id` = `ZW-01-01-02`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `丙寅`
- `result` = `none`
- `selected` = `null`
- `withWenchang` = `null`

**O que conferir** · O tronco celeste do pilar de teste é ilustrativo. A comparação verifica apenas o ramo e não confirma o tronco do dia.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("hours.parquet").resolve(strict=True)
digest = "350d7654f1a91ea876c27063a058ec9659002e59ed9ae2a74960ff7dbe967b1a"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1728
fields = [
    "id",
    "life",
    "body",
    "wenchang",
    "probePillar",
    "result",
    "selected",
    "withWenchang",
]
for i in [13, 19, 14]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### O que acontece se trocarmos os pilares da hora entre os mapas?

Em FPX-025, a correção para a hora solar aparente transforma 01:04 em 00:31:26. O pilar muda de 癸丑 para 壬子. Se os limites forem iguais, nenhum dos dois mapas aceita o pilar trocado.

Um lado do par testado com o próprio pilar da hora e com o do outro lado.

[side_checks](https://prcrecluse.github.io/fatepal/pt-br/datasets/#side_checks) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal-mcp/pt-br/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb) · [FPX-025-B](https://prcrecluse.github.io/fatepal-mcp/pt-br/#FPX-025-B)

- Arquivo · `fatepal-chart-pairs/side_checks.parquet`
- Linhas 336 · Partição `test` · Configuração `side_checks`
- Campos de busca · `id`
- Nomes das colunas · `id`, `pair`, `side`, `topic`, `solar`, `dayBoundary`, `baziClock`, `ziweiClock`, `deltaSeconds`, `ziweiDate`, `pillars`, `hourPillar`, `printedOK`, `clockOK`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `aligned`, `crossPillar`, `crossed`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 49**

- `id` = `FPX-025-A`
- `baziClock` = `2024-02-29T01:04:00`
- `ziweiClock` = `2024-02-29T01:04:00`
- `hourPillar` = `癸丑`
- `crossPillar` = `壬子`
- `aligned` = `ZW-01-01`
- `crossed` = `null`

**Linha 50**

- `id` = `FPX-025-B`
- `baziClock` = `2024-02-29T00:31:26`
- `ziweiClock` = `2024-02-29T00:31:26`
- `hourPillar` = `壬子`
- `crossPillar` = `癸丑`
- `aligned` = `ZW-01-00`
- `crossed` = `null`

**O que conferir** · Quando crossed está vazio, nenhuma configuração atende à hipótese. Os dois mapas originais continuam disponíveis.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("side_checks.parquet").resolve(strict=True)
digest = "671d372eaba5f32389e9b7e7c18b8f650cec655afe7063ac1a13d958c26ca461"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "id",
    "baziClock",
    "ziweiClock",
    "hourPillar",
    "crossPillar",
    "aligned",
    "crossed",
]
for i in [48, 49]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Quando o pilar da hora no BaZi pode excluir uma opção no Zi Wei?

Com o Palácio da Vida em 丑, o do Corpo em 卯 e o pilar da hora 壬子, as duas opções permanecem quando os limites são desconhecidos (FPH-646) ou diferentes (FPH-074). Se os limites forem iguais (FPH-360), nenhuma delas é compatível.

Um conjunto distinto de argumentos da ferramenta e as configurações esperadas.

[mcp_checks](https://prcrecluse.github.io/fatepal/pt-br/datasets/#mcp_checks) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal-mcp/pt-br/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- Arquivo · `fatepal-chart-pairs/mcp_checks.parquet`
- Linhas 858 · Partição `test` · Configuração `mcp_checks`
- Campos de busca · `id`
- Nomes das colunas · `id`, `group`, `pair_ids`, `source_calls`, `frequency`, `arguments_json`, `basis`, `life`, `body`, `wenchang`, `hour_pillar`, `status`, `applied`, `matches`, `same_branch`, `prior_count`, `count`

#### Como o mesmo pilar da hora pode deixar duas opções ou nenhuma?

Palácio da Vida em 丑, Palácio do Corpo em 卯 e pilar da hora 壬子 · [丑 + 卯](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#pair)

Limites dos intervalos horários nos dois mapas

- Desconhecidos · [`FPH-646`](https://prcrecluse.github.io/fatepal/pt-br/datasets/#FPH-646) · Combinações mantidas 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#ZW-07-07)
- Diferentes · [`FPH-074`](https://prcrecluse.github.io/fatepal/pt-br/datasets/#FPH-074) · Combinações mantidas 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#ZW-07-07)
- Iguais · [`FPH-360`](https://prcrecluse.github.io/fatepal/pt-br/datasets/#FPH-360) · Combinações mantidas 0 · Nenhuma combinação compatível

Mantenha as duas opções. Só é possível excluir uma delas pelo ramo da hora se os dois mapas usarem os mesmos limites.

Os ramos possíveis são 丑 e 未. Se os limites forem iguais, 子 não coincide com nenhum deles.

Em 858 entradas distintas, filtrar sempre pelo ramo da hora produz 382 seleções incorretas. A comparação usa exemplos sintéticos.

[Avaliar 858 solicitações · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/experiments/hour-policy)

#### Da solicitação ao mapa original

Escolha um dos 336 mapas sintéticos. Altere as pistas, a origem do pilar da hora ou os limites dos horários. Os resultados vêm dos testes registrados.

- [FPX-025-A](https://prcrecluse.github.io/fatepal/pt-br/datasets/#trace=FPX-025-A-2-swap-shared)
- [FPX-009-B](https://prcrecluse.github.io/fatepal/pt-br/datasets/#trace=FPX-009-B-2-swap-shared)
- [FPX-049-A](https://prcrecluse.github.io/fatepal/pt-br/datasets/#trace=FPX-049-A-2-swap-shared)

Aqui os horários seguem os mesmos limites. O ramo da hora também deve coincidir.

Se os limites forem desconhecidos ou diferentes, mantenha todas as opções compatíveis com as pistas.

A contagem começa em 1. Selecione a tabela para consultar o guia. O arquivo JSON indica as linhas exatas.

[Baixar os registros dos 336 mapas · JSON](https://prcrecluse.github.io/fatepal/datasets/case-traces.json) · [Consultar o guia de campos](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/TRACE.md)

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 646**

- `id` = `FPH-646`
- `basis` = `unknown`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `["ZW-01-01","ZW-07-07"]`
- `status` = `keep-separate`
- `group` = `FPX-001`
- `frequency` = `2`

**Linha 74**

- `id` = `FPH-074`
- `basis` = `separate`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `["ZW-01-01","ZW-07-07"]`
- `status` = `keep-separate`
- `group` = `FPX-001`
- `frequency` = `2`

**Linha 360**

- `id` = `FPH-360`
- `basis` = `shared`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `[]`
- `status` = `incompatible-hour`
- `group` = `FPX-001`
- `frequency` = `2`

**O que conferir** · As 4.032 chamadas originais incluem argumentos repetidos. Ao avaliar por grupos, mantenha juntas as linhas com o mesmo valor de group.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("mcp_checks.parquet").resolve(strict=True)
digest = "153f69d732c29f6d6f55c81d0d9096bb0008e078c73a137ec34097d4a308a248"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 858
fields = [
    "id",
    "basis",
    "life",
    "body",
    "hour_pillar",
    "prior_count",
    "matches",
    "status",
    "group",
    "frequency",
]
for i in [645, 73, 359]:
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

## FatePal MCP Clock Settings for BaZi and Zi Wei · Perfis de horário

Versão `1.1.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar o guia de campos](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/CLOCKS.md) · [Código-fonte](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Baixar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Extraia o arquivo completo antes de começar. Cada pasta contém a descrição dos dados, os termos da licença e as somas de verificação dos arquivos.

### BaZi e Zi Wei usam o mesmo segundo?

Para FPX-001-A no perfil solar_23, o BaZi usa 23:42:36 e o Zi Wei usa 23:42:37. Os dois horários ficam no ramo 子. Mudar a virada do dia para a meia-noite altera o pilar do dia.

Uma entrada fixa calculada com um dos quatro perfis de horário.

[clock_settings](https://prcrecluse.github.io/fatepal/pt-br/datasets/#clock_settings) · [Abrir o programa correspondente (EN)](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- Arquivo · `fatepal-mcp-clock-settings/settings.parquet`
- Linhas 1.236 · Partição `test` · Configuração `settings`
- Campos de busca · `input_id + profile`
- Nomes das colunas · `input_id`, `example`, `profile`, `date`, `time`, `offset`, `longitude`, `latitude`, `gender`, `utc`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `pillars`, `life`, `body`, `onset_status`, `ziwei_sha256`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 1**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**Linha 2**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**Linha 3**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**Linha 4**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**O que conferir** · Confira os horários até os segundos antes de agrupá-los. O mesmo ramo pode ocultar uma diferença de um segundo.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("settings.parquet").resolve(strict=True)
digest = "d23f8fe9595b74c810854cf134e432a93c27b8a5e1c268bf8c11794d958eb0b8"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1236
fields = [
    "input_id",
    "profile",
    "example",
    "bazi_clock",
    "ziwei_clock",
    "pillars",
    "life",
    "body",
]
for i in [0, 1, 2, 3]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Como localizar o perfil de um dos mapas do par?

FPX-001-A e FPX-001-B têm o mesmo identificador de entrada. A usa civil_00 e B usa civil_23. Para cruzar com a tabela de perfis, use input_id e profile em conjunto.

A ligação entre o código do caso, o identificador da entrada e o perfil de horário.

[clock_references](https://prcrecluse.github.io/fatepal/pt-br/datasets/#clock_references) · [Abrir o programa correspondente (EN)](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- Arquivo · `fatepal-mcp-clock-settings/references.parquet`
- Linhas 371 · Partição `test` · Configuração `references`
- Campos de busca · `case`
- Nomes das colunas · `case`, `input_id`, `profile`, `zone`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 1**

- `case` = `FPX-001-A`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `zone` = `null`

**Linha 2**

- `case` = `FPX-001-B`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `zone` = `null`

**O que conferir** · Se zone estiver vazio, não presuma que o horário está em UTC. Consulte a diferença em relação ao UTC na tabela de perfis.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("references.parquet").resolve(strict=True)
digest = "fcd15f1b7a9b0ffbbe56650b8da0f867be9eba52bcae0ec0bb7fa45b19e2d8a2"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 371
fields = [
    "case",
    "input_id",
    "profile",
    "zone",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Repeated Birth Times for BaZi, Zi Wei and Western Astrology · Horários locais repetidos

Versão `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar o guia de campos](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/REPEATED.md) · [Código-fonte](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Baixar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Extraia o arquivo completo antes de começar. Cada pasta contém a descrição dos dados, os termos da licença e as somas de verificação dos arquivos.

### Os três mapas mudam quando o relógio atrasa uma hora?

Nas duas ocorrências de 01:00 em FPX-049, pela hora do relógio, os Quatro Pilares e os palácios da Vida e do Corpo coincidem. O signo ascendente muda. As versões em inglês e em chinês têm 13 capítulos alterados cada.

Comparação de duas ocorrências do mesmo minuto local com o mesmo perfil.

[repeat_comparisons](https://prcrecluse.github.io/fatepal/pt-br/datasets/#repeat_comparisons) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal/pt-br/repeated-time/#repeat=FPX-049-0100-civil_00)

- Arquivo · `fatepal-repeated-birth-times/comparisons.parquet`
- Linhas 2.640 · Partição `test` · Configuração `comparisons`
- Campos de busca · `id + time + profile`
- Nomes das colunas · `id`, `time`, `profile`, `sample`, `pillars`, `life`, `body`, `rising`, `placement`, `angle`, `meridian`, `en_text`, `en_cited`, `en_evidence_only`, `en_chapters`, `zh_text`, `zh_cited`, `zh_evidence_only`, `zh_chapters`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `pillars` = `false`
- `life` = `false`
- `body` = `false`
- `rising` = `true`
- `zh_text` = `13`
- `en_text` = `13`

**Linha 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `solar_00`
- `pillars` = `true`
- `life` = `true`
- `body` = `true`
- `rising` = `true`
- `zh_text` = `39`
- `en_text` = `37`

**O que conferir** · Nas colunas de diferença, false indica valores iguais. A contagem de capítulos é específica de cada idioma.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("comparisons.parquet").resolve(strict=True)
digest = "54bb6683d7a0605f989ef3baec4283191157718627a8a9ffa54cefe4b42a7f05"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2640
fields = [
    "id",
    "time",
    "profile",
    "pillars",
    "life",
    "body",
    "rising",
    "zh_text",
    "en_text",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Quais minutos aparecem duas vezes quando o relógio é atrasado?

Em Nova York, o período de 01:00 a 01:59 se repetiu em 7 de novembro de 2021. Em Auckland, o de 02:00 a 02:59 se repetiu em 7 de abril de 2024. São 60 minutos em cada caso.

Um intervalo repetido em certa data e em determinado fuso horário.

[repeat_windows](https://prcrecluse.github.io/fatepal/pt-br/datasets/#repeat_windows) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal/pt-br/repeated-time/#repeat=FPX-049-0100-civil_00) · [FPX-072 · 02:53](https://prcrecluse.github.io/fatepal/pt-br/repeated-time/#repeat=FPX-072-0253-solar_00)

- Arquivo · `fatepal-repeated-birth-times/windows.parquet`
- Linhas 24 · Partição `test` · Configuração `windows`
- Campos de busca · `id`
- Nomes das colunas · `id`, `zone`, `date`, `latitude`, `longitude`, `gender`, `sample`, `first`, `last`, `minutes`, `earlier_offset`, `later_offset`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 1**

- `id` = `FPX-049`
- `zone` = `America/New_York`
- `date` = `2021-11-07`
- `first` = `01:00`
- `last` = `01:59`
- `minutes` = `60`
- `earlier_offset` = `-4`
- `later_offset` = `-5`

**Linha 24**

- `id` = `FPX-072`
- `zone` = `Pacific/Auckland`
- `date` = `2024-04-07`
- `first` = `02:00`
- `last` = `02:59`
- `minutes` = `60`
- `earlier_offset` = `13`
- `later_offset` = `12`

**O que conferir** · A contagem inclui o primeiro e o último minuto. Use o fuso em vigor no local naquela data.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("windows.parquet").resolve(strict=True)
digest = "6ce67fb5ad6cd2d3975ca445c06c328defc5ad8d2df44a6e19898bd08f8ad8f9"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 24
fields = [
    "id",
    "zone",
    "date",
    "first",
    "last",
    "minutes",
    "earlier_offset",
    "later_offset",
]
for i in [0, 23]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Qual das duas ocorrências de 01:00 entrou no cálculo?

Em FPX-049, a primeira ocorrência de 01:00 corresponde a 05:00 UTC, com ascendente em Leão. A segunda corresponde a 06:00 UTC, com ascendente em Virgem. O pilar da hora é 乙丑 nas duas.

Uma ocorrência do horário local, seu perfil e o resultado do mapa.

[repeat_readings](https://prcrecluse.github.io/fatepal/pt-br/datasets/#repeat_readings) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal/pt-br/repeated-time/#repeat=FPX-049-0100-civil_00)

- Arquivo · `fatepal-repeated-birth-times/readings.parquet`
- Linhas 5.280 · Partição `test` · Configuração `readings`
- Campos de busca · `id + time + profile + side`
- Nomes das colunas · `id`, `time`, `profile`, `side`, `zone`, `date`, `offset`, `utc`, `bazi_clock`, `ziwei_clock`, `placement_date`, `pillars`, `life`, `body`, `ascendant`, `rising`, `midheaven`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `A`
- `offset` = `-4`
- `utc` = `2021-11-07T05:00:00Z`
- `rising` = `Leo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**Linha 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `B`
- `offset` = `-5`
- `utc` = `2021-11-07T06:00:00Z`
- `rising` = `Virgo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**O que conferir** · Identifique a ocorrência como A ou B e mantenha a diferença em relação ao UTC. Só o horário local leva a duas linhas.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("readings.parquet").resolve(strict=True)
digest = "0e1cd3dfe5f72475f271b6a03d5c45e2cf1d6ef643e2b34a5d51d1f652100467"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 5280
fields = [
    "id",
    "time",
    "profile",
    "side",
    "offset",
    "utc",
    "rising",
    "pillars",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Por que o ascendente muda de signo se o relógio marca a mesma hora?

Nas duas ocorrências de 01:00 em FPX-049, a longitude eclíptica do ascendente é de aproximadamente 146,54° e 158,35°. O limite entre os signos fica em 150°.

Cálculo de referência feito separadamente para uma ocorrência.

[repeat_reference](https://prcrecluse.github.io/fatepal/pt-br/datasets/#repeat_reference) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal/pt-br/repeated-time/#repeat=FPX-049-0100-civil_00)

- Arquivo · `fatepal-repeated-birth-times/reference.parquet`
- Linhas 2.640 · Partição `test` · Configuração `reference`
- Campos de busca · `id + time + side`
- Nomes das colunas · `id`, `time`, `side`, `date`, `zone`, `offset`, `utc`, `solar_clock`, `sun_deg`, `asc_deg`, `mc_deg`, `rising`, `civil_pillars`, `solar_pillars`, `civil_date`, `solar_date`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `A`
- `utc` = `2021-11-07T05:00:00Z`
- `solar_clock` = `2021-11-07T00:20:18.497`
- `asc_deg` = `146.5379791`
- `rising` = `Leo`

**Linha 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `B`
- `utc` = `2021-11-07T06:00:00Z`
- `solar_clock` = `2021-11-07T01:20:18.352`
- `asc_deg` = `158.3503945`
- `rising` = `Virgo`

**O que conferir** · Confira os dois instantes em UTC antes de interpretar os ângulos arredondados. A referência e o mapa são calculados separadamente.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("reference.parquet").resolve(strict=True)
digest = "ba78bea97854b3b94cadf69f8599db39f4478542060f5877f02d440727bec825"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2640
fields = [
    "id",
    "time",
    "side",
    "utc",
    "solar_clock",
    "asc_deg",
    "rising",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Zi Wei Dou Shu Palaces and Star Placements · Palácios e estrelas do Zi Wei

Versão `1.1.0` · [MIT](https://opensource.org/license/mit) · [Consultar o guia de campos](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/PALACES.md) · [Código-fonte](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Baixar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Extraia o arquivo completo antes de começar. Cada pasta contém a descrição dos dados, os termos da licença e as somas de verificação dos arquivos.

### Onde fica Wen Chang para um mês e um ramo da hora específicos?

No primeiro mês, na hora 丑, Wen Chang fica em 酉. No sétimo mês, na hora 未, fica em 卯. O Palácio da Riqueza fica em 酉 nos dois casos.

Uma das 144 combinações de mês e ramo da hora usadas para posicionar as estrelas.

[placements](https://prcrecluse.github.io/fatepal/pt-br/datasets/#placements) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#ZW-07-07)

- Arquivo · `fatepal-ziwei-palaces/placements.parquet`
- Linhas 144 · Partição `test` · Configuração `placements`
- Campos de busca · `id`
- Nomes das colunas · `id`, `month`, `hour`, `life`, `siblings`, `spouse`, `children`, `wealth`, `health`, `travel`, `friends`, `career`, `home`, `fortune`, `parents`, `body`, `zuofu`, `youbi`, `wenchang`, `wenqu`, `dikong`, `dijie`, `bodyIn`, `zuofuIn`, `youbiIn`, `wenchangIn`, `wenquIn`, `dikongIn`, `dijieIn`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 2**

- `id` = `ZW-01-01`
- `month` = `1`
- `hour` = `丑`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `wealth` = `酉`

**Linha 80**

- `id` = `ZW-07-07`
- `month` = `7`
- `hour` = `未`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `wealth` = `酉`

**O que conferir** · Determine o mês segundo a convenção lunar do mapa. Só o número do mês no calendário gregoriano não basta.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("placements.parquet").resolve(strict=True)
digest = "7625496e74de7d28b00a204f757407dd494a7718ced28af629c0b3e9dba65ca1"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 144
fields = [
    "id",
    "month",
    "hour",
    "life",
    "body",
    "wenchang",
    "wealth",
]
for i in [1, 79]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Os palácios da Vida e do Corpo bastam para identificar a hora?

Vida em 丑 e Corpo em 卯 deixam duas opções. Se o Corpo passar para 辰, nenhuma configuração será compatível com este modelo.

Um par de ramos na ordem Vida e Corpo.

[life_body](https://prcrecluse.github.io/fatepal/pt-br/datasets/#life_body) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#pair) · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#ZW-07-07)

- Arquivo · `fatepal-ziwei-palaces/life_body.parquet`
- Linhas 144 · Partição `test` · Configuração `life_body`
- Campos de busca · `life + body`
- Nomes das colunas · `life`, `body`, `count`, `first`, `second`, `firstWenchang`, `secondWenchang`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 16**

- `life` = `丑`
- `body` = `卯`
- `count` = `2`
- `first` = `ZW-01-01`
- `second` = `ZW-07-07`
- `firstWenchang` = `酉`
- `secondWenchang` = `卯`

**Linha 17**

- `life` = `丑`
- `body` = `辰`
- `count` = `0`
- `first` = `null`
- `second` = `null`
- `firstWenchang` = `null`
- `secondWenchang` = `null`

**O que conferir** · A contagem zero indica pistas conflitantes. Campos de candidatos vazios têm significado nesse resultado.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("life_body.parquet").resolve(strict=True)
digest = "fdb2e49fb1bbd6cf98b3b0741df87fa87dcb5ea51a44324ee9d472ce72e44311"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 144
fields = [
    "life",
    "body",
    "count",
    "first",
    "second",
    "firstWenchang",
    "secondWenchang",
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

### Qual opção resta ao incluir a posição de Wen Chang?

Com a Vida em 丑 e o Corpo em 卯, Wen Chang em 酉 indica ZW-01-01. Em 卯, indica ZW-07-07. Em 未, exclui as duas opções.

Uma combinação dos ramos da Vida, do Corpo e de Wen Chang.

[triplets](https://prcrecluse.github.io/fatepal/pt-br/datasets/#triplets) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#resolved) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#ZW-07-07)

- Arquivo · `fatepal-ziwei-palaces/triplets.parquet`
- Linhas 1.728 · Partição `test` · Configuração `triplets`
- Campos de busca · `life + body + wenchang`
- Nomes das colunas · `life`, `body`, `wenchang`, `status`, `id`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 190**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `status` = `unique`
- `id` = `ZW-01-01`

**Linha 184**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `status` = `unique`
- `id` = `ZW-07-07`

**Linha 188**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `未`
- `status` = `wenchang-conflict`
- `id` = `null`

**O que conferir** · Wen Chang é uma estrela. Diferencie o ramo onde ela está do nome do palácio que a contém.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("triplets.parquet").resolve(strict=True)
digest = "dad19707b92e4fc224fd93081d24211add9b16448d0509feb2f63f10700743f3"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1728
fields = [
    "life",
    "body",
    "wenchang",
    "status",
    "id",
]
for i in [189, 183, 187]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Quais dois campos distinguem as 144 configurações?

Os palácios da Vida e dos Irmãos geram 12 padrões com 12 candidatos cada. O Palácio da Vida e Zuo Fu geram 144 padrões com um candidato cada.

Dois campos observáveis e o número de candidatos por combinação de valores.

[observation_pairs](https://prcrecluse.github.io/fatepal/pt-br/datasets/#observation_pairs) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#pair)

- Arquivo · `fatepal-ziwei-palaces/observation_pairs.parquet`
- Linhas 325 · Partição `test` · Configuração `observation_pairs`
- Campos de busca · `a + b`
- Nomes das colunas · `a`, `b`, `patterns`, `remaining`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 1**

- `a` = `life`
- `b` = `siblings`
- `patterns` = `12`
- `remaining` = `12`

**Linha 13**

- `a` = `life`
- `b` = `zuofu`
- `patterns` = `144`
- `remaining` = `1`

**O que conferir** · A quantidade de padrões mede a capacidade de distinguir casos neste modelo. Ela não mede a frequência na população.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("observation_pairs.parquet").resolve(strict=True)
digest = "7dce08e0846f2bbd7632047fe37ab8be7c753af372f804245a2de7818381fb7b"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 325
fields = [
    "a",
    "b",
    "patterns",
    "remaining",
]
for i in [0, 12]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Quando são necessárias as três pistas?

Ao escolher dois entre body, bodyIn e youbiIn, restam 2, 3 ou 4 opções, conforme o par. Com os três campos, resta apenas uma.

Um trio de campos que só distingue todas as configurações quando usado por inteiro.

[minimal_triples](https://prcrecluse.github.io/fatepal/pt-br/datasets/#minimal_triples) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#triple)

- Arquivo · `fatepal-ziwei-palaces/minimal_triples.parquet`
- Linhas 5 · Partição `test` · Configuração `minimal_triples`
- Campos de busca · `a + b + c`
- Nomes das colunas · `a`, `b`, `c`, `ab`, `ac`, `bc`, `abc`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 1**

- `a` = `body`
- `b` = `bodyIn`
- `c` = `youbiIn`
- `ab` = `2`
- `ac` = `3`
- `bc` = `4`
- `abc` = `1`

**O que conferir** · body indica um ramo. bodyIn e youbiIn indicam os nomes dos palácios onde se encontram o Corpo e You Bi.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("minimal_triples.parquet").resolve(strict=True)
digest = "b6d0aa3f4ef471e9820c4c29aa663b343f46d041c6f14db230d44d8079ca5786"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 5
fields = [
    "a",
    "b",
    "c",
    "ab",
    "ac",
    "bc",
    "abc",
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

### O mês de posicionamento pode mudar sem alterar o ramo da hora?

Os dois lados de FPX-009 usam a hora 子. A data usada pelo Zi Wei passa de 10 para 11 de setembro de 2007. O mês usado para posicionar as estrelas passa de 7 para 8.

Um exemplo com data ligado à configuração correspondente.

[palace_reference](https://prcrecluse.github.io/fatepal/pt-br/datasets/#palace_reference) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal-mcp/pt-br/#FPX-009-A)

- Arquivo · `fatepal-ziwei-palaces/reference.parquet`
- Linhas 768 · Partição `test` · Configuração `reference`
- Campos de busca · `sample`
- Nomes das colunas · `sample`, `id`, `placementDate`, `hourIndex`, `rolledDate`, `lunarMonth`, `lunarDay`, `isLeap`, `leapRule`, `month`, `hour`, `life`, `body`, `wenchang`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 449**

- `sample` = `FPX-009-A`
- `id` = `ZW-07-00`
- `placementDate` = `2007-09-10`
- `month` = `7`
- `hour` = `子`
- `life` = `申`
- `body` = `申`
- `wenchang` = `戌`

**Linha 450**

- `sample` = `FPX-009-B`
- `id` = `ZW-08-00`
- `placementDate` = `2007-09-11`
- `month` = `8`
- `hour` = `子`
- `life` = `酉`
- `body` = `酉`
- `wenchang` = `戌`

**O que conferir** · Confira a hora da virada do dia antes da conversão para o calendário lunar. Neste par, o relógio marca a mesma hora.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("reference.parquet").resolve(strict=True)
digest = "bda7163e93a067f6c8dd9b7e73ede7d3ded6e2fcf3edb0d89e081d19d7a1207c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 768
fields = [
    "sample",
    "id",
    "placementDate",
    "month",
    "hour",
    "life",
    "body",
    "wenchang",
]
for i in [448, 449]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Qual mudança desloca Wen Chang?

Em FPX-009, a mudança do mês desloca a Vida e o Corpo, mas Wen Chang permanece no lugar. Em FPX-025, a mudança da hora desloca os três.

Um par de casos com os dois códigos de configuração e as posições que mudaram.

[palace_charts](https://prcrecluse.github.io/fatepal/pt-br/datasets/#palace_charts) · [Abrir o programa correspondente](https://prcrecluse.github.io/fatepal-mcp/pt-br/#FPX-009-A) · [FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/pt-br/#FPX-025-A)

- Arquivo · `fatepal-ziwei-palaces/chart_pairs.parquet`
- Linhas 168 · Partição `test` · Configuração `chart_pairs`
- Campos de busca · `case`
- Nomes das colunas · `case`, `a_ref`, `b_ref`, `a_id`, `b_id`, `change`, `life_changed`, `body_changed`, `wenchang_changed`

Apenas alguns campos são exibidos. A numeração começa em 1 e segue a ordem das linhas no arquivo Parquet que está no ZIP.

**Linha 9**

- `case` = `FPX-009`
- `a_ref` = `449`
- `b_ref` = `450`
- `a_id` = `ZW-07-00`
- `b_id` = `ZW-08-00`
- `change` = `month`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `false`

**Linha 25**

- `case` = `FPX-025`
- `a_ref` = `481`
- `b_ref` = `482`
- `a_id` = `ZW-01-01`
- `b_id` = `ZW-01-00`
- `change` = `hour`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `true`

**O que conferir** · a_ref e b_ref indicam linhas contadas a partir de 1 na tabela de referência com datas. Subtraia 1 para obter o índice em Python.

#### Reproduzir o exemplo

Extraia o ZIP. Com o pacote datasets do Python instalado, execute o código na pasta que contém o arquivo Parquet escolhido. O código lê o arquivo local e conta a partir de zero.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("chart_pairs.parquet").resolve(strict=True)
digest = "c8687f728f10500dc71b8dbed4d7f4ffa3945d912174e3983ca98be3a20376c7"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 168
fields = [
    "case",
    "a_ref",
    "b_ref",
    "a_id",
    "b_id",
    "change",
    "life_changed",
    "body_changed",
    "wenchang_changed",
]
for i in [8, 24]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## Como combinar as tabelas

Em Rule Evidence, os valores do campo side estão em letras minúsculas. Converta-os para maiúsculas para cruzá-los com os dados de tempo. Em Chart Studies, crie uma linha para cada item da lista aliases antes de combinar as tabelas. Os intervalos de horário de nascimento têm um sistema próprio de identificadores.

## Fonte e reutilização

Antes de executar um script, verifique a integridade do arquivo com SHA256SUMS. Leia os avisos sobre materiais de terceiros.

Cite o nome do conjunto de dados, a versão, a configuração, os identificadores das linhas e a fonte original. Se o resultado depender do horário, informe também o fuso horário e as configurações do cálculo.

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [Código-fonte](https://github.com/PRCrecluse/fatepal)
