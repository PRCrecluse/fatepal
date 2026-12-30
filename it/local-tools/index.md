# MCP locale per BaZi e Zi Wei · FatePal

Usa 18 strumenti di BaZi, Zi Wei Dou Shu e astrologia occidentale con Node.js. Ripeti un esempio e verifica nei risultati i campi su cui si basa ogni interpretazione.

[Guida agli strumenti](https://prcrecluse.github.io/fatepal/it/local-tools/) · [Scarica lo ZIP](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [JSON](https://prcrecluse.github.io/fatepal/local-tools/catalog.json) · [Schemi di ingresso](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

## Che cosa cambia di minuto in minuto?

L’esempio usa il tempo solare vero del 4 aprile 2024 a 120° E, UTC+08:00. Dieci orari possibili danno tre versioni di uno spunto sul lavoro. L’ultima domanda resta uguale, ma i dati su cui si basa cambiano ogni minuto.

Quali passaggi si sono notati durante l’ultima consegna?

- A · 15:00–15:02 · Distribuire risorse limitate / Verificare una decisione con una guida affidabile
- B · 15:03–15:05 · Preparare una bozza riutilizzabile / Verificare una decisione con una guida affidabile
- C · 15:06–15:09 · Preparare una bozza riutilizzabile / Dividere un compito a metà con un collega

[Vedi esempio](https://prcrecluse.github.io/fatepal/it/local-tools/#local_birth_time_report)

## Privacy e limiti

Gli esempi sono inventati. Il server funziona offline, ma il client può conservare o inoltrare i dati. Scegli un client affidabile, chiedi il consenso e ometti i nomi. I temi servono a esplorare una tradizione culturale. Non permettono di stabilire l’ora di nascita né di prevedere eventi.

## A Napoli posso usare le 00:00 se l’ora è sconosciuta?

Napoli · 2024-03-02 · Europe/Rome

Se manca l’ora, la regola ha il codice hour-unknown. Le 00:00 producono invece il pilastro orario 丙子. Con le 23:50 il pilastro del giorno cambia da 乙丑 a 丙寅 se il giorno inizia alle 23. Sono ipotesi distinte.

| Ora e impostazione | Ora del BaZi | Quattro pilastri | Palazzo della Vita |
| --- | --- | --- | --- |
| Ora ignota | unknown-hour | hour-unknown | — |
| 00:00 · 0 h | 00:00:00 | 甲辰 丙寅 乙丑 丙子 | 寅 |
| 23:50 · 0 h | 23:50:00 | 甲辰 丙寅 乙丑 戊子 | 寅 |
| 23:50 · 23 h | 23:50:00 | 甲辰 丙寅 丙寅 戊子 | 寅 |

Prova il caso locale

```sh
node check.mjs --city naples
```

[Vedi il calcolo completo](https://prcrecluse.github.io/fatepal/it/guides/) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/cities/naples.jsonl) · [Richiesta · JSON](https://prcrecluse.github.io/fatepal/local-tools/cities.json) · [Codice e dati di esempio](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/guides/cities.mjs)

## Per iniziare

Estrai lo ZIP e apri il terminale nella cartella ottenuta. Con Node.js 20 o successivo puoi eseguire un esempio o verificarli tutti. Non occorrono pacchetti aggiuntivi né chiavi API.

Esegui un esempio

```sh
node check.mjs local_birth_time_report
```

Verifica i 18 esempi

```sh
node check.mjs
```

I percorsi iniziano da result.structuredContent. Il conteggio indica la lunghezza di un array. Il comando restituisce il risultato strutturato completo. I campi originali mantengono la lingua della richiesta o del motore. Le 71 verifiche riguardano questi esempi.

## Scegli gli strumenti

La prima opzione autorizza l’inserimento locale e attiva sette strumenti di base. Aggiungi i gruppi che ti servono. Nel client stdio indica i percorsi assoluti di Node e fatepal.mjs e passa ogni opzione come argomento distinto. Questa pagina si limita a creare il comando.

```sh
node fatepal.mjs --allow-local-inputs
```

- Strumenti di base (7) · `--allow-local-inputs`
- Confronto personale (+1) · `--allow-personal-reports`
- Studio dei temi (+3) · `--allow-chart-studies`
- Cicli e orari (+6) · `--allow-timing`
- Ora di nascita incerta (+1) · `--allow-birth-time-report`

## Strumenti di base

### 01 · A quale istante corrisponde l’01:30 a New York?

Il 7 novembre 2021 l’orologio ha segnato l’01:30 due volte, alle 05:30 e alle 06:30 UTC. Conserva entrambe le possibilità finché non conosci lo scarto rispetto a UTC.

[`local_resolve_time`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_resolve_time)

Esegui un esempio

```sh
node check.mjs local_resolve_time
```

Campi attesi · `result.structuredContent`

- `/status` → `"fold"`
- `/candidates/0/utc` → `"2021-11-07T05:30:00Z"`
- `/candidates/1/utc` → `"2021-11-07T06:30:00Z"`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Riga di origine 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L5) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_resolve_time.jsonl)

### 02 · Posso cercare un capitolo di Zi Wei senza dati di nascita?

Sì. Il catalogo contiene 13 capitoli e 83 identificativi di regole. Il primo capitolo ha l’ID life. Puoi sceglierlo prima di inserire i dati.

[`local_catalog`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_catalog)

Esegui un esempio

```sh
node check.mjs local_catalog
```

Campi attesi · `result.structuredContent`

- `/system` → `"ziwei"`
- Conteggio `/chapters` → `13`
- Conteggio `/rules` → `83`
- `/chapters/0/id` → `"life"`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Riga di origine 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L4) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_catalog.jsonl)

