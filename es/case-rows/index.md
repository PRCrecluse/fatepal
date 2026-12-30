# ¿Qué filas sustentan una carta? · FatePal

Elige A o B en un par de ejemplos simulados. Sigue una misma entrada en BaZi, Zi Wei Dou Shu y astrología occidental para citar las filas exactas de cada archivo Parquet.

[Filas de origen](https://prcrecluse.github.io/fatepal/es/case-rows/) · [Guía de conjuntos de datos](https://prcrecluse.github.io/fatepal/es/datasets/) · [JSON](https://prcrecluse.github.io/fatepal/case-rows/index.json) · [CSV](https://prcrecluse.github.io/fatepal/case-rows/rows.csv)

## Diez tablas de origen · FPX-025-B

Usa el ID del par y el lado para las entradas, y el ID completo con el lado para los tiempos. Consulta aliases en cada tabla de palacios y casas por separado. Vincula las evaluaciones con sus definiciones mediante system y rule.

Los intervalos incluyen ambos extremos. Las posiciones en Python empiezan en 0 y las filas de la guía de datos empiezan en 1.

[FPX-025-B](https://prcrecluse.github.io/fatepal/es/case-rows/#FPX-025-B) · [Abrir carta (en)](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en&side=B) · [Consultar tiempos (en)](https://prcrecluse.github.io/fatepal/timing-data/#FPX-025-B/cycle)

Hora local · 2024-02-29 01:04 UTC+08:00 · 2024-02-28T17:04:00Z

Hora de BaZi · 2024-02-29T00:31:26 · 甲辰 丙寅 癸亥 壬子

| Parquet | Campos de búsqueda | Posición desde 0 | Fila desde 1 |
|---|---|---|---|
| [pairs](https://prcrecluse.github.io/fatepal/es/datasets/#pairs) | FPX-025 | 24 | 25 |
| [inputs](https://prcrecluse.github.io/fatepal/es/datasets/#inputs) | FPX-025 · b | 49 | 50 |
| [rules](https://prcrecluse.github.io/fatepal/es/datasets/#rules) | system + rule | 0–146 | 1–147 |
| [evaluations](https://prcrecluse.github.io/fatepal/es/datasets/#evaluations) | FPX-025 · b | 7203–7349 | 7204–7350 |
| [endpoints](https://prcrecluse.github.io/fatepal/es/datasets/#endpoints) | FPX-025-B | 49 | 50 |
| [birth_seconds](https://prcrecluse.github.io/fatepal/es/datasets/#birth_seconds) | FPX-025-B | 2940–2999 | 2941–3000 |
| [ziwei_layers](https://prcrecluse.github.io/fatepal/es/datasets/#ziwei_layers) | FPX-025-B | 980–999 | 981–1000 |
| [transit_aspects](https://prcrecluse.github.io/fatepal/es/datasets/#transit_aspects) | FPX-025-B | 5880–5999 | 5881–6000 |
| [ziwei_borrowing](https://prcrecluse.github.io/fatepal/es/datasets/#ziwei_borrowing) | FPX-001-A | 0–11 | 1–12 |
| [house_placements](https://prcrecluse.github.io/fatepal/es/datasets/#house_placements) | FPX-025-A | 240–249 | 241–250 |

## Cuatro casos que conviene revisar

### ¿Por qué hay dos identificadores de carta para una misma entrada?

Busca FPX-025-B en la lista aliases de cada tabla. La de palacios usa FPX-001-A en las posiciones 0–11. La de casas usa FPX-025-A en las posiciones 240–249. Solo 88 de las 336 entradas coinciden directamente con chart_id en ambas tablas. Al desplegar cada lista de alias por separado aparecen las 336.

[FPX-025-B](https://prcrecluse.github.io/fatepal/es/case-rows/#FPX-025-B)

### ¿Pueden dos resúmenes idénticos ocultar cambios de posición?

En FPX-022, al adelantar el cambio de día de medianoche a las 23:00, la fecha de Zi Wei pasa del 4 al 5 de octubre de 2020. Ambos resúmenes temporales muestran las mismas estrellas principales. Cuatro estrellas auxiliares cambian de sitio y afectan a siete palacios. Por ejemplo, 恩光 pasa de 僕役 en la posición 504 a 遷移 en la 517. Los resúmenes distinguen 124 cartas y la tabla de palacios distingue 125.

[FPX-022-B](https://prcrecluse.github.io/fatepal/es/case-rows/#FPX-022-B)

### ¿Qué reloj se adelanta un segundo?

En FPX-026-B se registraron las 03:04. En la posición 51 de inputs, BaZi usa las 02:57:15 y Zi Wei las 02:57:16. El valor 1 de clock_delta_seconds mide la diferencia entre esos dos relojes. Hay 11 entradas con esa diferencia.

[FPX-026-B](https://prcrecluse.github.io/fatepal/es/case-rows/#FPX-026-B)

### ¿Un inicio de ciclo vacío equivale a cero?

El 7 de noviembre de 2021 la 01:30 se repitió en Nueva York. En FPX-049, tanto a las 05:30 como a las 06:30 UTC, los cálculos discrepan en el pilar del mes, 戊戌 frente a 己亥. Deja vacío el inicio del ciclo. Las cuatro entradas de FPX-049 y FPX-053 suman 240 registros sin resultado en birth_seconds.

[FPX-049-B](https://prcrecluse.github.io/fatepal/es/case-rows/#FPX-049-B)

## Reproducir la consulta en tu equipo

Descomprime el kit e instala PyArrow. Coloca los cuatro ZIP originales en archives y ejecuta los comandos en la carpeta raíz del kit. También puedes indicar con --data la carpeta que contiene los conjuntos de datos extraídos.

[Kit sin conexión](https://github.com/PRCrecluse/fatepal/releases/download/case-rows-v1.0.0/FatePal-Case-Rows-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/case-rows-v1.0.0/huggingface/case-rows)

```sh
python case_rows.py --archives archives --endpoint FPX-025-B
python case_rows.py --archives archives --endpoint FPX-025-B --table ziwei_borrowing --row 0
python audit_rows.py --archives archives index.json
```

- [FatePal Chart Pairs](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · v1.5.0 · SHA-256 79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669
- [FatePal Rule Evidence](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · v1.5.0 · SHA-256 9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640
- [FatePal Timing](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · timing-data-v1.0.0 · SHA-256 f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684
- [FatePal Chart Studies](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · reports-v1.0.0 · SHA-256 fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b

Antes de ejecutar un script, comprueba la integridad del archivo con SHA256SUMS. Consulta los avisos sobre materiales de terceros.

## Fuente y reutilización

Los 168 pares comparten reglas y filas de cartas. Las diez tablas contienen 121.959 filas originales y se consultan 174.384 veces al contar las reutilizaciones. Los ejemplos simulados permiten comprobar cálculos y no acreditan la precisión de las predicciones.

Los colaboradores de FatePal han preparado las comparaciones a partir de las fuentes citadas. El programa usa la licencia MIT y las tablas derivadas usan CC BY 4.0.

FatePal · OpenFate Engineering · OpenFate · SylarLong & iztro contributors · 6tail · Donald Cross

[NOTICE](https://github.com/PRCrecluse/fatepal/blob/case-rows-v1.0.0/huggingface/case-rows/NOTICE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [GitHub](https://github.com/PRCrecluse/fatepal)

- [English · Source rows](https://prcrecluse.github.io/fatepal/case-rows/index.md)
- [简体中文 · 原始行号](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/index.md)
- [繁體中文 · 原始列號](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/index.md)
- [日本語 · 元データの行](https://prcrecluse.github.io/fatepal/ja/case-rows/index.md)
- [한국어 · 원본 행 찾기](https://prcrecluse.github.io/fatepal/ko/case-rows/index.md)
- [Tiếng Việt · Dòng dữ liệu gốc](https://prcrecluse.github.io/fatepal/vi/case-rows/index.md)
- [Bahasa Indonesia · Baris sumber](https://prcrecluse.github.io/fatepal/id/case-rows/index.md)
- [Deutsch · Quellzeilen](https://prcrecluse.github.io/fatepal/de/case-rows/index.md)
- [Português (Brasil) · Linhas de origem](https://prcrecluse.github.io/fatepal/pt-br/case-rows/index.md)
- [Español · Filas de origen](https://prcrecluse.github.io/fatepal/es/case-rows/index.md)
- [Français · Lignes sources](https://prcrecluse.github.io/fatepal/fr/case-rows/index.md)
- [Italiano · Righe di origine](https://prcrecluse.github.io/fatepal/it/case-rows/index.md)
