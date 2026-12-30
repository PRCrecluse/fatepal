# Lokales MCP für BaZi und Zi Wei · FatePal

Mit Node.js lassen sich 18 Werkzeuge für BaZi, Zi Wei Dou Shu und westliche Astrologie ausführen. Rechnen Sie ein Beispiel nach und prüfen Sie die Felder, auf die sich die Deutung stützt.

[Werkzeugübersicht](https://prcrecluse.github.io/fatepal/de/local-tools/) · [ZIP herunterladen](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [JSON](https://prcrecluse.github.io/fatepal/local-tools/catalog.json) · [Eingabeschemata](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

## Was ändert sich von Minute zu Minute?

Das Beispiel nutzt die wahre Sonnenzeit am 4. April 2024 bei 120° Ost und UTC+08:00. Zehn mögliche Zeitpunkte ergeben drei Formulierungen zur Arbeit. Die letzte Frage bleibt gleich, die zugrunde liegenden Werte ändern sich jede Minute.

Welche Schritte fielen bei der letzten Übergabe auf?

- A · 15:00–15:02 · Knappe Ressourcen verteilen / Eine Entscheidung anhand eines verlässlichen Leitfadens prüfen
- B · 15:03–15:05 · Einen Entwurf zur Weiterverwendung erstellen / Eine Entscheidung anhand eines verlässlichen Leitfadens prüfen
- C · 15:06–15:09 · Einen Entwurf zur Weiterverwendung erstellen / Eine Aufgabe zu gleichen Teilen aufteilen

[Beispiel ansehen](https://prcrecluse.github.io/fatepal/de/local-tools/#local_birth_time_report)

## Datenschutz und Grenzen

Die Beispiele sind erfunden. Der Server läuft offline. Ihr Client kann Inhalte speichern oder weiterleiten. Wählen Sie einen vertrauenswürdigen Client, holen Sie die Zustimmung ein und lassen Sie Namen weg. Die Beispiele dienen der kulturellen Einordnung. Aus einem Horoskop lassen sich weder Geburtszeiten noch künftige Ereignisse ableiten.

## Gilt für beide Berliner Uhrzeiten dieselbe Stundensäule?

Berlin · 2025-10-26 · Europe/Berlin

Bei Ortszeit ergibt 02:55 Uhr in beiden Fällen 癸丑. Mit wahrer Sonnenzeit liegen 02:04:40 und 03:04:40 auf verschiedenen Seiten der 3-Uhr-Grenze. Nur die spätere Variante wechselt zu 甲寅.

| Zeit und Einstellung | BaZi-Zeit | Vier Säulen | Lebenspalast |
| --- | --- | --- | --- |
| UTC+02 · Ortszeit | 02:55:00 | 乙巳 丙戌 戊辰 癸丑 | 酉 |
| UTC+01 · Ortszeit | 02:55:00 | 乙巳 丙戌 戊辰 癸丑 | 酉 |
| UTC+02 · Sonnenzeit | 02:04:40 | 乙巳 丙戌 戊辰 癸丑 | 酉 |
| UTC+01 · Sonnenzeit | 03:04:40 | 乙巳 丙戌 戊辰 甲寅 | 申 |

Stadtbeispiel prüfen

```sh
node check.mjs --city berlin
```

[Rechenweg ansehen](https://prcrecluse.github.io/fatepal/de/guides/) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/cities/berlin.jsonl) · [Anfrage · JSON](https://prcrecluse.github.io/fatepal/local-tools/cities.json) · [Code und Beispieldaten](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/guides/cities.mjs)

## Einstieg

Öffnen Sie nach dem Entpacken ein Terminal im Ordner. Mit Node.js ab Version 20 können Sie ein Beispiel ausführen oder alle prüfen. Zusätzliche Pakete und API-Schlüssel sind überflüssig.

Ein Beispiel ausführen

```sh
node check.mjs local_birth_time_report
```

Alle 18 prüfen

```sh
node check.mjs
```

Pfade beginnen bei result.structuredContent. Die Anzahl entspricht der Länge eines Arrays. Der Befehl gibt das vollständige strukturierte Ergebnis aus. Die Sprache der Rohdaten hängt von der Anfrage und der Berechnung ab. Die 71 Prüfungen beziehen sich auf diese Beispiele.

## Werkzeuge auswählen

Die erste Option erlaubt lokale Eingaben und aktiviert sieben Grundfunktionen. Wählen Sie weitere Gruppen nach Bedarf. Geben Sie im stdio-Client die absoluten Pfade zu Node und fatepal.mjs an und übergeben Sie jede Option als eigenes Argument. Diese Seite erzeugt nur den Befehl.

```sh
node fatepal.mjs --allow-local-inputs
```

- Grundfunktionen (7) · `--allow-local-inputs`
- Persönlicher Vergleich (+1) · `--allow-personal-reports`
- Horoskopvergleich (+3) · `--allow-chart-studies`
- Zyklen und Zeit (+6) · `--allow-timing`
- Unbekannte Geburtszeit (+1) · `--allow-birth-time-report`

## Grundfunktionen

### 01 · Welcher Zeitpunkt ist in New York um 01:30 Uhr gemeint?

Am 7. November 2021 zeigte die Uhr zweimal 01:30 Uhr an, um 05:30 und 06:30 UTC. Behalten Sie beide Möglichkeiten, bis der Zeitversatz belegt ist.

[`local_resolve_time`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_resolve_time)

Ein Beispiel ausführen

```sh
node check.mjs local_resolve_time
```

Erwartete Felder · `result.structuredContent`

- `/status` → `"fold"`
- `/candidates/0/utc` → `"2021-11-07T05:30:00Z"`
- `/candidates/1/utc` → `"2021-11-07T06:30:00Z"`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs
```

[Quellzeile 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L5) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_resolve_time.jsonl)

### 02 · Kann ich ein Zi-Wei-Kapitel ohne Geburtsdaten nachschlagen?

Ja. Der Katalog enthält 13 Kapitel und 83 Regel-IDs. Das erste Kapitel trägt die ID life. Für die Auswahl brauchen Sie keine Geburtsdaten.

[`local_catalog`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_catalog)

Ein Beispiel ausführen

```sh
node check.mjs local_catalog
```

Erwartete Felder · `result.structuredContent`

- `/system` → `"ziwei"`
- Anzahl `/chapters` → `13`
- Anzahl `/rules` → `83`
- `/chapters/0/id` → `"life"`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs
```

[Quellzeile 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L4) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_catalog.jsonl)

### 03 · Was ergibt der frühere der beiden Zeitpunkte?

UTC−04:00 wählt den ersten Zeitpunkt. Die vier Säulen lauten 辛丑 戊戌 己未 乙丑. Der Lebenspalast liegt in 戌 und der Aszendent in der Jungfrau.

[`local_chart`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_chart)

Ein Beispiel ausführen

```sh
node check.mjs local_chart
```

Erwartete Felder · `result.structuredContent`

- `/zoneChecks/input/occurrence` → `1`
- `/summary/pillars` → `"辛丑 戊戌 己未 乙丑"`
- `/summary/lifeBranch` → `"戌"`
- `/summary/ascendantSign` → `"Virgo"`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs
```

[Quellzeile 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L7) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chart.jsonl)

### 04 · Warum nennt das erste Kapitel zwei Sterne?

Der Lebenspalast in 丑 enthält 太陽 und 太陰. Der Erdzweig und die Sternliste stehen in den zitierten Feldern. Die Regel-ID führt zur passenden Deutung.

[`local_chapter`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_chapter)

Ein Beispiel ausführen

```sh
node check.mjs local_chapter
```

Erwartete Felder · `result.structuredContent`

- `/chapter` → `1`
- `/fields/~1palaces~111~1branch` → `"丑"`
- `/fields/~1palaces~111~1stars` → `["太陽","太陰"]`
- `/rule` → `"zw.life.seat.太陽+太陰.change"`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs
```

[Quellzeile 8](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L8) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chapter.jsonl)

### 05 · Ergibt sich ein großes Trigon?

Es gibt keinen Treffer. Selbst der nächstliegende Kandidat verfehlt drei Bedingungen. In den fehlgeschlagenen Prüfungen sehen Sie, welche es sind.

[`local_rule`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_rule)

Ein Beispiel ausführen

```sh
node check.mjs local_rule
```

Erwartete Felder · `result.structuredContent`

- `/result/id` → `"grand-trine"`
- `/result/status` → `"miss"`
- Anzahl `/result/instances` → `0`
- Anzahl `/evidence/failedChecks` → `3`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs
```

[Quellzeile 9](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L9) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_rule.jsonl)

### 06 · Welche Erdzweige begründen die Frage zur Beziehung?

Der Tageszweig 丑 steht dem Stundenzweig 未 gegenüber. Der Pfad führt zu dieser Konstellation in einem einzelnen Horoskop. Er bewertet keine Partnerschaft.

[`local_relationship`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_relationship)

Ein Beispiel ausführen

```sh
node check.mjs local_relationship
```

Erwartete Felder · `result.structuredContent`

- `/rule/ruleId` → `"day-hour-clash"`
- `/selected/0/id` → `"CLASH:day:丑|hour:未"`
- `/selected/0/pointer` → `"/interactions/0/id"`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs
```

[Quellzeile 12](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L12) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_relationship.jsonl)

