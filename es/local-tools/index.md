# MCP local para BaZi y Zi Wei · FatePal

Ejecuta 18 herramientas de BaZi, Zi Wei Dou Shu y astrología occidental con Node.js. Reproduce un ejemplo y comprueba en qué campos se basa cada interpretación.

[Guía de herramientas](https://prcrecluse.github.io/fatepal/es/local-tools/) · [Descargar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [JSON](https://prcrecluse.github.io/fatepal/local-tools/catalog.json) · [Esquemas de entrada](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

## ¿Qué cambia de un minuto a otro?

El ejemplo usa la hora solar aparente del 4 de abril de 2024 a 120° E, UTC+08:00. Diez minutos posibles dan lugar a tres versiones de una reflexión sobre el trabajo. La pregunta final es la misma, aunque sus fundamentos cambian cada minuto.

En la última entrega, ¿qué pasos llamaron la atención?

- A · 15:00–15:02 · Repartir recursos limitados / Contrastar una decisión con una guía fiable
- B · 15:03–15:05 · Preparar un borrador que otros puedan reutilizar / Contrastar una decisión con una guía fiable
- C · 15:06–15:09 · Preparar un borrador que otros puedan reutilizar / Dividir una tarea a partes iguales con un colega

[Ver ejemplo](https://prcrecluse.github.io/fatepal/es/local-tools/#local_birth_time_report)

## Privacidad y límites

Los ejemplos son ficticios. El servidor funciona sin conexión, pero el cliente puede guardar o reenviar datos. Usa un cliente de confianza, pide consentimiento y omite los nombres. Las cartas sirven para estudiar una tradición cultural. No permiten determinar la hora de nacimiento ni predecir sucesos.

## ¿Qué ocurrió con las 01:30 en Las Palmas?

Las Palmas · 2024-03-31 · Atlantic/Canary

Tras las 00:59, el reloj pasó a las 02:00. La consulta de las 01:30 devuelve cero instantes. Las horas vecinas sirven de referencia y no sustituyen el dato ausente.

| Hora registrada | Reloj de BaZi | Cuatro Pilares | Palacio de la Vida |
| --- | --- | --- | --- |
| 00:59 | 00:59:00 | 甲辰 丁卯 甲午 甲子 | 卯 |
| 01:30 · Sin candidato | gap | 0 | — |
| 02:00 | 02:00:00 | 甲辰 丁卯 甲午 乙丑 | 寅 |

Probar el caso local

```sh
node check.mjs --city las-palmas
```

[Ver el cálculo completo](https://prcrecluse.github.io/fatepal/es/guides/) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/cities/las-palmas.jsonl) · [Solicitud · JSON](https://prcrecluse.github.io/fatepal/local-tools/cities.json) · [Código y datos de ejemplo](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/guides/cities.mjs)

## Primeros pasos

Descomprime el ZIP y abre una terminal en esa carpeta. Con Node.js 20 o posterior puedes ejecutar un ejemplo o comprobarlos todos. No necesitas instalar paquetes ni usar una clave de API.

Ejecutar un ejemplo

```sh
node check.mjs local_birth_time_report
```

Comprobar los 18 ejemplos

```sh
node check.mjs
```

Las rutas parten de result.structuredContent. El recuento indica la longitud de una lista. El comando devuelve el resultado estructurado completo. Los campos conservan el idioma de la solicitud o del motor. Las 71 comprobaciones se aplican a estos ejemplos.

## Elegir herramientas

La primera opción permite la entrada local y activa siete herramientas básicas. Añade los grupos que necesites. En un cliente stdio, introduce las rutas absolutas de Node y fatepal.mjs y pasa cada opción como argumento independiente. Esta página solo genera el comando.

```sh
node fatepal.mjs --allow-local-inputs
```

- Herramientas básicas (7) · `--allow-local-inputs`
- Comparación personal (+1) · `--allow-personal-reports`
- Estudio de cartas (+3) · `--allow-chart-studies`
- Ciclos y tiempo (+6) · `--allow-timing`
- Hora de nacimiento incierta (+1) · `--allow-birth-time-report`

## Herramientas básicas

### 01 · ¿Qué instante corresponde a las 01:30 en Nueva York?

El 7 de noviembre de 2021 el reloj marcó las 01:30 dos veces, a las 05:30 y a las 06:30 UTC. Conserva ambas opciones hasta confirmar el desfase horario.

[`local_resolve_time`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_resolve_time)

Ejecutar un ejemplo

```sh
node check.mjs local_resolve_time
```

Campos esperados · `result.structuredContent`

- `/status` → `"fold"`
- `/candidates/0/utc` → `"2021-11-07T05:30:00Z"`
- `/candidates/1/utc` → `"2021-11-07T06:30:00Z"`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Línea de origen 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L5) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_resolve_time.jsonl)

### 02 · ¿Puedo consultar un capítulo de Zi Wei sin dar datos de nacimiento?

Sí. El catálogo incluye 13 capítulos y 83 identificadores de reglas. El primer capítulo tiene el identificador life. Puedes elegir el capítulo antes de introducir datos.

[`local_catalog`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_catalog)

Ejecutar un ejemplo

```sh
node check.mjs local_catalog
```

Campos esperados · `result.structuredContent`

- `/system` → `"ziwei"`
- Recuento `/chapters` → `13`
- Recuento `/rules` → `83`
- `/chapters/0/id` → `"life"`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Línea de origen 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L4) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_catalog.jsonl)

