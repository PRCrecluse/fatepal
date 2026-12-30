# ¿Qué fechas coinciden con estos cuatro pilares?

Encuentra los minutos que coinciden con los Cuatro Pilares a 120° E, UTC+08:00. Compara la hora solar aparente y la civil, con cambio de día a las 23:00 o a medianoche.

120° E · UTC+08:00 · Sin horario de verano

[Buscar intervalos](https://prcrecluse.github.io/fatepal/es/pillar-index/)

[Qingming · 3 min](https://prcrecluse.github.io/fatepal/es/pillar-index/#qingming) · [Inicio de primavera · 1 min](https://prcrecluse.github.io/fatepal/es/pillar-index/#lichun) · [Hora Zi tardía](https://prcrecluse.github.io/fatepal/es/pillar-index/#zi) · [Junio · 2 h](https://prcrecluse.github.io/fatepal/es/pillar-index/#june) · [Dos intervalos de 14 min](https://prcrecluse.github.io/fatepal/es/pillar-index/#apart)

Estudio · 2024-04-04

## ¿Por qué solo coinciden tres minutos el 4 de abril de 2024?

**甲辰 丁卯 戊戌 庚申** · Hora solar aparente · 23:00

- 2024-04-04 15:03 – 15:05 · 3 min
- 2084-03-20 15:08 – 17:07 · 120 min

Hora civil, con el primer y el último minuto incluidos.

En este calendario, Qingming empieza a las 15:02:17. A las 15:03 civiles, el reloj solar marca las 15:00:07. Ya es la hora Shen, pero el pilar del mes sigue siendo 丁卯. A las 15:05 civiles son las 15:02:07 solares. Faltan diez segundos para el cambio. A las 15:06 el mes ya es 戊辰. Los cuatro pilares se repiten el 20 de marzo de 2084.

| Hora civil | Hora solar | Mes solar | Hora ajustada |
| --- | --- | --- | --- |
| 15:02 | 14:59:07 | 丁卯 | 己未 |
| 15:03 | 15:00:07 | 丁卯 | 庚申 |
| 15:04 | 15:01:07 | 丁卯 | 庚申 |
| 15:05 | 15:02:07 | 丁卯 | 庚申 |
| 15:06 | 15:03:07 | 戊辰 | 庚申 |

## ¿Qué se pierde al tomar doce muestras al día?

Comparamos las muestras públicas de OpenFate del 1 de enero de 1900 al 22 de noviembre de 2026 a 120° E, con cambio de día a las 23:00 solares. Los 556.164 instantes de la muestra dan 402.736 combinaciones distintas. Al revisar los 66.739.680 minutos obtenemos 403.429. De las 693 adicionales, 692 lindan con un cambio de mes solar y una con el final del período. La comparación mide únicamente la cobertura del muestreo.

[OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0) · [693 intervalos adicionales](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)

## ¿Cómo es posible que dos intervalos de 14 minutos no tengan ni un minuto en común?

El 8 de noviembre de 1921, 辛酉 己亥 乙亥 己卯 coincide de 06:30 a 06:43 según la hora solar aparente y de 06:46 a 06:59 según la hora civil. Cada intervalo dura 14 minutos y entre ambos hay un hueco de 2 minutos.

Con el cambio de día a las 23:00, el índice de 1900 a 2099 contiene 497.270 combinaciones de los Cuatro Pilares con el mismo número de minutos en ambas búsquedas. Solo en 6.533 de ellas coinciden también todos los horarios.

[Dos intervalos de 14 min](https://prcrecluse.github.io/fatepal/es/pillar-index/#apart) · [Método y datos](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

## Si cada búsqueda da 123 minutos, ¿cuántos coinciden?

Para 甲辰 丁卯 戊戌 庚申, tanto la búsqueda por hora civil como la de hora solar aparente dan 123 minutos. Hay 112 minutos en común, así que al eliminar los duplicados quedan 134 minutos distintos.

[Comprobar las cinco filas originales](https://prcrecluse.github.io/fatepal/es/datasets/#intervals) · [JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

## ¿Los pilares permiten saber la hora exacta de nacimiento?

La misma combinación puede repetirse décadas después. El índice usa un desfase fijo y el segundo cero de cada minuto. El reloj elegido también determina cuándo cambia el mes solar. Otras longitudes, los cambios históricos de huso y las transiciones dentro de un minuto requieren cálculos aparte. Una coincidencia no confirma una identidad ni la hora real de nacimiento.

[Comparar horas de nacimiento en FatePal](https://fatepal.ai/es/tools/birth-hour)

## FatePal Pillar Index 1.0.0

Las cuatro opciones cubren 105.190.560 minutos en 1.866.256 filas. Para contar los intervalos de una columna, une las coincidencias contiguas.

- [Descargar tabla](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip)
- [Parquet](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet)
- [Código y pruebas](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/experiments/pillar-index)
- [FatePal Pillar Index 1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)
- [693 intervalos adicionales](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)
- [JSON](https://prcrecluse.github.io/fatepal/pillar-index/summary.json)
- [OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0)
- [Créditos y licencia](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/attribution.txt)
- [Otras ubicaciones](https://prcrecluse.github.io/fatepal/es/reverse-bazi/)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/pillar-index/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/) · [日本語](https://prcrecluse.github.io/fatepal/ja/pillar-index/) · [한국어](https://prcrecluse.github.io/fatepal/ko/pillar-index/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/pillar-index/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/pillar-index/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/) · [Español](https://prcrecluse.github.io/fatepal/es/pillar-index/) · [Français](https://prcrecluse.github.io/fatepal/fr/pillar-index/) · [Deutsch](https://prcrecluse.github.io/fatepal/de/pillar-index/) · [Italiano](https://prcrecluse.github.io/fatepal/it/pillar-index/)
