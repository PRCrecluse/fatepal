# Zu welchen Zeiten passen diese vier Säulen?

Passende Tage und Minuten zu vier BaZi-Säulen bei 120° Ost und UTC+08:00 finden. Wahre Sonnenzeit und Uhrzeit mit Tageswechsel um 23 Uhr oder um Mitternacht vergleichen.

120° Ost · UTC+08:00 · Keine Sommerzeit

[Zeiträume suchen](https://prcrecluse.github.io/fatepal/de/pillar-index/)

[Qingming · 3 Min.](https://prcrecluse.github.io/fatepal/de/pillar-index/#qingming) · [Frühlingsbeginn · 1 Min.](https://prcrecluse.github.io/fatepal/de/pillar-index/#lichun) · [Späte Zi-Stunde](https://prcrecluse.github.io/fatepal/de/pillar-index/#zi) · [Juni · 2 Std.](https://prcrecluse.github.io/fatepal/de/pillar-index/#june) · [Zweimal 14 Minuten](https://prcrecluse.github.io/fatepal/de/pillar-index/#apart)

Vergleich · 2024-04-04

## Warum passen am 4. April 2024 nur drei Minuten?

**甲辰 丁卯 戊戌 庚申** · Wahre Sonnenzeit · 23:00

- 2024-04-04 15:03 – 15:05 · 3 Min.
- 2084-03-20 15:08 – 17:07 · 120 Min.

Uhrzeit einschließlich der ersten und letzten Minute.

In diesem Kalender beginnt Qingming um 15:02:17 Uhr. Um 15:03 Uhr zeigt die wahre Sonnenzeit 15:00:07. Die Shen-Stunde hat begonnen, die Monatssäule ist noch 丁卯. Um 15:05 Uhr liegt die Sonnenzeit mit 15:02:07 noch zehn Sekunden vor dem Wechsel. Um 15:06 Uhr lautet die Monatssäule 戊辰. Am 20. März 2084 kehren dieselben vier Säulen wieder.

| Uhrzeit | Sonnenzeit | Monat nach Korrektur | Stunde nach Korrektur |
| --- | --- | --- | --- |
| 15:02 | 14:59:07 | 丁卯 | 己未 |
| 15:03 | 15:00:07 | 丁卯 | 庚申 |
| 15:04 | 15:01:07 | 丁卯 | 庚申 |
| 15:05 | 15:02:07 | 丁卯 | 庚申 |
| 15:06 | 15:03:07 | 戊辰 | 庚申 |

## Was übersehen zwölf Stichproben pro Tag?

Für den Zeitraum vom 1. Januar 1900 bis 22. November 2026 haben wir die öffentlichen OpenFate-Daten bei 120° Ost mit Tagesbeginn um 23 Uhr Sonnenzeit geprüft. Die 556.164 Stichproben ergeben 402.736 verschiedene Kombinationen. Über alle 66.739.680 Minuten sind es 403.429. Von den 693 zusätzlichen Kombinationen grenzen 692 an einen solaren Monatswechsel und eine an das Ende des Vergleichszeitraums. Der Vergleich erfasst nur die Abdeckung durch die Stichproben.

[OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0) · [693 zusätzliche Zeiträume](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)

## Wie können zwei Treffer von je 14 Minuten ganz ohne Überschneidung bleiben?

Für 辛酉 己亥 乙亥 己卯 am 8. November 1921 ergibt die wahre Sonnenzeit 06:30–06:43 Uhr und die Zonenzeit 06:46–06:59 Uhr. Beide Zeiträume dauern 14 Minuten. Dazwischen liegen zwei Minuten.

Bei einem Tageswechsel um 23 Uhr ergeben sich im Index für 1900–2099 bei 497.270 Kombinationen der Vier Säulen gleich viele Minuten nach beiden Zeitangaben. Nur bei 6.533 davon stimmen auch alle einzelnen Minuten überein.

[Zweimal 14 Minuten](https://prcrecluse.github.io/fatepal/de/pillar-index/#apart) · [Methode und Daten](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

## Beide Suchen ergeben je 123 Minuten. Wie viele davon überschneiden sich?

Für 甲辰 丁卯 戊戌 庚申 ergeben die Suche nach Zonenzeit und die Suche nach wahrer Sonnenzeit jeweils 123 Minuten. Davon kommen 112 in beiden Ergebnissen vor. Zählt man sie nur einmal, bleiben 134 Minuten.

[Die fünf Originalzeilen prüfen](https://prcrecluse.github.io/fatepal/de/datasets/#intervals) · [JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

## Lässt sich die Geburtszeit eindeutig bestimmen?

Dieselben vier Säulen können Jahrzehnte später wiederkehren. Der Index verwendet einen festen UTC-Versatz und die Sekunde null jeder Minute. Die gewählte Uhr bestimmt auch den solaren Monatswechsel. Andere Längengrade, historische Zeitumstellungen und Wechsel innerhalb einer Minute erfordern eine eigene Rechnung. Ein Treffer belegt weder die Identität noch die tatsächliche Geburtszeit einer Person.

[Mögliche Geburtszeiten bei FatePal vergleichen](https://fatepal.ai/de/tools/birth-hour)

## FatePal Pillar Index 1.0.0

Die vier Einstellungen decken 105.190.560 Minuten in 1.866.256 Zeilen ab. Fasse direkt aufeinanderfolgende Treffer einer Spalte zusammen, bevor du die Zeiträume zählst.

- [Tabelle laden](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip)
- [Parquet](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet)
- [Quellcode und Tests](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/experiments/pillar-index)
- [FatePal Pillar Index 1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)
- [693 zusätzliche Zeiträume](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)
- [JSON](https://prcrecluse.github.io/fatepal/pillar-index/summary.json)
- [OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0)
- [Quellen und Lizenz](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/attribution.txt)
- [Andere Orte](https://prcrecluse.github.io/fatepal/de/reverse-bazi/)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/pillar-index/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/) · [日本語](https://prcrecluse.github.io/fatepal/ja/pillar-index/) · [한국어](https://prcrecluse.github.io/fatepal/ko/pillar-index/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/pillar-index/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/pillar-index/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/) · [Español](https://prcrecluse.github.io/fatepal/es/pillar-index/) · [Français](https://prcrecluse.github.io/fatepal/fr/pillar-index/) · [Deutsch](https://prcrecluse.github.io/fatepal/de/pillar-index/) · [Italiano](https://prcrecluse.github.io/fatepal/it/pillar-index/)
