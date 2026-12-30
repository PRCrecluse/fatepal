# Welcher FatePal-Datensatz beantwortet meine Frage?

Vergleichen Sie sieben offene Datensätze zu BaZi, Zi Wei Dou Shu und westlicher Astrologie. Prüfen Sie eine einzelne Zeile, bevor Sie die ganze Tabelle herunterladen.

Wählen Sie eine Berechnung aus, prüfen Sie die zugrunde liegenden Zeilen und führen Sie das Beispiel mit Python oder Hugging Face Datasets aus. Alle Beispiele verwenden synthetische Daten.

[Datensätze im Überblick](https://prcrecluse.github.io/fatepal/de/datasets/) · [Quellcode](https://github.com/PRCrecluse/fatepal) · [Verweise auf alle Tabellen herunterladen](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [Frühere Fassung mit sechs Datensätzen](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

7 Datensätze · 15 Testtabellen · 1.990.194 Zeilen insgesamt

Ein Horoskop kann in mehreren Tabellen vorkommen. Die Summe zählt alle Zeilen einschließlich solcher Überschneidungen. Die Daten dienen dem Testen von Software. Sie belegen keine Vorhersagegenauigkeit.

[Wie finde ich zu einem Horoskop die Zeilen in zehn Tabellen?](https://prcrecluse.github.io/fatepal/de/case-rows/) · FPX-025-B

FatePal Pillar Index · [BaZi-Rückwärtssuche für die vier Säulen, 1900–2099 · 120° Ost · UTC+08:00 · Keine Sommerzeit](https://prcrecluse.github.io/fatepal/de/pillar-index/) · [Die fünf Originalzeilen prüfen](https://prcrecluse.github.io/fatepal/de/datasets/#intervals)

## Nach Fragen suchen

- [Was ändert sich, wenn der Tag um 23:00 Uhr beginnt?](https://prcrecluse.github.io/fatepal/de/datasets/#pairs) · `pairs`
- [Akzeptiert die Eingabeprüfung auch drei Säulen?](https://prcrecluse.github.io/fatepal/de/datasets/#checks) · `checks`
- [Wie viele Zeitpunkte kann ein Zeitfenster umfassen?](https://prcrecluse.github.io/fatepal/de/datasets/#windows) · `windows`
- [In New York ist es zweimal 01:30 Uhr. Welcher Zeitpunkt ist gemeint?](https://prcrecluse.github.io/fatepal/de/datasets/#observations) · `observations`
- [Warum fehlt der genaue Beginn des ersten Glückszyklus?](https://prcrecluse.github.io/fatepal/de/datasets/#inputs) · `inputs`
- [Wie oft bleibt die Zuordnung zum Muster „Direct Officer“ offen?](https://prcrecluse.github.io/fatepal/de/datasets/#rules) · `rules`
- [Ändert sich das Regelergebnis bei einer anderen Tagesgrenze?](https://prcrecluse.github.io/fatepal/de/datasets/#evaluations) · `evaluations`
- [Wie ergeben zwei Suchen in einem Zeitfenster von 21 Minuten zusammen 41 Treffer?](https://prcrecluse.github.io/fatepal/de/datasets/#pillar_reverse) · `pillar_reverse`
- [Kann ein Palast ohne Hauptsterne eine Wandlung aufweisen?](https://prcrecluse.github.io/fatepal/de/datasets/#ziwei_borrowing) · `ziwei_borrowing`
- [Warum steht Saturn in einem System in Haus 7 und im anderen in Haus 6?](https://prcrecluse.github.io/fatepal/de/datasets/#house_placements) · `house_placements`
- [Kann die Jahresangabe zum falschen Zehnjahreszyklus führen?](https://prcrecluse.github.io/fatepal/de/datasets/#endpoints) · `endpoints`
- [Kann eine Sekunde den rechnerischen Zyklusbeginn um fast eine Stunde vorverlegen?](https://prcrecluse.github.io/fatepal/de/datasets/#birth_seconds) · `birth_seconds`
- [Trägt derselbe Stern auf jeder Zeitebene dieselbe Wandlung?](https://prcrecluse.github.io/fatepal/de/datasets/#ziwei_layers) · `ziwei_layers`
- [Liegt Venus noch innerhalb der Grenze von 6°?](https://prcrecluse.github.io/fatepal/de/datasets/#transit_aspects) · `transit_aspects`
- [Beide Suchen ergeben je 123 Minuten. Wie viele davon überschneiden sich?](https://prcrecluse.github.io/fatepal/de/datasets/#intervals) · `intervals`

## FatePal Chart Pairs · Horoskoppaare

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Feldbeschreibungen lesen](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [Quellcode](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[ZIP herunterladen](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### Was ändert sich, wenn der Tag um 23:00 Uhr beginnt?

Bei FPX-001 bleibt die Geburtszeit bei 23:55 Uhr. Durch den anderen Tagesbeginn ändern sich die Tagessäule und das für Zi Wei verwendete Kalenderdatum.

Ein Paar von Horoskopen mit einer gezielt veränderten Einstellung.

[pairs](https://prcrecluse.github.io/fatepal/de/datasets/#pairs) · [Passendes Programm öffnen (EN)](https://prcrecluse.github.io/fatepal/compare/)

- Datei · `fatepal-chart-pairs/test.parquet`
- Zeilen 168 · Split `test` · Konfiguration `default`
- Suchfelder · `id`
- Spaltennamen · `id`, `topic`, `a`, `b`, `zone`, `guide`, `version`, `changedInputs`, `left`, `right`, `changed`, `stable`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 1**

- `id` = `FPX-001`
- `a.time` = `23:55`
- `changedInputs` = `["midnight"]`
- `left.day` = `癸亥`
- `right.day` = `甲子`
- `left.ziweiDate` = `2024-02-29`
- `right.ziweiDate` = `2024-03-01`

**Worauf Sie achten sollten** · Vergleichen Sie beide Seiten des Paars, bevor Sie einen Unterschied auf die Uhrzeit zurückführen.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

## FatePal Four Pillars Checks · Prüfung der Vier Säulen

Version `1.0.0` · [MIT](https://opensource.org/license/mit) · [Feldbeschreibungen lesen](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-four-pillars-checks.md.in) · [Quellcode](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[ZIP herunterladen](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### Akzeptiert die Eingabeprüfung auch drei Säulen?

FP-013 enthält drei Säulen. Die Eingabe scheitert bereits an der Formatprüfung. Monat und Stunde werden daher nicht mehr geprüft.

Eine Texteingabe und das Ergebnis ihrer Prüfung.

[checks](https://prcrecluse.github.io/fatepal/de/datasets/#checks) · [Passendes Programm öffnen (EN)](https://prcrecluse.github.io/fatepal/data/four-pillars/)

- Datei · `fatepal-four-pillars-checks/test.parquet`
- Zeilen 48 · Split `test` · Konfiguration `default`
- Suchfelder · `id`
- Spaltennamen · `id`, `synthetic`, `category`, `title`, `input`, `pillars`, `ok`, `exit_code`, `failed`, `skipped`, `expected_month`, `expected_hour`, `note`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 13**

- `id` = `FP-013`
- `input` = `壬午 庚戌 壬申`
- `ok` = `false`
- `failed` = `["format"]`
- `skipped` = `[]`
- `expected_month` = `null`
- `expected_hour` = `null`

**Worauf Sie achten sollten** · Unterscheiden Sie zwischen einer ausgelassenen und einer fehlgeschlagenen Prüfung.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

## FatePal Birth Time Windows · Zeitfenster für die Geburt

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Feldbeschreibungen lesen](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/windows/fields.md.in) · [Quellcode](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[ZIP herunterladen](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Birth-Time-Windows.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `a21f4aa55ce0dd7abe89c5ea7ec9344f22c7caf67e0c8c26bc57079867aed2ab`

### Wie viele Zeitpunkte kann ein Zeitfenster umfassen?

FPW-003 umfasst in New York 21 verschiedene Minutenangaben auf der Uhr. Weil die Stunde zweimal vorkommt, ergeben sich 42 Beobachtungen.

Ein Zeitfenster in Ortszeit mit Berechnungseinstellungen und Ergebnisübersicht.

[windows](https://prcrecluse.github.io/fatepal/de/datasets/#windows) · [Passendes Programm öffnen (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- Datei · `fatepal-birth-time-windows/windows.parquet`
- Zeilen 17 · Split `test` · Konfiguration `windows`
- Suchfelder · `id`
- Spaltennamen · `id`, `version`, `input`, `clock`, `stats`, `segments`, `chapters`, `values`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 3**

- `id` = `FPW-003`
- `input.date` = `2021-11-07`
- `input.zone` = `America/New_York`
- `input.from` = `01:20`
- `input.to` = `01:40`
- `clock.wallMinutes` = `21`
- `stats.observations` = `42`

**Worauf Sie achten sollten** · Zählen Sie die lokalen Minutenangaben und die UTC-Zeitpunkte getrennt.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### In New York ist es zweimal 01:30 Uhr. Welcher Zeitpunkt ist gemeint?

Bei FPW-003 entspricht 01:30 Uhr beim ersten Mal 05:30 UTC und beim zweiten Mal 06:30 UTC.

Ein konkretes Vorkommen einer lokalen Minute mit bekanntem UTC-Versatz.

[observations](https://prcrecluse.github.io/fatepal/de/datasets/#observations) · [Passendes Programm öffnen (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- Datei · `fatepal-birth-time-windows/observations.parquet`
- Zeilen 1.841 · Split `test` · Konfiguration `observations`
- Suchfelder · `case + row`
- Spaltennamen · `case`, `row`, `local`, `offset`, `utc`, `occurrence`, `candidates`, `year`, `month`, `day`, `hour`, `ziweiDate`, `lifeBranch`, `lifeStars`, `bodyBranch`, `ascendantSign`, `mcSign`, `sunSign`, `moonSign`, `ascendant`, `midheaven`, `sun`, `moon`, `baziClock`, `ziweiClock`, `clockDeltaSeconds`, `daySplit`, `hourSplit`, `termDifferences`, `instantYear`, `instantMonth`, `onsetStatus`, `onsetReason`, `cycleStart`, `cycleDirection`, `firstCycle`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 73**

- `case` = `FPW-003`
- `row` = `10`
- `local` = `2021-11-07T01:30`
- `offset` = `-04:00`
- `utc` = `2021-11-07T05:30:00Z`
- `occurrence` = `1`
- `candidates` = `2`

**Zeile 94**

- `case` = `FPW-003`
- `row` = `31`
- `local` = `2021-11-07T01:30`
- `offset` = `-05:00`
- `utc` = `2021-11-07T06:30:00Z`
- `occurrence` = `2`
- `candidates` = `2`

**Worauf Sie achten sollten** · Behalten Sie beim Gruppieren nach Ortszeit den UTC-Versatz und die laufende Nummer des Vorkommens bei.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

## FatePal Rule Evidence · Musterregeln und Belege

Version `v1.5.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Feldbeschreibungen lesen](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/rule-evidence/FIELDS.md) · [Quellcode](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[ZIP herunterladen](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640`

### Warum fehlt der genaue Beginn des ersten Glückszyklus?

Bei FPX-049 ergibt die für das Horoskop verwendete Uhrzeit die Monatssäule 戊戌. Der tatsächliche Zeitpunkt liegt nach dem Wechsel des Sonnenabschnitts und ergibt 己亥. Das Programm gibt deshalb keinen Zyklusbeginn aus.

Eine Seite eines Horoskoppaars mit beiden Zeitangaben.

[inputs](https://prcrecluse.github.io/fatepal/de/datasets/#inputs) · [Passendes Programm öffnen (EN)](https://prcrecluse.github.io/fatepal/compare/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Datei · `fatepal-rule-evidence/inputs.parquet`
- Zeilen 336 · Split `test` · Konfiguration `inputs`
- Suchfelder · `id + side`
- Spaltennamen · `id`, `side`, `topic`, `changed_input`, `date`, `time`, `gender`, `longitude`, `latitude`, `offset`, `zone`, `fold`, `solar`, `midnight`, `instant`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `clock_delta_seconds`, `four_pillars`, `instant_pillars`, `term_differences`, `onset_status`, `onset_reason`, `onset_fallback`, `source_resource`, `input_pointer`, `case_url`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 97**

- `id` = `FPX-049`
- `side` = `a`
- `instant` = `2021-11-07T05:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**Zeile 98**

- `id` = `FPX-049`
- `side` = `b`
- `instant` = `2021-11-07T06:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**Worauf Sie achten sollten** · Prüfen Sie bei einer fehlenden Zeitangabe zuerst den Grund im Feld onset_reason.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Wie oft bleibt die Zuordnung zum Muster „Direct Officer“ offen?

Bei der BaZi-Regel für 正官格 sind 12 Ergebnisse positiv, 320 negativ und 4 ungeklärt.

Eine Regel für ein Muster und die Häufigkeit der Ergebnisse über alle eingegebenen Horoskope hinweg.

[rules](https://prcrecluse.github.io/fatepal/de/datasets/#rules) · [Passendes Programm öffnen (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Datei · `fatepal-rule-evidence/rules.parquet`
- Zeilen 147 · Split `test` · Konfiguration `rules`
- Suchfelder · `system + rule`
- Spaltennamen · `system`, `rule`, `name`, `group`, `aliases`, `english`, `positive_sides`, `negative_sides`, `unresolved_sides`, `changed_pairs`, `observed_statuses`, `description`, `engine_source`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 1**

- `system` = `bazi`
- `rule` = `officer`
- `name` = `正官格`
- `positive_sides` = `12`
- `negative_sides` = `320`
- `unresolved_sides` = `4`

**Worauf Sie achten sollten** · Die Zahlen gelten für die ausgewählten Testfälle. Sie erlauben keine Schätzung, wie häufig das Muster allgemein vorkommt.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Ändert sich das Regelergebnis bei einer anderen Tagesgrenze?

Bei FPX-001 erfüllt A die Bedingungen für 傷官格. B liegt außerhalb dieser Bedingungen.

Die Auswertung einer Regel für eine Seite eines Paars.

[evaluations](https://prcrecluse.github.io/fatepal/de/datasets/#evaluations) · [Passendes Programm öffnen (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Datei · `fatepal-rule-evidence/evaluations.parquet`
- Zeilen 49.392 · Split `test` · Konfiguration `evaluations`
- Suchfelder · `id + side + system + rule`
- Spaltennamen · `id`, `side`, `system`, `rule`, `name`, `status`, `outcome`, `basis`, `field_count`, `status_changed`, `other_status`, `is_witness`, `topic`, `date`, `time`, `offset`, `solar`, `midnight`, `instant`, `timing_warning`, `instance_count`, `has_closest`, `fields`, `scope`, `root_document`, `root_sha256`, `replay`, `result_json`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 8**

- `id` = `FPX-001`
- `side` = `a`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `match`
- `other_status` = `outside`
- `status_changed` = `true`

**Zeile 155**

- `id` = `FPX-001`
- `side` = `b`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `outside`
- `other_status` = `match`
- `status_changed` = `true`

**Worauf Sie achten sollten** · Der Wechsel ist auf beiden Seiten vermerkt. Zählen Sie die Kombination aus Paar und Regel nur einmal.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

## FatePal Chart Studies · Rückwärtssuche, Paläste und Häuser

Version `reports-v1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Feldbeschreibungen lesen](https://github.com/PRCrecluse/fatepal/blob/reports-v1.0.0/huggingface/studies/FIELDS.md) · [Quellcode](https://github.com/PRCrecluse/fatepal/tree/reports-v1.0.0/huggingface)

[ZIP herunterladen](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/SHA256SUMS)

SHA-256 · `fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b`

### Wie ergeben zwei Suchen in einem Zeitfenster von 21 Minuten zusammen 41 Treffer?

Für FPW-004.1 gibt es 20 passende Minutenangaben auf der Uhr, für FPW-004.2 sind es 21. Gemeinsam decken sie 42 UTC-Zeitpunkte ab.

Eine Rückwärtssuche mit vorgegebenem Ziel und Zeitfenster.

[pillar_reverse](https://prcrecluse.github.io/fatepal/de/datasets/#pillar_reverse) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal/de/reverse-bazi/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Datei · `fatepal-chart-studies/pillar_reverse.parquet`
- Zeilen 73 · Split `test` · Konfiguration `pillar_reverse`
- Suchfelder · `id`
- Spaltennamen · `id`, `source`, `window_id`, `query_json`, `status`, `error_code`, `cli_exit`, `target`, `solar`, `midnight`, `wall_minutes`, `gap_minutes`, `fold_minutes`, `instants`, `checked`, `unsupported`, `matching_minutes`, `matching_instants`, `probe_status`, `probe_candidates`, `segments`, `anomalies`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 16**

- `id` = `FPW-004.1`
- `target` = `辛丑 戊戌 己未 甲子`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `20`
- `matching_instants` = `20`

**Zeile 17**

- `id` = `FPW-004.2`
- `target` = `辛丑 戊戌 己未 乙丑`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `21`
- `matching_instants` = `22`

**Worauf Sie achten sollten** · Dieselbe Ortszeit kann auf beide Suchziele passen. Die Summe der Treffer zählt solche Minuten doppelt.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Kann ein Palast ohne Hauptsterne eine Wandlung aufweisen?

Bei FPX-002-B und FPX-020-B entleiht der Partnerschaftspalast seine Hauptsterne jeweils dem gegenüberliegenden Palast. Nur im zweiten Fall gibt es eine Wandlung im Partnerschaftspalast selbst.

Ein Palast und die Grundlage seiner Deutung.

[ziwei_borrowing](https://prcrecluse.github.io/fatepal/de/datasets/#ziwei_borrowing) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal/de/palaces/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Datei · `fatepal-chart-studies/ziwei_borrowing.parquet`
- Zeilen 1.500 · Split `test` · Konfiguration `ziwei_borrowing`
- Suchfelder · `chart_id + palace_index`
- Spaltennamen · `chart_id`, `aliases`, `chart_sha256`, `palace_index`, `palace`, `native_name`, `stem`, `branch`, `is_life`, `is_body`, `empty`, `trines`, `opposite`, `major_stars`, `minor_stars`, `auxiliary_stars`, `local_change_refs`, `chapter`, `chapter_id`, `rule`, `mode`, `source_index`, `source_pointer`, `source_names`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 47**

- `chart_id` = `FPX-002-B`
- `palace_index` = `10`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `4`
- `source_names` = `["天同","太陰"]`
- `local_change_refs` = `[]`

**Zeile 472**

- `chart_id` = `FPX-020-B`
- `palace_index` = `3`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `9`
- `source_names` = `["廉貞","貪狼"]`
- `local_change_refs` = `["/palaces/3/minorStars/0/transformation"]`

**Worauf Sie achten sollten** · Unterscheiden Sie den untersuchten Palast von dem Palast, aus dem die Sterne entliehen werden.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Warum steht Saturn in einem System in Haus 7 und im anderen in Haus 6?

Bei FPX-051-A steht Saturn im Ganzzeichensystem in Haus 7. Bei äqualen Häusern steht er in Haus 6, knapp vor der nächsten Häuserspitze.

Ein Himmelskörper in einem Horoskop, berechnet mit zwei Häusersystemen.

[house_placements](https://prcrecluse.github.io/fatepal/de/datasets/#house_placements) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal/de/houses/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Datei · `fatepal-chart-studies/house_placements.parquet`
- Zeilen 2.880 · Split `test` · Konfiguration `house_placements`
- Suchfelder · `chart_id + body`
- Spaltennamen · `chart_id`, `aliases`, `utc`, `latitude`, `longitude`, `body`, `body_index`, `changed`, `asc_deg`, `body_deg`, `whole_house`, `equal_house`, `whole_margin_deg`, `equal_margin_deg`, `reference_asc_deg`, `reference_body_deg`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 527**

- `chart_id` = `FPX-051-A`
- `body` = `Saturn`
- `asc_deg` = `150.51489059931964`
- `body_deg` = `330.51340970589524`
- `whole_house` = `7`
- `equal_house` = `6`

**Worauf Sie achten sollten** · Prüfen Sie anhand der ungerundeten ekliptikalen Länge, ob der Himmelskörper die Häuserspitze bereits überschritten hat.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

## FatePal Timing · Glückszyklen, Zeitebenen und Transite

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Feldbeschreibungen lesen](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/huggingface/timing/FIELDS.md) · [Quellcode](https://github.com/PRCrecluse/fatepal/tree/timing-data-v1.0.0/huggingface)

[ZIP herunterladen](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/SHA256SUMS)

SHA-256 · `f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684`

Für alle Zeittabellen gilt der 9. August 2025 um 12:00 Uhr (UTC+08:00) als Bezugszeitpunkt. Nur in der Tabelle mit einzelnen Sekunden variiert der Sekundenwert der Geburtszeit.

### Kann die Jahresangabe zum falschen Zehnjahreszyklus führen?

Bei FPX-103-A verweist die Jahrestabelle auf Zyklus 2. Nach dem genauen Wechselzeitpunkt gerechnet gilt am Stichtag noch Zyklus 1.

Ein Geburtseintrag, ausgewertet zum gemeinsamen Bezugszeitpunkt.

[endpoints](https://prcrecluse.github.io/fatepal/de/datasets/#endpoints) · [Passendes Programm öffnen (EN)](https://prcrecluse.github.io/fatepal/luck-cycle/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Datei · `fatepal-timing/endpoints.parquet`
- Zeilen 336 · Split `test` · Konfiguration `endpoints`
- Suchfelder · `endpoint_id`
- Spaltennamen · `endpoint_id`, `pair_id`, `side`, `topic`, `birth_date`, `birth_time`, `offset_min`, `zone`, `gender`, `longitude`, `latitude`, `solar`, `midnight`, `birth_utc`, `fold_occurrence`, `candidate_offsets_min`, `pillar_clock`, `pillars`, `seconds_calculated`, `distinct_onsets`, `runs`, `cycle_status`, `cycle_reason`, `first_onset`, `cycle_table`, `annual_pair`, `cycle_phase`, `cycle_index`, `active_cycle`, `year_cycle_index`, `year_label_matches`, `cycle_basis`, `branch_ids`, `ziwei_clock`, `placement_date`, `lunar_year`, `lunar_month`, `lunar_day`, `leap`, `hour_index`, `nominal_age`, `ziwei`, `natal`, `in_orb_count`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**[Zeile 205](https://prcrecluse.github.io/fatepal/timing-data/#FPX-103-A/cycle)**

- `endpoint_id` = `FPX-103-A`
- `first_onset` = `2015-09-05 16:22:00`
- `cycle_phase` = `ACTIVE`
- `year_cycle_index` = `2`
- `cycle_index` = `1`
- `active_cycle` = `甲申`

**Worauf Sie achten sollten** · Aus dem Anfangsjahr allein gehen Monat, Tag und Uhrzeit des Wechsels nicht hervor.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Kann eine Sekunde den rechnerischen Zyklusbeginn um fast eine Stunde vorverlegen?

Ändert man bei FPX-002-A die Geburtssekunde von 10 auf 11, verschiebt sich der Beginn am selben Tag von 20:08:10 auf 19:08:11 Uhr.

Ein möglicher Sekundenwert innerhalb der dokumentierten Geburtsminute.

[birth_seconds](https://prcrecluse.github.io/fatepal/de/datasets/#birth_seconds) · [Passendes Programm öffnen (EN)](https://prcrecluse.github.io/fatepal/birth-seconds/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Datei · `fatepal-timing/birth_seconds.parquet`
- Zeilen 20.160 · Split `test` · Konfiguration `birth_seconds`
- Suchfelder · `endpoint_id + second`
- Spaltennamen · `endpoint_id`, `pair_id`, `side`, `second`, `run_index`, `local`, `utc`, `pillar_clock`, `pillars`, `status`, `reason`, `jie`, `jie_utc`, `interval_seconds`, `remainder_seconds`, `forward`, `years`, `months`, `days`, `hours`, `onset`, `first_cycle`, `engine_start_age`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**[Zeile 131](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/10)**

- `endpoint_id` = `FPX-002-A`
- `second` = `10`
- `interval_seconds` = `401670`
- `remainder_seconds` = `0`
- `onset` = `2001-09-15 20:08:10`

**[Zeile 132](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/11)**

- `endpoint_id` = `FPX-002-A`
- `second` = `11`
- `interval_seconds` = `401669`
- `remainder_seconds` = `29`
- `onset` = `2001-09-15 19:08:11`

**Worauf Sie achten sollten** · Bei der Umrechnung entfällt ein Rest von weniger als 30 Sekunden. Zugleich rückt die angegebene Geburtszeit um eine Sekunde vor.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Trägt derselbe Stern auf jeder Zeitebene dieselbe Wandlung?

Bei FPX-002-A trägt 武曲 im Geburtshoroskop die Wandlung 權 und auf der Monatsebene die Wandlung 科.

Eine Wandlung auf einer Zeitebene des Zi Wei.

[ziwei_layers](https://prcrecluse.github.io/fatepal/de/datasets/#ziwei_layers) · [Passendes Programm öffnen (EN)](https://prcrecluse.github.io/fatepal/ziwei-timing/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Datei · `fatepal-timing/ziwei_layers.parquet`
- Zeilen 6.720 · Split `test` · Konfiguration `ziwei_layers`
- Suchfelder · `endpoint_id + layer + mark`
- Spaltennamen · `endpoint_id`, `pair_id`, `side`, `target_date`, `nominal_age`, `layer`, `state`, `layer_pair`, `seat_index`, `seat_name`, `seat_branch`, `seat_ref`, `proof_json`, `mark`, `star`, `star_key`, `star_index`, `natal_palace`, `layer_palace`, `natal_mark`, `star_ref`, `natal_mark_ref`, `rule_ref`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**[Zeile 42](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/natal/quan)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `natal`
- `mark` = `權`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `命宮`

**[Zeile 59](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/monthly/ke)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `monthly`
- `mark` = `科`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `田宅`

**Worauf Sie achten sollten** · Halten Sie beim Vergleichen der Palastnamen sowohl den Stern als auch seine Zeitebene fest.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Liegt Venus noch innerhalb der Grenze von 6°?

Beim Aspekt zwischen der Venus im Transit und Saturn im Geburtshoroskop liegt FPX-082-B knapp innerhalb der Grenze und FPX-034-A knapp außerhalb. Gerundet ergeben beide Abweichungen 6,000°.

Ein Himmelskörper im Transit und ein fester Bezugspunkt im Geburtshoroskop.

[transit_aspects](https://prcrecluse.github.io/fatepal/de/datasets/#transit_aspects) · [Passendes Programm öffnen (EN)](https://prcrecluse.github.io/fatepal/transit-aspects/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Datei · `fatepal-timing/transit_aspects.parquet`
- Zeilen 40.320 · Split `test` · Konfiguration `transit_aspects`
- Suchfelder · `endpoint_id + transit + natal`
- Spaltennamen · `endpoint_id`, `pair_id`, `side`, `row_index`, `target_utc`, `transit`, `natal`, `aspect`, `angle_deg`, `transit_deg`, `natal_deg`, `separation_deg`, `signed_error_deg`, `deviation_deg`, `margin_deg`, `in_orb`, `nearest_tie`, `motion`, `speed_deg_day`, `orb_rate_deg_day`, `trend`, `phase`, `refs`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**[Zeile 19.590](https://prcrecluse.github.io/fatepal/timing-data/#FPX-082-B/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-082-B`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `5.999993658385904`
- `in_orb` = `true`
- `phase` = `applying`

**[Zeile 7.944](https://prcrecluse.github.io/fatepal/timing-data/#FPX-034-A/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-034-A`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `6.000308333624105`
- `in_orb` = `false`
- `phase` = `null`

**Worauf Sie achten sollten** · Vergleichen Sie die ungerundete Abweichung mit dem Grenzwert, bevor Sie die Anzeige formatieren. Der Grenzwert selbst zählt noch mit.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

## FatePal Pillar Index · Minutengenauer Index der Vier Säulen

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Feldbeschreibungen lesen](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/FIELDS.md) · [Quellcode](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/huggingface)

[ZIP herunterladen](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/SHA256SUMS)

SHA-256 · `2491052e252f5969feaa967e8392eb84410fab93c05b075841f6093d49490467`

### Beide Suchen ergeben je 123 Minuten. Wie viele davon überschneiden sich?

Für 甲辰 丁卯 戊戌 庚申 ergeben die Suche nach Zonenzeit und die Suche nach wahrer Sonnenzeit jeweils 123 Minuten. Davon kommen 112 in beiden Ergebnissen vor. Zählt man sie nur einmal, bleiben 134 Minuten.

Ein Zeitabschnitt, in dem die Vier Säulen bei jeder der vier Einstellungen jeweils gleich bleiben.

[intervals](https://prcrecluse.github.io/fatepal/de/datasets/#intervals) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal/de/pillar-index/#qingming) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/FatePal-Clock-Overlap.ipynb)

- Datei · `fatepal-pillar-index/intervals.parquet`
- Zeilen 1.866.256 · Split `test` · Konfiguration `intervals`
- Suchfelder · `start`
- Spaltennamen · `start`, `stop`, `minutes`, `solar_23`, `solar_00`, `civil_23`, `civil_00`

#### Beide Zeitangaben vergleichen

1900–2099 · 120° Ost · UTC+08:00 · Tageswechsel um 23:00 Uhr · Keine Sommerzeit

Die Grafik zeigt die Zonenzeit. Die erste und die letzte angegebene Minute zählen mit.

| Beide Zeitangaben vergleichen | 2024-04-04 | 2084-03-20 | Min. |
| --- | --- | --- | ---: |
| Zonenzeit | 15:00–15:02 | 15:00–16:59 | 123 |
| Wahre Sonnenzeit | 15:03–15:05 | 15:08–17:07 | 123 |
| Beide | — | 15:08–16:59 | 112 |
| Mindestens eine | 15:00–15:05 | 15:00–17:07 | 134 |
| Nur eine | 15:00–15:05 | 15:00–15:07 · 17:00–17:07 | 22 |

Am 4. April 2024 folgen zwei Abschnitte von je 3 Minuten direkt aufeinander. Am 20. März 2084 überschneiden sich die Ergebnisse von 15:08 bis einschließlich 16:59 Uhr, also 112 Minuten lang.

[Beide Zeitangaben vergleichen · JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 1.159.606**

- `start` = `2024-04-04T15:00`
- `stop` = `2024-04-04T15:03`
- `minutes` = `3`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Zeile 1.159.607**

- `start` = `2024-04-04T15:03`
- `stop` = `2024-04-04T15:06`
- `minutes` = `3`
- `civil_23` = `甲辰 戊辰 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 戊辰 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Zeile 1.719.053**

- `start` = `2084-03-20T15:00`
- `stop` = `2084-03-20T15:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Zeile 1.719.054**

- `start` = `2084-03-20T15:08`
- `stop` = `2084-03-20T17:00`
- `minutes` = `112`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Zeile 1.719.055**

- `start` = `2084-03-20T17:00`
- `stop` = `2084-03-20T17:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 辛酉`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 辛酉`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Worauf Sie achten sollten** · Die Datei schließt start ein und stop aus. Am 20. März 2084 wechselt die Stundensäule nach Zonenzeit um 17:00 Uhr. Nach wahrer Sonnenzeit stimmt sie bis einschließlich 17:07 Uhr überein.

[Wie können zwei Treffer von je 14 Minuten ganz ohne Überschneidung bleiben?](https://prcrecluse.github.io/fatepal/de/pillar-index/#apart) · [Methode und Daten](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

## Tabellen verknüpfen

In Rule Evidence steht der Wert von side in Kleinbuchstaben. Wandeln Sie ihn für die Verknüpfung mit den Zeitdaten in Großbuchstaben um. Erzeugen Sie in Chart Studies vor der Verknüpfung für jeden Eintrag der Liste aliases eine eigene Zeile. Die Zeitfenster haben ein eigenes ID-System.

## Quelle und Nachnutzung

Prüfen Sie das Archiv vor dem Ausführen eines Skripts mit SHA256SUMS. Beachten Sie die Hinweise zu Material Dritter.

Geben Sie den Namen und die Version des Datensatzes, die Konfiguration, die Zeilenkennungen und die Originalquelle an. Nennen Sie bei zeitabhängigen Ergebnissen auch die Zeitzone und die Berechnungseinstellungen.

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [Quellcode](https://github.com/PRCrecluse/fatepal)