### 07 · Kann der Wortlaut trotz anderer Belege gleich bleiben?

Beim Wechsel von 09:37 auf 13:37 Uhr ändern sich Pfade und Werte im englischen BaZi-Kapitel über Beziehungen. Der Text bleibt gleich.

[`local_compare_chapter`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_compare_chapter)

Ein Beispiel ausführen

```sh
node check.mjs local_compare_chapter
```

Erwartete Felder · `result.structuredContent`

- `/id` → `"love"`
- `/readings/en/kind` → `"evidence-only"`
- `/readings/en/changed/reading` → `false`
- `/readings/en/changed/evidence` → `true`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs
```

[Quellzeile 14](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L14) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_chapter.jsonl)

## Persönlicher Vergleich

### 08 · Was bewirkt ein Tageswechsel um 23 Uhr statt um Mitternacht?

Für denselben Zeitpunkt um 23:36 Uhr bleiben im Bericht zur Arbeit fünf Beobachtungen gleich und fünf ändern sich. Der Tagesstamm wechselt von 壬 zu 癸.

[`local_personal_report`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_personal_report)

Ein Beispiel ausführen

```sh
node check.mjs local_personal_report
```

Erwartete Felder · `result.structuredContent`

- `/comparison/changedInputs` → `["midnight"]`
- Anzahl `/comparison/stable` → `5`
- Anzahl `/comparison/changed` → `5`
- `/comparison/changed/0` → `"日干 · 壬 → 癸"`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs --allow-personal-reports
```