### 03 · Che cosa mostra il primo dei due istanti?

Con UTC−04:00 scegli la prima occorrenza. I quattro pilastri sono 辛丑 戊戌 己未 乙丑, il Palazzo della Vita è in 戌 e l’ascendente è in Vergine.

[`local_chart`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_chart)

Esegui un esempio

```sh
node check.mjs local_chart
```

Campi attesi · `result.structuredContent`

- `/zoneChecks/input/occurrence` → `1`
- `/summary/pillars` → `"辛丑 戊戌 己未 乙丑"`
- `/summary/lifeBranch` → `"戌"`
- `/summary/ascendantSign` → `"Virgo"`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Riga di origine 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L7) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chart.jsonl)

### 04 · Perché il primo capitolo cita due stelle?

Il Palazzo della Vita in 丑 contiene 太陽 e 太陰. I campi citati riportano il ramo e le due stelle. L’ID della regola permette di risalire alla lettura.

[`local_chapter`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_chapter)

Esegui un esempio

```sh
node check.mjs local_chapter
```

Campi attesi · `result.structuredContent`

- `/chapter` → `1`
- `/fields/~1palaces~111~1branch` → `"丑"`
- `/fields/~1palaces~111~1stars` → `["太陽","太陰"]`
- `/rule` → `"zw.life.seat.太陽+太陰.change"`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Riga di origine 8](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L8) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chapter.jsonl)

### 05 · Il tema forma un grande trigono?

Nessuna combinazione soddisfa i requisiti. Anche quella più vicina non supera tre controlli. Puoi esaminare ogni condizione rimasta insoddisfatta.

[`local_rule`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_rule)

Esegui un esempio

```sh
node check.mjs local_rule
```

Campi attesi · `result.structuredContent`

- `/result/id` → `"grand-trine"`
- `/result/status` → `"miss"`
- Conteggio `/result/instances` → `0`
- Conteggio `/evidence/failedChecks` → `3`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Riga di origine 9](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L9) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_rule.jsonl)

### 06 · Quali rami motivano la domanda sulle relazioni?

Il ramo del giorno 丑 è in conflitto con quello dell’ora 未. Il percorso rimanda a un’interazione in un singolo tema. Non misura la compatibilità di una coppia.

[`local_relationship`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_relationship)

Esegui un esempio

```sh
node check.mjs local_relationship
```

Campi attesi · `result.structuredContent`

- `/rule/ruleId` → `"day-hour-clash"`
- `/selected/0/id` → `"CLASH:day:丑|hour:未"`
- `/selected/0/pointer` → `"/interactions/0/id"`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Riga di origine 12](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L12) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_relationship.jsonl)

### 07 · Il testo può restare uguale se cambiano le fonti?

Passando dalle 09:37 alle 13:37 cambiano i percorsi e i valori citati nel capitolo inglese del BaZi sulle relazioni. Il testo rimane identico.

[`local_compare_chapter`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_compare_chapter)

Esegui un esempio

```sh
node check.mjs local_compare_chapter
```

Campi attesi · `result.structuredContent`

- `/id` → `"love"`
- `/readings/en/kind` → `"evidence-only"`
- `/readings/en/changed/reading` → `false`
- `/readings/en/changed/evidence` → `true`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Riga di origine 14](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L14) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_chapter.jsonl)

## Confronto personale

### 08 · Che cosa cambia se il giorno inizia alle 23 anziché a mezzanotte?

