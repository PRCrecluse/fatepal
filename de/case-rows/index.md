# Welche Daten gehören zu diesem Horoskop? · FatePal

Wählen Sie A oder B in einem synthetischen Vergleich. Verfolgen Sie dieselbe Eingabe durch BaZi, Zi Wei Dou Shu und westliche Astrologie und zitieren Sie die genauen Zeilen in den Parquet-Dateien.

[Quellzeilen](https://prcrecluse.github.io/fatepal/de/case-rows/) · [Datensätze im Überblick](https://prcrecluse.github.io/fatepal/de/datasets/) · [JSON](https://prcrecluse.github.io/fatepal/case-rows/index.json) · [CSV](https://prcrecluse.github.io/fatepal/case-rows/rows.csv)

## Zehn Quelltabellen · FPX-025-B

Suchen Sie Eingaben über Paar-ID und Seite, Zeitangaben über die vollständige ID mit Seitenkürzel. Lösen Sie aliases in der Palast- und Häusertabelle getrennt auf. Verbinden Sie die Auswertungen über system und rule mit den Definitionen.

Beide Grenzen zählen mit. Python beginnt bei Offset 0, der Datenleitfaden bei Zeile 1.

[FPX-025-B](https://prcrecluse.github.io/fatepal/de/case-rows/#FPX-025-B) · [Horoskop öffnen (en)](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en&side=B) · [Zeitdetails (en)](https://prcrecluse.github.io/fatepal/timing-data/#FPX-025-B/cycle)

Ortszeit · 2024-02-29 01:04 UTC+08:00 · 2024-02-28T17:04:00Z

BaZi-Zeit · 2024-02-29T00:31:26 · 甲辰 丙寅 癸亥 壬子

| Parquet | Suchfelder | Offset ab 0 | Zeilennummer ab 1 |
|---|---|---|---|
| [pairs](https://prcrecluse.github.io/fatepal/de/datasets/#pairs) | FPX-025 | 24 | 25 |
| [inputs](https://prcrecluse.github.io/fatepal/de/datasets/#inputs) | FPX-025 · b | 49 | 50 |
| [rules](https://prcrecluse.github.io/fatepal/de/datasets/#rules) | system + rule | 0–146 | 1–147 |
| [evaluations](https://prcrecluse.github.io/fatepal/de/datasets/#evaluations) | FPX-025 · b | 7203–7349 | 7204–7350 |
| [endpoints](https://prcrecluse.github.io/fatepal/de/datasets/#endpoints) | FPX-025-B | 49 | 50 |
| [birth_seconds](https://prcrecluse.github.io/fatepal/de/datasets/#birth_seconds) | FPX-025-B | 2940–2999 | 2941–3000 |
| [ziwei_layers](https://prcrecluse.github.io/fatepal/de/datasets/#ziwei_layers) | FPX-025-B | 980–999 | 981–1000 |
| [transit_aspects](https://prcrecluse.github.io/fatepal/de/datasets/#transit_aspects) | FPX-025-B | 5880–5999 | 5881–6000 |
| [ziwei_borrowing](https://prcrecluse.github.io/fatepal/de/datasets/#ziwei_borrowing) | FPX-001-A | 0–11 | 1–12 |
| [house_placements](https://prcrecluse.github.io/fatepal/de/datasets/#house_placements) | FPX-025-A | 240–249 | 241–250 |

## Vier typische Stolperstellen

### Warum hat eine Eingabe zwei Horoskop-IDs?

Suchen Sie FPX-025-B jeweils in aliases. Die Zi-Wei-Tabelle verwendet FPX-001-A mit den Offsets 0–11. Die Häusertabelle verwendet FPX-025-A mit 240–249. Ein direkter Treffer bei chart_id in beiden Tabellen gelingt nur für 88 von 336 Eingaben. Wer jede Aliasliste getrennt auflöst, findet alle 336.

[FPX-025-B](https://prcrecluse.github.io/fatepal/de/case-rows/#FPX-025-B)

### Können trotz gleicher Zusammenfassung Sterne den Palast wechseln?

In FPX-022 verschiebt sich der Tageswechsel von Mitternacht auf 23 Uhr. Das Zi-Wei-Datum springt vom 4. auf den 5. Oktober 2020. Die Zeitübersichten zeigen dieselben Hauptsterne. Vier weitere Sterne wechseln jedoch den Platz, was sieben Paläste betrifft. So wandert 恩光 von 僕役 bei Offset 504 nach 遷移 bei 517. Die Kurzfassungen unterscheiden 124 Horoskope, die Palasttabelle 125.

[FPX-022-B](https://prcrecluse.github.io/fatepal/de/case-rows/#FPX-022-B)

### Welche Uhr geht eine Sekunde vor?

Für FPX-026-B ist 03:04 vermerkt. In inputs bei Offset 51 steht für BaZi 02:57:15 und für Zi Wei 02:57:16. Der Wert 1 in clock_delta_seconds gibt den Abstand zwischen diesen Uhren an. Er tritt bei elf Eingaben auf.

[FPX-026-B](https://prcrecluse.github.io/fatepal/de/case-rows/#FPX-026-B)

### Zählt ein fehlender Zyklusbeginn als null?

Am 7. November 2021 gab es in New York zweimal 01:30 Uhr. In FPX-049 weichen die Monatssäulen sowohl für 05:30 als auch für 06:30 UTC voneinander ab, 戊戌 und 己亥. Lassen Sie den Zyklusbeginn leer. Bei den vier Eingaben aus FPX-049 und FPX-053 fehlen insgesamt 240 sekundengenaue Ergebnisse.

[FPX-049-B](https://prcrecluse.github.io/fatepal/de/case-rows/#FPX-049-B)

## Lokal nachrechnen

Entpacken Sie das Paket und installieren Sie PyArrow. Legen Sie die vier Original-ZIPs in archives ab und führen Sie die Befehle im Hauptverzeichnis des Pakets aus. Mit --data können Sie auch den übergeordneten Ordner der entpackten Datensätze angeben.

[Offlinepaket](https://github.com/PRCrecluse/fatepal/releases/download/case-rows-v1.0.0/FatePal-Case-Rows-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/case-rows-v1.0.0/huggingface/case-rows)

```sh
python case_rows.py --archives archives --endpoint FPX-025-B
python case_rows.py --archives archives --endpoint FPX-025-B --table ziwei_borrowing --row 0
python audit_rows.py --archives archives index.json
```

- [FatePal Chart Pairs](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · v1.5.0 · SHA-256 79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669
- [FatePal Rule Evidence](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · v1.5.0 · SHA-256 9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640
- [FatePal Timing](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · timing-data-v1.0.0 · SHA-256 f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684
- [FatePal Chart Studies](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · reports-v1.0.0 · SHA-256 fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b

Prüfen Sie das Archiv vor dem Ausführen eines Skripts mit SHA256SUMS. Beachten Sie die Hinweise zu Material Dritter.

## Quelle und Nachnutzung

Die 168 Paare nutzen gemeinsame Regeln und Horoskope. Auf die 121.959 Zeilen in zehn Tabellen gibt es durch Mehrfachnutzung 174.384 Verweise. Die synthetischen Daten prüfen Rechenschritte und erlauben keine Aussage zur Vorhersagegenauigkeit.

Die Mitwirkenden von FatePal haben die Vergleiche aus den angegebenen Quellen erstellt. Für die Software gilt MIT, für die abgeleiteten Tabellen CC BY 4.0.

FatePal · OpenFate Engineering · OpenFate · SylarLong & iztro contributors · 6tail · Donald Cross

[NOTICE](https://github.com/PRCrecluse/fatepal/blob/case-rows-v1.0.0/huggingface/case-rows/NOTICE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [GitHub](https://github.com/PRCrecluse/fatepal)

- [English · Source rows](https://prcrecluse.github.io/fatepal/case-rows/index.md)
- [简体中文 · 原始行号](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/index.md)
- [繁體中文 · 原始列號](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/index.md)
- [日本語 · 元データの行](https://prcrecluse.github.io/fatepal/ja/case-rows/index.md)
- [한국어 · 원본 행 찾기](https://prcrecluse.github.io/fatepal/ko/case-rows/index.md)
- [Tiếng Việt · Dòng dữ liệu gốc](https://prcrecluse.github.io/fatepal/vi/case-rows/index.md)
- [Bahasa Indonesia · Baris sumber](https://prcrecluse.github.io/fatepal/id/case-rows/index.md)
- [Deutsch · Quellzeilen](https://prcrecluse.github.io/fatepal/de/case-rows/index.md)
- [Português (Brasil) · Linhas de origem](https://prcrecluse.github.io/fatepal/pt-br/case-rows/index.md)
- [Español · Filas de origen](https://prcrecluse.github.io/fatepal/es/case-rows/index.md)
- [Français · Lignes sources](https://prcrecluse.github.io/fatepal/fr/case-rows/index.md)
- [Italiano · Righe di origine](https://prcrecluse.github.io/fatepal/it/case-rows/index.md)