[Quellzeile 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-personal-report.jsonl#L4) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_personal_report.jsonl)

## Horoskopvergleich

### 09 · Zu welchen Minuten passen alle vier Säulen?

Von 08:30 bis einschließlich 11:30 Uhr passen 120 von 181 Minuten. Bei Zählung ab 0 entsprechen die Positionen 30 bis 149 dem Zeitraum 09:00 bis einschließlich 10:59 Uhr.

[`local_reverse_pillars`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_reverse_pillars)

Ein Beispiel ausführen

```sh
node check.mjs local_reverse_pillars
```

Erwartete Felder · `result.structuredContent`

- `/coverage/checked` → `181`
- `/coverage/matchingMinutes` → `120`
- `/matches/0/fromMinute` → `30`
- `/matches/0/toMinute` → `149`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Quellzeile 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L4) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_reverse_pillars.jsonl)

### 10 · Fallen Lebens- und Körperpalast zusammen?

Beide haben den Index 4. Das Array beginnt bei 0. Der fünfte Eintrag zeigt den Zweig 午 und den Hauptstern 七殺.

[`local_ziwei_palaces`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_ziwei_palaces)

Ein Beispiel ausführen

```sh
node check.mjs local_ziwei_palaces
```

Erwartete Felder · `result.structuredContent`

