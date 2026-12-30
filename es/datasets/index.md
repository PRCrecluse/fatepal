# ¿Qué conjunto de datos de FatePal responde a mi pregunta?

Compara diez conjuntos de datos abiertos sobre BaZi, Zi Wei Dou Shu y astrología occidental. Comprueba una fila concreta antes de descargar la tabla completa.

Elige un cálculo, revisa las filas de origen y ejecuta el ejemplo con Python o Hugging Face Datasets. Todos los ejemplos usan datos sintéticos.

[Guía de conjuntos de datos](https://prcrecluse.github.io/fatepal/es/datasets/) · [Código fuente](https://github.com/PRCrecluse/fatepal) · [Descargar las referencias de todas las tablas](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [Edición anterior con siete conjuntos](https://github.com/PRCrecluse/fatepal/blob/repeated-time-v1.0.0/web/datasets/catalog.json) · [Versión anterior con seis conjuntos](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

10 conjuntos de datos · 31 tablas de prueba · 2.008.589 filas en total

Una misma carta puede aparecer en varias tablas. El total incluye todas las filas, también las que corresponden a cartas repetidas. Estos datos sirven para probar el software y no permiten determinar la precisión de las predicciones.

[¿Cómo encontrar una carta en las diez tablas de origen?](https://prcrecluse.github.io/fatepal/es/case-rows/) · FPX-025-B

FatePal Pillar Index · [Buscar fechas por los Cuatro Pilares del BaZi, 1900–2099 · 120° E · UTC+08:00 · Sin horario de verano](https://prcrecluse.github.io/fatepal/es/pillar-index/) · [Comprobar las cinco filas originales](https://prcrecluse.github.io/fatepal/es/datasets/#intervals)

[¿Por qué el mismo pilar de la hora puede dejar dos opciones o ninguna?](https://prcrecluse.github.io/fatepal/es/datasets/#mcp_checks) · [Descargar los diez conjuntos · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [dataset-guide-v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0)

## Explorar por pregunta

- [¿Qué cambia si el día empieza a las 23:00?](https://prcrecluse.github.io/fatepal/es/datasets/#pairs) · `pairs`
- [¿Acepta el programa una entrada de tres pilares?](https://prcrecluse.github.io/fatepal/es/datasets/#checks) · `checks`
- [¿A cuántos instantes puede corresponder un mismo intervalo horario?](https://prcrecluse.github.io/fatepal/es/datasets/#windows) · `windows`
- [En Nueva York, el reloj marca las 01:30 dos veces. ¿A cuál corresponde esta fila?](https://prcrecluse.github.io/fatepal/es/datasets/#observations) · `observations`
- [¿Por qué falta la hora de inicio del primer ciclo de suerte?](https://prcrecluse.github.io/fatepal/es/datasets/#inputs) · `inputs`
- [¿Con qué frecuencia queda sin resolver el patrón «Direct Officer»?](https://prcrecluse.github.io/fatepal/es/datasets/#rules) · `rules`
- [¿Cambia el resultado de la regla al mover el inicio del día?](https://prcrecluse.github.io/fatepal/es/datasets/#evaluations) · `evaluations`
- [¿Cómo pueden dos búsquedas dar 41 coincidencias en un intervalo de 21 minutos?](https://prcrecluse.github.io/fatepal/es/datasets/#pillar_reverse) · `pillar_reverse`
- [¿Puede haber una transformación en un palacio sin estrellas principales?](https://prcrecluse.github.io/fatepal/es/datasets/#ziwei_borrowing) · `ziwei_borrowing`
- [¿Por qué Saturno está en la casa 7 en un sistema y en la casa 6 en el otro?](https://prcrecluse.github.io/fatepal/es/datasets/#house_placements) · `house_placements`
- [¿Puede el año por sí solo llevar a elegir el ciclo de diez años equivocado?](https://prcrecluse.github.io/fatepal/es/datasets/#endpoints) · `endpoints`
- [¿Puede un segundo adelantar casi una hora el inicio teórico del ciclo?](https://prcrecluse.github.io/fatepal/es/datasets/#birth_seconds) · `birth_seconds`
- [¿Lleva una estrella la misma transformación en todos los niveles temporales?](https://prcrecluse.github.io/fatepal/es/datasets/#ziwei_layers) · `ziwei_layers`
- [¿Está Venus dentro del límite de 6°?](https://prcrecluse.github.io/fatepal/es/datasets/#transit_aspects) · `transit_aspects`
- [Si cada búsqueda da 123 minutos, ¿cuántos coinciden?](https://prcrecluse.github.io/fatepal/es/datasets/#intervals) · `intervals`
- [¿Pueden coincidir los palacios de la Vida y del Cuerpo aunque cambie la hora?](https://prcrecluse.github.io/fatepal/es/datasets/#hours) · `hours`
- [¿Qué ocurre si se intercambian los pilares de la hora de dos cartas?](https://prcrecluse.github.io/fatepal/es/datasets/#side_checks) · `side_checks`
- [¿Cuándo permite el pilar de la hora de BaZi descartar una opción de Zi Wei?](https://prcrecluse.github.io/fatepal/es/datasets/#mcp_checks) · `mcp_checks`
- [¿BaZi y Zi Wei usan el mismo segundo?](https://prcrecluse.github.io/fatepal/es/datasets/#clock_settings) · `clock_settings`
- [¿Cómo encuentro el perfil horario de una de las cartas del par?](https://prcrecluse.github.io/fatepal/es/datasets/#clock_references) · `clock_references`
- [¿Cambian las tres cartas cuando se atrasa el reloj?](https://prcrecluse.github.io/fatepal/es/datasets/#repeat_comparisons) · `repeat_comparisons`
- [¿Qué minutos aparecen dos veces cuando se atrasa el reloj?](https://prcrecluse.github.io/fatepal/es/datasets/#repeat_windows) · `repeat_windows`
- [¿Cuál de las dos lecturas de las 01:00 se usó para la carta?](https://prcrecluse.github.io/fatepal/es/datasets/#repeat_readings) · `repeat_readings`
- [¿Por qué cambia el ascendente si el reloj marca la misma hora?](https://prcrecluse.github.io/fatepal/es/datasets/#repeat_reference) · `repeat_reference`
- [¿Dónde está Wen Chang para un mes y una rama horaria dados?](https://prcrecluse.github.io/fatepal/es/datasets/#placements) · `placements`
- [¿Bastan los palacios de la Vida y del Cuerpo para identificar la hora?](https://prcrecluse.github.io/fatepal/es/datasets/#life_body) · `life_body`
- [¿Qué opción queda al añadir la posición de Wen Chang?](https://prcrecluse.github.io/fatepal/es/datasets/#triplets) · `triplets`
- [¿Qué dos campos permiten distinguir las 144 disposiciones?](https://prcrecluse.github.io/fatepal/es/datasets/#observation_pairs) · `observation_pairs`
- [¿Cuándo hacen falta las tres pistas?](https://prcrecluse.github.io/fatepal/es/datasets/#minimal_triples) · `minimal_triples`
- [¿Puede cambiar el mes de cálculo si la rama de la hora sigue igual?](https://prcrecluse.github.io/fatepal/es/datasets/#palace_reference) · `palace_reference`
- [¿Qué cambio desplaza a Wen Chang?](https://prcrecluse.github.io/fatepal/es/datasets/#palace_charts) · `palace_charts`

## FatePal Chart Pairs · Pares de cartas

Versión `1.2.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar la guía de campos](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/HOURS.md) · [Código fuente](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Descargar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Descomprime primero el archivo completo. Cada carpeta contiene la descripción de los datos, la información de la licencia y las sumas de comprobación.

[Pares de cartas originales · 1.0.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [Consultar la guía de campos](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [Código fuente](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### ¿Qué cambia si el día empieza a las 23:00?

En las dos cartas de FPX-001, el nacimiento figura a las 23:55. Al cambiar la hora de inicio del día, cambian el pilar del día y la fecha que usa Zi Wei.

Un par de cartas en el que se modifica un solo parámetro.

[pairs](https://prcrecluse.github.io/fatepal/es/datasets/#pairs) · [Abrir el programa correspondiente (EN)](https://prcrecluse.github.io/fatepal/compare/)

- Archivo · `fatepal-chart-pairs/test.parquet`
- Filas 168 · Partición `test` · Configuración `default`
- Campos de búsqueda · `id`
- Nombres de las columnas · `id`, `topic`, `a`, `b`, `zone`, `guide`, `version`, `changedInputs`, `left`, `right`, `changed`, `stable`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 1**

- `id` = `FPX-001`
- `a.time` = `23:55`
- `changedInputs` = `["midnight"]`
- `left.day` = `癸亥`
- `right.day` = `甲子`
- `left.ziweiDate` = `2024-02-29`
- `right.ziweiDate` = `2024-03-01`

**Qué conviene comprobar** · Compara las dos cartas del par antes de atribuir una diferencia a la hora.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Pueden coincidir los palacios de la Vida y del Cuerpo aunque cambie la hora?

Con la Vida en 丑 y el Cuerpo en 卯, la rama 丑 selecciona ZW-01-01 y la rama 未 selecciona ZW-07-07. Si Wen Chang está en 酉, se descarta la segunda opción.

Una disposición conocida que se contrasta con una de las doce ramas horarias.

[hours](https://prcrecluse.github.io/fatepal/es/datasets/#hours) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal-mcp/es/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- Archivo · `fatepal-chart-pairs/hours.parquet`
- Filas 1728 · Partición `test` · Configuración `hours`
- Campos de búsqueda · `id`
- Nombres de las columnas · `id`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `probePillar`, `probeBranch`, `offset`, `result`, `selected`, `withWenchang`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 14**

- `id` = `ZW-01-01-01`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `乙丑`
- `result` = `original`
- `selected` = `ZW-01-01`
- `withWenchang` = `ZW-01-01`

**Fila 20**

- `id` = `ZW-01-01-07`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `辛未`
- `result` = `alternative`
- `selected` = `ZW-07-07`
- `withWenchang` = `null`

**Fila 15**

- `id` = `ZW-01-01-02`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `丙寅`
- `result` = `none`
- `selected` = `null`
- `withWenchang` = `null`

**Qué conviene comprobar** · El tronco celeste del pilar de prueba es ilustrativo. La prueba solo comprueba la rama y no valida el tronco del día.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Qué ocurre si se intercambian los pilares de la hora de dos cartas?

En FPX-025, las 01:04 del reloj pasan a ser las 00:31:26 en hora solar aparente. El pilar cambia de 癸丑 a 壬子. Si se presuponen límites iguales, al intercambiarlos ninguno encaja.

Una de las cartas de un par, contrastada con su propio pilar de la hora y con el de la otra.

[side_checks](https://prcrecluse.github.io/fatepal/es/datasets/#side_checks) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal-mcp/es/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb) · [FPX-025-B](https://prcrecluse.github.io/fatepal-mcp/es/#FPX-025-B)

- Archivo · `fatepal-chart-pairs/side_checks.parquet`
- Filas 336 · Partición `test` · Configuración `side_checks`
- Campos de búsqueda · `id`
- Nombres de las columnas · `id`, `pair`, `side`, `topic`, `solar`, `dayBoundary`, `baziClock`, `ziweiClock`, `deltaSeconds`, `ziweiDate`, `pillars`, `hourPillar`, `printedOK`, `clockOK`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `aligned`, `crossPillar`, `crossed`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 49**

- `id` = `FPX-025-A`
- `baziClock` = `2024-02-29T01:04:00`
- `ziweiClock` = `2024-02-29T01:04:00`
- `hourPillar` = `癸丑`
- `crossPillar` = `壬子`
- `aligned` = `ZW-01-01`
- `crossed` = `null`

**Fila 50**

- `id` = `FPX-025-B`
- `baziClock` = `2024-02-29T00:31:26`
- `ziweiClock` = `2024-02-29T00:31:26`
- `hourPillar` = `壬子`
- `crossPillar` = `癸丑`
- `aligned` = `ZW-01-00`
- `crossed` = `null`

**Qué conviene comprobar** · Si crossed está vacío, ninguna disposición es compatible con ese supuesto. Se conservan las dos cartas originales.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Cuándo permite el pilar de la hora de BaZi descartar una opción de Zi Wei?

Con el palacio de la Vida en 丑, el del Cuerpo en 卯 y el pilar de la hora 壬子, se conservan ambas opciones si los límites horarios se desconocen (FPH-646) o son distintos (FPH-074). Si coinciden (FPH-360), ninguna encaja.

Una combinación única de argumentos para la herramienta y las disposiciones previstas.

[mcp_checks](https://prcrecluse.github.io/fatepal/es/datasets/#mcp_checks) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal-mcp/es/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- Archivo · `fatepal-chart-pairs/mcp_checks.parquet`
- Filas 858 · Partición `test` · Configuración `mcp_checks`
- Campos de búsqueda · `id`
- Nombres de las columnas · `id`, `group`, `pair_ids`, `source_calls`, `frequency`, `arguments_json`, `basis`, `life`, `body`, `wenchang`, `hour_pillar`, `status`, `applied`, `matches`, `same_branch`, `prior_count`, `count`

#### ¿Por qué el mismo pilar de la hora puede dejar dos opciones o ninguna?

Palacio de la Vida en 丑, palacio del Cuerpo en 卯 y pilar de la hora 壬子 · [丑 + 卯](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#pair)

Límites de las horas dobles en ambas cartas

- Sin confirmar · [`FPH-646`](https://prcrecluse.github.io/fatepal/es/datasets/#FPH-646) · Combinaciones que quedan 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#ZW-07-07)
- Distintos · [`FPH-074`](https://prcrecluse.github.io/fatepal/es/datasets/#FPH-074) · Combinaciones que quedan 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#ZW-07-07)
- Iguales · [`FPH-360`](https://prcrecluse.github.io/fatepal/es/datasets/#FPH-360) · Combinaciones que quedan 0 · Ninguna combinación encaja

Se conservan ambas opciones. Para descartar una por la rama horaria hay que confirmar que las dos cartas usan los mismos límites.

Las ramas posibles son 丑 y 未. Si los límites coinciden, 子 no encaja con ninguna.

Al filtrar siempre por la rama horaria se obtiene una selección incorrecta en 382 de 858 entradas distintas. La comparación usa ejemplos sintéticos.

[Evaluar 858 solicitudes · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/experiments/hour-policy)

#### Rastrear una solicitud hasta la carta original

Elige una de las 336 cartas sintéticas. Cambia las pistas, el origen del pilar de la hora o los límites horarios. Los resultados proceden de las pruebas registradas.

- [FPX-025-A](https://prcrecluse.github.io/fatepal/es/datasets/#trace=FPX-025-A-2-swap-shared)
- [FPX-009-B](https://prcrecluse.github.io/fatepal/es/datasets/#trace=FPX-009-B-2-swap-shared)
- [FPX-049-A](https://prcrecluse.github.io/fatepal/es/datasets/#trace=FPX-049-A-2-swap-shared)

Aquí se supone que los límites coinciden. También debe coincidir la rama de la hora.

Si los límites se desconocen o son distintos, se conservan todas las opciones que concuerdan con las pistas.

La numeración empieza en 1. El nombre de la tabla abre la guía. El archivo JSON indica las filas exactas.

[Descargar los registros de las 336 cartas · JSON](https://prcrecluse.github.io/fatepal/datasets/case-traces.json) · [Consultar la guía de campos](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/TRACE.md)

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 646**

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

**Fila 74**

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

**Fila 360**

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

**Qué conviene comprobar** · Las 4.032 llamadas originales incluyen argumentos repetidos. Para evaluar por grupos, mantén juntas las filas con el mismo valor de group.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

## FatePal Four Pillars Checks · Validación de los Cuatro Pilares

Versión `1.0.0` · [MIT](https://opensource.org/license/mit) · [Consultar la guía de campos](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-four-pillars-checks.md.in) · [Código fuente](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Descargar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### ¿Acepta el programa una entrada de tres pilares?

FP-013 contiene tres pilares. La validación del formato falla antes de que el programa pueda comprobar el mes o la hora.

Un texto introducido y el resultado de su validación.

[checks](https://prcrecluse.github.io/fatepal/es/datasets/#checks) · [Abrir el programa correspondiente (EN)](https://prcrecluse.github.io/fatepal/data/four-pillars/)

- Archivo · `fatepal-four-pillars-checks/test.parquet`
- Filas 48 · Partición `test` · Configuración `default`
- Campos de búsqueda · `id`
- Nombres de las columnas · `id`, `synthetic`, `category`, `title`, `input`, `pillars`, `ok`, `exit_code`, `failed`, `skipped`, `expected_month`, `expected_hour`, `note`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 13**

- `id` = `FP-013`
- `input` = `壬午 庚戌 壬申`
- `ok` = `false`
- `failed` = `["format"]`
- `skipped` = `[]`
- `expected_month` = `null`
- `expected_hour` = `null`

**Qué conviene comprobar** · Distingue entre una comprobación que no se ejecutó y una que falló.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

## FatePal Birth Time Windows · Intervalos de nacimiento

Versión `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar la guía de campos](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/windows/fields.md.in) · [Código fuente](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Descargar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Birth-Time-Windows.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `a21f4aa55ce0dd7abe89c5ea7ec9344f22c7caf67e0c8c26bc57079867aed2ab`

### ¿A cuántos instantes puede corresponder un mismo intervalo horario?

En FPW-003, el reloj de Nueva York marca 21 minutos distintos. La repetición de la hora da lugar a 42 observaciones.

Un intervalo en hora local con los ajustes de cálculo y un resumen de los resultados.

[windows](https://prcrecluse.github.io/fatepal/es/datasets/#windows) · [Abrir el programa correspondiente (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- Archivo · `fatepal-birth-time-windows/windows.parquet`
- Filas 17 · Partición `test` · Configuración `windows`
- Campos de búsqueda · `id`
- Nombres de las columnas · `id`, `version`, `input`, `clock`, `stats`, `segments`, `chapters`, `values`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 3**

- `id` = `FPW-003`
- `input.date` = `2021-11-07`
- `input.zone` = `America/New_York`
- `input.from` = `01:20`
- `input.to` = `01:40`
- `clock.wallMinutes` = `21`
- `stats.observations` = `42`

**Qué conviene comprobar** · Cuenta por separado las indicaciones del reloj local y los instantes en UTC.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### En Nueva York, el reloj marca las 01:30 dos veces. ¿A cuál corresponde esta fila?

En FPW-003, las 01:30 corresponden a las 05:30 UTC la primera vez y a las 06:30 UTC la segunda.

Una de las veces que aparece un minuto en el reloj local, con su desfase respecto a UTC.

[observations](https://prcrecluse.github.io/fatepal/es/datasets/#observations) · [Abrir el programa correspondiente (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- Archivo · `fatepal-birth-time-windows/observations.parquet`
- Filas 1841 · Partición `test` · Configuración `observations`
- Campos de búsqueda · `case + row`
- Nombres de las columnas · `case`, `row`, `local`, `offset`, `utc`, `occurrence`, `candidates`, `year`, `month`, `day`, `hour`, `ziweiDate`, `lifeBranch`, `lifeStars`, `bodyBranch`, `ascendantSign`, `mcSign`, `sunSign`, `moonSign`, `ascendant`, `midheaven`, `sun`, `moon`, `baziClock`, `ziweiClock`, `clockDeltaSeconds`, `daySplit`, `hourSplit`, `termDifferences`, `instantYear`, `instantMonth`, `onsetStatus`, `onsetReason`, `cycleStart`, `cycleDirection`, `firstCycle`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 73**

- `case` = `FPW-003`
- `row` = `10`
- `local` = `2021-11-07T01:30`
- `offset` = `-04:00`
- `utc` = `2021-11-07T05:30:00Z`
- `occurrence` = `1`
- `candidates` = `2`

**Fila 94**

- `case` = `FPW-003`
- `row` = `31`
- `local` = `2021-11-07T01:30`
- `offset` = `-05:00`
- `utc` = `2021-11-07T06:30:00Z`
- `occurrence` = `2`
- `candidates` = `2`

**Qué conviene comprobar** · Al agrupar las filas por hora local, conserva el desfase y el número de aparición de cada minuto.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

## FatePal Rule Evidence · Reglas de patrones y evidencias

Versión `v1.5.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar la guía de campos](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/rule-evidence/FIELDS.md) · [Código fuente](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Descargar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640`

### ¿Por qué falta la hora de inicio del primer ciclo de suerte?

En FPX-049, la hora usada para levantar la carta da 戊戌 como pilar del mes. El instante de nacimiento es posterior al cambio de término solar y da 己亥. Por eso el motor no indica la hora de inicio del ciclo.

Una de las dos cartas de un par con las dos lecturas horarias.

[inputs](https://prcrecluse.github.io/fatepal/es/datasets/#inputs) · [Abrir el programa correspondiente (EN)](https://prcrecluse.github.io/fatepal/compare/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Archivo · `fatepal-rule-evidence/inputs.parquet`
- Filas 336 · Partición `test` · Configuración `inputs`
- Campos de búsqueda · `id + side`
- Nombres de las columnas · `id`, `side`, `topic`, `changed_input`, `date`, `time`, `gender`, `longitude`, `latitude`, `offset`, `zone`, `fold`, `solar`, `midnight`, `instant`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `clock_delta_seconds`, `four_pillars`, `instant_pillars`, `term_differences`, `onset_status`, `onset_reason`, `onset_fallback`, `source_resource`, `input_pointer`, `case_url`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 97**

- `id` = `FPX-049`
- `side` = `a`
- `instant` = `2021-11-07T05:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**Fila 98**

- `id` = `FPX-049`
- `side` = `b`
- `instant` = `2021-11-07T06:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**Qué conviene comprobar** · Si falta la hora, consulta el motivo en el campo onset_reason antes de concluir que no hay resultado.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Con qué frecuencia queda sin resolver el patrón «Direct Officer»?

La regla de BaZi para 正官格 da 12 resultados positivos, 320 negativos y 4 sin resolver.

Una regla de identificación de patrones y el recuento de resultados para todas las cartas de entrada.

[rules](https://prcrecluse.github.io/fatepal/es/datasets/#rules) · [Abrir el programa correspondiente (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Archivo · `fatepal-rule-evidence/rules.parquet`
- Filas 147 · Partición `test` · Configuración `rules`
- Campos de búsqueda · `system + rule`
- Nombres de las columnas · `system`, `rule`, `name`, `group`, `aliases`, `english`, `positive_sides`, `negative_sides`, `unresolved_sides`, `changed_pairs`, `observed_statuses`, `description`, `engine_source`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 1**

- `system` = `bazi`
- `rule` = `officer`
- `name` = `正官格`
- `positive_sides` = `12`
- `negative_sides` = `320`
- `unresolved_sides` = `4`

**Qué conviene comprobar** · Las cifras describen una selección de casos de prueba. No permiten estimar la frecuencia del patrón en la población.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Cambia el resultado de la regla al mover el inicio del día?

En FPX-001, la carta A cumple las condiciones de la regla 傷官格. La carta B queda fuera de esas condiciones.

La evaluación de una regla en una de las dos cartas de un par.

[evaluations](https://prcrecluse.github.io/fatepal/es/datasets/#evaluations) · [Abrir el programa correspondiente (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Archivo · `fatepal-rule-evidence/evaluations.parquet`
- Filas 49.392 · Partición `test` · Configuración `evaluations`
- Campos de búsqueda · `id + side + system + rule`
- Nombres de las columnas · `id`, `side`, `system`, `rule`, `name`, `status`, `outcome`, `basis`, `field_count`, `status_changed`, `other_status`, `is_witness`, `topic`, `date`, `time`, `offset`, `solar`, `midnight`, `instant`, `timing_warning`, `instance_count`, `has_closest`, `fields`, `scope`, `root_document`, `root_sha256`, `replay`, `result_json`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 8**

- `id` = `FPX-001`
- `side` = `a`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `match`
- `other_status` = `outside`
- `status_changed` = `true`

**Fila 155**

- `id` = `FPX-001`
- `side` = `b`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `outside`
- `other_status` = `match`
- `status_changed` = `true`

**Qué conviene comprobar** · El cambio se refleja en ambas cartas. Cuenta cada combinación de par y regla una sola vez.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

## FatePal Chart Studies · Búsqueda inversa, palacios y casas

Versión `reports-v1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar la guía de campos](https://github.com/PRCrecluse/fatepal/blob/reports-v1.0.0/huggingface/studies/FIELDS.md) · [Código fuente](https://github.com/PRCrecluse/fatepal/tree/reports-v1.0.0/huggingface)

[Descargar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/SHA256SUMS)

SHA-256 · `fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b`

### ¿Cómo pueden dos búsquedas dar 41 coincidencias en un intervalo de 21 minutos?

FPW-004.1 coincide con 20 minutos distintos del reloj local y FPW-004.2 con 21. Entre ambas búsquedas se cubren 42 instantes en UTC.

Una búsqueda inversa con un objetivo y un intervalo horario definidos.

[pillar_reverse](https://prcrecluse.github.io/fatepal/es/datasets/#pillar_reverse) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal/es/reverse-bazi/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Archivo · `fatepal-chart-studies/pillar_reverse.parquet`
- Filas 73 · Partición `test` · Configuración `pillar_reverse`
- Campos de búsqueda · `id`
- Nombres de las columnas · `id`, `source`, `window_id`, `query_json`, `status`, `error_code`, `cli_exit`, `target`, `solar`, `midnight`, `wall_minutes`, `gap_minutes`, `fold_minutes`, `instants`, `checked`, `unsupported`, `matching_minutes`, `matching_instants`, `probe_status`, `probe_candidates`, `segments`, `anomalies`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 16**

- `id` = `FPW-004.1`
- `target` = `辛丑 戊戌 己未 甲子`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `20`
- `matching_instants` = `20`

**Fila 17**

- `id` = `FPW-004.2`
- `target` = `辛丑 戊戌 己未 乙丑`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `21`
- `matching_instants` = `22`

**Qué conviene comprobar** · Un mismo minuto del reloj puede coincidir con ambos objetivos. Si sumas las dos cifras, contarás dos veces los minutos que tienen en común.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Puede haber una transformación en un palacio sin estrellas principales?

Tanto en FPX-002-B como en FPX-020-B, el Palacio de la Pareja toma prestadas las estrellas principales del palacio opuesto. Solo en el segundo caso hay una transformación en el propio Palacio de la Pareja.

Un palacio y la fuente en la que se basa su lectura.

[ziwei_borrowing](https://prcrecluse.github.io/fatepal/es/datasets/#ziwei_borrowing) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal/es/palaces/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Archivo · `fatepal-chart-studies/ziwei_borrowing.parquet`
- Filas 1500 · Partición `test` · Configuración `ziwei_borrowing`
- Campos de búsqueda · `chart_id + palace_index`
- Nombres de las columnas · `chart_id`, `aliases`, `chart_sha256`, `palace_index`, `palace`, `native_name`, `stem`, `branch`, `is_life`, `is_body`, `empty`, `trines`, `opposite`, `major_stars`, `minor_stars`, `auxiliary_stars`, `local_change_refs`, `chapter`, `chapter_id`, `rule`, `mode`, `source_index`, `source_pointer`, `source_names`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 47**

- `chart_id` = `FPX-002-B`
- `palace_index` = `10`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `4`
- `source_names` = `["天同","太陰"]`
- `local_change_refs` = `[]`

**Fila 472**

- `chart_id` = `FPX-020-B`
- `palace_index` = `3`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `9`
- `source_names` = `["廉貞","貪狼"]`
- `local_change_refs` = `["/palaces/3/minorStars/0/transformation"]`

**Qué conviene comprobar** · Distingue el palacio que estudias del palacio donde están las estrellas prestadas.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Por qué Saturno está en la casa 7 en un sistema y en la casa 6 en el otro?

En FPX-051-A, el sistema de signo entero sitúa a Saturno en la casa 7. Con casas iguales, queda en la casa 6, justo antes de la siguiente cúspide.

Un astro de una misma carta según dos sistemas de casas.

[house_placements](https://prcrecluse.github.io/fatepal/es/datasets/#house_placements) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal/es/houses/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Archivo · `fatepal-chart-studies/house_placements.parquet`
- Filas 2880 · Partición `test` · Configuración `house_placements`
- Campos de búsqueda · `chart_id + body`
- Nombres de las columnas · `chart_id`, `aliases`, `utc`, `latitude`, `longitude`, `body`, `body_index`, `changed`, `asc_deg`, `body_deg`, `whole_house`, `equal_house`, `whole_margin_deg`, `equal_margin_deg`, `reference_asc_deg`, `reference_body_deg`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 527**

- `chart_id` = `FPX-051-A`
- `body` = `Saturn`
- `asc_deg` = `150.51489059931964`
- `body_deg` = `330.51340970589524`
- `whole_house` = `7`
- `equal_house` = `6`

**Qué conviene comprobar** · Usa la longitud sin redondear para comprobar si el astro ha cruzado la cúspide.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

## FatePal Timing · Ciclos de suerte, niveles temporales y tránsitos

Versión `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar la guía de campos](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/huggingface/timing/FIELDS.md) · [Código fuente](https://github.com/PRCrecluse/fatepal/tree/timing-data-v1.0.0/huggingface)

[Descargar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/SHA256SUMS)

SHA-256 · `f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684`

Todas las tablas de cálculos temporales toman como referencia el 9 de agosto de 2025 a las 12:00 (UTC+08:00). Los segundos de la hora de nacimiento solo varían en la tabla que recorre el minuto segundo a segundo.

### ¿Puede el año por sí solo llevar a elegir el ciclo de diez años equivocado?

En FPX-103-A, la tabla anual indica el ciclo 2. Si se tiene en cuenta el instante preciso del cambio, en la fecha de referencia sigue vigente el ciclo 1.

Un registro de nacimiento evaluado en la fecha de referencia común.

[endpoints](https://prcrecluse.github.io/fatepal/es/datasets/#endpoints) · [Abrir el programa correspondiente (EN)](https://prcrecluse.github.io/fatepal/luck-cycle/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Archivo · `fatepal-timing/endpoints.parquet`
- Filas 336 · Partición `test` · Configuración `endpoints`
- Campos de búsqueda · `endpoint_id`
- Nombres de las columnas · `endpoint_id`, `pair_id`, `side`, `topic`, `birth_date`, `birth_time`, `offset_min`, `zone`, `gender`, `longitude`, `latitude`, `solar`, `midnight`, `birth_utc`, `fold_occurrence`, `candidate_offsets_min`, `pillar_clock`, `pillars`, `seconds_calculated`, `distinct_onsets`, `runs`, `cycle_status`, `cycle_reason`, `first_onset`, `cycle_table`, `annual_pair`, `cycle_phase`, `cycle_index`, `active_cycle`, `year_cycle_index`, `year_label_matches`, `cycle_basis`, `branch_ids`, `ziwei_clock`, `placement_date`, `lunar_year`, `lunar_month`, `lunar_day`, `leap`, `hour_index`, `nominal_age`, `ziwei`, `natal`, `in_orb_count`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**[Fila 205](https://prcrecluse.github.io/fatepal/timing-data/#FPX-103-A/cycle)**

- `endpoint_id` = `FPX-103-A`
- `first_onset` = `2015-09-05 16:22:00`
- `cycle_phase` = `ACTIVE`
- `year_cycle_index` = `2`
- `cycle_index` = `1`
- `active_cycle` = `甲申`

**Qué conviene comprobar** · El año de inicio no especifica el mes, el día ni la hora del cambio de ciclo.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Puede un segundo adelantar casi una hora el inicio teórico del ciclo?

En FPX-002-A, al cambiar el segundo de nacimiento de 10 a 11, el inicio del ciclo pasa de las 20:08:10 a las 19:08:11 del mismo día.

Un segundo posible dentro del minuto de nacimiento registrado.

[birth_seconds](https://prcrecluse.github.io/fatepal/es/datasets/#birth_seconds) · [Abrir el programa correspondiente (EN)](https://prcrecluse.github.io/fatepal/birth-seconds/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Archivo · `fatepal-timing/birth_seconds.parquet`
- Filas 20.160 · Partición `test` · Configuración `birth_seconds`
- Campos de búsqueda · `endpoint_id + second`
- Nombres de las columnas · `endpoint_id`, `pair_id`, `side`, `second`, `run_index`, `local`, `utc`, `pillar_clock`, `pillars`, `status`, `reason`, `jie`, `jie_utc`, `interval_seconds`, `remainder_seconds`, `forward`, `years`, `months`, `days`, `hours`, `onset`, `first_cycle`, `engine_start_age`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**[Fila 131](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/10)**

- `endpoint_id` = `FPX-002-A`
- `second` = `10`
- `interval_seconds` = `401670`
- `remainder_seconds` = `0`
- `onset` = `2001-09-15 20:08:10`

**[Fila 132](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/11)**

- `endpoint_id` = `FPX-002-A`
- `second` = `11`
- `interval_seconds` = `401669`
- `remainder_seconds` = `29`
- `onset` = `2001-09-15 19:08:11`

**Qué conviene comprobar** · La conversión descarta cualquier resto inferior a 30 segundos. La hora de nacimiento registrada también avanza un segundo.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Lleva una estrella la misma transformación en todos los niveles temporales?

En FPX-002-A, 武曲 lleva la transformación 權 en la carta natal y 科 en el nivel mensual.

Una transformación en un nivel temporal de Zi Wei.

[ziwei_layers](https://prcrecluse.github.io/fatepal/es/datasets/#ziwei_layers) · [Abrir el programa correspondiente (EN)](https://prcrecluse.github.io/fatepal/ziwei-timing/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Archivo · `fatepal-timing/ziwei_layers.parquet`
- Filas 6720 · Partición `test` · Configuración `ziwei_layers`
- Campos de búsqueda · `endpoint_id + layer + mark`
- Nombres de las columnas · `endpoint_id`, `pair_id`, `side`, `target_date`, `nominal_age`, `layer`, `state`, `layer_pair`, `seat_index`, `seat_name`, `seat_branch`, `seat_ref`, `proof_json`, `mark`, `star`, `star_key`, `star_index`, `natal_palace`, `layer_palace`, `natal_mark`, `star_ref`, `natal_mark_ref`, `rule_ref`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**[Fila 42](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/natal/quan)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `natal`
- `mark` = `權`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `命宮`

**[Fila 59](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/monthly/ke)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `monthly`
- `mark` = `科`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `田宅`

**Qué conviene comprobar** · Al comparar los nombres de los palacios, conserva tanto la estrella como su nivel temporal.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Está Venus dentro del límite de 6°?

Para el aspecto entre Venus en tránsito y Saturno natal, FPX-082-B queda apenas dentro del límite y FPX-034-A apenas fuera. Las dos desviaciones redondeadas dan 6,000°.

Un astro en tránsito emparejado con un punto fijo de la carta natal.

[transit_aspects](https://prcrecluse.github.io/fatepal/es/datasets/#transit_aspects) · [Abrir el programa correspondiente (EN)](https://prcrecluse.github.io/fatepal/transit-aspects/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Archivo · `fatepal-timing/transit_aspects.parquet`
- Filas 40.320 · Partición `test` · Configuración `transit_aspects`
- Campos de búsqueda · `endpoint_id + transit + natal`
- Nombres de las columnas · `endpoint_id`, `pair_id`, `side`, `row_index`, `target_utc`, `transit`, `natal`, `aspect`, `angle_deg`, `transit_deg`, `natal_deg`, `separation_deg`, `signed_error_deg`, `deviation_deg`, `margin_deg`, `in_orb`, `nearest_tie`, `motion`, `speed_deg_day`, `orb_rate_deg_day`, `trend`, `phase`, `refs`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**[Fila 19.590](https://prcrecluse.github.io/fatepal/timing-data/#FPX-082-B/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-082-B`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `5.999993658385904`
- `in_orb` = `true`
- `phase` = `applying`

**[Fila 7944](https://prcrecluse.github.io/fatepal/timing-data/#FPX-034-A/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-034-A`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `6.000308333624105`
- `in_orb` = `false`
- `phase` = `null`

**Qué conviene comprobar** · Compara la desviación sin redondear con el límite antes de darle formato para mostrarla. El valor límite está incluido.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

## FatePal Pillar Index · Índice de los Cuatro Pilares por minuto

Versión `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar la guía de campos](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/FIELDS.md) · [Código fuente](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/huggingface)

[Descargar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/SHA256SUMS)

SHA-256 · `2491052e252f5969feaa967e8392eb84410fab93c05b075841f6093d49490467`

### Si cada búsqueda da 123 minutos, ¿cuántos coinciden?

Para 甲辰 丁卯 戊戌 庚申, tanto la búsqueda por hora civil como la de hora solar aparente dan 123 minutos. Hay 112 minutos en común, así que al eliminar los duplicados quedan 134 minutos distintos.

Un intervalo continuo en el que los Cuatro Pilares se mantienen constantes en cada una de las cuatro configuraciones.

[intervals](https://prcrecluse.github.io/fatepal/es/datasets/#intervals) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal/es/pillar-index/#qingming) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/FatePal-Clock-Overlap.ipynb)

- Archivo · `fatepal-pillar-index/intervals.parquet`
- Filas 1.866.256 · Partición `test` · Configuración `intervals`
- Campos de búsqueda · `start`
- Nombres de las columnas · `start`, `stop`, `minutes`, `solar_23`, `solar_00`, `civil_23`, `civil_00`

#### Comparar los dos horarios

1900–2099 · 120° E · UTC+08:00 · Cambio de día a las 23:00 · Sin horario de verano

El gráfico muestra la hora civil e incluye el primer y el último minuto indicados.

| Comparar los dos horarios | 2024-04-04 | 2084-03-20 | min |
| --- | --- | --- | ---: |
| Hora civil | 15:00–15:02 | 15:00–16:59 | 123 |
| Hora solar aparente | 15:03–15:05 | 15:08–17:07 | 123 |
| En ambas | — | 15:08–16:59 | 112 |
| En al menos una | 15:00–15:05 | 15:00–17:07 | 134 |
| En una sola | 15:00–15:05 | 15:00–15:07 · 17:00–17:07 | 22 |

El 4 de abril de 2024, los intervalos de 3 minutos son consecutivos y no se solapan. El 20 de marzo de 2084, ambos resultados coinciden de 15:08 a 16:59, un total de 112 minutos.

[Comparar los dos horarios · JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 1.159.606**

- `start` = `2024-04-04T15:00`
- `stop` = `2024-04-04T15:03`
- `minutes` = `3`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Fila 1.159.607**

- `start` = `2024-04-04T15:03`
- `stop` = `2024-04-04T15:06`
- `minutes` = `3`
- `civil_23` = `甲辰 戊辰 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 戊辰 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Fila 1.719.053**

- `start` = `2084-03-20T15:00`
- `stop` = `2084-03-20T15:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Fila 1.719.054**

- `start` = `2084-03-20T15:08`
- `stop` = `2084-03-20T17:00`
- `minutes` = `112`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Fila 1.719.055**

- `start` = `2084-03-20T17:00`
- `stop` = `2084-03-20T17:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 辛酉`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 辛酉`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Qué conviene comprobar** · La tabla incluye el minuto inicial start y excluye el final stop. El 20 de marzo de 2084, el pilar de la hora cambia a las 17:00 según la hora civil. Con la hora solar aparente coincide hasta las 17:07 inclusive.

[¿Cómo es posible que dos intervalos de 14 minutos no tengan ni un minuto en común?](https://prcrecluse.github.io/fatepal/es/pillar-index/#apart) · [Método y datos](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

## FatePal MCP Clock Settings for BaZi and Zi Wei · Perfiles horarios

Versión `1.1.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar la guía de campos](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/CLOCKS.md) · [Código fuente](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Descargar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Descomprime primero el archivo completo. Cada carpeta contiene la descripción de los datos, la información de la licencia y las sumas de comprobación.

### ¿BaZi y Zi Wei usan el mismo segundo?

En FPX-001-A con solar_23, BaZi usa las 23:42:36 y Zi Wei las 23:42:37. Ambos instantes pertenecen a la hora 子. Mover el cambio de día a medianoche modifica el pilar del día.

Una entrada fija calculada con uno de los cuatro perfiles horarios.

[clock_settings](https://prcrecluse.github.io/fatepal/es/datasets/#clock_settings) · [Abrir el programa correspondiente (EN)](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- Archivo · `fatepal-mcp-clock-settings/settings.parquet`
- Filas 1236 · Partición `test` · Configuración `settings`
- Campos de búsqueda · `input_id + profile`
- Nombres de las columnas · `input_id`, `example`, `profile`, `date`, `time`, `offset`, `longitude`, `latitude`, `gender`, `utc`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `pillars`, `life`, `body`, `onset_status`, `ziwei_sha256`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 1**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**Fila 2**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**Fila 3**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**Fila 4**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**Qué conviene comprobar** · Comprueba los segundos antes de agrupar por horas. Una misma rama puede ocultar una diferencia de un segundo.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Cómo encuentro el perfil horario de una de las cartas del par?

FPX-001-A y FPX-001-B comparten el identificador de entrada. A usa civil_00 y B usa civil_23. Para enlazar con la tabla de perfiles, combina input_id y profile.

La relación de un caso con su identificador de entrada y su perfil horario.

[clock_references](https://prcrecluse.github.io/fatepal/es/datasets/#clock_references) · [Abrir el programa correspondiente (EN)](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- Archivo · `fatepal-mcp-clock-settings/references.parquet`
- Filas 371 · Partición `test` · Configuración `references`
- Campos de búsqueda · `case`
- Nombres de las columnas · `case`, `input_id`, `profile`, `zone`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 1**

- `case` = `FPX-001-A`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `zone` = `null`

**Fila 2**

- `case` = `FPX-001-B`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `zone` = `null`

**Qué conviene comprobar** · Un campo zone vacío no implica que se use UTC. Consulta el desfase respecto a UTC en la tabla de perfiles.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

## FatePal Repeated Birth Times for BaZi, Zi Wei and Western Astrology · Horas locales repetidas

Versión `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar la guía de campos](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/REPEATED.md) · [Código fuente](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Descargar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Descomprime primero el archivo completo. Cada carpeta contiene la descripción de los datos, la información de la licencia y las sumas de comprobación.

### ¿Cambian las tres cartas cuando se atrasa el reloj?

En las dos lecturas de las 01:00 de FPX-049, según la hora civil, coinciden los Cuatro Pilares y los palacios de la Vida y del Cuerpo. Cambia el signo ascendente. Tanto en inglés como en chino cambian 13 capítulos.

Comparación de las dos apariciones de un mismo minuto local con el mismo perfil.

[repeat_comparisons](https://prcrecluse.github.io/fatepal/es/datasets/#repeat_comparisons) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal/es/repeated-time/#repeat=FPX-049-0100-civil_00)

- Archivo · `fatepal-repeated-birth-times/comparisons.parquet`
- Filas 2640 · Partición `test` · Configuración `comparisons`
- Campos de búsqueda · `id + time + profile`
- Nombres de las columnas · `id`, `time`, `profile`, `sample`, `pillars`, `life`, `body`, `rising`, `placement`, `angle`, `meridian`, `en_text`, `en_cited`, `en_evidence_only`, `en_chapters`, `zh_text`, `zh_cited`, `zh_evidence_only`, `zh_chapters`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `pillars` = `false`
- `life` = `false`
- `body` = `false`
- `rising` = `true`
- `zh_text` = `13`
- `en_text` = `13`

**Fila 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `solar_00`
- `pillars` = `true`
- `life` = `true`
- `body` = `true`
- `rising` = `true`
- `zh_text` = `39`
- `en_text` = `37`

**Qué conviene comprobar** · En las columnas de diferencias, false indica que los valores coinciden. Cuenta los capítulos por separado para cada idioma.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Qué minutos aparecen dos veces cuando se atrasa el reloj?

En Nueva York se repitió la franja de 01:00 a 01:59 el 7 de noviembre de 2021. En Auckland se repitió la de 02:00 a 02:59 el 7 de abril de 2024. Cada franja incluye 60 minutos.

Una franja que se repite en una fecha y zona horaria concretas.

[repeat_windows](https://prcrecluse.github.io/fatepal/es/datasets/#repeat_windows) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal/es/repeated-time/#repeat=FPX-049-0100-civil_00) · [FPX-072 · 02:53](https://prcrecluse.github.io/fatepal/es/repeated-time/#repeat=FPX-072-0253-solar_00)

- Archivo · `fatepal-repeated-birth-times/windows.parquet`
- Filas 24 · Partición `test` · Configuración `windows`
- Campos de búsqueda · `id`
- Nombres de las columnas · `id`, `zone`, `date`, `latitude`, `longitude`, `gender`, `sample`, `first`, `last`, `minutes`, `earlier_offset`, `later_offset`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 1**

- `id` = `FPX-049`
- `zone` = `America/New_York`
- `date` = `2021-11-07`
- `first` = `01:00`
- `last` = `01:59`
- `minutes` = `60`
- `earlier_offset` = `-4`
- `later_offset` = `-5`

**Fila 24**

- `id` = `FPX-072`
- `zone` = `Pacific/Auckland`
- `date` = `2024-04-07`
- `first` = `02:00`
- `last` = `02:59`
- `minutes` = `60`
- `earlier_offset` = `13`
- `later_offset` = `12`

**Qué conviene comprobar** · El recuento incluye el primer minuto y el último. Usa el desfase horario vigente en ese lugar en la fecha indicada.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Cuál de las dos lecturas de las 01:00 se usó para la carta?

En FPX-049, las primeras 01:00 equivalen a las 05:00 UTC, con ascendente en Leo. Las segundas equivalen a las 06:00 UTC, con ascendente en Virgo. El pilar de la hora es 乙丑 en ambos casos.

Una aparición de la hora local, su perfil y los resultados de la carta.

[repeat_readings](https://prcrecluse.github.io/fatepal/es/datasets/#repeat_readings) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal/es/repeated-time/#repeat=FPX-049-0100-civil_00)

- Archivo · `fatepal-repeated-birth-times/readings.parquet`
- Filas 5280 · Partición `test` · Configuración `readings`
- Campos de búsqueda · `id + time + profile + side`
- Nombres de las columnas · `id`, `time`, `profile`, `side`, `zone`, `date`, `offset`, `utc`, `bazi_clock`, `ziwei_clock`, `placement_date`, `pillars`, `life`, `body`, `ascendant`, `rising`, `midheaven`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `A`
- `offset` = `-4`
- `utc` = `2021-11-07T05:00:00Z`
- `rising` = `Leo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**Fila 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `B`
- `offset` = `-5`
- `utc` = `2021-11-07T06:00:00Z`
- `rising` = `Virgo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**Qué conviene comprobar** · Distingue las dos lecturas con A y B y conserva el desfase horario. La hora local por sí sola coincide con dos filas.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Por qué cambia el ascendente si el reloj marca la misma hora?

Las dos lecturas de las 01:00 de FPX-049 dan longitudes eclípticas del ascendente de unos 146,54° y 158,35°. Quedan a ambos lados del límite de signo de 150°.

Un cálculo de referencia independiente para uno de los dos instantes.

[repeat_reference](https://prcrecluse.github.io/fatepal/es/datasets/#repeat_reference) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal/es/repeated-time/#repeat=FPX-049-0100-civil_00)

- Archivo · `fatepal-repeated-birth-times/reference.parquet`
- Filas 2640 · Partición `test` · Configuración `reference`
- Campos de búsqueda · `id + time + side`
- Nombres de las columnas · `id`, `time`, `side`, `date`, `zone`, `offset`, `utc`, `solar_clock`, `sun_deg`, `asc_deg`, `mc_deg`, `rising`, `civil_pillars`, `solar_pillars`, `civil_date`, `solar_date`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `A`
- `utc` = `2021-11-07T05:00:00Z`
- `solar_clock` = `2021-11-07T00:20:18.497`
- `asc_deg` = `146.5379791`
- `rising` = `Leo`

**Fila 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `B`
- `utc` = `2021-11-07T06:00:00Z`
- `solar_clock` = `2021-11-07T01:20:18.352`
- `asc_deg` = `158.3503945`
- `rising` = `Virgo`

**Qué conviene comprobar** · Comprueba los dos instantes en UTC antes de interpretar los ángulos redondeados. La referencia y la carta se calculan por separado.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

## FatePal Zi Wei Dou Shu Palaces and Star Placements · Palacios y estrellas de Zi Wei

Versión `1.1.0` · [MIT](https://opensource.org/license/mit) · [Consultar la guía de campos](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/PALACES.md) · [Código fuente](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Descargar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Descomprime primero el archivo completo. Cada carpeta contiene la descripción de los datos, la información de la licencia y las sumas de comprobación.

### ¿Dónde está Wen Chang para un mes y una rama horaria dados?

En el primer mes, a la hora 丑, Wen Chang está en 酉. En el séptimo mes, a la hora 未, está en 卯. En ambos casos el palacio de la Riqueza está en 酉.

Una de las 144 combinaciones de mes y rama horaria usadas para situar las estrellas.

[placements](https://prcrecluse.github.io/fatepal/es/datasets/#placements) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#ZW-07-07)

- Archivo · `fatepal-ziwei-palaces/placements.parquet`
- Filas 144 · Partición `test` · Configuración `placements`
- Campos de búsqueda · `id`
- Nombres de las columnas · `id`, `month`, `hour`, `life`, `siblings`, `spouse`, `children`, `wealth`, `health`, `travel`, `friends`, `career`, `home`, `fortune`, `parents`, `body`, `zuofu`, `youbi`, `wenchang`, `wenqu`, `dikong`, `dijie`, `bodyIn`, `zuofuIn`, `youbiIn`, `wenchangIn`, `wenquIn`, `dikongIn`, `dijieIn`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 2**

- `id` = `ZW-01-01`
- `month` = `1`
- `hour` = `丑`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `wealth` = `酉`

**Fila 80**

- `id` = `ZW-07-07`
- `month` = `7`
- `hour` = `未`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `wealth` = `酉`

**Qué conviene comprobar** · Determina el mes según la convención lunar de la carta. El número del mes gregoriano no basta.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Bastan los palacios de la Vida y del Cuerpo para identificar la hora?

Con la Vida en 丑 y el Cuerpo en 卯 quedan dos opciones. Si el Cuerpo pasa a 辰, ninguna disposición encaja en este modelo.

Un par de ramas ordenado por Vida y Cuerpo.

[life_body](https://prcrecluse.github.io/fatepal/es/datasets/#life_body) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#pair) · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#ZW-07-07)

- Archivo · `fatepal-ziwei-palaces/life_body.parquet`
- Filas 144 · Partición `test` · Configuración `life_body`
- Campos de búsqueda · `life + body`
- Nombres de las columnas · `life`, `body`, `count`, `first`, `second`, `firstWenchang`, `secondWenchang`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 16**

- `life` = `丑`
- `body` = `卯`
- `count` = `2`
- `first` = `ZW-01-01`
- `second` = `ZW-07-07`
- `firstWenchang` = `酉`
- `secondWenchang` = `卯`

**Fila 17**

- `life` = `丑`
- `body` = `辰`
- `count` = `0`
- `first` = `null`
- `second` = `null`
- `firstWenchang` = `null`
- `secondWenchang` = `null`

**Qué conviene comprobar** · El valor cero indica datos incompatibles. Que los campos de candidatos estén vacíos también es un resultado válido.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Qué opción queda al añadir la posición de Wen Chang?

Con la Vida en 丑 y el Cuerpo en 卯, Wen Chang en 酉 apunta a ZW-01-01 y en 卯 a ZW-07-07. En 未 quedan descartadas ambas.

Una combinación de las ramas de la Vida, el Cuerpo y Wen Chang.

[triplets](https://prcrecluse.github.io/fatepal/es/datasets/#triplets) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#resolved) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#ZW-07-07)

- Archivo · `fatepal-ziwei-palaces/triplets.parquet`
- Filas 1728 · Partición `test` · Configuración `triplets`
- Campos de búsqueda · `life + body + wenchang`
- Nombres de las columnas · `life`, `body`, `wenchang`, `status`, `id`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 190**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `status` = `unique`
- `id` = `ZW-01-01`

**Fila 184**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `status` = `unique`
- `id` = `ZW-07-07`

**Fila 188**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `未`
- `status` = `wenchang-conflict`
- `id` = `null`

**Qué conviene comprobar** · Wen Chang es una estrella. Distingue la rama en la que se encuentra del nombre del palacio que la contiene.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Qué dos campos permiten distinguir las 144 disposiciones?

Los palacios de la Vida y de los Hermanos dan 12 patrones con 12 candidatos por patrón. El palacio de la Vida y Zuo Fu dan 144 patrones con un candidato cada uno.

Dos campos observables y el número de candidatos que queda para cada lectura.

[observation_pairs](https://prcrecluse.github.io/fatepal/es/datasets/#observation_pairs) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#pair)

- Archivo · `fatepal-ziwei-palaces/observation_pairs.parquet`
- Filas 325 · Partición `test` · Configuración `observation_pairs`
- Campos de búsqueda · `a + b`
- Nombres de las columnas · `a`, `b`, `patterns`, `remaining`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 1**

- `a` = `life`
- `b` = `siblings`
- `patterns` = `12`
- `remaining` = `12`

**Fila 13**

- `a` = `life`
- `b` = `zuofu`
- `patterns` = `144`
- `remaining` = `1`

**Qué conviene comprobar** · El número de patrones mide la capacidad de distinguir casos en el modelo. No indica su frecuencia en la población.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Cuándo hacen falta las tres pistas?

Al elegir dos de los campos body, bodyIn y youbiIn, quedan 2, 3 o 4 candidatos según el par. Con los tres queda uno.

Tres campos que solo distinguen todas las disposiciones si se usan juntos.

[minimal_triples](https://prcrecluse.github.io/fatepal/es/datasets/#minimal_triples) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#triple)

- Archivo · `fatepal-ziwei-palaces/minimal_triples.parquet`
- Filas 5 · Partición `test` · Configuración `minimal_triples`
- Campos de búsqueda · `a + b + c`
- Nombres de las columnas · `a`, `b`, `c`, `ab`, `ac`, `bc`, `abc`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 1**

- `a` = `body`
- `b` = `bodyIn`
- `c` = `youbiIn`
- `ab` = `2`
- `ac` = `3`
- `bc` = `4`
- `abc` = `1`

**Qué conviene comprobar** · body indica una rama. bodyIn y youbiIn indican los nombres de los palacios en los que se encuentran el Cuerpo y You Bi.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Puede cambiar el mes de cálculo si la rama de la hora sigue igual?

Ambas cartas de FPX-009 usan la hora 子. La fecha para Zi Wei pasa del 10 al 11 de septiembre de 2007. El mes usado para situar las estrellas pasa del 7 al 8.

Un ejemplo fechado vinculado a la disposición correspondiente.

[palace_reference](https://prcrecluse.github.io/fatepal/es/datasets/#palace_reference) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal-mcp/es/#FPX-009-A)

- Archivo · `fatepal-ziwei-palaces/reference.parquet`
- Filas 768 · Partición `test` · Configuración `reference`
- Campos de búsqueda · `sample`
- Nombres de las columnas · `sample`, `id`, `placementDate`, `hourIndex`, `rolledDate`, `lunarMonth`, `lunarDay`, `isLeap`, `leapRule`, `month`, `hour`, `life`, `body`, `wenchang`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 449**

- `sample` = `FPX-009-A`
- `id` = `ZW-07-00`
- `placementDate` = `2007-09-10`
- `month` = `7`
- `hour` = `子`
- `life` = `申`
- `body` = `申`
- `wenchang` = `戌`

**Fila 450**

- `sample` = `FPX-009-B`
- `id` = `ZW-08-00`
- `placementDate` = `2007-09-11`
- `month` = `8`
- `hour` = `子`
- `life` = `酉`
- `body` = `酉`
- `wenchang` = `戌`

**Qué conviene comprobar** · Comprueba el cambio de día antes de convertir la fecha al calendario lunar. El reloj marca la misma hora en ambas cartas.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

### ¿Qué cambio desplaza a Wen Chang?

En FPX-009 cambia el mes y se desplazan la Vida y el Cuerpo, mientras que Wen Chang conserva su posición. En FPX-025 cambia la hora y se desplazan los tres.

Un par de casos con los dos identificadores de disposición y las posiciones que cambian.

[palace_charts](https://prcrecluse.github.io/fatepal/es/datasets/#palace_charts) · [Abrir el programa correspondiente](https://prcrecluse.github.io/fatepal-mcp/es/#FPX-009-A) · [FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/es/#FPX-025-A)

- Archivo · `fatepal-ziwei-palaces/chart_pairs.parquet`
- Filas 168 · Partición `test` · Configuración `chart_pairs`
- Campos de búsqueda · `case`
- Nombres de las columnas · `case`, `a_ref`, `b_ref`, `a_id`, `b_id`, `change`, `life_changed`, `body_changed`, `wenchang_changed`

Solo se muestran algunos campos. Las filas se numeran a partir de 1 según su orden en el archivo Parquet del ZIP.

**Fila 9**

- `case` = `FPX-009`
- `a_ref` = `449`
- `b_ref` = `450`
- `a_id` = `ZW-07-00`
- `b_id` = `ZW-08-00`
- `change` = `month`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `false`

**Fila 25**

- `case` = `FPX-025`
- `a_ref` = `481`
- `b_ref` = `482`
- `a_id` = `ZW-01-01`
- `b_id` = `ZW-01-00`
- `change` = `hour`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `true`

**Qué conviene comprobar** · a_ref y b_ref son números de fila que empiezan en 1 en la tabla de referencia con fechas. Resta 1 para obtener el índice de Python.

#### Reproducir el ejemplo

Descomprime el ZIP. Con el paquete datasets de Python instalado, ejecuta el código en la carpeta donde está el archivo Parquet elegido. El código lee el archivo local y cuenta desde cero.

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

## Cómo combinar las tablas

En Rule Evidence, los valores del campo side están en minúsculas. Pásalos a mayúsculas para cruzarlos con las tablas de cálculos temporales. En Chart Studies, crea una fila por cada elemento de la lista aliases antes de combinar las tablas. Los intervalos de nacimiento usan su propio sistema de identificadores.

## Fuente y reutilización

Antes de ejecutar un script, comprueba la integridad del archivo con SHA256SUMS. Consulta los avisos sobre materiales de terceros.

Cita el nombre del conjunto de datos, la versión, la configuración, los identificadores de fila y la fuente original. Si el resultado depende del tiempo, indica también la zona horaria y los ajustes del cálculo.

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [Código fuente](https://github.com/PRCrecluse/fatepal)
