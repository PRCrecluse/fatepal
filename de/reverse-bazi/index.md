# Welche Uhrzeiten passen zu den vier Säulen?

Durchsuchen Sie einen bekannten Zeitraum Minute für Minute. Prüfen Sie für jeden passenden Zeitraum die Jahres-, Monats-, Tages- und Stundensäule an beiden Enden.

[Zur Suche](https://prcrecluse.github.io/fatepal/de/reverse-bazi/) · [English](https://prcrecluse.github.io/fatepal/reverse-bazi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/reverse-bazi/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/reverse-bazi/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/reverse-bazi/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/reverse-bazi/index.md)

FatePal Pillar Index · [BaZi-Rückwärtssuche für die vier Säulen, 1900–2099 · 120° Ost · UTC+08:00 · Keine Sommerzeit](https://prcrecluse.github.io/fatepal/de/pillar-index/)

## Suchkriterien

Geben Sie die Zeichenpaare für Jahr, Monat, Tag und Stunde in dieser Reihenfolge ein. Der Längengrad liegt zwischen −180° und 180°. Westliche Längen sind negativ. Wählen Sie einen festen UTC-Versatz, etwa +02:00 einschließlich Sommerzeit, oder einen Zonennamen wie Europe/Berlin.

Anfang und Ende zählen mit. Wählen Sie höchstens 366 Tage zwischen 1901 und 2098. Für eine Einzelprüfung wählen Sie eine Minute innerhalb des Suchzeitraums.

Geben Sie den Zeitraum und die optionale Prüfminute in örtlicher Zivilzeit an. Für die vier Säulen gilt die gewählte Zeitbasis. Nach dieser Uhr beginnt der Tag um Mitternacht oder um 23 Uhr. Der Beginn eines neuen Sonnenabschnitts im chinesischen Kalender kann die Jahres- oder Monatssäule innerhalb einer Stunde ändern.

Die Treffer sind nach UTC geordnet. Ein neuer Abschnitt beginnt, wenn sich Zeitversatz, Reihenfolge des Auftretens oder Zahl der möglichen Zeitpunkte ändern. Für beide Endpunkte und jeden prüfbaren Zeitpunkt der gewählten Minute berechnet chart() die UTC-Zeit, die BaZi-Uhrzeit und die vier Säulen erneut. Die Funktion benötigt Angaben zu Geschlecht und Breitengrad. Dafür dienen feste Testwerte, die hier keinen Einfluss auf die vier Säulen haben.

Wird die Uhr zurückgestellt, kann dieselbe Minutenangabe zwei verschiedenen UTC-Zeitpunkten entsprechen. Als Ortszeit zählt die Minute nur einmal. Eine übersprungene Minute hat keinen zugehörigen Zeitpunkt.

## Warum passen in Berlin zu zehn Uhrzeiten elf Zeitpunkte?

Am 26. Oktober 2025 zeigt die Uhr in Berlin die Minuten von 02:50 bis 02:59 zweimal an. Wir suchen 乙巳 丙戌 戊辰 癸丑 für 13,405° Ost und die Zeitzone Europe/Berlin. Der Tag beginnt in beiden Rechnungen um Mitternacht.

| Zeitbasis | Passende Uhrzeiten | Zeitpunkte in UTC |
| --- | --- | --- |
| Bürgerliche Zeit | 10 | 20 |
| Sonnenzeit | 10 | 11 |

Nach der bürgerlichen Zeit passen alle 20 Zeitpunkte. Nach der wahren Sonnenzeit passen beim ersten Durchlauf alle zehn Minuten, beim zweiten nur 02:50 Uhr. Die beiden Anzeigen von 02:55 Uhr ergeben 02:04:40 und 03:04:40 Sonnenzeit. Damit wechselt die Stundensäule von 癸丑 zu 甲寅.

### Beide Varianten mit Bash nachrechnen

Führen Sie die folgenden Befehle mit Node.js ab Version 20 im Stammverzeichnis des FatePal-Projekts aus. Die Abhängigkeiten müssen in den festgelegten Versionen installiert sein.

```bash
node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "乙巳 丙戌 戊辰 癸丑",
  "from": "2025-10-26T02:50",
  "to": "2025-10-26T02:59",
  "timeZone": "Europe/Berlin",
  "longitude": 13.405,
  "solar": false,
  "midnight": true,
  "probe": "2025-10-26T02:55"
}
JSON

node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "乙巳 丙戌 戊辰 癸丑",
  "from": "2025-10-26T02:50",
  "to": "2025-10-26T02:59",
  "timeZone": "Europe/Berlin",
  "longitude": 13.405,
  "solar": true,
  "midnight": true,
  "probe": "2025-10-26T02:55"
}
JSON
```

## Rechenbeispiel

Am 15. Juni 1995 entsprechen 09:37 Uhr bürgerlicher Zeit bei 120° Ost und UTC+08:00 der wahren Sonnenzeit 09:36:44. Wir suchen 乙亥 壬午 丁丑 乙巳 mit Tagesbeginn um 23 Uhr.

```json
{
  "pillars": "乙亥 壬午 丁丑 乙巳",
  "from": "1995-06-15T08:30",
  "to": "1995-06-15T11:30",
  "longitude": 120,
  "solar": false,
  "midnight": false,
  "offset": 8,
  "probe": "1995-06-15T09:37"
}
```

### Erste und letzte Minute nachrechnen

| Ortszeit | UTC | BaZi-Uhrzeit | Vier Säulen |
| --- | --- | --- | --- |
| 1995-06-15 09:00 | 1995-06-15 01:00:00Z | 1995-06-15 09:00:00 | 乙亥 壬午 丁丑 乙巳 |
| 1995-06-15 10:59 | 1995-06-15 02:59:00Z | 1995-06-15 10:59:00 | 乙亥 壬午 丁丑 乙巳 |

## Was verändert das Ergebnis?

### 16 Sekunden verschieben die erste passende Minute

| Zeitbasis für BaZi | Passende Ortszeit | Berechnung für 09:37 |
| --- | --- | --- |
| Bürgerliche Zeit | 09:00–10:59 | 09:37:00 |
| Wahre Sonnenzeit | 09:01–11:00 | 09:36:44 |

Geprüft wird jeweils bei Sekunde null. Bei einer Suche zu jeder vollen Stunde des Jahres 1995 passen nach bürgerlicher Zeit 09:00 und 10:00 Uhr. Die minutengenaue Suche findet 120 Möglichkeiten. Die vier Säulen geben keinen Grund, die beispielhaft gewählten 09:37 Uhr zu bevorzugen.

### Warum gibt es 01:30 Uhr zweimal?

Am 3. November 2024 zeigte die Uhr in New York zweimal 01:30 Uhr an. Nach bürgerlicher Zeit ergeben beide Zeitpunkte 甲辰 甲戌 辛未 己丑. Bei einer Rechnung mit wahrer Sonnenzeit für 74,006° West ändert sich die Stundensäule beim ersten Mal.

| UTC-Versatz | UTC | Wahre Sonnenzeit | Stundensäule |
| --- | --- | --- | --- |
| UTC−04:00 | 05:30 | 00:50:27 | 戊子 |
| UTC−05:00 | 06:30 | 01:50:27 | 己丑 |

Von 00:30 bis 03:15 Uhr passen nach bürgerlicher Zeit 120 örtliche Minutenangaben zu 180 UTC-Zeitpunkten. Nach wahrer Sonnenzeit sind es 100 Minutenangaben und 120 Zeitpunkte. Am 10. März desselben Jahres wurde 02:30 Uhr übersprungen. Mit festem UTC-Versatz bleiben beide Zeitumstellungen unberücksichtigt.

## Zeitzonendaten und Genauigkeit

Der Browser verwendet seine eigenen historischen Zeitzonendaten. Die Seite kann deren Versionsnummer nicht auslesen. Die Ergebnisse können je nach Gerät abweichen. Mit requiredTzdb können Sie in der Kommandozeile dieselbe Version für eine erneute Berechnung verlangen. Die Suche prüft die Zeitversätze in den 36 Stunden vor und nach jeder Minute in Abständen von 30 Minuten. Sehr kurz geltende Versätze können dabei unentdeckt bleiben.

Der UTC-Versatz muss zwischen −12 und +14 Stunden liegen und einer ganzen Zahl von Minuten entsprechen. Historische Versätze mit Sekunden bleiben ungerundet und werden für BaZi ausgelassen. Die Anwendung nutzt Ihre Angaben zu Längengrad und Zeitzone, ohne einen Ort abzufragen. Ein Treffer bei Sekunde null gilt nicht zwingend für den Rest der Minute.

## Offline-Nutzung und Datenschutz

Speichern Sie die ursprüngliche HTML-Datei vor der Eingabe, um sie offline zu nutzen. Der Browser rechnet im Hintergrund. Wenn Sie Ihren Bildschirm teilen, leeren Sie anschließend die Felder. Sprachwahl, Markdown und Quellcode verlinken auf andere Seiten, ohne Ihre Eingaben zu übertragen.

Alle Beispiele sind erfunden. Eine kalendarische Übereinstimmung bestimmt weder die genaue Geburtsminute noch die Identität einer Person. Der Vergleich dient dem Studium von Kalendern und kulturellen Traditionen.

## Jahresbeispiel nachrechnen

Führen Sie die folgenden Befehle mit Node.js ab Version 20 im Stammverzeichnis des FatePal-Projekts aus. Die Abhängigkeiten müssen in den festgelegten Versionen installiert sein.

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
node experiments/pillar-reverse/verify.mjs
```

## Quellen und freie Software

Die Mitwirkenden von FatePal haben die stündliche Suche aus dem OpenFate-Beispiel auf einzelne Minuten erweitert und eine erneute Berechnung beider Endpunkte ergänzt. Der Code steht unter der MIT-Lizenz. Beispiele, Erläuterungen und bearbeitete Felder der Berechnung stehen unter CC BY 4.0.

FatePal Chart Lab 1.5.0 · OpenFate Engineering / OpenFate · BaZi Engine 2.2.0 · True Solar Time 4.0.2 · 6tail / lunar-javascript 1.7.7

- [Quellcode · reversePillars](https://github.com/PRCrecluse/fatepal/tree/main/experiments/pillar-reverse)
- [Protokoll der Beispielrechnungen](https://github.com/PRCrecluse/fatepal/blob/main/experiments/pillar-reverse/observations.json)
- [Ursprüngliches Beispiel für Berlin (Deutsch)](https://github.com/PRCrecluse/fatepal/blob/main/README.de.md)
- [OpenFate MCP 0.8.0](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L138-L184)
- [FatePal · NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [Geburtszeitraum vergleichen (Englisch)](https://prcrecluse.github.io/fatepal/birth-time/)