- `/lifePalaceIndex` → `4`
- `/bodyPalaceIndex` → `4`
- `/palaces/4/branch` → `"午"`
- `/palaces/4/majorStars/0/name` → `"七殺"`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Quellzeile 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L7) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_palaces.jsonl)

### 11 · Verschiebt sich Venus beim Wechsel des Häusersystems?

Die ekliptikale Länge bleibt gleich. Bei Ganzzeichenhäusern steht Venus im dritten, bei äqualen Häusern im zweiten Haus. Entscheidend ist der Anfang des ersten Hauses.

[`local_compare_houses`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_compare_houses)

Ein Beispiel ausführen

```sh
node check.mjs local_compare_houses
```

Erwartete Felder · `result.structuredContent`

- `/trace/body` → `"Venus"`
- `/trace/wholeSign/house` → `3`
- `/trace/equal/house` → `2`
- `/trace/changed` → `true`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Quellzeile 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L10) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_houses.jsonl)

## Zyklen und Zeit

### 12 · Warum gibt es im Jahr 2002 drei Abschnitte?

Auf das Jahr 辛巳 folgt 壬午. Erst danach beginnt der erste Glückszyklus 癸未. Diese beiden Übergänge teilen das Jahr in drei Abschnitte.

[`local_luck_cycle`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_luck_cycle)

Ein Beispiel ausführen

```sh
node check.mjs local_luck_cycle
```

Erwartete Felder · `result.structuredContent`

- `/study/bazi/status` → `"CALCULATED"`
- `/study/bazi/first/ganZhi` → `"癸未"`
- `/study/bazi/first/version` → `"DAYUN_SECOND_V2"`
- Anzahl `/study/bazi/segments` → `3`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Quellzeile 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L4) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_luck_cycle.jsonl)

### 13 · Welche Monatsebene gilt am 8. August 2025?

Im traditionellen Zählalter von 31 Jahren hat die Monatsebene den Index 9 und das Paar 癸未. Lesen Sie dieses Paar getrennt vom Geburtspalast am selben Index.

[`local_ziwei_timing`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_ziwei_timing)

Ein Beispiel ausführen

```sh
node check.mjs local_ziwei_timing
```

Erwartete Felder · `result.structuredContent`

- `/study/ziwei/nominalAge` → `31`
- `/study/ziwei/layers/monthly/index` → `9`
- `/study/ziwei/layers/monthly/stem` → `"癸"`
- `/study/ziwei/layers/monthly/branch` → `"未"`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Quellzeile 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L5) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_timing.jsonl)

### 14 · Nähert sich die laufende Sonne dem Geburtsjupiter?

Ja. Sie befindet sich bereits im Orbis der Konjunktion. Die Phase applying zeigt, dass der Winkelabstand weiter abnimmt.

[`local_transit_aspects`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_transit_aspects)

Ein Beispiel ausführen

```sh
node check.mjs local_transit_aspects
```

Erwartete Felder · `result.structuredContent`

- `/study/western/rows/0/id` → `"Sun:conjunction:Jupiter"`
- `/study/western/rows/0/inOrb` → `true`
- `/study/western/rows/0/phase` → `"applying"`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Quellzeile 6](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L6) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_transit_aspects.jsonl)

### 15 · Was bleibt bei vier Stunden Unterschied gleich?

Um 09:37 und 13:37 Uhr unterscheiden sich die vier Säulen und der Zi-Wei-Monatsindex. Der erste Glückszyklus und der gewählte Aspekt stimmen überein.

[`local_timing_report`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_timing_report)

Ein Beispiel ausführen

```sh
node check.mjs local_timing_report
```

Erwartete Felder · `result.structuredContent`

- `/study/equal/pillars` → `false`
- `/study/equal/firstCycle` → `true`
- `/study/equal/monthlyIndex` → `false`
- `/study/equal/aspect` → `true`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Quellzeile 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L7) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_timing_report.jsonl)

