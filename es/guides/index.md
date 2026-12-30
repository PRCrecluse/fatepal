# ¿Qué hago si un registro de Las Palmas indica la una y media de la madrugada?

FatePal Chart Lab 1.5.0 · Las Palmas · Atlantic/Canary

En Las Palmas no existió la 01:30 del 31 de marzo de 2024. De las 00:59 a las 02:00 transcurrió un solo minuto.

[Resultados · JSON](https://prcrecluse.github.io/fatepal/es/guides/example.json) · [Fuente de la guía](https://github.com/PRCrecluse/fatepal/blob/main/README.es.md)

Para el **31 de marzo de 2024** en Las Palmas de Gran Canaria, esa hora plantea un problema. El reloj pasó de las 00:59 a las 02:00. Si el documento dice 01:30, conviene revisar la fecha, el lugar y la anotación original antes de calcular la carta.

FatePal Chart Lab permite comprobar la hora civil y comparar los resultados del **BaZi (Cuatro Pilares del Destino)**, el **Zi Wei Dou Shu** y la **astrología occidental**. La interfaz de comparación admite inglés, chino simplificado y chino tradicional. Puedes seguir el ejemplo desde la terminal.

[**Herramientas MCP locales de BaZi, Zi Wei Dou Shu y astrología occidental**](https://prcrecluse.github.io/fatepal/es/local-tools/) · [Descargar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [Esquemas de entrada](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

[Probar el caso local](https://prcrecluse.github.io/fatepal/es/local-tools/#region) · `node check.mjs --city las-palmas` · [Comprobar los 18 ejemplos](https://prcrecluse.github.io/fatepal/es/local-tools/#start)

### ¿Cuánto tiempo pasó de las 00:59 a las 02:00?

Con Node.js 20 o posterior y los datos de zonas horarias instalados, sigue la [guía de preparación](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/README.md#run). Ejecuta estos comandos en el directorio raíz del proyecto.

```bash
node src/cli.mjs time 2024-03-31T00:59 Atlantic/Canary
node src/cli.mjs time 2024-03-31T01:30 Atlantic/Canary
node src/cli.mjs time 2024-03-31T02:00 Atlantic/Canary
```

| Hora local | `status` | Desfase respecto a UTC | Hora UTC |
| --- | --- | --- | --- |
| 00:59 | `unique` | +00:00 | 00:59 |
| 01:30 | `gap` | Sin candidato | Sin candidato |
| 02:00 | `unique` | +01:00 | 01:00 |

**Transcurrió un minuto.** Al consultar las 01:30, la lista `candidates` aparece vacía. Asignarle el desfase anterior o el posterior daría un instante que no corresponde a la hora anotada en esa zona. Si no puedes aclarar el dato, deja la hora sin determinar.

### Qué cambia a ambos lados del salto

Tomemos las dos horas válidas de la tabla. Ninguna sustituye a la del documento. En el punto elegido en Las Palmas (28,12° N, 15,43° O), mantenemos la hora civil y el cambio de día a medianoche. Fijamos `female` para la regla tradicional de los ciclos.

```bash
node --input-type=module <<'JS'
import { chart, resolveZone } from './src/index.mjs'

for (const time of ['00:59', '02:00']) {
  const local = { date: '2024-03-31', time }
  const zone = resolveZone(local, 'Atlantic/Canary')
  if (zone.status !== 'unique') throw Error(time)
  const { summary } = chart({
    ...local, offset: zone.candidates[0].chartOffset,
    longitude: -15.43, latitude: 28.12, gender: 'female',
    solar: false, midnight: true
  })
  const { instant, day, hour, lifeBranch } = summary
  console.log(JSON.stringify({ time, instant, day, hour, lifeBranch }))
}
JS
```

El pilar del día (`day`) sigue siendo 甲午. El pilar de la hora (`hour`) pasa de 甲子 a 乙丑 y la rama del Palacio de la Vida (`lifeBranch`) pasa de 卯 a 寅. Aquí cambian a la vez la hora del reloj y el desfase. Puedes comprobar los instantes en `instant` y consultar [cómo se forma el resumen](https://github.com/PRCrecluse/fatepal/blob/main/src/index.mjs).

### Una hora que falta y una hora que se repite

En [Madrid](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/es.md) verás el caso inverso, con dos instantes para una sola hora local. Para comprobar otra hora inexistente, consulta el [ejemplo público FPW-005](https://prcrecluse.github.io/fatepal/birth-time/#FPW-005) de Nueva York.

```bash
node src/cli.mjs birth-minute FPW-005 02:30
```

El resultado también indica `gap`. En esta [consulta de datos publicados](https://github.com/PRCrecluse/fatepal/blob/main/src/birth-windows.mjs), la lista vacía se llama `rows`. Si solo conoces el día, la [lectura de BaZi sin hora](https://github.com/PRCrecluse/fatepal/blob/main/docs/relationship-reading.md) permite dejar el pilar de la hora sin calcular.

**[¿Cómo puede un segundo adelantar el inicio del ciclo casi una hora?](https://prcrecluse.github.io/fatepal/es/datasets/#birth_seconds)** Compara los segundos 10 y 11 del caso FPX-002-A. El ejemplo en Python permite comprobar el resto que se descarta en la conversión. [Consultar 31 tablas de diez conjuntos de datos](https://prcrecluse.github.io/fatepal/es/datasets/).

[**¿Cómo encontrar una carta en las diez tablas de origen?**](https://prcrecluse.github.io/fatepal/es/case-rows/#FPX-025-B) Para FPX-025-B, los palacios remiten a `FPX-001-A` y las casas a `FPX-025-A`. Cada lista de alias lleva a las filas que debes citar.

[**¿Cuándo permite el pilar de la hora de BaZi descartar una opción de Zi Wei?**](https://prcrecluse.github.io/fatepal/es/datasets/#mcp_checks) Con el palacio de la Vida en 丑, el del Cuerpo en 卯 y el pilar de la hora 壬子, se conservan ambas opciones si los límites horarios se desconocen ([FPH-646](https://prcrecluse.github.io/fatepal/es/datasets/#FPH-646)) o son distintos ([FPH-074](https://prcrecluse.github.io/fatepal/es/datasets/#FPH-074)). Si coinciden ([FPH-360](https://prcrecluse.github.io/fatepal/es/datasets/#FPH-360)), ninguna encaja. [Rastrear una solicitud hasta la carta original](https://prcrecluse.github.io/fatepal/es/datasets/#trace=FPX-025-A-2-swap-shared) · [Evaluar 858 solicitudes](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Descargar los diez conjuntos](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

[**¿Cambia mi carta si la hora de nacimiento se repite?**](https://prcrecluse.github.io/fatepal/es/repeated-time/#repeat=FPX-050-0130-solar_00) En 24 cambios de hora se repitieron 1.320 minutos. Con hora civil, el pilar de la hora coincidió en todos los pares. Con hora solar aparente hubo diferencias en 624 minutos. Elige un minuto para comparar los capítulos correspondientes. [Método y datos](https://github.com/PRCrecluse/fatepal/blob/main/experiments/repeated-time/README.md) · [Paquete sin conexión](https://github.com/PRCrecluse/fatepal/releases/download/repeated-time-v1.0.0/FatePal-Repeated-Time-1.0.0.zip)

**[Si cada búsqueda da 123 minutos, ¿cuántos coinciden?](https://prcrecluse.github.io/fatepal/es/datasets/#intervals)** Para 甲辰 丁卯 戊戌 庚申, tanto la búsqueda por hora civil como la de hora solar aparente dan 123 minutos. Hay 112 minutos en común, así que al eliminar los duplicados quedan 134 minutos distintos. 1900–2099 · 120° E · UTC+08:00 · Cambio de día a las 23:00 · Sin horario de verano.

## ¿Qué pasa si intento calcular la carta de las 01:30 con el servidor MCP local?

Descarga `FatePal-Local-MCP-1.5.0.zip` desde la [página de la versión](https://github.com/PRCrecluse/fatepal/releases/tag/local-mcp-v1.5.0). Descomprímelo y abre Bash en esa carpeta. Con `shasum` y Node.js 20 o posterior puedes probar los ejemplos. La petición 5 reproduce un salto de hora en Nueva York.

```bash
shasum -a 256 -c SHA256SUMS
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
```

Para Las Palmas, prueba [`local_resolve_time` (guía en inglés)](https://prcrecluse.github.io/fatepal/local-mcp/) con `2024-03-31T01:30` en `local` y `Atlantic/Canary` en `timeZone`. Devuelve `gap`. Si incluyes esa zona en `input.timeZone`, `local_chart` detiene el cálculo tanto con `offset: 0` como con `offset: 1`. Revisa el registro antes de continuar.

En la [prueba de Zi Wei Dou Shu (en inglés)](https://prcrecluse.github.io/fatepal/ziwei-rules/#lights-emperor) sí hay dos cartas completas. A las 18:59 se cumple la primera condición de `lights-emperor` y a las 19:00, la segunda. Ambas cartas dan `miss` porque la regla exige las dos condiciones en una misma carta.

Los capítulos ofrecen el original chino y notas redactadas por separado en inglés. Comprueba si tu cliente MCP guarda o reenvía las consultas y los resultados.

## Uso y fuentes

Los horarios de prueba son ficticios. Sirven para verificar el cálculo, sin atribuir capacidad predictiva a las interpretaciones. Los comandos funcionan sin conexión tras la instalación. Evita que tus datos de nacimiento queden en el historial de la terminal o en informes de errores públicos.

Los colaboradores de FatePal diseñaron la comparación y los ejemplos. OpenFate aporta los motores y las reglas de interpretación originales. El código se distribuye bajo [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE). Los [datos de Birth Time Windows](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/NOTICE.md), [Chart Pairs](https://github.com/PRCrecluse/fatepal/blob/main/data/attribution.txt), el catálogo de reglas y las lecturas adaptadas se publican bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Conserva los [créditos](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md), cita la licencia e indica los cambios que hagas.

## ¿Puede una comprobación de los pilares detectar la hora que falta?

Copia los cuatro pilares de las 00:59 en el [verificador de FatePal](https://fatepal.ai/es/developers/examples). Para probar las 02:00, sustituye el último par por `乙丑`. Los dos resultados concuerdan con el tronco del día 甲.

```text
甲辰 丁卯 甲午 甲子
```

Entre esos dos instantes solo pasó un minuto. El 31 de marzo de 2024, a las 00:59 en Las Palmas le siguieron las 02:00. Para la 01:30 no hay un instante UTC que corresponda a esa hora local. Deja esa fila sin pilares y [comprueba primero la conversión de la hora local a UTC](https://fatepal.ai/es/learn/calendar/birth-time-zone-conversion).

## Tres cálculos para comprobar en el navegador

- [Buscar fechas por los Cuatro Pilares del BaZi, 1900–2099](https://prcrecluse.github.io/fatepal/es/pillar-index/#qingming) A 120° E, en hora solar aparente, 甲辰 丁卯 戊戌 庚申 coincide durante tres minutos el 4 de abril de 2024 y dos horas el 20 de marzo de 2084.
- [Buscar horas a partir de los cuatro pilares](https://prcrecluse.github.io/fatepal/es/reverse-bazi/) A 120° de longitud este, con el reloj en UTC+08:00, todos los minutos entre las 09:00 y las 10:59 del 15 de junio de 1995 dan los mismos cuatro pilares. Las 09:37 son una de las posibilidades.
- [Consultar un palacio de Zi Wei Dou Shu](https://prcrecluse.github.io/fatepal/es/palaces/) En la carta B de FPX-018, el palacio de la Carrera no tiene estrellas principales. Allí sigue Wen Chang con Hua Ke. Tian Ji y Tian Liang están en el palacio opuesto.
- [Comparar dos sistemas de casas](https://prcrecluse.github.io/fatepal/es/houses/) En el ejemplo de Taipéi, Venus mantiene su longitud. Queda en la casa 3 con el sistema de signos enteros y en la casa 2 con casas iguales a partir del Ascendente.

En Las Palmas, el 31 de marzo de 2024 el reloj saltó de las 00:59 a las 02:00. Entre ambos instantes solo pasó un minuto. Comprueba por qué no se puede levantar una carta para las 01:30 de ese día. Todos los ejemplos usan datos ficticios.

[FatePal.ai · Developer examples](https://fatepal.ai/en/developers/examples)

## Otros lugares

- [日本語 · 札幌](https://prcrecluse.github.io/fatepal/ja/guides/index.md)
- [한국어 · 부산](https://prcrecluse.github.io/fatepal/ko/guides/index.md)
- [Tiếng Việt · TP.HCM](https://prcrecluse.github.io/fatepal/vi/guides/index.md)
- [Bahasa Indonesia · Jakarta](https://prcrecluse.github.io/fatepal/id/guides/index.md)
- [Deutsch · Berlin](https://prcrecluse.github.io/fatepal/de/guides/index.md)
- [Português (Brasil) · Cuiabá](https://prcrecluse.github.io/fatepal/pt-br/guides/index.md)
- [Français · Brest](https://prcrecluse.github.io/fatepal/fr/guides/index.md)
- [Italiano · Napoli](https://prcrecluse.github.io/fatepal/it/guides/index.md)
