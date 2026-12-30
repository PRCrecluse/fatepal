# MCP local pour le BaZi et le Zi Wei · FatePal

Utilisez 18 outils de BaZi, de Zi Wei Dou Shu et d’astrologie occidentale avec Node.js. Rejouez un exemple et retrouvez dans les résultats les champs qui fondent chaque interprétation.

[Guide des outils](https://prcrecluse.github.io/fatepal/fr/local-tools/) · [Télécharger le ZIP](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [JSON](https://prcrecluse.github.io/fatepal/local-tools/catalog.json) · [Schémas d’entrée](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

## Que se passe-t-il d’une minute à l’autre ?

L’exemple suit le temps solaire vrai le 4 avril 2024 à 120° Est, UTC+08:00. Dix horaires possibles donnent trois formulations pour réfléchir à son travail. La dernière question reste identique, mais ses fondements changent chaque minute.

Lors de la dernière passation, quelles étapes ont été remarquées ?

- A · 15:00–15:02 · Répartir des ressources limitées / Vérifier une décision à l’aide d’un guide fiable
- B · 15:03–15:05 · Préparer une ébauche réutilisable / Vérifier une décision à l’aide d’un guide fiable
- C · 15:06–15:09 · Préparer une ébauche réutilisable / Partager une tâche à parts égales avec un collègue

[Voir l’exemple](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_birth_time_report)

## Confidentialité et limites

Les exemples sont fictifs. Le serveur fonctionne hors ligne. Le client peut conserver ou transmettre les données. Choisissez un client de confiance, demandez l’accord de la personne et omettez son nom. Ces thèmes ont un intérêt culturel. Ils ne permettent ni de retrouver une heure de naissance ni de prédire un événement.

## À Brest, quel jour retenir pour 2 h 05 le 1er juillet ?

Brest · 2024-07-01 · Europe/Paris

Le temps solaire vrai indique 23:43:08 le 30 juin. Avec un changement de jour à minuit, le pilier du jour devient 乙丑. Avec un changement à 23 h, il reste 丙寅. Dans les deux cas, le pilier de l’heure est 戊子.

| Heure et réglage | Horloge du BaZi | Quatre piliers | Palais de la vie |
| --- | --- | --- | --- |
| Civile · 0 h | 02:05:00 | 甲辰 庚午 丙寅 己丑 | 巳 |
| Solaire · 0 h | 2024-06-30 23:43:08 | 甲辰 庚午 乙丑 戊子 | 午 |
| Solaire · 23 h | 2024-06-30 23:43:08 | 甲辰 庚午 丙寅 戊子 | 午 |

Rejouer ce cas local

```sh
node check.mjs --city brest
```

[Voir le calcul complet](https://prcrecluse.github.io/fatepal/fr/guides/) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/cities/brest.jsonl) · [Requête · JSON](https://prcrecluse.github.io/fatepal/local-tools/cities.json) · [Code et exemples](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/guides/cities.mjs)

## Prise en main

Décompressez le ZIP et ouvrez un terminal dans le dossier obtenu. Avec Node.js 20 ou une version ultérieure, lancez un exemple ou vérifiez l’ensemble. Aucun paquet supplémentaire ni aucune clé d’API ne sont nécessaires.

Lancer un exemple

```sh
node check.mjs local_birth_time_report
```

Vérifier les 18 exemples

```sh
node check.mjs
```

Les chemins partent de result.structuredContent. Le nombre indique la longueur d’un tableau. La commande affiche le résultat structuré complet. Les champs d’origine gardent la langue de la requête ou du moteur. Les 71 vérifications portent sur ces exemples.

## Choisir les outils

La première option autorise la saisie locale et active sept outils de base. Ajoutez les groupes utiles. Dans un client stdio, indiquez les chemins absolus de Node et de fatepal.mjs et passez chaque option séparément. Cette page se limite à préparer la commande.

```sh
node fatepal.mjs --allow-local-inputs
```

- Outils de base (7) · `--allow-local-inputs`
- Comparaison personnelle (+1) · `--allow-personal-reports`
- Étude des thèmes (+3) · `--allow-chart-studies`
- Cycles et horaires (+6) · `--allow-timing`
- Heure de naissance incertaine (+1) · `--allow-birth-time-report`

## Outils de base

### 01 · À quel instant correspond 1 h 30 à New York ?

Le 7 novembre 2021, l’horloge a indiqué 1 h 30 deux fois, à 05:30 et à 06:30 UTC. Gardez les deux possibilités jusqu’à confirmation du décalage horaire.

[`local_resolve_time`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_resolve_time)

Lancer un exemple

```sh
node check.mjs local_resolve_time
```

Champs attendus · `result.structuredContent`

- `/status` → `"fold"`
- `/candidates/0/utc` → `"2021-11-07T05:30:00Z"`
- `/candidates/1/utc` → `"2021-11-07T06:30:00Z"`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs
```

[Ligne source 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L5) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_resolve_time.jsonl)

### 02 · Peut-on consulter un chapitre de Zi Wei sans données de naissance ?

Oui. Le catalogue comprend 13 chapitres et 83 identifiants de règles. Le premier chapitre a pour identifiant life. Vous pouvez choisir le chapitre avant toute saisie.

[`local_catalog`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_catalog)

Lancer un exemple

```sh
node check.mjs local_catalog
```

Champs attendus · `result.structuredContent`

- `/system` → `"ziwei"`
- Nombre `/chapters` → `13`
- Nombre `/rules` → `83`
- `/chapters/0/id` → `"life"`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs
```

[Ligne source 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L4) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_catalog.jsonl)

### 03 · Que donne la première occurrence de 1 h 30 ?

Avec UTC−04:00, les quatre piliers sont 辛丑 戊戌 己未 乙丑, le palais de la vie se trouve en 戌 et l’ascendant est en Vierge.

[`local_chart`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_chart)

Lancer un exemple

```sh
node check.mjs local_chart
```

Champs attendus · `result.structuredContent`

- `/zoneChecks/input/occurrence` → `1`
- `/summary/pillars` → `"辛丑 戊戌 己未 乙丑"`
- `/summary/lifeBranch` → `"戌"`
- `/summary/ascendantSign` → `"Virgo"`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs
```

[Ligne source 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L7) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chart.jsonl)

### 04 · Pourquoi le premier chapitre mentionne-t-il deux étoiles ?

Le palais de la vie en 丑 contient 太陽 et 太陰. Les champs cités donnent la branche et les deux étoiles. L’identifiant de la règle permet de retracer la lecture.

[`local_chapter`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_chapter)

Lancer un exemple

```sh
node check.mjs local_chapter
```

Champs attendus · `result.structuredContent`

- `/chapter` → `1`
- `/fields/~1palaces~111~1branch` → `"丑"`
- `/fields/~1palaces~111~1stars` → `["太陽","太陰"]`
- `/rule` → `"zw.life.seat.太陽+太陰.change"`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs
```

[Ligne source 8](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L8) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chapter.jsonl)