### 16 · Braucht eine Wechselwirkung sowohl den Zyklus- als auch den Jahreszweig?

Bei sechs Positionen entstehen neun Wechselwirkungen. Genau eine, am Index 5, nutzt beide Zweige. Gleiche Zeichen zählen je nach Position getrennt.

[`local_branch_interactions`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_branch_interactions)

Ein Beispiel ausführen

```sh
node check.mjs local_branch_interactions
```

Erwartete Felder · `result.structuredContent`

- Anzahl `/study/branchStudy/supplied` → `6`
- Anzahl `/study/branchStudy/interactions` → `9`
- Anzahl `/study/branchStudy/indices/joint` → `1`
- `/study/branchStudy/indices/joint/0` → `5`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Quellzeile 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L10) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_branch_interactions.jsonl)

### 17 · Kann eine Sekunde den Beginn des Glückszyklus verändern?

In den 60 Sekunden ab 09:37 Uhr bleiben die vier Säulen gleich. Die Berechnung ergibt 60 verschiedene Startzeiten. Die Minute allein reicht zur Auswahl nicht aus.

[`local_bazi_seconds`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_bazi_seconds)

Ein Beispiel ausführen

```sh
node check.mjs local_bazi_seconds
```

Erwartete Felder · `result.structuredContent`

- `/study/precision/counts/seconds` → `60`
- `/study/precision/counts/calculated` → `60`
- `/study/precision/counts/distinctPillars` → `1`
- `/study/precision/counts/distinctOnsets` → `60`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Quellzeile 15](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L15) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_bazi_seconds.jsonl)

## Unbekannte Geburtszeit

### 18 · Wie stabil ist der Bericht von 15:00 bis 15:09 Uhr?

Der Impuls ändert sich um 15:03 und 15:06 Uhr. Die letzte Frage hat einen Wortlaut mit zehn verschiedenen Beleggruppen. Dauer und Häufigkeit verraten keine Geburtszeit.

[`local_birth_time_report`](https://prcrecluse.github.io/fatepal/de/local-tools/#local_birth_time_report)

Ein Beispiel ausführen

```sh
node check.mjs local_birth_time_report
```

Erwartete Felder · `result.structuredContent`

- `/coverage/calculated` → `10`
- `/prompts/1/id` → `"finding"`
- `/prompts/1/distinct` → `3`
- `/prompts/4/id` → `"check2"`
- `/prompts/4/distinct` → `1`
- `/prompts/4/bases` → `10`

Anfrage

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

Minimaler Startbefehl

```sh
node fatepal.mjs --allow-local-inputs --allow-birth-time-report
```

[Quellzeile 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-birth-time-report.jsonl#L4) · [Datei zur Wiedergabe · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_birth_time_report.jsonl)

## Zitierweise

Nennen Sie Werkzeug, Eingabezeile mit Version und verwendete Ausgabefelder. Ergänzen Sie bei Vergleichen die Zeitzone und die Regel für den Tageswechsel. Das ZIP trägt die Version 1.0.0. Der Server meldet die gemeinsame Anwendungsversion 1.5.0.

[Quellen und Lizenzen](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/NOTICE.md) · [Methode](https://github.com/PRCrecluse/fatepal/tree/local-guide-v1.0.0/web/local-tools) · [Werkzeugübersicht · JSON](https://prcrecluse.github.io/fatepal/local-tools/answers.json) · [Datei zur Wiedergabe · 18](https://prcrecluse.github.io/fatepal/local-tools/requests.jsonl) · [Entwicklerhandbuch](https://fatepal.ai/de/developers) · [Datensätze](https://prcrecluse.github.io/fatepal/de/datasets/) · [MCP 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) · [stdio](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) · [tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

## Sprache

[English](https://prcrecluse.github.io/fatepal/local-tools/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/local-tools/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/local-tools/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/local-tools/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/local-tools/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/local-tools/index.md) · [Português do Brasil](https://prcrecluse.github.io/fatepal/pt-br/local-tools/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/local-tools/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/local-tools/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/local-tools/index.md)
