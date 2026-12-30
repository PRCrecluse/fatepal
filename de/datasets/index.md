# Welcher FatePal-Datensatz beantwortet meine Frage?

Vergleichen Sie zehn offene Datensätze zu BaZi, Zi Wei Dou Shu und westlicher Astrologie. Prüfen Sie eine einzelne Zeile, bevor Sie die ganze Tabelle herunterladen.

Wählen Sie eine Berechnung aus, prüfen Sie die zugrunde liegenden Zeilen und führen Sie das Beispiel mit Python oder Hugging Face Datasets aus. Alle Beispiele verwenden synthetische Daten.

[Datensätze im Überblick](https://prcrecluse.github.io/fatepal/de/datasets/) · [Quellcode](https://github.com/PRCrecluse/fatepal) · [Verweise auf alle Tabellen herunterladen](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [Frühere Fassung mit sieben Datensätzen](https://github.com/PRCrecluse/fatepal/blob/repeated-time-v1.0.0/web/datasets/catalog.json) · [Frühere Fassung mit sechs Datensätzen](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

10 Datensätze · 31 Testtabellen · 2.008.589 Zeilen insgesamt

Ein Horoskop kann in mehreren Tabellen vorkommen. Die Summe zählt alle Zeilen einschließlich solcher Überschneidungen. Die Daten dienen dem Testen von Software. Sie belegen keine Vorhersagegenauigkeit.

[Wie finde ich zu einem Horoskop die Zeilen in zehn Tabellen?](https://prcrecluse.github.io/fatepal/de/case-rows/) · FPX-025-B

FatePal Pillar Index · [BaZi-Rückwärtssuche für die vier Säulen, 1900–2099 · 120° Ost · UTC+08:00 · Keine Sommerzeit](https://prcrecluse.github.io/fatepal/de/pillar-index/) · [Die fünf Originalzeilen prüfen](https://prcrecluse.github.io/fatepal/de/datasets/#intervals)

[Warum bleiben bei derselben Stundensäule zwei Möglichkeiten oder gar keine übrig?](https://prcrecluse.github.io/fatepal/de/datasets/#mcp_checks) · [Alle zehn Datensätze laden · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [dataset-guide-v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0)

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
- [Können Lebens- und Körperpalast trotz anderer Stunde gleich bleiben?](https://prcrecluse.github.io/fatepal/de/datasets/#hours) · `hours`
- [Was passiert, wenn man die Stundensäulen vertauscht?](https://prcrecluse.github.io/fatepal/de/datasets/#side_checks) · `side_checks`
- [Wann kann die BaZi-Stundensäule eine Zi-Wei-Belegung ausschließen?](https://prcrecluse.github.io/fatepal/de/datasets/#mcp_checks) · `mcp_checks`
- [Verwenden BaZi und Zi Wei dieselbe Sekunde?](https://prcrecluse.github.io/fatepal/de/datasets/#clock_settings) · `clock_settings`
- [Wie finde ich das Zeitprofil einer Seite des Vergleichs?](https://prcrecluse.github.io/fatepal/de/datasets/#clock_references) · `clock_references`
- [Verändern sich beim Zurückstellen der Uhr alle drei Horoskope?](https://prcrecluse.github.io/fatepal/de/datasets/#repeat_comparisons) · `repeat_comparisons`
- [Welche Minuten kommen bei der Zeitumstellung zweimal vor?](https://prcrecluse.github.io/fatepal/de/datasets/#repeat_windows) · `repeat_windows`
- [Welche der beiden Uhrzeiten 01:00 wurde verwendet?](https://prcrecluse.github.io/fatepal/de/datasets/#repeat_readings) · `repeat_readings`
- [Warum wechselt der Aszendent bei gleicher Uhrzeit das Zeichen?](https://prcrecluse.github.io/fatepal/de/datasets/#repeat_reference) · `repeat_reference`
- [Wo steht Wen Chang bei gegebenem Monat und Stundenzweig?](https://prcrecluse.github.io/fatepal/de/datasets/#placements) · `placements`
- [Lässt sich die Stunde aus Lebens- und Körperpalast ablesen?](https://prcrecluse.github.io/fatepal/de/datasets/#life_body) · `life_body`
- [Welche Belegung bleibt mit der Position von Wen Chang übrig?](https://prcrecluse.github.io/fatepal/de/datasets/#triplets) · `triplets`
- [Welche zwei Merkmale unterscheiden alle 144 Belegungen?](https://prcrecluse.github.io/fatepal/de/datasets/#observation_pairs) · `observation_pairs`
- [Wann braucht man alle drei Angaben?](https://prcrecluse.github.io/fatepal/de/datasets/#minimal_triples) · `minimal_triples`
- [Kann sich der Monat ändern, obwohl der Stundenzweig gleich bleibt?](https://prcrecluse.github.io/fatepal/de/datasets/#palace_reference) · `palace_reference`
- [Bei welcher Änderung verschiebt sich Wen Chang?](https://prcrecluse.github.io/fatepal/de/datasets/#palace_charts) · `palace_charts`

## FatePal Chart Pairs · Horoskoppaare

Version `1.2.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Feldbeschreibungen lesen](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/HOURS.md) · [Quellcode](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[ZIP herunterladen](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Entpacken Sie zuerst das Gesamtarchiv. Jeder Datenordner enthält eine Beschreibung, Lizenzhinweise und Prüfsummen für die einzelnen Dateien.

[Ursprüngliche Vergleichspaare · 1.0.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [Feldbeschreibungen lesen](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [Quellcode](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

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

### Können Lebens- und Körperpalast trotz anderer Stunde gleich bleiben?

Bei Lebenspalast 丑 und Körperpalast 卯 ergibt der Zweig 丑 die Belegung ZW-01-01. Der Zweig 未 führt zu ZW-07-07. Wen Chang in 酉 schließt die zweite Möglichkeit aus.

Eine bekannte Belegung, geprüft mit einem von zwölf Stundenzweigen.

[hours](https://prcrecluse.github.io/fatepal/de/datasets/#hours) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal-mcp/de/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- Datei · `fatepal-chart-pairs/hours.parquet`
- Zeilen 1.728 · Split `test` · Konfiguration `hours`
- Suchfelder · `id`
- Spaltennamen · `id`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `probePillar`, `probeBranch`, `offset`, `result`, `selected`, `withWenchang`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 14**

- `id` = `ZW-01-01-01`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `乙丑`
- `result` = `original`
- `selected` = `ZW-01-01`
- `withWenchang` = `ZW-01-01`

**Zeile 20**

- `id` = `ZW-01-01-07`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `辛未`
- `result` = `alternative`
- `selected` = `ZW-07-07`
- `withWenchang` = `null`

**Zeile 15**

- `id` = `ZW-01-01-02`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `丙寅`
- `result` = `none`
- `selected` = `null`
- `withWenchang` = `null`

**Worauf Sie achten sollten** · Der Himmelsstamm der Testsäule dient als Beispiel. Die Prüfung wertet nur den Zweig aus und bestätigt keinen Tagesstamm.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Was passiert, wenn man die Stundensäulen vertauscht?

Bei FPX-025 wird aus 01:04 Uhr nach der Korrektur auf wahre Sonnenzeit 00:31:26. Die Stundensäule wechselt von 癸丑 zu 壬子. Bei gleichen Zeitgrenzen passt nach dem Tausch keine der beiden Säulen.

Eine Seite eines Vergleichspaars, geprüft mit der eigenen und der anderen Stundensäule.

[side_checks](https://prcrecluse.github.io/fatepal/de/datasets/#side_checks) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal-mcp/de/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb) · [FPX-025-B](https://prcrecluse.github.io/fatepal-mcp/de/#FPX-025-B)

- Datei · `fatepal-chart-pairs/side_checks.parquet`
- Zeilen 336 · Split `test` · Konfiguration `side_checks`
- Suchfelder · `id`
- Spaltennamen · `id`, `pair`, `side`, `topic`, `solar`, `dayBoundary`, `baziClock`, `ziweiClock`, `deltaSeconds`, `ziweiDate`, `pillars`, `hourPillar`, `printedOK`, `clockOK`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `aligned`, `crossPillar`, `crossed`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 49**

- `id` = `FPX-025-A`
- `baziClock` = `2024-02-29T01:04:00`
- `ziweiClock` = `2024-02-29T01:04:00`
- `hourPillar` = `癸丑`
- `crossPillar` = `壬子`
- `aligned` = `ZW-01-01`
- `crossed` = `null`

**Zeile 50**

- `id` = `FPX-025-B`
- `baziClock` = `2024-02-29T00:31:26`
- `ziweiClock` = `2024-02-29T00:31:26`
- `hourPillar` = `壬子`
- `crossPillar` = `癸丑`
- `aligned` = `ZW-01-00`
- `crossed` = `null`

**Worauf Sie achten sollten** · Ein leeres Feld crossed zeigt, dass unter dieser Annahme keine Belegung passt. Beide Ausgangshoroskope liegen vor.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Wann kann die BaZi-Stundensäule eine Zi-Wei-Belegung ausschließen?

Lebenspalast in 丑, Körperpalast in 卯 und Stundensäule 壬子 ergeben zwei Möglichkeiten, wenn die Zeitgrenzen unbekannt (FPH-646) oder verschieden (FPH-074) sind. Bei gleichen Grenzen (FPH-360) passt keine der beiden.

Ein eindeutiger Satz von Werkzeugargumenten mit den erwarteten Belegungen.

[mcp_checks](https://prcrecluse.github.io/fatepal/de/datasets/#mcp_checks) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal-mcp/de/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- Datei · `fatepal-chart-pairs/mcp_checks.parquet`
- Zeilen 858 · Split `test` · Konfiguration `mcp_checks`
- Suchfelder · `id`
- Spaltennamen · `id`, `group`, `pair_ids`, `source_calls`, `frequency`, `arguments_json`, `basis`, `life`, `body`, `wenchang`, `hour_pillar`, `status`, `applied`, `matches`, `same_branch`, `prior_count`, `count`

#### Warum bleiben bei derselben Stundensäule zwei Möglichkeiten oder gar keine übrig?

Lebenspalast in 丑, Körperpalast in 卯, zu prüfende Stundensäule 壬子 · [丑 + 卯](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#pair)

Grenzen der Doppelstunden in beiden Horoskopen

- Unbekannt · [`FPH-646`](https://prcrecluse.github.io/fatepal/de/datasets/#FPH-646) · Verbleibende Kombinationen 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#ZW-07-07)
- Verschieden · [`FPH-074`](https://prcrecluse.github.io/fatepal/de/datasets/#FPH-074) · Verbleibende Kombinationen 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#ZW-07-07)
- Gleich · [`FPH-360`](https://prcrecluse.github.io/fatepal/de/datasets/#FPH-360) · Verbleibende Kombinationen 0 · Keine passende Kombination

Beide Möglichkeiten bleiben bestehen. Ein Stundenzweig kann nur dann eine Belegung ausschließen, wenn die Zeitgrenzen übereinstimmen.

Die möglichen Stundenzweige sind 丑 und 未. Bei gleichen Grenzen passt 子 zu keinem von beiden.

Wer immer nach dem Stundenzweig filtert, erhält bei 382 von 858 verschiedenen Eingaben die falsche Auswahl. Der Vergleich beruht auf synthetischen Fällen.

[858 Anfragen auswerten · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/experiments/hour-policy)

#### Eine Anfrage bis zum Horoskop zurückverfolgen

Wählen Sie eines von 336 synthetischen Horoskopen. Ändern Sie die Merkmale, die Quelle der Stundensäule oder die Zeitgrenzen. Die Ergebnisse stammen aus den Testprotokollen.

- [FPX-025-A](https://prcrecluse.github.io/fatepal/de/datasets/#trace=FPX-025-A-2-swap-shared)
- [FPX-009-B](https://prcrecluse.github.io/fatepal/de/datasets/#trace=FPX-009-B-2-swap-shared)
- [FPX-049-A](https://prcrecluse.github.io/fatepal/de/datasets/#trace=FPX-049-A-2-swap-shared)

Hier gelten dieselben Zeitgrenzen. Auch der Stundenzweig muss passen.

Bei unbekannten oder unterschiedlichen Grenzen bleiben alle zu den Merkmalen passenden Belegungen erhalten.

Die Zählung beginnt bei 1. Jeder Tabellenname führt zur Beschreibung. Die JSON-Datei enthält die genauen Zeilennummern.

[Alle 336 Zuordnungen herunterladen · JSON](https://prcrecluse.github.io/fatepal/datasets/case-traces.json) · [Feldbeschreibungen lesen](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/TRACE.md)

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 646**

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

**Zeile 74**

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

**Zeile 360**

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

**Worauf Sie achten sollten** · Die 4.032 ursprünglichen Aufrufe enthalten Wiederholungen. Zeilen mit derselben group gehören bei der Auswertung zusammen.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

## FatePal MCP Clock Settings for BaZi and Zi Wei · Zeitprofile

Version `1.1.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Feldbeschreibungen lesen](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/CLOCKS.md) · [Quellcode](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[ZIP herunterladen](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Entpacken Sie zuerst das Gesamtarchiv. Jeder Datenordner enthält eine Beschreibung, Lizenzhinweise und Prüfsummen für die einzelnen Dateien.

### Verwenden BaZi und Zi Wei dieselbe Sekunde?

Für FPX-001-A mit solar_23 verwendet BaZi 23:42:36 und Zi Wei 23:42:37. Beide Zeiten liegen in der Doppelstunde 子. Ein Wechsel der Tagesgrenze auf Mitternacht verändert die Tagessäule.

Eine feste Eingabe, berechnet mit einem von vier Zeitprofilen.

[clock_settings](https://prcrecluse.github.io/fatepal/de/datasets/#clock_settings) · [Passendes Programm öffnen (EN)](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- Datei · `fatepal-mcp-clock-settings/settings.parquet`
- Zeilen 1.236 · Split `test` · Konfiguration `settings`
- Suchfelder · `input_id + profile`
- Spaltennamen · `input_id`, `example`, `profile`, `date`, `time`, `offset`, `longitude`, `latitude`, `gender`, `utc`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `pillars`, `life`, `body`, `onset_status`, `ziwei_sha256`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 1**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**Zeile 2**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**Zeile 3**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**Zeile 4**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**Worauf Sie achten sollten** · Vergleichen Sie die Uhrzeiten sekundengenau, bevor Sie nach Stunden gruppieren. Derselbe Zweig kann einen Sekundenunterschied verdecken.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Wie finde ich das Zeitprofil einer Seite des Vergleichs?

FPX-001-A und FPX-001-B haben dieselbe Eingabekennung. A nutzt civil_00, B nutzt civil_23. Verbinden Sie die Tabellen über input_id und profile gemeinsam.

Die Zuordnung einer Fallkennung zu einer Eingabe und einem Profil.

[clock_references](https://prcrecluse.github.io/fatepal/de/datasets/#clock_references) · [Passendes Programm öffnen (EN)](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- Datei · `fatepal-mcp-clock-settings/references.parquet`
- Zeilen 371 · Split `test` · Konfiguration `references`
- Suchfelder · `case`
- Spaltennamen · `case`, `input_id`, `profile`, `zone`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 1**

- `case` = `FPX-001-A`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `zone` = `null`

**Zeile 2**

- `case` = `FPX-001-B`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `zone` = `null`

**Worauf Sie achten sollten** · Ein leeres Feld zone bedeutet nicht automatisch UTC. Lesen Sie den Zeitversatz aus der Profiltabelle ab.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

## FatePal Repeated Birth Times for BaZi, Zi Wei and Western Astrology · Doppelte Ortszeiten

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Feldbeschreibungen lesen](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/REPEATED.md) · [Quellcode](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[ZIP herunterladen](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Entpacken Sie zuerst das Gesamtarchiv. Jeder Datenordner enthält eine Beschreibung, Lizenzhinweise und Prüfsummen für die einzelnen Dateien.

### Verändern sich beim Zurückstellen der Uhr alle drei Horoskope?

Bei FPX-049 um 01:00 Uhr Ortszeit stimmen die vier Säulen sowie Lebens- und Körperpalast überein. Das Aszendentenzeichen wechselt. In der englischen und der chinesischen Fassung ändern sich je 13 Kapitel.

Zwei Vorkommen derselben Ortsminute mit demselben Profil im Vergleich.

[repeat_comparisons](https://prcrecluse.github.io/fatepal/de/datasets/#repeat_comparisons) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal/de/repeated-time/#repeat=FPX-049-0100-civil_00)

- Datei · `fatepal-repeated-birth-times/comparisons.parquet`
- Zeilen 2.640 · Split `test` · Konfiguration `comparisons`
- Suchfelder · `id + time + profile`
- Spaltennamen · `id`, `time`, `profile`, `sample`, `pillars`, `life`, `body`, `rising`, `placement`, `angle`, `meridian`, `en_text`, `en_cited`, `en_evidence_only`, `en_chapters`, `zh_text`, `zh_cited`, `zh_evidence_only`, `zh_chapters`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `pillars` = `false`
- `life` = `false`
- `body` = `false`
- `rising` = `true`
- `zh_text` = `13`
- `en_text` = `13`

**Zeile 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `solar_00`
- `pillars` = `true`
- `life` = `true`
- `body` = `true`
- `rising` = `true`
- `zh_text` = `39`
- `en_text` = `37`

**Worauf Sie achten sollten** · In den Vergleichsspalten bedeutet false, dass beide Werte übereinstimmen. Die Kapitelzahlen gelten jeweils für eine Sprache.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Welche Minuten kommen bei der Zeitumstellung zweimal vor?

In New York wiederholten sich am 7. November 2021 die Minuten von 01:00 bis 01:59 Uhr. In Auckland war es am 7. April 2024 der Zeitraum von 02:00 bis 02:59 Uhr. Beide umfassen 60 Minuten.

Ein wiederholter Zeitraum für ein bestimmtes Datum und eine Zeitzone.

[repeat_windows](https://prcrecluse.github.io/fatepal/de/datasets/#repeat_windows) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal/de/repeated-time/#repeat=FPX-049-0100-civil_00) · [FPX-072 · 02:53](https://prcrecluse.github.io/fatepal/de/repeated-time/#repeat=FPX-072-0253-solar_00)

- Datei · `fatepal-repeated-birth-times/windows.parquet`
- Zeilen 24 · Split `test` · Konfiguration `windows`
- Suchfelder · `id`
- Spaltennamen · `id`, `zone`, `date`, `latitude`, `longitude`, `gender`, `sample`, `first`, `last`, `minutes`, `earlier_offset`, `later_offset`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 1**

- `id` = `FPX-049`
- `zone` = `America/New_York`
- `date` = `2021-11-07`
- `first` = `01:00`
- `last` = `01:59`
- `minutes` = `60`
- `earlier_offset` = `-4`
- `later_offset` = `-5`

**Zeile 24**

- `id` = `FPX-072`
- `zone` = `Pacific/Auckland`
- `date` = `2024-04-07`
- `first` = `02:00`
- `last` = `02:59`
- `minutes` = `60`
- `earlier_offset` = `13`
- `later_offset` = `12`

**Worauf Sie achten sollten** · Anfangs- und Endminute zählen mit. Verwenden Sie den damals am jeweiligen Ort gültigen UTC-Versatz.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Welche der beiden Uhrzeiten 01:00 wurde verwendet?

Bei FPX-049 entspricht die erste Anzeige von 01:00 Uhr dem Zeitpunkt 05:00 UTC mit Aszendent Löwe. Die zweite entspricht 06:00 UTC mit Aszendent Jungfrau. Beide Stundensäulen lauten 乙丑.

Ein Vorkommen der Ortszeit mit Zeitprofil und Horoskopdaten.

[repeat_readings](https://prcrecluse.github.io/fatepal/de/datasets/#repeat_readings) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal/de/repeated-time/#repeat=FPX-049-0100-civil_00)

- Datei · `fatepal-repeated-birth-times/readings.parquet`
- Zeilen 5.280 · Split `test` · Konfiguration `readings`
- Suchfelder · `id + time + profile + side`
- Spaltennamen · `id`, `time`, `profile`, `side`, `zone`, `date`, `offset`, `utc`, `bazi_clock`, `ziwei_clock`, `placement_date`, `pillars`, `life`, `body`, `ascendant`, `rising`, `midheaven`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `A`
- `offset` = `-4`
- `utc` = `2021-11-07T05:00:00Z`
- `rising` = `Leo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**Zeile 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `B`
- `offset` = `-5`
- `utc` = `2021-11-07T06:00:00Z`
- `rising` = `Virgo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**Worauf Sie achten sollten** · Unterscheiden Sie die Vorkommen mit A und B und behalten Sie den UTC-Versatz bei. Zur Ortszeit allein passen zwei Zeilen.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Warum wechselt der Aszendent bei gleicher Uhrzeit das Zeichen?

Die ekliptikale Länge des Aszendenten liegt bei FPX-049 um 01:00 Uhr einmal bei rund 146,54° und einmal bei 158,35°. Dazwischen verläuft bei 150° die Zeichengrenze.

Eine separate Referenzrechnung für einen der beiden Zeitpunkte.

[repeat_reference](https://prcrecluse.github.io/fatepal/de/datasets/#repeat_reference) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal/de/repeated-time/#repeat=FPX-049-0100-civil_00)

- Datei · `fatepal-repeated-birth-times/reference.parquet`
- Zeilen 2.640 · Split `test` · Konfiguration `reference`
- Suchfelder · `id + time + side`
- Spaltennamen · `id`, `time`, `side`, `date`, `zone`, `offset`, `utc`, `solar_clock`, `sun_deg`, `asc_deg`, `mc_deg`, `rising`, `civil_pillars`, `solar_pillars`, `civil_date`, `solar_date`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `A`
- `utc` = `2021-11-07T05:00:00Z`
- `solar_clock` = `2021-11-07T00:20:18.497`
- `asc_deg` = `146.5379791`
- `rising` = `Leo`

**Zeile 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `B`
- `utc` = `2021-11-07T06:00:00Z`
- `solar_clock` = `2021-11-07T01:20:18.352`
- `asc_deg` = `158.3503945`
- `rising` = `Virgo`

**Worauf Sie achten sollten** · Prüfen Sie zuerst beide UTC-Zeitpunkte und dann die gerundeten Winkel. Referenzwerte und Horoskop werden getrennt berechnet.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

## FatePal Zi Wei Dou Shu Palaces and Star Placements · Paläste und Sterne im Zi Wei

Version `1.1.0` · [MIT](https://opensource.org/license/mit) · [Feldbeschreibungen lesen](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/PALACES.md) · [Quellcode](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[ZIP herunterladen](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Entpacken Sie zuerst das Gesamtarchiv. Jeder Datenordner enthält eine Beschreibung, Lizenzhinweise und Prüfsummen für die einzelnen Dateien.

### Wo steht Wen Chang bei gegebenem Monat und Stundenzweig?

Im ersten Monat zur Stunde 丑 steht Wen Chang in 酉. Im siebten Monat zur Stunde 未 steht er in 卯. Der Vermögenspalast liegt beide Male in 酉.

Eine von 144 Kombinationen aus Berechnungsmonat und Stundenzweig.

[placements](https://prcrecluse.github.io/fatepal/de/datasets/#placements) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#ZW-07-07)

- Datei · `fatepal-ziwei-palaces/placements.parquet`
- Zeilen 144 · Split `test` · Konfiguration `placements`
- Suchfelder · `id`
- Spaltennamen · `id`, `month`, `hour`, `life`, `siblings`, `spouse`, `children`, `wealth`, `health`, `travel`, `friends`, `career`, `home`, `fortune`, `parents`, `body`, `zuofu`, `youbi`, `wenchang`, `wenqu`, `dikong`, `dijie`, `bodyIn`, `zuofuIn`, `youbiIn`, `wenchangIn`, `wenquIn`, `dikongIn`, `dijieIn`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 2**

- `id` = `ZW-01-01`
- `month` = `1`
- `hour` = `丑`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `wealth` = `酉`

**Zeile 80**

- `id` = `ZW-07-07`
- `month` = `7`
- `hour` = `未`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `wealth` = `酉`

**Worauf Sie achten sollten** · Bestimmen Sie den Monat nach der Mondkalenderregel des Horoskops. Die Nummer des gregorianischen Monats reicht dafür nicht aus.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Lässt sich die Stunde aus Lebens- und Körperpalast ablesen?

Lebenspalast 丑 und Körperpalast 卯 ergeben zwei Möglichkeiten. Setzt man den Körperpalast auf 辰, passt in diesem Modell keine Belegung.

Die Zweige von Lebenspalast und Körperpalast in dieser Reihenfolge.

[life_body](https://prcrecluse.github.io/fatepal/de/datasets/#life_body) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#pair) · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#ZW-07-07)

- Datei · `fatepal-ziwei-palaces/life_body.parquet`
- Zeilen 144 · Split `test` · Konfiguration `life_body`
- Suchfelder · `life + body`
- Spaltennamen · `life`, `body`, `count`, `first`, `second`, `firstWenchang`, `secondWenchang`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 16**

- `life` = `丑`
- `body` = `卯`
- `count` = `2`
- `first` = `ZW-01-01`
- `second` = `ZW-07-07`
- `firstWenchang` = `酉`
- `secondWenchang` = `卯`

**Zeile 17**

- `life` = `丑`
- `body` = `辰`
- `count` = `0`
- `first` = `null`
- `second` = `null`
- `firstWenchang` = `null`
- `secondWenchang` = `null`

**Worauf Sie achten sollten** · Die Anzahl null weist auf widersprüchliche Angaben hin. Leere Kandidatenfelder sind in diesem Fall ein gültiges Ergebnis.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Welche Belegung bleibt mit der Position von Wen Chang übrig?

Bei Lebenspalast 丑 und Körperpalast 卯 führt Wen Chang in 酉 zu ZW-01-01 und in 卯 zu ZW-07-07. In 未 scheiden beide aus.

Eine Kombination der Zweige von Lebenspalast, Körperpalast und Wen Chang.

[triplets](https://prcrecluse.github.io/fatepal/de/datasets/#triplets) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#resolved) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#ZW-07-07)

- Datei · `fatepal-ziwei-palaces/triplets.parquet`
- Zeilen 1.728 · Split `test` · Konfiguration `triplets`
- Suchfelder · `life + body + wenchang`
- Spaltennamen · `life`, `body`, `wenchang`, `status`, `id`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 190**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `status` = `unique`
- `id` = `ZW-01-01`

**Zeile 184**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `status` = `unique`
- `id` = `ZW-07-07`

**Zeile 188**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `未`
- `status` = `wenchang-conflict`
- `id` = `null`

**Worauf Sie achten sollten** · Wen Chang ist ein Stern. Unterscheiden Sie den Zweig seiner Position vom Namen des Palasts, in dem er steht.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Welche zwei Merkmale unterscheiden alle 144 Belegungen?

Lebens- und Geschwisterpalast ergeben zwölf Muster mit je zwölf Kandidaten. Lebenspalast und Zuo Fu ergeben 144 Muster mit je einem Kandidaten.

Zwei sichtbare Merkmale und die Zahl der Kandidaten je Beobachtung.

[observation_pairs](https://prcrecluse.github.io/fatepal/de/datasets/#observation_pairs) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#pair)

- Datei · `fatepal-ziwei-palaces/observation_pairs.parquet`
- Zeilen 325 · Split `test` · Konfiguration `observation_pairs`
- Suchfelder · `a + b`
- Spaltennamen · `a`, `b`, `patterns`, `remaining`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 1**

- `a` = `life`
- `b` = `siblings`
- `patterns` = `12`
- `remaining` = `12`

**Zeile 13**

- `a` = `life`
- `b` = `zuofu`
- `patterns` = `144`
- `remaining` = `1`

**Worauf Sie achten sollten** · Die Zahl der Muster misst die Trennschärfe innerhalb dieses Modells. Sie erlaubt keine Aussage über die Häufigkeit im Alltag.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Wann braucht man alle drei Angaben?

Wählt man zwei der Felder body, bodyIn und youbiIn, bleiben je nach Paar 2, 3 oder 4 Kandidaten. Alle drei zusammen ergeben einen einzigen.

Drei Merkmale, die nur zusammen alle Belegungen unterscheiden.

[minimal_triples](https://prcrecluse.github.io/fatepal/de/datasets/#minimal_triples) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#triple)

- Datei · `fatepal-ziwei-palaces/minimal_triples.parquet`
- Zeilen 5 · Split `test` · Konfiguration `minimal_triples`
- Suchfelder · `a + b + c`
- Spaltennamen · `a`, `b`, `c`, `ab`, `ac`, `bc`, `abc`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 1**

- `a` = `body`
- `b` = `bodyIn`
- `c` = `youbiIn`
- `ab` = `2`
- `ac` = `3`
- `bc` = `4`
- `abc` = `1`

**Worauf Sie achten sollten** · body bezeichnet einen Zweig. bodyIn und youbiIn nennen die Paläste, in denen der Körperpalast bzw. You Bi liegt.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Kann sich der Monat ändern, obwohl der Stundenzweig gleich bleibt?

Beide Seiten von FPX-009 verwenden die Stunde 子. Das Datum für Zi Wei wechselt vom 10. auf den 11. September 2007. Der Monat für die Sternpositionen wechselt von 7 auf 8.

Ein datiertes Beispiel mit der zugehörigen Belegung.

[palace_reference](https://prcrecluse.github.io/fatepal/de/datasets/#palace_reference) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal-mcp/de/#FPX-009-A)

- Datei · `fatepal-ziwei-palaces/reference.parquet`
- Zeilen 768 · Split `test` · Konfiguration `reference`
- Suchfelder · `sample`
- Spaltennamen · `sample`, `id`, `placementDate`, `hourIndex`, `rolledDate`, `lunarMonth`, `lunarDay`, `isLeap`, `leapRule`, `month`, `hour`, `life`, `body`, `wenchang`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 449**

- `sample` = `FPX-009-A`
- `id` = `ZW-07-00`
- `placementDate` = `2007-09-10`
- `month` = `7`
- `hour` = `子`
- `life` = `申`
- `body` = `申`
- `wenchang` = `戌`

**Zeile 450**

- `sample` = `FPX-009-B`
- `id` = `ZW-08-00`
- `placementDate` = `2007-09-11`
- `month` = `8`
- `hour` = `子`
- `life` = `酉`
- `body` = `酉`
- `wenchang` = `戌`

**Worauf Sie achten sollten** · Prüfen Sie vor der Umrechnung in den Mondkalender die Tagesgrenze. Die angezeigte Uhrzeit bleibt in diesem Fall gleich.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

### Bei welcher Änderung verschiebt sich Wen Chang?

Bei FPX-009 wechselt der Monat. Lebens- und Körperpalast verschieben sich, Wen Chang bleibt stehen. Bei FPX-025 ändert sich die Stunde und alle drei Positionen verschieben sich.

Ein Vergleichspaar mit beiden Belegungskennungen und den veränderten Positionen.

[palace_charts](https://prcrecluse.github.io/fatepal/de/datasets/#palace_charts) · [Passendes Programm öffnen](https://prcrecluse.github.io/fatepal-mcp/de/#FPX-009-A) · [FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/de/#FPX-025-A)

- Datei · `fatepal-ziwei-palaces/chart_pairs.parquet`
- Zeilen 168 · Split `test` · Konfiguration `chart_pairs`
- Suchfelder · `case`
- Spaltennamen · `case`, `a_ref`, `b_ref`, `a_id`, `b_id`, `change`, `life_changed`, `body_changed`, `wenchang_changed`

Hier sehen Sie eine Auswahl der Felder. Die Zeilennummern beziehen sich auf die archivierte Parquet-Datei und beginnen bei 1.

**Zeile 9**

- `case` = `FPX-009`
- `a_ref` = `449`
- `b_ref` = `450`
- `a_id` = `ZW-07-00`
- `b_id` = `ZW-08-00`
- `change` = `month`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `false`

**Zeile 25**

- `case` = `FPX-025`
- `a_ref` = `481`
- `b_ref` = `482`
- `a_id` = `ZW-01-01`
- `b_id` = `ZW-01-00`
- `change` = `hour`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `true`

**Worauf Sie achten sollten** · a_ref und b_ref zählen die Zeilen der datierten Referenztabelle ab 1. Ziehen Sie für den Python-Index 1 ab.

#### Beispiel nachvollziehen

Entpacken Sie die ZIP-Datei. Wenn das Python-Paket datasets installiert ist, führen Sie den Code im Ordner der ausgewählten Parquet-Datei aus. Er liest die lokale Datei und zählt ab null.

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

## Tabellen verknüpfen

In Rule Evidence steht der Wert von side in Kleinbuchstaben. Wandeln Sie ihn für die Verknüpfung mit den Zeitdaten in Großbuchstaben um. Erzeugen Sie in Chart Studies vor der Verknüpfung für jeden Eintrag der Liste aliases eine eigene Zeile. Die Zeitfenster haben ein eigenes ID-System.

## Quelle und Nachnutzung

Prüfen Sie das Archiv vor dem Ausführen eines Skripts mit SHA256SUMS. Beachten Sie die Hinweise zu Material Dritter.

Geben Sie den Namen und die Version des Datensatzes, die Konfiguration, die Zeilenkennungen und die Originalquelle an. Nennen Sie bei zeitabhängigen Ergebnissen auch die Zeitzone und die Berechnungseinstellungen.

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [Quellcode](https://github.com/PRCrecluse/fatepal)
