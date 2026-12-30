# Busca una fecha y hora por los Cuatro Pilares

¿A qué horas coinciden los pilares del año, mes, día y hora? Elige un periodo y comprueba los cálculos del primer y el último minuto de cada intervalo.

[Abrir el buscador](https://prcrecluse.github.io/fatepal/es/reverse-bazi/) · [English](https://prcrecluse.github.io/fatepal/reverse-bazi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/reverse-bazi/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/reverse-bazi/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/reverse-bazi/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/reverse-bazi/index.md)

FatePal Pillar Index · [Buscar fechas por los Cuatro Pilares del BaZi, 1900–2099 · 120° E · UTC+08:00 · Sin horario de verano](https://prcrecluse.github.io/fatepal/es/pillar-index/)

## Datos de la búsqueda

Introduce los pares en orden de año, mes, día y hora. La longitud va de −180° a 180°, con signo negativo al oeste. Elige un desfase fijo, por ejemplo +01:00, con el ajuste de verano si procede, o una zona como Atlantic/Canary.

Se incluyen el primer minuto y el último. Elige hasta 366 días entre 1901 y 2098. Si quieres comprobar un minuto concreto, elígelo dentro del periodo.

Indica el periodo y el minuto opcional en hora civil local. Los cuatro pilares se calculan con la hora elegida para el BaZi. El día empieza a las 00:00 o a las 23:00 de ese reloj. El comienzo de un nuevo término solar puede cambiar el pilar del año o del mes dentro de una misma hora.

Los intervalos se ordenan por UTC. Se abre un intervalo nuevo cuando cambia el desfase, el orden de aparición o el número de instantes posibles. En cada extremo y en cada aparición verificable del minuto elegido, la función chart() vuelve a calcular el instante UTC, la hora del BaZi y los cuatro pilares. Los campos de género y latitud que requiere la función reciben valores de prueba fijos. No intervienen en el cálculo de estos pilares.

Cuando se atrasa el reloj, un mismo minuto local puede corresponder a dos instantes en UTC. Ese minuto local se cuenta una vez. Los minutos omitidos no tienen un instante asociado.

## En Las Palmas, ¿qué pasa si el registro indica las 01:30?

En Las Palmas de Gran Canaria, el 31 de marzo de 2024, el reloj pasó de las 00:59 a las 02:00. Buscamos 甲辰 丁卯 甲午 乙丑 con hora civil, cambio de día a medianoche, longitud 15,43° O y zona Atlantic/Canary. En ambas búsquedas comprobamos las 01:30.

| Intervalo local | Minutos omitidos | Minutos que coinciden |
| --- | --- | --- |
| 01:00–01:59 | 60 | 0 |
| 00:55–02:05 | 60 | 6 |

De 01:00 a 01:59 no hubo ningún instante que se pudiera comprobar. Al ampliar la búsqueda a 00:55–02:05 aparecen seis coincidencias, de 02:00 a 02:05. Las 01:30 siguen sin tener equivalente en UTC. Revisa el registro original antes de elegir otra hora.

### Reproducir las dos búsquedas en Bash

En el directorio raíz de FatePal, con las dependencias instaladas en las versiones fijadas por el proyecto, ejecuta estos comandos con Node.js 20 o posterior.

```bash
node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "甲辰 丁卯 甲午 乙丑",
  "from": "2024-03-31T01:00",
  "to": "2024-03-31T01:59",
  "timeZone": "Atlantic/Canary",
  "longitude": -15.43,
  "solar": false,
  "midnight": true,
  "probe": "2024-03-31T01:30"
}
JSON

node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "甲辰 丁卯 甲午 乙丑",
  "from": "2024-03-31T00:55",
  "to": "2024-03-31T02:05",
  "timeZone": "Atlantic/Canary",
  "longitude": -15.43,
  "solar": false,
  "midnight": true,
  "probe": "2024-03-31T01:30"
}
JSON
```

## Ejemplo resuelto

El 15 de junio de 1995, a 120° E y con UTC+08:00, las 09:37 de la hora civil corresponden a las 09:36:44 de la hora solar verdadera. Buscamos 乙亥 壬午 丁丑 乙巳 con el cambio de día a las 23:00.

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

### Recalcular el primer y el último minuto

| Hora local | UTC | Hora del BaZi | Cuatro Pilares |
| --- | --- | --- | --- |
| 1995-06-15 09:00 | 1995-06-15 01:00:00Z | 1995-06-15 09:00:00 | 乙亥 壬午 丁丑 乙巳 |
| 1995-06-15 10:59 | 1995-06-15 02:59:00Z | 1995-06-15 10:59:00 | 乙亥 壬午 丁丑 乙巳 |

## ¿Qué puede cambiar el resultado?

### Una diferencia de 16 segundos desplaza un minuto el inicio

| Hora usada en el BaZi | Intervalo local | Cálculo a las 09:37 |
| --- | --- | --- |
| Hora civil | 09:00–10:59 | 09:37:00 |
| Hora solar verdadera | 09:01–11:00 | 09:36:44 |

Se comprueba el segundo cero de cada minuto. Si buscamos solo a las horas en punto de 1995 con la hora civil, coinciden las 09:00 y las 10:00. Al buscar minuto a minuto aparecen 120 posibilidades. Los cuatro pilares no dan prioridad a las 09:37 que elegimos para la prueba.

### ¿Por qué aparecen dos veces las 01:30?

El 3 de noviembre de 2024 el reloj marcó las 01:30 dos veces en Nueva York. Con la hora civil, ambas corresponden a 甲辰 甲戌 辛未 己丑. Al usar la hora solar verdadera a 74,006° O, cambia el pilar de la hora en la primera aparición.

| Desfase con UTC | UTC | Hora solar verdadera | Pilar de la hora |
| --- | --- | --- | --- |
| UTC−04:00 | 05:30 | 00:50:27 | 戊子 |
| UTC−05:00 | 06:30 | 01:50:27 | 己丑 |

Entre las 00:30 y las 03:15, la búsqueda con hora civil da 120 minutos locales y 180 instantes UTC. Con hora solar verdadera son 100 minutos y 120 instantes. El 10 de marzo de ese año se omitieron las 02:30. Un desfase fijo no permite detectar estos cambios.

## Datos horarios y precisión

El navegador aplica su propio historial de zonas horarias. La página no puede consultar la versión de los datos y los resultados pueden variar entre dispositivos. Si necesitas exigir la misma versión al repetir el cálculo, usa requiredTzdb en la línea de comandos. El sistema toma muestras cada 30 minutos durante las 36 horas anteriores y posteriores a cada minuto. Un desfase que durase muy poco podría pasar inadvertido.

El desfase debe expresarse en minutos enteros y estar entre UTC−12 y UTC+14. Los desfases históricos con segundos se conservan sin redondear y se excluyen del cálculo del BaZi. Se usan la longitud y la zona indicadas sin consultar la ubicación. Una coincidencia en el segundo cero no garantiza que coincidan los demás segundos.

## Uso sin conexión y privacidad

Guarda el archivo HTML original antes de introducir datos para poder usarlo sin conexión. El cálculo se ejecuta en segundo plano en el navegador. Si compartes pantalla, borra los datos al terminar. Los enlaces de idioma, Markdown y código fuente abren otras páginas sin transmitir lo que has escrito.

Todos los ejemplos son ficticios. Una coincidencia de calendario no determina el minuto exacto de nacimiento ni la identidad de una persona. Usa la comparación para estudiar calendarios y tradiciones culturales.

## Repetir la búsqueda anual

En el directorio raíz de FatePal, con las dependencias instaladas en las versiones fijadas por el proyecto, ejecuta estos comandos con Node.js 20 o posterior.

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
node experiments/pillar-reverse/verify.mjs
```

## Fuentes y créditos de código abierto

Los colaboradores de FatePal ampliaron el ejemplo de búsqueda por horas de OpenFate para comprobar cada minuto y recalcular ambos extremos. El código se distribuye con licencia MIT. Los ejemplos, las explicaciones y los campos adaptados de la carta están disponibles bajo CC BY 4.0.

FatePal Chart Lab 1.5.0 · OpenFate Engineering / OpenFate · BaZi Engine 2.2.0 · True Solar Time 4.0.2 · 6tail / lunar-javascript 1.7.7

- [Código fuente · reversePillars](https://github.com/PRCrecluse/fatepal/tree/main/experiments/pillar-reverse)
- [Registro de los cálculos](https://github.com/PRCrecluse/fatepal/blob/main/experiments/pillar-reverse/observations.json)
- [Ejemplo original de Las Palmas (español)](https://github.com/PRCrecluse/fatepal/blob/main/README.es.md)
- [OpenFate MCP 0.8.0](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L138-L184)
- [FatePal · NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [Comparar un intervalo de nacimiento (en inglés)](https://prcrecluse.github.io/fatepal/birth-time/)