### 05 · Ce thème forme-t-il un grand trigone ?

Aucune combinaison ne convient. Même la plus proche échoue à trois contrôles. Vous pouvez examiner les conditions manquantes une par une.

[`local_rule`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_rule)

Lancer un exemple

```sh
node check.mjs local_rule
```

Champs attendus · `result.structuredContent`

- `/result/id` → `"grand-trine"`
- `/result/status` → `"miss"`
- Nombre `/result/instances` → `0`
- Nombre `/evidence/failedChecks` → `3`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs
```

[Ligne source 9](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L9) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_rule.jsonl)

### 06 · Quelles branches motivent la question sur les relations ?

La branche du jour 丑 est en conflit avec celle de l’heure 未. Le chemin renvoie à cette interaction dans un seul thème. Il ne mesure pas la compatibilité d’un couple.

[`local_relationship`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_relationship)

Lancer un exemple

```sh
node check.mjs local_relationship
```

Champs attendus · `result.structuredContent`

- `/rule/ruleId` → `"day-hour-clash"`
- `/selected/0/id` → `"CLASH:day:丑|hour:未"`
- `/selected/0/pointer` → `"/interactions/0/id"`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs
```

[Ligne source 12](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L12) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_relationship.jsonl)

### 07 · Le texte peut-il rester identique si ses sources changent ?

En passant de 09:37 à 13:37, les chemins et les valeurs cités dans le chapitre anglais du BaZi sur les relations changent. La formulation reste la même.

[`local_compare_chapter`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_compare_chapter)

Lancer un exemple

```sh
node check.mjs local_compare_chapter
```

Champs attendus · `result.structuredContent`