### 03 · ¿Qué muestra el primer instante?

Con UTC−04:00 se elige la primera aparición. Los cuatro pilares son 辛丑 戊戌 己未 乙丑, el Palacio de la Vida está en 戌 y el ascendente es Virgo.

[`local_chart`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_chart)

Ejecutar un ejemplo

```sh
node check.mjs local_chart
```

Campos esperados · `result.structuredContent`

- `/zoneChecks/input/occurrence` → `1`
- `/summary/pillars` → `"辛丑 戊戌 己未 乙丑"`
- `/summary/lifeBranch` → `"戌"`
- `/summary/ascendantSign` → `"Virgo"`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Línea de origen 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L7) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chart.jsonl)

### 04 · ¿Por qué aparecen dos estrellas en el primer capítulo?

El Palacio de la Vida en 丑 contiene 太陽 y 太陰. Los campos citados indican la rama y ambas estrellas. El identificador de la regla permite rastrear la interpretación.

[`local_chapter`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_chapter)

Ejecutar un ejemplo

```sh
node check.mjs local_chapter
```

Campos esperados · `result.structuredContent`

- `/chapter` → `1`
- `/fields/~1palaces~111~1branch` → `"丑"`
- `/fields/~1palaces~111~1stars` → `["太陽","太陰"]`
- `/rule` → `"zw.life.seat.太陽+太陰.change"`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Línea de origen 8](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L8) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chapter.jsonl)

### 05 · ¿Se forma un gran trígono?

No hay coincidencias. Hasta la combinación más cercana incumple tres condiciones. Puedes consultar cada una de las comprobaciones fallidas.

[`local_rule`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_rule)

Ejecutar un ejemplo

```sh
node check.mjs local_rule
```

Campos esperados · `result.structuredContent`

- `/result/id` → `"grand-trine"`
- `/result/status` → `"miss"`
- Recuento `/result/instances` → `0`
- Recuento `/evidence/failedChecks` → `3`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Línea de origen 9](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L9) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_rule.jsonl)

### 06 · ¿Qué ramas explican la pregunta sobre las relaciones?

La rama del día 丑 está en choque con la de la hora 未. La referencia lleva a una interacción dentro de una sola carta. No mide la compatibilidad de una pareja.

[`local_relationship`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_relationship)

Ejecutar un ejemplo

```sh
node check.mjs local_relationship
```

Campos esperados · `result.structuredContent`

- `/rule/ruleId` → `"day-hour-clash"`
- `/selected/0/id` → `"CLASH:day:丑|hour:未"`
- `/selected/0/pointer` → `"/interactions/0/id"`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Línea de origen 12](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L12) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_relationship.jsonl)

### 07 · ¿Puede mantenerse el texto si cambian los datos citados?

Al pasar de las 09:37 a las 13:37, cambian las rutas y los valores citados en el capítulo de relaciones de BaZi en inglés. La redacción se conserva.

[`local_compare_chapter`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_compare_chapter)

Ejecutar un ejemplo

```sh
node check.mjs local_compare_chapter
```

Campos esperados · `result.structuredContent`

- `/id` → `"love"`
- `/readings/en/kind` → `"evidence-only"`
- `/readings/en/changed/reading` → `false`
- `/readings/en/changed/evidence` → `true`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs
```

[Línea de origen 14](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L14) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_chapter.jsonl)

## Comparación personal

### 08 · ¿Qué cambia si el día empieza a las 23:00 en vez de a medianoche?

Para el mismo instante, las 23:36, el informe de trabajo conserva cinco observaciones y cambia otras cinco. El tronco del día pasa de 壬 a 癸.

[`local_personal_report`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_personal_report)

Ejecutar un ejemplo

```sh
node check.mjs local_personal_report
```

Campos esperados · `result.structuredContent`

- `/comparison/changedInputs` → `["midnight"]`
- Recuento `/comparison/stable` → `5`
- Recuento `/comparison/changed` → `5`
- `/comparison/changed/0` → `"日干 · 壬 → 癸"`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-personal-reports
```

