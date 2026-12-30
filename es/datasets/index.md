# ¿Qué conjunto de datos de FatePal responde a mi pregunta?

Compara siete conjuntos de datos abiertos sobre BaZi, Zi Wei Dou Shu y astrología occidental. Comprueba una fila concreta antes de descargar la tabla completa.

Elige un cálculo, revisa las filas de origen y ejecuta el ejemplo con Python o Hugging Face Datasets. Todos los ejemplos usan datos sintéticos.

[Guía de conjuntos de datos](https://prcrecluse.github.io/fatepal/es/datasets/) · [Código fuente](https://github.com/PRCrecluse/fatepal) · [Descargar las referencias de todas las tablas](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [Versión anterior con seis conjuntos](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

7 conjuntos de datos · 15 tablas de prueba · 1.990.194 filas en total

Una misma carta puede aparecer en varias tablas. El total incluye todas las filas, también las que corresponden a cartas repetidas. Estos datos sirven para probar el software y no permiten determinar la precisión de las predicciones.

[¿Cómo encontrar una carta en las diez tablas de origen?](https://prcrecluse.github.io/fatepal/es/case-rows/) · FPX-025-B

FatePal Pillar Index · [Buscar fechas por los Cuatro Pilares del BaZi, 1900–2099 · 120° E · UTC+08:00 · Sin horario de verano](https://prcrecluse.github.io/fatepal/es/pillar-index/) · [Comprobar las cinco filas originales](https://prcrecluse.github.io/fatepal/es/datasets/#intervals)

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

## FatePal Chart Pairs · Pares de cartas

Versión `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consultar la guía de campos](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [Código fuente](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Descargar ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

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

## Cómo combinar las tablas

En Rule Evidence, los valores del campo side están en minúsculas. Pásalos a mayúsculas para cruzarlos con las tablas de cálculos temporales. En Chart Studies, crea una fila por cada elemento de la lista aliases antes de combinar las tablas. Los intervalos de nacimiento usan su propio sistema de identificadores.

## Fuente y reutilización

Antes de ejecutar un script, comprueba la integridad del archivo con SHA256SUMS. Consulta los avisos sobre materiales de terceros.

Cita el nombre del conjunto de datos, la versión, la configuración, los identificadores de fila y la fuente original. Si el resultado depende del tiempo, indica también la zona horaria y los ajustes del cálculo.

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [Código fuente](https://github.com/PRCrecluse/fatepal)
