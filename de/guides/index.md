# Zweimal 02:55 Uhr in Berlin. Welcher Zeitpunkt ist gemeint?

FatePal Chart Lab 1.5.0 · Berlin · Europe/Berlin

In Berlin kommt 02:55 Uhr am 26. Oktober 2025 zweimal vor. Die Korrektur auf die wahre Sonnenzeit führt hier zu zwei verschiedenen Stundensäulen.

[Ergebnisse · JSON](https://prcrecluse.github.io/fatepal/de/guides/example.json) · [Quelltext des Artikels](https://github.com/PRCrecluse/fatepal/blob/main/README.de.md)

Am **26. Oktober 2025** gab es in Berlin zweimal 02:55 Uhr. Beim ersten Mal galt noch die Sommerzeit (UTC+02:00), beim zweiten Mal die Normalzeit (UTC+01:00). Liegt nur eine handschriftliche Zeitangabe vor, lohnt sich ein Blick auf Zusätze wie „MESZ“ oder „MEZ“. Fehlt dieser Hinweis, bleiben beide Zeitpunkte möglich.

Mit FatePal Chart Lab lassen sich **BaZi (Vier Säulen), Zi Wei Dou Shu und westliche Astrologie** für beide Zeitpunkte berechnen. Im Berliner Beispiel ändert sich der Grad des Aszendenten in jedem Fall. Ob sich auch die Stundensäule ändert, hängt davon ab, welche Uhrzeit der Berechnung zugrunde liegt.

[**Lokale MCP-Werkzeuge für BaZi, Zi Wei Dou Shu und westliche Astrologie**](https://prcrecluse.github.io/fatepal/de/local-tools/) · [ZIP herunterladen](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [Eingabeschemata](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

[Stadtbeispiel prüfen](https://prcrecluse.github.io/fatepal/de/local-tools/#region) · `node check.mjs --city berlin` · [Alle 18 prüfen](https://prcrecluse.github.io/fatepal/de/local-tools/#start)

**[Welche der beiden Uhrzeiten ist gemeint?](https://prcrecluse.github.io/fatepal/de/datasets/#observations)** Beim Zurückstellen der Uhr in New York kommt 01:30 Uhr zweimal vor. Zwei Zeilen aus FPW-003 und ein Python-Beispiel zeigen, wie sich die UTC-Zeitpunkte unterscheiden. [Zehn Datensätze mit 31 Tabellen durchsuchen](https://prcrecluse.github.io/fatepal/de/datasets/).

[**Wie finde ich zu einem Horoskop die Zeilen in zehn Tabellen?**](https://prcrecluse.github.io/fatepal/de/case-rows/#FPX-025-B) Für FPX-025-B steht in der Palasttabelle `FPX-001-A`, in der Häusertabelle `FPX-025-A`. Die beiden Aliaslisten führen zu den richtigen Zeilen.

[**Wann kann die BaZi-Stundensäule eine Zi-Wei-Belegung ausschließen?**](https://prcrecluse.github.io/fatepal/de/datasets/#mcp_checks) Lebenspalast in 丑, Körperpalast in 卯 und Stundensäule 壬子 ergeben zwei Möglichkeiten, wenn die Zeitgrenzen unbekannt ([FPH-646](https://prcrecluse.github.io/fatepal/de/datasets/#FPH-646)) oder verschieden ([FPH-074](https://prcrecluse.github.io/fatepal/de/datasets/#FPH-074)) sind. Bei gleichen Grenzen ([FPH-360](https://prcrecluse.github.io/fatepal/de/datasets/#FPH-360)) passt keine der beiden. [Eine Anfrage bis zum Horoskop zurückverfolgen](https://prcrecluse.github.io/fatepal/de/datasets/#trace=FPX-025-A-2-swap-shared) · [858 Anfragen auswerten](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Alle zehn Datensätze laden](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

[**Ändert eine doppelte Geburtszeit mein Horoskop?**](https://prcrecluse.github.io/fatepal/de/repeated-time/#repeat=FPX-050-0130-solar_00) Bei 24 Zeitumstellungen kamen 1.320 Ortsminuten zweimal vor. Nach gesetzlicher Zeit stimmten die Stundensäulen immer überein. Nach wahrer Sonnenzeit unterschieden sie sich bei 624 Minuten. Wählen Sie eine Minute und vergleichen Sie die zugehörigen Kapitel. [Methode und Daten](https://github.com/PRCrecluse/fatepal/blob/main/experiments/repeated-time/README.md) · [Offlinepaket](https://github.com/PRCrecluse/fatepal/releases/download/repeated-time-v1.0.0/FatePal-Repeated-Time-1.0.0.zip)

**[Beide Suchen ergeben je 123 Minuten. Wie viele davon überschneiden sich?](https://prcrecluse.github.io/fatepal/de/datasets/#intervals)** Für 甲辰 丁卯 戊戌 庚申 ergeben die Suche nach Zonenzeit und die Suche nach wahrer Sonnenzeit jeweils 123 Minuten. Davon kommen 112 in beiden Ergebnissen vor. Zählt man sie nur einmal, bleiben 134 Minuten. 1900–2099 · 120° Ost · UTC+08:00 · Tageswechsel um 23:00 Uhr · Keine Sommerzeit.

## Zuerst die Ortszeit prüfen

Für die Beispiele brauchen Sie Node.js ab Version 20 mit ICU-Zeitzonendaten und npm. Folgen Sie der [Anleitung zur Einrichtung](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/README.md#run) und führen Sie die Befehle im Stammverzeichnis des Projekts aus.

```bash
node src/cli.mjs time 2025-03-30T02:55 Europe/Berlin
node src/cli.mjs time 2025-10-26T02:55 Europe/Berlin
```

| Eintrag in Berliner Ortszeit | `status` | Mögliche Zeitpunkte in UTC |
| --- | --- | --- |
| 30.03.2025, 02:55 Uhr | `gap` | keine |
| 26.10.2025, 02:55 Uhr | `fold` | 26.10.2025, 00:55 Uhr und 01:55 Uhr |

Am 30. März übersprang die Uhr diese Minute. Die Liste `candidates` ist leer. Prüfen Sie in diesem Fall Datum, Ort und Originalbeleg, bevor Sie eine Uhrzeit übernehmen. Für den 26. Oktober liefert die Liste zwei Einträge. Das Feld `offset` zeigt jeweils den Abstand zu UTC an.

## Wann ändert sich die Stundensäule?

Wir rechnen für 52,52° N und 13,405° O. Der Tag beginnt um Mitternacht. Zunächst verwenden wir die abgelesene Uhrzeit (`solar: false`), dann die wahre Sonnenzeit am Ort (`solar: true`). In jeder Zeile der folgenden Tabelle gehört die erste Uhrzeit zu UTC+02:00, die zweite zu UTC+01:00.

| Zeitbasis | BaZi-Uhrzeit | Stundensäule | Erdzweig des Lebenspalasts im Zi Wei Dou Shu |
| --- | --- | --- | --- |
| Bürgerliche Zeit | 02:55:00 und 02:55:00 | 癸丑 und 癸丑 | 酉 und 酉 |
| Wahre Sonnenzeit | 02:04:40 und 03:04:40 | 癸丑 und 甲寅 | 酉 und 申 |

Mit der Korrektur liegt die erste Uhrzeit vor **03:00 Uhr**, die zweite danach. Beim späteren Zeitpunkt wechselt der Stundenzweig durch die Korrektur von 丑 (Büffel) zu 寅 (Tiger). Die Tagessäule bleibt in allen vier Berechnungen 戊辰.

### Beide Möglichkeiten nachrechnen

Führen Sie den gesamten Block in Bash aus. Die Funktion `resolveZone` liefert den Zeitversatz in Stunden als `chartOffset`. So lassen sich die beiden Werte direkt für den [Vergleich](https://github.com/PRCrecluse/fatepal/blob/main/docs/api.md#reproduce-a-chart) übernehmen.

```bash
node --input-type=module <<'JS'
import { resolveZone, compare } from './src/index.mjs'

const ortszeit = { date: '2025-10-26', time: '02:55' }
const zone = resolveZone(ortszeit, 'Europe/Berlin')
if (zone.status !== 'fold') throw new Error(zone.status)
const [frueh, spaet] = zone.candidates

const paare = [false, true].map(solar => {
  const basis = { ...ortszeit, longitude: 13.405, latitude: 52.52,
    gender: 'female', midnight: true, solar }
  const a = { ...basis, offset: frueh.chartOffset }
  const b = { ...basis, offset: spaet.chartOffset }
  const { changedInputs, left, right } = compare(a, b)
  return { solar, changedInputs, left, right }
})
console.log(JSON.stringify(paare, null, 2))
JS
```

`left` gehört zum früheren, `right` zum späteren Zeitpunkt. In beiden Paaren steht nur `offset` unter `changedInputs`. Für die Berechnung der Glückszyklen haben wir `female` als festen Beispielwert gewählt.

- **BaZi und Zi Wei Dou Shu.** Vergleichen Sie `baziClock` und `ziweiClock` im zweiten Paar. Zi Wei verwendet 02:04:41 und 03:04:41, jeweils eine Sekunde später als BaZi. Beide Programme liegen damit im ersten Fall vor 03:00 Uhr und im zweiten danach. Die Stundensäule finden Sie unter `hour`, den Erdzweig des Lebenspalasts unter `lifeBranch`.
- **Westliche Astrologie.** Prüfen Sie `instant` und `ascendant`. Der Aszendent liegt beim früheren Zeitpunkt auf **160,4144°**, beim späteren auf **170,8531°**. Beide Werte liegen im Zeichen Jungfrau (`ascendantSign` ist `Virgo`). Die [Berechnung](https://github.com/PRCrecluse/fatepal/blob/main/src/engines.mjs) verwendet in beiden Durchläufen die ursprüngliche Zeit mit ihrem UTC-Versatz.

Wie sich bei einem festen Zeitpunkt allein der Breitengrad auswirkt, zeigt der [zweite Berliner Versuch](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/de.md). Einen weiteren Fall mit doppelter Uhrzeit können Sie [für New York im Browser öffnen](https://prcrecluse.github.io/fatepal/#case=FPX-049&lang=en) oder in der [Beschreibung zu FPX-049](https://github.com/PRCrecluse/fatepal/blob/main/docs/guide.md#fpx-049) nachlesen.

## Welche der beiden Uhrzeiten hat der lokale MCP-Server verwendet?

Entpacken Sie `FatePal-Local-MCP-1.5.0.zip` von der [Release-Seite](https://github.com/PRCrecluse/fatepal/releases/tag/local-mcp-v1.5.0). Öffnen Sie im entpackten Ordner eine Bash-Shell. Sie benötigen `shasum` und Node.js ab Version 20. Die Beispielanfrage mit der ID 4 zeigt die Zeitumstellung in New York.

```bash
shasum -a 256 -c SHA256SUMS
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
```

Für Berlin geben Sie bei [`local_resolve_time` (Anleitung auf Englisch)](https://prcrecluse.github.io/fatepal/local-mcp/) `2025-10-26T02:55` als `local` und `Europe/Berlin` als `timeZone` an. Rechnen Sie mit `local_chart` beide Fälle durch. Setzen Sie in `input` jeweils `timeZone` auf `Europe/Berlin` und `offset` auf `2` bzw. `1`. Unter `zoneChecks.input.occurrence` steht dann `1` bzw. `2`. Welche Zeit gemeint war, lässt sich nur mit einem unabhängigen Beleg klären.

Auch bei der [Zi-Wei-Regel 金輿扶駕 (Englisch)](https://prcrecluse.github.io/fatepal/ziwei-rules/#lights-emperor) zählt jede Berechnung für sich. Um 18:59 Uhr ist die erste Bedingung erfüllt, um 19:00 Uhr die zweite. `lights-emperor` verlangt beide gleichzeitig. Daher steht zweimal `miss` im Ergebnis.

Die Kapitel gibt es im chinesischen Original und mit eigenständig verfassten englischen Erläuterungen. Prüfen Sie, ob Ihr MCP-Client Eingaben oder Ergebnisse speichert oder weiterleitet.

## Version, Datenschutz und Quellen

Die Beispiele verwenden FatePal Chart Lab **1.5.0**. Die Bedienoberfläche gibt es auf Englisch sowie in vereinfachtem und traditionellem Chinesisch. Nach der Einrichtung laufen die Befehle offline. Verwenden Sie für öffentliche Fehlerberichte erfundene Daten und achten Sie darauf, welche Angaben im Befehlsverlauf gespeichert werden. Die Beispielrechnungen prüfen Rechenregeln. Sie erlauben keine Aussage über die Vorhersagekraft astrologischer Deutungen.

Die Mitwirkenden von FatePal haben die Vergleiche entwickelt. Die Rechenprogramme und die ursprünglichen Deutungsregeln stammen von OpenFate. Der Quellcode steht unter der [MIT-Lizenz](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE). Für die [Chart Pairs](https://github.com/PRCrecluse/fatepal/blob/main/data/attribution.txt), den Regelkatalog und die bearbeiteten Deutungstexte gilt [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Geben Sie bei der Weitergabe [Urheber und Quellen](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md), die Lizenz und eigene Änderungen an.

## Kann die Prüfung der vier Säulen die beiden Uhrzeiten unterscheiden?

Kopieren Sie die vier Säulen für die erste Berliner Sonnenzeit in die [Eingabeprüfung von FatePal](https://fatepal.ai/de/developers/examples). Ersetzen Sie anschließend nur die letzte Säule durch `甲寅`. Beide Varianten passen zum Tagesstamm 戊.

```text
乙巳 丙戌 戊辰 癸丑
```

Der Unterschied steckt in der Zeitangabe. Aus 02:55 Uhr mit UTC+02:00 wird eine Sonnenzeit von 02:04:40 Uhr. Mit UTC+01:00 ergibt sich 03:04:40 Uhr, also bereits die nächste Doppelstunde. Um die richtige Variante zu wählen, müssen Sie [die Ortszeit einem UTC-Zeitpunkt zuordnen](https://fatepal.ai/de/learn/calendar/birth-time-zone-conversion). Die vier Säulen allein lösen die Mehrdeutigkeit der Uhrzeit nicht auf.

## Drei Rechenbeispiele zum Nachprüfen

- [BaZi-Rückwärtssuche für die vier Säulen, 1900–2099](https://prcrecluse.github.io/fatepal/de/pillar-index/#qingming) Bei 120° Ost und wahrer Sonnenzeit passt 甲辰 丁卯 戊戌 庚申 am 4. April 2024 für drei Minuten und am 20. März 2084 für zwei Stunden.
- [Uhrzeiten aus den vier Säulen ermitteln](https://prcrecluse.github.io/fatepal/de/reverse-bazi/) Am 15. Juni 1995 ergeben alle Minuten von 09:00 bis 10:59 Uhr dieselben vier Säulen. Das gilt für 120° Ost und die Ortszeit mit UTC+08:00. Auch 09:37 Uhr passt.
- [Einen Zi-Wei-Palast untersuchen](https://prcrecluse.github.io/fatepal/de/palaces/) Im Beispiel FPX-018 B enthält der Berufspalast keinen Hauptstern. Wen Chang mit Hua Ke steht trotzdem dort. Tian Ji und Tian Liang stehen im gegenüberliegenden Palast.
- [Zwei Häusersysteme vergleichen](https://prcrecluse.github.io/fatepal/de/houses/) Im Beispiel für Taipeh bleibt die ekliptikale Länge der Venus gleich. Im Ganzzeichensystem steht sie im dritten Haus, bei gleich großen Häusern ab dem Aszendenten im zweiten.

Am 26. Oktober 2025 gab es in Berlin zweimal 02:55 Uhr. Prüfe, bei welchem der beiden Zeitpunkte der Lebenspalast keinen Hauptstern enthält und warum die Venus im äqualen Häusersystem das Haus wechselt. Die Geburtsdaten sind frei erfunden.

[FatePal.ai · Developer examples](https://fatepal.ai/en/developers/examples)

## Weitere Orte

- [日本語 · 札幌](https://prcrecluse.github.io/fatepal/ja/guides/index.md)
- [한국어 · 부산](https://prcrecluse.github.io/fatepal/ko/guides/index.md)
- [Tiếng Việt · TP.HCM](https://prcrecluse.github.io/fatepal/vi/guides/index.md)
- [Bahasa Indonesia · Jakarta](https://prcrecluse.github.io/fatepal/id/guides/index.md)
- [Português (Brasil) · Cuiabá](https://prcrecluse.github.io/fatepal/pt-br/guides/index.md)
- [Español · Las Palmas](https://prcrecluse.github.io/fatepal/es/guides/index.md)
- [Français · Brest](https://prcrecluse.github.io/fatepal/fr/guides/index.md)
- [Italiano · Napoli](https://prcrecluse.github.io/fatepal/it/guides/index.md)