- `/id` → `"love"`
- `/readings/en/kind` → `"evidence-only"`
- `/readings/en/changed/reading` → `false`
- `/readings/en/changed/evidence` → `true`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs
```

[Ligne source 14](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L14) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_chapter.jsonl)

## Comparaison personnelle

### 08 · Que change un début de journée à 23 h au lieu de minuit ?

Au même instant, à 23:36, cinq observations du rapport sur le travail restent stables et cinq autres changent. Le tronc du jour passe de 壬 à 癸.

[`local_personal_report`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_personal_report)

Lancer un exemple

```sh
node check.mjs local_personal_report
```

Champs attendus · `result.structuredContent`

- `/comparison/changedInputs` → `["midnight"]`
- Nombre `/comparison/stable` → `5`
- Nombre `/comparison/changed` → `5`
- `/comparison/changed/0` → `"日干 · 壬 → 癸"`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs --allow-personal-reports
```

[Ligne source 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-personal-report.jsonl#L4) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_personal_report.jsonl)

## Étude des thèmes

### 09 · Quelles minutes correspondent aux quatre piliers ?

De 08:30 à 11:30, bornes incluses, 120 des 181 minutes correspondent. En comptant à partir de 0, les positions 30 à 149 vont de 09:00 à 10:59 inclus.

[`local_reverse_pillars`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_reverse_pillars)

Lancer un exemple

```sh
node check.mjs local_reverse_pillars
```

Champs attendus · `result.structuredContent`

- `/coverage/checked` → `181`
- `/coverage/matchingMinutes` → `120`
- `/matches/0/fromMinute` → `30`
- `/matches/0/toMinute` → `149`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Ligne source 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L4) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_reverse_pillars.jsonl)

### 10 · Les palais de la vie et du corps coïncident-ils ?

Tous deux ont l’indice 4. Le tableau commence à 0. La cinquième entrée indique la branche 午 et l’étoile principale 七殺.

[`local_ziwei_palaces`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_ziwei_palaces)

Lancer un exemple

```sh
node check.mjs local_ziwei_palaces
```

Champs attendus · `result.structuredContent`

- `/lifePalaceIndex` → `4`
- `/bodyPalaceIndex` → `4`
- `/palaces/4/branch` → `"午"`
- `/palaces/4/majorStars/0/name` → `"七殺"`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Ligne source 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L7) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_palaces.jsonl)

### 11 · Vénus se déplace-t-elle quand on change de domification ?

Sa longitude reste fixe. Vénus est en maison 3 en signes entiers et en maison 2 en maisons égales, car le point de départ de la première maison change.

[`local_compare_houses`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_compare_houses)

Lancer un exemple

```sh
node check.mjs local_compare_houses
```

Champs attendus · `result.structuredContent`

- `/trace/body` → `"Venus"`
- `/trace/wholeSign/house` → `3`
- `/trace/equal/house` → `2`
- `/trace/changed` → `true`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Ligne source 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L10) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_houses.jsonl)

## Cycles et horaires

### 12 · Pourquoi le calcul distingue-t-il trois périodes en 2002 ?

L’année passe de 辛巳 à 壬午 avant le début du premier cycle de chance, 癸未. Ces deux transitions délimitent trois périodes.

[`local_luck_cycle`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_luck_cycle)

Lancer un exemple

```sh
node check.mjs local_luck_cycle
```

Champs attendus · `result.structuredContent`

- `/study/bazi/status` → `"CALCULATED"`
- `/study/bazi/first/ganZhi` → `"癸未"`
- `/study/bazi/first/version` → `"DAYUN_SECOND_V2"`
- Nombre `/study/bazi/segments` → `3`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Ligne source 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L4) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_luck_cycle.jsonl)

### 13 · Quel niveau mensuel consulter le 8 août 2025 ?

À 31 ans selon le décompte traditionnel, le niveau mensuel porte l’indice 9 et la paire 癸未. Lisez cette paire séparément du palais natal de même indice.

[`local_ziwei_timing`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_ziwei_timing)

Lancer un exemple

```sh
node check.mjs local_ziwei_timing
```

Champs attendus · `result.structuredContent`

- `/study/ziwei/nominalAge` → `31`
- `/study/ziwei/layers/monthly/index` → `9`
- `/study/ziwei/layers/monthly/stem` → `"癸"`
- `/study/ziwei/layers/monthly/branch` → `"未"`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Ligne source 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L5) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_timing.jsonl)

### 14 · Le Soleil en transit se rapproche-t-il de Jupiter natal ?

Oui. Il est déjà dans l’orbe de la conjonction. La phase applying indique que l’écart angulaire continue de diminuer.

[`local_transit_aspects`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_transit_aspects)

Lancer un exemple

```sh
node check.mjs local_transit_aspects
```

Champs attendus · `result.structuredContent`