[Línea de origen 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-personal-report.jsonl#L4) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_personal_report.jsonl)

## Estudio de cartas

### 09 · ¿Qué minutos coinciden con los cuatro pilares?

Entre las 08:30 y las 11:30, ambos extremos incluidos, coinciden 120 de 181 minutos. Contando desde 0, las posiciones 30 a 149 corresponden a las 09:00 hasta las 10:59 inclusive.

[`local_reverse_pillars`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_reverse_pillars)

Ejecutar un ejemplo

```sh
node check.mjs local_reverse_pillars
```

Campos esperados · `result.structuredContent`

- `/coverage/checked` → `181`
- `/coverage/matchingMinutes` → `120`
- `/matches/0/fromMinute` → `30`
- `/matches/0/toMinute` → `149`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Línea de origen 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L4) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_reverse_pillars.jsonl)

### 10 · ¿Coinciden los palacios de la Vida y del Cuerpo?

Ambos tienen el índice 4. La lista empieza en 0, así que la quinta entrada muestra la rama 午 y la estrella principal 七殺.

[`local_ziwei_palaces`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_ziwei_palaces)

Ejecutar un ejemplo

```sh
node check.mjs local_ziwei_palaces
```

Campos esperados · `result.structuredContent`

- `/lifePalaceIndex` → `4`
- `/bodyPalaceIndex` → `4`
- `/palaces/4/branch` → `"午"`
- `/palaces/4/majorStars/0/name` → `"七殺"`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Línea de origen 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L7) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_palaces.jsonl)

### 11 · ¿Se mueve Venus al cambiar el sistema de casas?

Su longitud permanece fija. Por signos enteros, Venus está en la casa 3. En casas iguales, está en la casa 2 porque cambia la cúspide inicial.

[`local_compare_houses`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_compare_houses)

Ejecutar un ejemplo

```sh
node check.mjs local_compare_houses
```

Campos esperados · `result.structuredContent`

- `/trace/body` → `"Venus"`
- `/trace/wholeSign/house` → `3`
- `/trace/equal/house` → `2`
- `/trace/changed` → `true`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Línea de origen 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L10) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_houses.jsonl)

## Ciclos y tiempo

### 12 · ¿Por qué el cálculo de 2002 distingue tres periodos?

El año pasa de 辛巳 a 壬午 antes de que empiece el primer ciclo de fortuna, 癸未. Estos dos cambios dividen el año en tres tramos.

[`local_luck_cycle`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_luck_cycle)

Ejecutar un ejemplo

```sh
node check.mjs local_luck_cycle
```

Campos esperados · `result.structuredContent`

- `/study/bazi/status` → `"CALCULATED"`
- `/study/bazi/first/ganZhi` → `"癸未"`
- `/study/bazi/first/version` → `"DAYUN_SECOND_V2"`
- Recuento `/study/bazi/segments` → `3`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Línea de origen 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L4) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_luck_cycle.jsonl)

### 13 · ¿Qué capa mensual se usa el 8 de agosto de 2025?

A los 31 años según el cómputo tradicional, la capa mensual tiene el índice 9 y el par 癸未. Lee el par por separado del palacio natal con el mismo índice.

[`local_ziwei_timing`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_ziwei_timing)

Ejecutar un ejemplo

```sh
node check.mjs local_ziwei_timing
```

Campos esperados · `result.structuredContent`

- `/study/ziwei/nominalAge` → `31`
- `/study/ziwei/layers/monthly/index` → `9`
- `/study/ziwei/layers/monthly/stem` → `"癸"`
- `/study/ziwei/layers/monthly/branch` → `"未"`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Línea de origen 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L5) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_timing.jsonl)

### 14 · ¿Se acerca el Sol en tránsito a Júpiter natal?

Sí. Ya está dentro del orbe de la conjunción. La fase applying indica que la separación angular sigue disminuyendo.

[`local_transit_aspects`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_transit_aspects)

Ejecutar un ejemplo

```sh
node check.mjs local_transit_aspects
```

Campos esperados · `result.structuredContent`

- `/study/western/rows/0/id` → `"Sun:conjunction:Jupiter"`
- `/study/western/rows/0/inOrb` → `true`
- `/study/western/rows/0/phase` → `"applying"`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Línea de origen 6](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L6) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_transit_aspects.jsonl)

