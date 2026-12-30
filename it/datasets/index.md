# Quale dataset di FatePal risponde alla mia domanda?

Confronta sette dataset aperti su BaZi, Zi Wei Dou Shu e astrologia occidentale. Verifica una singola riga prima di scaricare l’intera tabella.

Scegli un calcolo, esamina le righe di origine ed esegui l’esempio con Python o Hugging Face Datasets. Tutti gli esempi usano dati sintetici.

[Guida ai dataset](https://prcrecluse.github.io/fatepal/it/datasets/) · [Codice sorgente](https://github.com/PRCrecluse/fatepal) · [Scarica i riferimenti a tutte le tabelle](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [Versione precedente con sei raccolte](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

7 dataset · 15 tabelle di test · 1.990.194 righe totali

Lo stesso tema può comparire in più tabelle. Il totale comprende tutte le righe, incluse quelle che si riferiscono allo stesso tema. Questi dati servono a verificare il software e non dimostrano l’accuratezza delle previsioni.

[Come si risale da un tema alle dieci tabelle di origine?](https://prcrecluse.github.io/fatepal/it/case-rows/) · FPX-025-B

FatePal Pillar Index · [Ricerca inversa dei Quattro Pilastri BaZi, 1900–2099 · 120° Est · UTC+08:00 · Senza ora legale](https://prcrecluse.github.io/fatepal/it/pillar-index/) · [Verifica le cinque righe originali](https://prcrecluse.github.io/fatepal/it/datasets/#intervals)

## Consulta le domande

- [Che cosa cambia se il giorno inizia alle 23:00?](https://prcrecluse.github.io/fatepal/it/datasets/#pairs) · `pairs`
- [Il programma accetta un testo con tre pilastri?](https://prcrecluse.github.io/fatepal/it/datasets/#checks) · `checks`
- [A quanti istanti può corrispondere un solo intervallo orario?](https://prcrecluse.github.io/fatepal/it/datasets/#windows) · `windows`
- [A New York l’orologio segna due volte le 01:30. A quale delle due si riferisce la riga?](https://prcrecluse.github.io/fatepal/it/datasets/#observations) · `observations`
- [Perché manca l’ora di inizio del primo ciclo di fortuna?](https://prcrecluse.github.io/fatepal/it/datasets/#inputs) · `inputs`
- [Quanto spesso resta incerta l’attribuzione della configurazione «Direct Officer»?](https://prcrecluse.github.io/fatepal/it/datasets/#rules) · `rules`
- [Spostando l’inizio del giorno cambia l’esito della regola?](https://prcrecluse.github.io/fatepal/it/datasets/#evaluations) · `evaluations`
- [Come fanno due ricerche a dare 41 corrispondenze in un intervallo di 21 minuti?](https://prcrecluse.github.io/fatepal/it/datasets/#pillar_reverse) · `pillar_reverse`
- [Un palazzo senza stelle principali può avere una trasformazione?](https://prcrecluse.github.io/fatepal/it/datasets/#ziwei_borrowing) · `ziwei_borrowing`
- [Perché Saturno è in casa 7 in un sistema e in casa 6 nell’altro?](https://prcrecluse.github.io/fatepal/it/datasets/#house_placements) · `house_placements`
- [L’anno da solo può far scegliere il ciclo decennale sbagliato?](https://prcrecluse.github.io/fatepal/it/datasets/#endpoints) · `endpoints`
- [Un secondo può anticipare di quasi un’ora l’inizio teorico del ciclo?](https://prcrecluse.github.io/fatepal/it/datasets/#birth_seconds) · `birth_seconds`
- [Una stella ha la stessa trasformazione a ogni livello temporale?](https://prcrecluse.github.io/fatepal/it/datasets/#ziwei_layers) · `ziwei_layers`
- [Venere rientra nel limite di 6°?](https://prcrecluse.github.io/fatepal/it/datasets/#transit_aspects) · `transit_aspects`
- [Entrambe le ricerche trovano 123 minuti. Quanti sono in comune?](https://prcrecluse.github.io/fatepal/it/datasets/#intervals) · `intervals`

## FatePal Chart Pairs · Coppie di temi

Versione `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulta la guida ai campi](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [Codice sorgente](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Scarica lo ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### Che cosa cambia se il giorno inizia alle 23:00?

In FPX-001 l’ora di nascita resta fissata alle 23:55. Spostando l’inizio del giorno cambiano il pilastro del giorno e la data usata per lo Zi Wei.

Una coppia di temi in cui si modifica un solo parametro.

[pairs](https://prcrecluse.github.io/fatepal/it/datasets/#pairs) · [Apri il programma corrispondente (EN)](https://prcrecluse.github.io/fatepal/compare/)

- File · `fatepal-chart-pairs/test.parquet`
- Righe 168 · Partizione `test` · Configurazione `default`
- Campi di ricerca · `id`
- Nomi delle colonne · `id`, `topic`, `a`, `b`, `zone`, `guide`, `version`, `changedInputs`, `left`, `right`, `changed`, `stable`

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**Riga 1**

- `id` = `FPX-001`
- `a.time` = `23:55`
- `changedInputs` = `["midnight"]`
- `left.day` = `癸亥`
- `right.day` = `甲子`
- `left.ziweiDate` = `2024-02-29`
- `right.ziweiDate` = `2024-03-01`

**Che cosa controllare** · Confronta entrambi i temi della coppia prima di attribuire una differenza all’orario.

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

## FatePal Four Pillars Checks · Verifica dei Quattro Pilastri

Versione `1.0.0` · [MIT](https://opensource.org/license/mit) · [Consulta la guida ai campi](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-four-pillars-checks.md.in) · [Codice sorgente](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Scarica lo ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### Il programma accetta un testo con tre pilastri?

FP-013 contiene tre pilastri. Il controllo del formato fallisce prima che il programma possa verificare il mese o l’ora.

Un testo in ingresso e l’esito della convalida.

[checks](https://prcrecluse.github.io/fatepal/it/datasets/#checks) · [Apri il programma corrispondente (EN)](https://prcrecluse.github.io/fatepal/data/four-pillars/)

- File · `fatepal-four-pillars-checks/test.parquet`
- Righe 48 · Partizione `test` · Configurazione `default`
- Campi di ricerca · `id`
- Nomi delle colonne · `id`, `synthetic`, `category`, `title`, `input`, `pillars`, `ok`, `exit_code`, `failed`, `skipped`, `expected_month`, `expected_hour`, `note`

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**Riga 13**

- `id` = `FP-013`
- `input` = `壬午 庚戌 壬申`
- `ok` = `false`
- `failed` = `["format"]`
- `skipped` = `[]`
- `expected_month` = `null`
- `expected_hour` = `null`

**Che cosa controllare** · Distingui un controllo non eseguito da un controllo con esito negativo.

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

## FatePal Birth Time Windows · Intervalli di nascita

Versione `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulta la guida ai campi](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/windows/fields.md.in) · [Codice sorgente](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Scarica lo ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Birth-Time-Windows.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `a21f4aa55ce0dd7abe89c5ea7ec9344f22c7caf67e0c8c26bc57079867aed2ab`

### A quanti istanti può corrispondere un solo intervallo orario?

In FPW-003 l’orologio di New York indica 21 minuti distinti. Poiché la stessa ora si ripete, le osservazioni sono 42.

Un intervallo in ora locale con le impostazioni di calcolo e un riepilogo dei risultati.

[windows](https://prcrecluse.github.io/fatepal/it/datasets/#windows) · [Apri il programma corrispondente (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- File · `fatepal-birth-time-windows/windows.parquet`
- Righe 17 · Partizione `test` · Configurazione `windows`
- Campi di ricerca · `id`
- Nomi delle colonne · `id`, `version`, `input`, `clock`, `stats`, `segments`, `chapters`, `values`

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**Riga 3**

- `id` = `FPW-003`
- `input.date` = `2021-11-07`
- `input.zone` = `America/New_York`
- `input.from` = `01:20`
- `input.to` = `01:40`
- `clock.wallMinutes` = `21`
- `stats.observations` = `42`

**Che cosa controllare** · Conta separatamente i minuti indicati dall’orologio locale e gli istanti in UTC.

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

### A New York l’orologio segna due volte le 01:30. A quale delle due si riferisce la riga?

In FPW-003 le 01:30 corrispondono alle 05:30 UTC la prima volta e alle 06:30 UTC la seconda.

Una singola occorrenza di un minuto locale con lo scarto noto rispetto a UTC.

[observations](https://prcrecluse.github.io/fatepal/it/datasets/#observations) · [Apri il programma corrispondente (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- File · `fatepal-birth-time-windows/observations.parquet`
- Righe 1841 · Partizione `test` · Configurazione `observations`
- Campi di ricerca · `case + row`
- Nomi delle colonne · `case`, `row`, `local`, `offset`, `utc`, `occurrence`, `candidates`, `year`, `month`, `day`, `hour`, `ziweiDate`, `lifeBranch`, `lifeStars`, `bodyBranch`, `ascendantSign`, `mcSign`, `sunSign`, `moonSign`, `ascendant`, `midheaven`, `sun`, `moon`, `baziClock`, `ziweiClock`, `clockDeltaSeconds`, `daySplit`, `hourSplit`, `termDifferences`, `instantYear`, `instantMonth`, `onsetStatus`, `onsetReason`, `cycleStart`, `cycleDirection`, `firstCycle`

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**Riga 73**

- `case` = `FPW-003`
- `row` = `10`
- `local` = `2021-11-07T01:30`
- `offset` = `-04:00`
- `utc` = `2021-11-07T05:30:00Z`
- `occurrence` = `1`
- `candidates` = `2`

**Riga 94**

- `case` = `FPW-003`
- `row` = `31`
- `local` = `2021-11-07T01:30`
- `offset` = `-05:00`
- `utc` = `2021-11-07T06:30:00Z`
- `occurrence` = `2`
- `candidates` = `2`

**Che cosa controllare** · Quando raggruppi le righe per ora locale, conserva lo scarto e il numero progressivo dell’occorrenza.

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

## FatePal Rule Evidence · Regole per le configurazioni e riscontri

Versione `v1.5.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulta la guida ai campi](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/rule-evidence/FIELDS.md) · [Codice sorgente](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Scarica lo ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640`

### Perché manca l’ora di inizio del primo ciclo di fortuna?

In FPX-049 l’orario usato per calcolare il tema dà 戊戌 come pilastro del mese. L’istante di nascita cade dopo il cambio di termine solare e dà 己亥. Il motore non restituisce quindi l’ora di inizio del ciclo.

Uno dei due temi di una coppia con entrambi gli orari.

[inputs](https://prcrecluse.github.io/fatepal/it/datasets/#inputs) · [Apri il programma corrispondente (EN)](https://prcrecluse.github.io/fatepal/compare/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- File · `fatepal-rule-evidence/inputs.parquet`
- Righe 336 · Partizione `test` · Configurazione `inputs`
- Campi di ricerca · `id + side`
- Nomi delle colonne · `id`, `side`, `topic`, `changed_input`, `date`, `time`, `gender`, `longitude`, `latitude`, `offset`, `zone`, `fold`, `solar`, `midnight`, `instant`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `clock_delta_seconds`, `four_pillars`, `instant_pillars`, `term_differences`, `onset_status`, `onset_reason`, `onset_fallback`, `source_resource`, `input_pointer`, `case_url`

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**Riga 97**

- `id` = `FPX-049`
- `side` = `a`
- `instant` = `2021-11-07T05:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**Riga 98**

- `id` = `FPX-049`
- `side` = `b`
- `instant` = `2021-11-07T06:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**Che cosa controllare** · Se manca l’orario, leggi il motivo nel campo onset_reason prima di concludere che il risultato sia vuoto.

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

### Quanto spesso resta incerta l’attribuzione della configurazione «Direct Officer»?

La regola BaZi per 正官格 dà 12 esiti positivi, 320 negativi e 4 indeterminati.

Una regola per riconoscere una configurazione, con il conteggio degli esiti su tutti i temi in ingresso.

[rules](https://prcrecluse.github.io/fatepal/it/datasets/#rules) · [Apri il programma corrispondente (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- File · `fatepal-rule-evidence/rules.parquet`
- Righe 147 · Partizione `test` · Configurazione `rules`
- Campi di ricerca · `system + rule`
- Nomi delle colonne · `system`, `rule`, `name`, `group`, `aliases`, `english`, `positive_sides`, `negative_sides`, `unresolved_sides`, `changed_pairs`, `observed_statuses`, `description`, `engine_source`

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**Riga 1**

- `system` = `bazi`
- `rule` = `officer`
- `name` = `正官格`
- `positive_sides` = `12`
- `negative_sides` = `320`
- `unresolved_sides` = `4`

**Che cosa controllare** · Questi numeri descrivono una selezione di casi di test. Non permettono di stimare la frequenza della configurazione nella popolazione.

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

### Spostando l’inizio del giorno cambia l’esito della regola?

In FPX-001 il tema A soddisfa le condizioni della regola 傷官格. Il tema B non le soddisfa.

La verifica di una regola su uno dei due temi di una coppia.

[evaluations](https://prcrecluse.github.io/fatepal/it/datasets/#evaluations) · [Apri il programma corrispondente (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- File · `fatepal-rule-evidence/evaluations.parquet`
- Righe 49.392 · Partizione `test` · Configurazione `evaluations`
- Campi di ricerca · `id + side + system + rule`
- Nomi delle colonne · `id`, `side`, `system`, `rule`, `name`, `status`, `outcome`, `basis`, `field_count`, `status_changed`, `other_status`, `is_witness`, `topic`, `date`, `time`, `offset`, `solar`, `midnight`, `instant`, `timing_warning`, `instance_count`, `has_closest`, `fields`, `scope`, `root_document`, `root_sha256`, `replay`, `result_json`

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**Riga 8**

- `id` = `FPX-001`
- `side` = `a`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `match`
- `other_status` = `outside`
- `status_changed` = `true`

**Riga 155**

- `id` = `FPX-001`
- `side` = `b`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `outside`
- `other_status` = `match`
- `status_changed` = `true`

**Che cosa controllare** · La variazione è segnalata su entrambi i temi. Conta ogni combinazione di coppia e regola una volta sola.

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

## FatePal Chart Studies · Ricerca inversa, palazzi e case

Versione `reports-v1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulta la guida ai campi](https://github.com/PRCrecluse/fatepal/blob/reports-v1.0.0/huggingface/studies/FIELDS.md) · [Codice sorgente](https://github.com/PRCrecluse/fatepal/tree/reports-v1.0.0/huggingface)

[Scarica lo ZIP](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/SHA256SUMS)

SHA-256 · `fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b`

### Come fanno due ricerche a dare 41 corrispondenze in un intervallo di 21 minuti?

FPW-004.1 trova 20 minuti distinti sull’orologio locale e FPW-004.2 ne trova 21. Insieme coprono 42 istanti in UTC.

Una ricerca inversa con un obiettivo e un intervallo orario definiti.

[pillar_reverse](https://prcrecluse.github.io/fatepal/it/datasets/#pillar_reverse) · [Apri il programma corrispondente](https://prcrecluse.github.io/fatepal/it/reverse-bazi/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- File · `fatepal-chart-studies/pillar_reverse.parquet`
- Righe 73 · Partizione `test` · Configurazione `pillar_reverse`
- Campi di ricerca · `id`
- Nomi delle colonne · `id`, `source`, `window_id`, `query_json`, `status`, `error_code`, `cli_exit`, `target`, `solar`, `midnight`, `wall_minutes`, `gap_minutes`, `fold_minutes`, `instants`, `checked`, `unsupported`, `matching_minutes`, `matching_instants`, `probe_status`, `probe_candidates`, `segments`, `anomalies`

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**Riga 16**

- `id` = `FPW-004.1`
- `target` = `辛丑 戊戌 己未 甲子`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `20`
- `matching_instants` = `20`

**Riga 17**

- `id` = `FPW-004.2`
- `target` = `辛丑 戊戌 己未 乙丑`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `21`
- `matching_instants` = `22`

**Che cosa controllare** · Lo stesso minuto sull’orologio può corrispondere a entrambi gli obiettivi. Sommando i risultati si contano due volte i minuti in comune.

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

### Un palazzo senza stelle principali può avere una trasformazione?

Sia in FPX-002-B sia in FPX-020-B il Palazzo della Coppia prende in prestito le stelle principali dal palazzo opposto. Solo nel secondo caso c’è una trasformazione nel Palazzo della Coppia stesso.

Un palazzo e la fonte su cui si basa la sua lettura.

[ziwei_borrowing](https://prcrecluse.github.io/fatepal/it/datasets/#ziwei_borrowing) · [Apri il programma corrispondente](https://prcrecluse.github.io/fatepal/it/palaces/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- File · `fatepal-chart-studies/ziwei_borrowing.parquet`
- Righe 1500 · Partizione `test` · Configurazione `ziwei_borrowing`
- Campi di ricerca · `chart_id + palace_index`
- Nomi delle colonne · `chart_id`, `aliases`, `chart_sha256`, `palace_index`, `palace`, `native_name`, `stem`, `branch`, `is_life`, `is_body`, `empty`, `trines`, `opposite`, `major_stars`, `minor_stars`, `auxiliary_stars`, `local_change_refs`, `chapter`, `chapter_id`, `rule`, `mode`, `source_index`, `source_pointer`, `source_names`

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**Riga 47**

- `chart_id` = `FPX-002-B`
- `palace_index` = `10`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `4`
- `source_names` = `["天同","太陰"]`
- `local_change_refs` = `[]`

**Riga 472**

- `chart_id` = `FPX-020-B`
- `palace_index` = `3`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `9`
- `source_names` = `["廉貞","貪狼"]`
- `local_change_refs` = `["/palaces/3/minorStars/0/transformation"]`

**Che cosa controllare** · Tieni distinto il palazzo che stai esaminando da quello in cui si trovano le stelle prese in prestito.

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

### Perché Saturno è in casa 7 in un sistema e in casa 6 nell’altro?

In FPX-051-A il sistema a segno intero colloca Saturno in casa 7. Con le case uguali Saturno è in casa 6, appena prima della cuspide successiva.

La posizione di un astro nello stesso tema secondo due sistemi di case.

[house_placements](https://prcrecluse.github.io/fatepal/it/datasets/#house_placements) · [Apri il programma corrispondente](https://prcrecluse.github.io/fatepal/it/houses/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- File · `fatepal-chart-studies/house_placements.parquet`
- Righe 2880 · Partizione `test` · Configurazione `house_placements`
- Campi di ricerca · `chart_id + body`
- Nomi delle colonne · `chart_id`, `aliases`, `utc`, `latitude`, `longitude`, `body`, `body_index`, `changed`, `asc_deg`, `body_deg`, `whole_house`, `equal_house`, `whole_margin_deg`, `equal_margin_deg`, `reference_asc_deg`, `reference_body_deg`

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**Riga 527**

- `chart_id` = `FPX-051-A`
- `body` = `Saturn`
- `asc_deg` = `150.51489059931964`
- `body_deg` = `330.51340970589524`
- `whole_house` = `7`
- `equal_house` = `6`

**Che cosa controllare** · Usa la longitudine senza arrotondarla per verificare se l’astro ha oltrepassato la cuspide.

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

## FatePal Timing · Cicli di fortuna, livelli temporali e transiti

Versione `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulta la guida ai campi](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/huggingface/timing/FIELDS.md) · [Codice sorgente](https://github.com/PRCrecluse/fatepal/tree/timing-data-v1.0.0/huggingface)

[Scarica lo ZIP](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/SHA256SUMS)

SHA-256 · `f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684`

Tutte le tabelle dei calcoli temporali prendono come riferimento il 9 agosto 2025 alle 12:00 (UTC+08:00). I secondi dell’ora di nascita variano solo nella tabella che esamina il minuto secondo per secondo.

### L’anno da solo può far scegliere il ciclo decennale sbagliato?

Per FPX-103-A la tabella annuale indica il ciclo 2. Se si considera l’istante esatto del passaggio, alla data di riferimento è ancora in corso il ciclo 1.

Un dato di nascita valutato alla data di riferimento comune.

[endpoints](https://prcrecluse.github.io/fatepal/it/datasets/#endpoints) · [Apri il programma corrispondente (EN)](https://prcrecluse.github.io/fatepal/luck-cycle/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- File · `fatepal-timing/endpoints.parquet`
- Righe 336 · Partizione `test` · Configurazione `endpoints`
- Campi di ricerca · `endpoint_id`
- Nomi delle colonne · `endpoint_id`, `pair_id`, `side`, `topic`, `birth_date`, `birth_time`, `offset_min`, `zone`, `gender`, `longitude`, `latitude`, `solar`, `midnight`, `birth_utc`, `fold_occurrence`, `candidate_offsets_min`, `pillar_clock`, `pillars`, `seconds_calculated`, `distinct_onsets`, `runs`, `cycle_status`, `cycle_reason`, `first_onset`, `cycle_table`, `annual_pair`, `cycle_phase`, `cycle_index`, `active_cycle`, `year_cycle_index`, `year_label_matches`, `cycle_basis`, `branch_ids`, `ziwei_clock`, `placement_date`, `lunar_year`, `lunar_month`, `lunar_day`, `leap`, `hour_index`, `nominal_age`, `ziwei`, `natal`, `in_orb_count`

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**[Riga 205](https://prcrecluse.github.io/fatepal/timing-data/#FPX-103-A/cycle)**

- `endpoint_id` = `FPX-103-A`
- `first_onset` = `2015-09-05 16:22:00`
- `cycle_phase` = `ACTIVE`
- `year_cycle_index` = `2`
- `cycle_index` = `1`
- `active_cycle` = `甲申`

**Che cosa controllare** · L’anno di inizio non specifica il mese, il giorno e l’ora del passaggio.

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

### Un secondo può anticipare di quasi un’ora l’inizio teorico del ciclo?

In FPX-002-A, cambiando il secondo di nascita da 10 a 11, l’inizio del ciclo si sposta dalle 20:08:10 alle 19:08:11 dello stesso giorno.

Un possibile secondo nel minuto di nascita registrato.

[birth_seconds](https://prcrecluse.github.io/fatepal/it/datasets/#birth_seconds) · [Apri il programma corrispondente (EN)](https://prcrecluse.github.io/fatepal/birth-seconds/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- File · `fatepal-timing/birth_seconds.parquet`
- Righe 20.160 · Partizione `test` · Configurazione `birth_seconds`
- Campi di ricerca · `endpoint_id + second`
- Nomi delle colonne · `endpoint_id`, `pair_id`, `side`, `second`, `run_index`, `local`, `utc`, `pillar_clock`, `pillars`, `status`, `reason`, `jie`, `jie_utc`, `interval_seconds`, `remainder_seconds`, `forward`, `years`, `months`, `days`, `hours`, `onset`, `first_cycle`, `engine_start_age`

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**[Riga 131](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/10)**

- `endpoint_id` = `FPX-002-A`
- `second` = `10`
- `interval_seconds` = `401670`
- `remainder_seconds` = `0`
- `onset` = `2001-09-15 20:08:10`

**[Riga 132](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/11)**

- `endpoint_id` = `FPX-002-A`
- `second` = `11`
- `interval_seconds` = `401669`
- `remainder_seconds` = `29`
- `onset` = `2001-09-15 19:08:11`

**Che cosa controllare** · La conversione scarta ogni resto inferiore a 30 secondi. Anche l’ora di nascita registrata avanza di un secondo.

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

### Una stella ha la stessa trasformazione a ogni livello temporale?

In FPX-002-A la stella 武曲 ha la trasformazione 權 nel tema natale e 科 nel livello mensile.

Una trasformazione a un determinato livello temporale dello Zi Wei.

[ziwei_layers](https://prcrecluse.github.io/fatepal/it/datasets/#ziwei_layers) · [Apri il programma corrispondente (EN)](https://prcrecluse.github.io/fatepal/ziwei-timing/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- File · `fatepal-timing/ziwei_layers.parquet`
- Righe 6720 · Partizione `test` · Configurazione `ziwei_layers`
- Campi di ricerca · `endpoint_id + layer + mark`
- Nomi delle colonne · `endpoint_id`, `pair_id`, `side`, `target_date`, `nominal_age`, `layer`, `state`, `layer_pair`, `seat_index`, `seat_name`, `seat_branch`, `seat_ref`, `proof_json`, `mark`, `star`, `star_key`, `star_index`, `natal_palace`, `layer_palace`, `natal_mark`, `star_ref`, `natal_mark_ref`, `rule_ref`

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**[Riga 42](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/natal/quan)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `natal`
- `mark` = `權`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `命宮`

**[Riga 59](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/monthly/ke)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `monthly`
- `mark` = `科`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `田宅`

**Che cosa controllare** · Quando confronti i nomi dei palazzi, conserva sia la stella sia il suo livello temporale.

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

### Venere rientra nel limite di 6°?

Per l’aspetto tra Venere in transito e Saturno natale, FPX-082-B è appena dentro il limite e FPX-034-A appena fuori. Entrambi gli scarti arrotondati risultano pari a 6,000°.

Un astro in transito abbinato a un punto fisso del tema natale.

[transit_aspects](https://prcrecluse.github.io/fatepal/it/datasets/#transit_aspects) · [Apri il programma corrispondente (EN)](https://prcrecluse.github.io/fatepal/transit-aspects/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- File · `fatepal-timing/transit_aspects.parquet`
- Righe 40.320 · Partizione `test` · Configurazione `transit_aspects`
- Campi di ricerca · `endpoint_id + transit + natal`
- Nomi delle colonne · `endpoint_id`, `pair_id`, `side`, `row_index`, `target_utc`, `transit`, `natal`, `aspect`, `angle_deg`, `transit_deg`, `natal_deg`, `separation_deg`, `signed_error_deg`, `deviation_deg`, `margin_deg`, `in_orb`, `nearest_tie`, `motion`, `speed_deg_day`, `orb_rate_deg_day`, `trend`, `phase`, `refs`

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**[Riga 19.590](https://prcrecluse.github.io/fatepal/timing-data/#FPX-082-B/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-082-B`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `5.999993658385904`
- `in_orb` = `true`
- `phase` = `applying`

**[Riga 7944](https://prcrecluse.github.io/fatepal/timing-data/#FPX-034-A/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-034-A`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `6.000308333624105`
- `in_orb` = `false`
- `phase` = `null`

**Che cosa controllare** · Confronta lo scarto non arrotondato con il limite prima di formattarlo per la visualizzazione. Il valore limite è incluso.

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

## FatePal Pillar Index · Indice dei Quattro Pilastri minuto per minuto

Versione `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulta la guida ai campi](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/FIELDS.md) · [Codice sorgente](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/huggingface)

[Scarica lo ZIP](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/SHA256SUMS)

SHA-256 · `2491052e252f5969feaa967e8392eb84410fab93c05b075841f6093d49490467`

### Entrambe le ricerche trovano 123 minuti. Quanti sono in comune?

Per 甲辰 丁卯 戊戌 庚申, sia la ricerca con l’ora civile sia quella con l’ora solare vera restituiscono 123 minuti. I minuti in comune sono 112. Eliminando i duplicati restano 134 minuti distinti.

Un intervallo continuo nel quale i Quattro Pilastri restano invariati per ciascuna delle quattro impostazioni.

[intervals](https://prcrecluse.github.io/fatepal/it/datasets/#intervals) · [Apri il programma corrispondente](https://prcrecluse.github.io/fatepal/it/pillar-index/#qingming) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/FatePal-Clock-Overlap.ipynb)

- File · `fatepal-pillar-index/intervals.parquet`
- Righe 1.866.256 · Partizione `test` · Configurazione `intervals`
- Campi di ricerca · `start`
- Nomi delle colonne · `start`, `stop`, `minutes`, `solar_23`, `solar_00`, `civil_23`, `civil_00`

#### Confronta i due orari

1900–2099 · 120° E · UTC+08:00 · Cambio di giorno alle 23:00 · Senza ora legale

Il grafico mostra l’ora civile. Il primo e l’ultimo minuto indicati sono inclusi.

| Confronta i due orari | 2024-04-04 | 2084-03-20 | min |
| --- | --- | --- | ---: |
| Ora civile | 15:00–15:02 | 15:00–16:59 | 123 |
| Ora solare vera | 15:03–15:05 | 15:08–17:07 | 123 |
| Entrambe | — | 15:08–16:59 | 112 |
| Almeno una | 15:00–15:05 | 15:00–17:07 | 134 |
| Una sola | 15:00–15:05 | 15:00–15:07 · 17:00–17:07 | 22 |

Il 4 aprile 2024 i due intervalli di 3 minuti sono consecutivi e non si sovrappongono. Il 20 marzo 2084 coincidono dalle 15:08 alle 16:59, per un totale di 112 minuti.

[Confronta i due orari · JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

Sono visibili solo alcuni campi. I numeri di riga partono da 1 e seguono l’ordine del file Parquet nell’archivio.

**Riga 1.159.606**

- `start` = `2024-04-04T15:00`
- `stop` = `2024-04-04T15:03`
- `minutes` = `3`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Riga 1.159.607**

- `start` = `2024-04-04T15:03`
- `stop` = `2024-04-04T15:06`
- `minutes` = `3`
- `civil_23` = `甲辰 戊辰 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 戊辰 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Riga 1.719.053**

- `start` = `2084-03-20T15:00`
- `stop` = `2084-03-20T15:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Riga 1.719.054**

- `start` = `2084-03-20T15:08`
- `stop` = `2084-03-20T17:00`
- `minutes` = `112`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Riga 1.719.055**

- `start` = `2084-03-20T17:00`
- `stop` = `2084-03-20T17:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 辛酉`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 辛酉`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Che cosa controllare** · La tabella include il minuto iniziale start ed esclude quello finale stop. Il 20 marzo 2084, il pilastro dell’ora cambia alle 17:00 secondo l’ora civile. Con l’ora solare vera la corrispondenza dura fino alle 17:07 comprese.

[Com’è possibile che due intervalli di 14 minuti non abbiano nemmeno un minuto in comune?](https://prcrecluse.github.io/fatepal/it/pillar-index/#apart) · [Metodo e dati](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

#### Riproduci l’esempio

Estrai lo ZIP. Dopo aver installato il pacchetto datasets di Python, esegui il codice nella cartella che contiene il file Parquet scelto. Il codice legge il file locale e conta a partire da zero.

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

## Come unire le tabelle

In Rule Evidence i valori del campo side sono in minuscolo. Convertili in maiuscolo per unirli ai dati temporali. In Chart Studies, prima di unire le tabelle, crea una riga per ogni elemento della lista aliases. Gli intervalli di nascita hanno un proprio sistema di identificativi.

## Fonte e riutilizzo

Prima di eseguire uno script, verifica l’integrità dell’archivio con SHA256SUMS. Leggi gli avvisi sui materiali di terze parti.

Cita il nome del dataset, la versione, la configurazione, gli identificativi delle righe e la fonte originale. Per i risultati che dipendono dal tempo, indica anche il fuso orario e le impostazioni di calcolo.

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [Codice sorgente](https://github.com/PRCrecluse/fatepal)