Per lo stesso istante, le 23:36, cinque osservazioni sul lavoro restano uguali e cinque cambiano. Il tronco del giorno passa da 壬 a 癸.

[`local_personal_report`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_personal_report)

Esegui un esempio

```sh
node check.mjs local_personal_report
```

Campi attesi · `result.structuredContent`

- `/comparison/changedInputs` → `["midnight"]`
- Conteggio `/comparison/stable` → `5`
- Conteggio `/comparison/changed` → `5`
- `/comparison/changed/0` → `"日干 · 壬 → 癸"`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs --allow-personal-reports
```

[Riga di origine 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-personal-report.jsonl#L4) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_personal_report.jsonl)

## Studio dei temi

### 09 · Quali minuti corrispondono ai quattro pilastri?

Tra le 08:30 e le 11:30, estremi inclusi, corrispondono 120 minuti su 181. Partendo da 0, le posizioni da 30 a 149 vanno dalle 09:00 alle 10:59 comprese.

[`local_reverse_pillars`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_reverse_pillars)

Esegui un esempio

```sh
node check.mjs local_reverse_pillars
```

Campi attesi · `result.structuredContent`

- `/coverage/checked` → `181`
- `/coverage/matchingMinutes` → `120`
- `/matches/0/fromMinute` → `30`
- `/matches/0/toMinute` → `149`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Riga di origine 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L4) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_reverse_pillars.jsonl)

### 10 · I palazzi della Vita e del Corpo coincidono?

Entrambi hanno indice 4. L’array inizia da 0, quindi la quinta voce mostra il ramo 午 e la stella principale 七殺.

[`local_ziwei_palaces`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_ziwei_palaces)

Esegui un esempio

```sh
node check.mjs local_ziwei_palaces
```

Campi attesi · `result.structuredContent`

- `/lifePalaceIndex` → `4`
- `/bodyPalaceIndex` → `4`
- `/palaces/4/branch` → `"午"`
- `/palaces/4/majorStars/0/name` → `"七殺"`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Riga di origine 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L7) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_palaces.jsonl)

### 11 · Venere si sposta se cambio il sistema di case?

La longitudine resta fissa. Con le case a segno intero Venere è in terza casa, con le case uguali è in seconda perché cambia la cuspide iniziale.

[`local_compare_houses`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_compare_houses)

Esegui un esempio

```sh
node check.mjs local_compare_houses
```

Campi attesi · `result.structuredContent`

- `/trace/body` → `"Venus"`
- `/trace/wholeSign/house` → `3`
- `/trace/equal/house` → `2`
- `/trace/changed` → `true`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Riga di origine 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L10) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_houses.jsonl)

## Cicli e orari

### 12 · Perché il calcolo del 2002 distingue tre periodi?

L’anno passa da 辛巳 a 壬午 prima che cominci il primo ciclo della fortuna, 癸未. Questi due passaggi dividono l’anno in tre intervalli.

[`local_luck_cycle`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_luck_cycle)

Esegui un esempio

```sh
node check.mjs local_luck_cycle
```

Campi attesi · `result.structuredContent`

- `/study/bazi/status` → `"CALCULATED"`
- `/study/bazi/first/ganZhi` → `"癸未"`
- `/study/bazi/first/version` → `"DAYUN_SECOND_V2"`
- Conteggio `/study/bazi/segments` → `3`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Riga di origine 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L4) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_luck_cycle.jsonl)

### 13 · Quale livello mensile vale per l’8 agosto 2025?

All’età tradizionale di 31 anni il livello mensile ha indice 9 e coppia 癸未. Leggi la coppia separatamente dal palazzo natale con lo stesso indice.

[`local_ziwei_timing`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_ziwei_timing)

Esegui un esempio

```sh
node check.mjs local_ziwei_timing
```

Campi attesi · `result.structuredContent`

- `/study/ziwei/nominalAge` → `31`
- `/study/ziwei/layers/monthly/index` → `9`
- `/study/ziwei/layers/monthly/stem` → `"癸"`
- `/study/ziwei/layers/monthly/branch` → `"未"`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Riga di origine 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L5) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_timing.jsonl)

### 14 · Il Sole in transito si avvicina a Giove natale?

Sì. È già entro il margine di tolleranza della congiunzione. La fase applying indica che la distanza angolare sta ancora diminuendo.

[`local_transit_aspects`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_transit_aspects)

Esegui un esempio

```sh
node check.mjs local_transit_aspects
```

Campi attesi · `result.structuredContent`

- `/study/western/rows/0/id` → `"Sun:conjunction:Jupiter"`
- `/study/western/rows/0/inOrb` → `true`
- `/study/western/rows/0/phase` → `"applying"`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Riga di origine 6](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L6) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_transit_aspects.jsonl)

### 15 · Che cosa resta uguale spostando la nascita di quattro ore?

Alle 09:37 e alle 13:37 i pilastri e l’indice mensile di Zi Wei sono diversi. Il primo ciclo della fortuna e l’aspetto scelto coincidono.

[`local_timing_report`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_timing_report)

Esegui un esempio

```sh
node check.mjs local_timing_report
```

Campi attesi · `result.structuredContent`

- `/study/equal/pillars` → `false`
- `/study/equal/firstCycle` → `true`
- `/study/equal/monthlyIndex` → `false`
- `/study/equal/aspect` → `true`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Riga di origine 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L7) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_timing_report.jsonl)

### 16 · Esiste un’interazione che richiede sia il ramo del ciclo sia quello dell’anno?

Delle nove interazioni in sei posizioni, una usa entrambi i rami, all’indice 5. Conta le posizioni separatamente anche quando i caratteri si ripetono.

[`local_branch_interactions`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_branch_interactions)

Esegui un esempio

```sh
node check.mjs local_branch_interactions
```

Campi attesi · `result.structuredContent`

- Conteggio `/study/branchStudy/supplied` → `6`
- Conteggio `/study/branchStudy/interactions` → `9`
- Conteggio `/study/branchStudy/indices/joint` → `1`
- `/study/branchStudy/indices/joint/0` → `5`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Riga di origine 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L10) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_branch_interactions.jsonl)

### 17 · I secondi possono cambiare l’inizio del ciclo?

Nei 60 secondi delle 09:37 i quattro pilastri restano gli stessi, ma il calcolo restituisce 60 inizi diversi. Il solo minuto non permette di sceglierne uno.

[`local_bazi_seconds`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_bazi_seconds)

Esegui un esempio

```sh
node check.mjs local_bazi_seconds
```

Campi attesi · `result.structuredContent`

- `/study/precision/counts/seconds` → `60`
- `/study/precision/counts/calculated` → `60`
- `/study/precision/counts/distinctPillars` → `1`
- `/study/precision/counts/distinctOnsets` → `60`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Riga di origine 15](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L15) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_bazi_seconds.jsonl)

## Ora di nascita incerta

### 18 · Che cosa resta invariato nel rapporto dalle 15:00 alle 15:09?

Lo spunto cambia alle 15:03 e alle 15:06. L’ultima domanda ha una sola formulazione con dieci basi diverse. Durata e frequenza non rivelano l’ora di nascita.

[`local_birth_time_report`](https://prcrecluse.github.io/fatepal/it/local-tools/#local_birth_time_report)

Esegui un esempio

```sh
node check.mjs local_birth_time_report
```

Campi attesi · `result.structuredContent`

- `/coverage/calculated` → `10`
- `/prompts/1/id` → `"finding"`
- `/prompts/1/distinct` → `3`
- `/prompts/4/id` → `"check2"`
- `/prompts/4/distinct` → `1`
- `/prompts/4/bases` → `10`

Richiesta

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

Comando minimo

```sh
node fatepal.mjs --allow-local-inputs --allow-birth-time-report
```

[Riga di origine 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-birth-time-report.jsonl#L4) · [File da riprodurre · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_birth_time_report.jsonl)

## Come citare

Cita lo strumento, la riga di ingresso della versione usata e i campi consultati. Per i confronti annota anche il fuso orario e la regola di cambio del giorno. Lo ZIP ha versione 1.0.0. Il server indica la versione 1.5.0 dell’applicazione comune.

[Fonti e licenze](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/NOTICE.md) · [Metodo](https://github.com/PRCrecluse/fatepal/tree/local-guide-v1.0.0/web/local-tools) · [Guida agli strumenti · JSON](https://prcrecluse.github.io/fatepal/local-tools/answers.json) · [File da riprodurre · 18](https://prcrecluse.github.io/fatepal/local-tools/requests.jsonl) · [Guida allo sviluppo](https://fatepal.ai/it/developers) · [Set di dati](https://prcrecluse.github.io/fatepal/it/datasets/) · [MCP 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) · [stdio](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) · [tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

## Lingua

[English](https://prcrecluse.github.io/fatepal/local-tools/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/local-tools/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/local-tools/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/local-tools/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/local-tools/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/local-tools/index.md) · [Português do Brasil](https://prcrecluse.github.io/fatepal/pt-br/local-tools/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/local-tools/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/local-tools/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/local-tools/index.md)