- `/study/western/rows/0/id` → `"Sun:conjunction:Jupiter"`
- `/study/western/rows/0/inOrb` → `true`
- `/study/western/rows/0/phase` → `"applying"`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Ligne source 6](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L6) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_transit_aspects.jsonl)

### 15 · Que retrouve-t-on en décalant la naissance de quatre heures ?

Entre 09:37 et 13:37, les quatre piliers et l’indice mensuel du Zi Wei diffèrent. Le premier cycle de chance et l’aspect choisi coïncident.

[`local_timing_report`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_timing_report)

Lancer un exemple

```sh
node check.mjs local_timing_report
```

Champs attendus · `result.structuredContent`

- `/study/equal/pillars` → `false`
- `/study/equal/firstCycle` → `true`
- `/study/equal/monthlyIndex` → `false`
- `/study/equal/aspect` → `true`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Ligne source 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L7) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_timing_report.jsonl)

### 16 · Une interaction exige-t-elle à la fois la branche du cycle et celle de l’année ?

Sur neuf interactions pour six positions, une seule utilise les deux branches, à l’indice 5. Comptez les positions séparément même si un caractère se répète.

[`local_branch_interactions`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_branch_interactions)

Lancer un exemple

```sh
node check.mjs local_branch_interactions
```

Champs attendus · `result.structuredContent`

- Nombre `/study/branchStudy/supplied` → `6`
- Nombre `/study/branchStudy/interactions` → `9`
- Nombre `/study/branchStudy/indices/joint` → `1`
- `/study/branchStudy/indices/joint/0` → `5`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Ligne source 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L10) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_branch_interactions.jsonl)

### 17 · Les secondes changent-elles le début du cycle ?

Pendant les 60 secondes de 09:37, les quatre piliers restent identiques. Le calcul donne pourtant 60 débuts distincts. La minute seule ne suffit pas à en choisir un.

[`local_bazi_seconds`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_bazi_seconds)

Lancer un exemple

```sh
node check.mjs local_bazi_seconds
```

Champs attendus · `result.structuredContent`

- `/study/precision/counts/seconds` → `60`
- `/study/precision/counts/calculated` → `60`
- `/study/precision/counts/distinctPillars` → `1`
- `/study/precision/counts/distinctOnsets` → `60`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Ligne source 15](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L15) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_bazi_seconds.jsonl)

## Heure de naissance incertaine

### 18 · Que garde le rapport entre 15:00 et 15:09 ?

La réflexion change à 15:03 et à 15:06. La dernière question garde une seule formulation pour dix ensembles de données différents. Ni la durée ni la fréquence ne révèlent l’heure de naissance.

[`local_birth_time_report`](https://prcrecluse.github.io/fatepal/fr/local-tools/#local_birth_time_report)

Lancer un exemple

```sh
node check.mjs local_birth_time_report
```

Champs attendus · `result.structuredContent`

- `/coverage/calculated` → `10`
- `/prompts/1/id` → `"finding"`
- `/prompts/1/distinct` → `3`
- `/prompts/4/id` → `"check2"`
- `/prompts/4/distinct` → `1`
- `/prompts/4/bases` → `10`

Requête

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

Commande minimale

```sh
node fatepal.mjs --allow-local-inputs --allow-birth-time-report
```

[Ligne source 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-birth-time-report.jsonl#L4) · [Fichier à rejouer · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_birth_time_report.jsonl)

## Comment citer

Indiquez l’outil, la ligne d’entrée de la version utilisée et les champs consultés. Pour une comparaison, précisez le fuseau horaire et la règle de changement de jour. Le ZIP porte la version 1.0.0 et le serveur indique la version 1.5.0 de l’application commune.

[Sources et licences](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/NOTICE.md) · [Méthode](https://github.com/PRCrecluse/fatepal/tree/local-guide-v1.0.0/web/local-tools) · [Guide des outils · JSON](https://prcrecluse.github.io/fatepal/local-tools/answers.json) · [Fichier à rejouer · 18](https://prcrecluse.github.io/fatepal/local-tools/requests.jsonl) · [Guide de développement](https://fatepal.ai/fr/developers) · [Jeux de données](https://prcrecluse.github.io/fatepal/fr/datasets/) · [MCP 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) · [stdio](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) · [tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

## Langue

[English](https://prcrecluse.github.io/fatepal/local-tools/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/local-tools/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/local-tools/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/local-tools/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/local-tools/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/local-tools/index.md) · [Português do Brasil](https://prcrecluse.github.io/fatepal/pt-br/local-tools/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/local-tools/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/local-tools/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/local-tools/index.md)