### 15 · ¿Qué se mantiene al desplazar la hora de nacimiento cuatro horas?

Las 09:37 y las 13:37 dan distintos pilares e índices mensuales de Zi Wei. Coinciden el primer ciclo de fortuna y el aspecto elegido.

[`local_timing_report`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_timing_report)

Ejecutar un ejemplo

```sh
node check.mjs local_timing_report
```

Campos esperados · `result.structuredContent`

- `/study/equal/pillars` → `false`
- `/study/equal/firstCycle` → `true`
- `/study/equal/monthlyIndex` → `false`
- `/study/equal/aspect` → `true`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Línea de origen 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L7) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_timing_report.jsonl)

### 16 · ¿Alguna interacción necesita tanto la rama del ciclo como la anual?

Entre las nueve interacciones de seis posiciones, una usa ambas ramas, la del índice 5. Cuenta cada posición aunque se repitan los caracteres.

[`local_branch_interactions`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_branch_interactions)

Ejecutar un ejemplo

```sh
node check.mjs local_branch_interactions
```

Campos esperados · `result.structuredContent`

- Recuento `/study/branchStudy/supplied` → `6`
- Recuento `/study/branchStudy/interactions` → `9`
- Recuento `/study/branchStudy/indices/joint` → `1`
- `/study/branchStudy/indices/joint/0` → `5`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Línea de origen 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L10) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_branch_interactions.jsonl)

### 17 · ¿Pueden los segundos alterar el inicio del ciclo?

En los 60 segundos de las 09:37 se repiten los mismos cuatro pilares, pero hay 60 inicios distintos. Saber el minuto no basta para elegir uno.

[`local_bazi_seconds`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_bazi_seconds)

Ejecutar un ejemplo

```sh
node check.mjs local_bazi_seconds
```

Campos esperados · `result.structuredContent`

- `/study/precision/counts/seconds` → `60`
- `/study/precision/counts/calculated` → `60`
- `/study/precision/counts/distinctPillars` → `1`
- `/study/precision/counts/distinctOnsets` → `60`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Línea de origen 15](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L15) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_bazi_seconds.jsonl)

## Hora de nacimiento incierta

### 18 · ¿Qué parte del informe se mantiene entre las 15:00 y las 15:09?

La reflexión cambia a las 15:03 y a las 15:06. La pregunta final conserva su redacción con diez conjuntos de datos distintos. Ni la duración ni la frecuencia revelan la hora de nacimiento.

[`local_birth_time_report`](https://prcrecluse.github.io/fatepal/es/local-tools/#local_birth_time_report)

Ejecutar un ejemplo

```sh
node check.mjs local_birth_time_report
```

Campos esperados · `result.structuredContent`

- `/coverage/calculated` → `10`
- `/prompts/1/id` → `"finding"`
- `/prompts/1/distinct` → `3`
- `/prompts/4/id` → `"check2"`
- `/prompts/4/distinct` → `1`
- `/prompts/4/bases` → `10`

Solicitud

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

Comando mínimo

```sh
node fatepal.mjs --allow-local-inputs --allow-birth-time-report
```

[Línea de origen 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-birth-time-report.jsonl#L4) · [Archivo de reproducción · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_birth_time_report.jsonl)

## Cómo citar

Cita la herramienta, la línea de entrada de la versión usada y los campos consultados. Para comparar cartas, anota también la zona horaria y el criterio de cambio de día. El ZIP es la versión 1.0.0. El servidor muestra la versión 1.5.0 de la aplicación común.

[Fuentes y licencias](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/NOTICE.md) · [Método](https://github.com/PRCrecluse/fatepal/tree/local-guide-v1.0.0/web/local-tools) · [Guía de herramientas · JSON](https://prcrecluse.github.io/fatepal/local-tools/answers.json) · [Archivo de reproducción · 18](https://prcrecluse.github.io/fatepal/local-tools/requests.jsonl) · [Guía de desarrollo](https://fatepal.ai/es/developers) · [Conjuntos de datos](https://prcrecluse.github.io/fatepal/es/datasets/) · [MCP 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) · [stdio](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) · [tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

## Idioma

[English](https://prcrecluse.github.io/fatepal/local-tools/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/local-tools/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/local-tools/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/local-tools/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/local-tools/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/local-tools/index.md) · [Português do Brasil](https://prcrecluse.github.io/fatepal/pt-br/local-tools/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/local-tools/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/local-tools/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/local-tools/index.md)
