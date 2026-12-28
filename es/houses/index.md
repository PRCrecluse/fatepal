# Signo entero y casas iguales

Compara doce cúspides y diez posiciones en una misma carta. Introduce la fecha y la hora UTC y las coordenadas. Si desconoces el lugar, calcula las longitudes geocéntricas. Todo se calcula en tu navegador.

[Calculadora de casas de signo entero y casas iguales · FatePal](https://prcrecluse.github.io/fatepal/es/houses/) · [English](https://prcrecluse.github.io/fatepal/houses/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/houses/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/houses/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/houses/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/houses/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/houses/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/houses/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/houses/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/houses/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/houses/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/houses/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/houses/index.md)

Convierte la hora local a UTC y comprueba la fecha. Si la hora local se repite, identifica primero de cuál se trata. El cálculo se hace aquí. La página no guarda tus datos ni los añade a la URL.

## Taipéi · ¿Por qué Venus pasa a la casa anterior?

En Taipéi, las 02:00 del 9 de abril de 2024 (UTC+08:00) corresponden a las 18:00:00 UTC del 8 de abril. En 25.033° N y 121.5654° E, el ascendente se sitúa en 307.73473863°, a 7.73473863° de Acuario. En signo entero, la primera casa empieza al inicio de Acuario, en 300°. En casas iguales empieza en el propio ascendente.

La longitud de Venus sigue siendo 4.42743609°. En signo entero, la casa 3 empieza en 0°. En casas iguales, la casa 2 va desde 337.73473863°, cruza 0° y acaba justo antes de 7.73473863°. Venus está en ese intervalo. Plutón pasa de la casa 1 a la 12. Los otros ocho astros conservan su casa.

| Astro | Longitud | Signo | Signo entero | Casas iguales |
| --- | --- | --- | --- | --- |
| Sol | 19.386169234202555° | Aries | 3 | 3 |
| Luna | 19.183407417781382° | Aries | 3 | 3 |
| Mercurio | 24.804845298367695° | Aries | 3 | 3 |
| Venus | 4.427436087322974° | Aries | 3 | 2 |
| Marte | 343.0402106413709° | Piscis | 2 | 2 |
| Júpiter | 49.04157185247101° | Tauro | 4 | 4 |
| Saturno | 344.45219616504414° | Piscis | 2 | 2 |
| Urano | 51.170277139901884° | Tauro | 4 | 4 |
| Neptuno | 358.1927736424227° | Piscis | 2 | 2 |
| Plutón | 301.9671437120037° | Acuario | 1 | 12 |

Ascendente 307.7347386321086° · Medio cielo 231.47417551575214°

### Las doce cúspides

Grados a partir de 0° de Aries. Cada intervalo incluye su inicio y excluye el extremo final.

| Casa | Signo entero | Casas iguales |
| --- | --- | --- |
| 1 | 300° | 307.7347386321086° |
| 2 | 330° | 337.7347386321086° |
| 3 | 0° | 7.734738632108588° |
| 4 | 30° | 37.73473863210859° |
| 5 | 60° | 67.73473863210859° |
| 6 | 90° | 97.73473863210859° |
| 7 | 120° | 127.73473863210859° |
| 8 | 150° | 157.7347386321086° |
| 9 | 180° | 187.7347386321086° |
| 10 | 210° | 217.7347386321086° |
| 11 | 240° | 247.7347386321086° |
| 12 | 270° | 277.7347386321086° |

### Venus · Campos de origen

Las rutas de trace parten de la raíz del JSON. Las referencias de los aspectos de chart parten de chart.

```
{
  "body": "Venus",
  "longitude": 4.427436087322974,
  "longitudeRef": "/chart/positions/3/longitude",
  "ascendant": 307.7347386321086,
  "ascendantRef": "/chart/angles/ascendant",
  "wholeSign": {
    "house": 3,
    "houseRef": "/comparison/positions/3/wholeSignHouse",
    "firstCusp": 300,
    "firstCuspRef": "/comparison/wholeSignCusps/0/longitude",
    "intervalHouse": 3,
    "formulaHouse": 3,
    "arcDegrees": 64.42743608732297,
    "nearestCuspDegrees": 4.427436087322974,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 0,
      "endExclusive": 30,
      "startRef": "/comparison/wholeSignCusps/2/longitude",
      "endRef": "/comparison/wholeSignCusps/3/longitude"
    }
  },
  "equal": {
    "house": 2,
    "houseRef": "/comparison/positions/3/equalHouse",
    "firstCusp": 307.7347386321086,
    "firstCuspRef": "/comparison/equalCusps/0/longitude",
    "intervalHouse": 2,
    "formulaHouse": 2,
    "arcDegrees": 56.692697455214386,
    "nearestCuspDegrees": 3.307302544785614,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 337.7347386321086,
      "endExclusive": 7.734738632108588,
      "startRef": "/comparison/equalCusps/1/longitude",
      "endRef": "/comparison/equalCusps/2/longitude"
    }
  },
  "changed": true
}
```

## ¿Por qué falta la 01:30 en Las Palmas?

En Las Palmas, el 31 de marzo de 2024 se pasó de las 00:59 (UTC+00:00) a las 02:00 (UTC+01:00). La 01:30 local quedó dentro del salto y carece de un instante UTC correspondiente. Para comparar, usa las dos horas válidas, 00:59 y 01:00 UTC, separadas por un minuto.

En 28.12° N y 15.43° O, el ascendente pasa de 265.298894° a 265.524490°. La Luna permanece en la casa 1 por signo entero y en la 12 por casas iguales. En ambos instantes, ocho de los diez astros cambian de casa al pasar de un sistema al otro.

[Guía horaria de Las Palmas](https://prcrecluse.github.io/fatepal/es/guides/) · [JSON](https://prcrecluse.github.io/fatepal/es/guides/example.json)

### Las Palmas 00:59

2024-03-31T00:59:00+00:00 = 2024-03-31T00:59:00Z

- Ascendente · 265.29889475820204°

- Luna · Longitud · 255.3378597910994°

- Signo entero → Casas iguales · 1 → 12

- Cambios · 8 / 10

```
printf '%s\n' '{"datetime":"2024-03-31T00:59:00Z","latitude":28.12,"longitude":-15.43}' | node experiments/house-comparison/run.mjs --trace Moon
```

### Las Palmas 02:00

2024-03-31T02:00:00+01:00 = 2024-03-31T01:00:00Z

- Ascendente · 265.52449026624186°

- Luna · Longitud · 255.34675385056664°

- Signo entero → Casas iguales · 1 → 12

- Cambios · 8 / 10

```
printf '%s\n' '{"datetime":"2024-03-31T01:00:00Z","latitude":28.12,"longitude":-15.43}' | node experiments/house-comparison/run.mjs --trace Moon
```

## Cómo se calculan las casas

Compara los grados recorridos por el astro y el ascendente desde el inicio de sus respectivos signos. Si el grado del astro es menor, en casas iguales pasa a la casa anterior. Antes de la casa 1 está la 12. Cerca de una cúspide, usa el valor con todos sus decimales.

A representa la longitud del ascendente, L la del astro y h el número de casa, de 1 a 12. Los ángulos se expresan en grados. El ascendente es la intersección del horizonte y la eclíptica por el este. El medio cielo se calcula aparte y puede diferir de la cúspide de la casa 10.

```
wrap(x) = ((x % 360) + 360) % 360
Signo entero · B = 30 × floor(A / 30)
Casas iguales · B = A
cusp(h) = wrap(B + 30 × (h − 1))
house(L) = 1 + floor(wrap(L − cusp(1)) / 30)
```

## ¿Y si solo conozco la hora y la fecha UTC?

Desactiva la ubicación. Podrás seguir consultando las longitudes geocéntricas, los movimientos y los aspectos de los diez astros. El ascendente, el medio cielo y las casas quedan sin determinar. Introducir cero en ambas coordenadas sitúa el cálculo en el cruce del ecuador con el meridiano de Greenwich.

El formulario admite fechas del calendario gregoriano de 1900 a 2099 en UTC. Usa grados decimales, positivos al norte y al este. Puedes escribir las coordenadas con coma o punto. Los resultados usan el punto decimal. La latitud excluye los extremos −90° y +90°. La longitud incluye −180° y +180°. Si no se puede determinar la intersección oriental, el cálculo con ubicación se detiene.

### Cambio de fecha

En la latitud 5° N, el 1 de enero de 2024 a las 00:25 (UTC+14:00) y el 31 de diciembre de 2023 a las 00:25 (UTC−10:00) corresponden al 31 de diciembre de 2023 a las 10:25 UTC. Prueba +180° y −180°. Ambas longitudes indican el mismo meridiano y dan las mismas posiciones. Cuatro astros cambian de casa al cambiar de sistema.

## Cuando cuatro decimales ocultan el cambio de casa

Mantén el instante UTC de Taipéi y fija la latitud en 0°. Para las longitudes 166.5794380492573° E y 166.5794400492573° E, el lector muestra un ascendente de 4.4274°. En casas iguales, Venus cae en la casa 1 en el primer punto y en la 12 en el segundo. Son dos coordenadas creadas para probar el límite numérico.

El punto que coincide con una cúspide pertenece a la casa que empieza allí. Al llegar a 360° se vuelve a 0°. La tabla trunca las longitudes a cuatro decimales. El cálculo conserva los valores originales y verifica los intervalos por separado. Ambas pruebas pueden diferir al alcanzar los límites de la aritmética de coma flotante. El aviso de proximidad inferior a 0.0001° solo se refiere a la precisión de la pantalla.

## Prueba uno de los 336 ejemplos públicos

Los 168 pares simulados cubren 232 instantes UTC. Algunos pares solo cambian un ajuste del calendario chino. Al conservar ambos lados se obtienen 336 filas. Al agrupar por instante, latitud y longitud quedan 288 cartas distintas. Cada carta aporta diez posiciones.

| Datos | Cartas | Posiciones | Cambios | Iguales |
| --- | --- | --- | --- | --- |
| Todos | 336 | 3360 | 1659 | 1701 |
| Únicos | 288 | 2880 | 1375 | 1505 |

En 42 de las 336 filas, entre ellas FPX-007-A, todos los astros conservan su casa. En otras 37, como FPX-001-A, cambian los diez. Estas cifras solo describen los ejemplos elegidos.

Con los valores de referencia del ascendente, el Sol y la Luna guardados a partir de Skyfield y DE421, las casas del Sol y la Luna coinciden en las 1344 comprobaciones de ambos sistemas. Para los otros ocho astros solo se contrastaron el cálculo del motor y los intervalos. Se comprueba la asignación de casas, sin evaluar la precisión de predicciones.

## Fuentes y uso sin conexión

El cálculo usa el zodiaco tropical y coordenadas geocéntricas referidas a la eclíptica verdadera de la fecha. Se aplica un orbe de 6° a los cinco tipos de aspectos mayores. El lector original conserva el sistema de signo entero. La comparación con casas iguales no modifica las interpretaciones ni los patrones identificados.

Antes de introducir datos personales, guarda la página como solo HTML. Abre el archivo en un navegador moderno con JavaScript activado para calcular sin conexión. Al cambiar de idioma se abre otra página con el ejemplo de Taipéi.

Desde el directorio raíz del código fuente, usa Node.js 20 o posterior. Instala las dependencias en las versiones fijadas y ejecuta los comandos siguientes.

```
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
node experiments/house-comparison/run.mjs < experiments/house-comparison/instant.json
node experiments/house-comparison/verify.mjs
```

El equipo de FatePal adaptó los horarios y las coordenadas simulados de Chart Pairs 1.0.0 para comparar las casas. Datos y explicaciones bajo CC BY 4.0. Atribuye la autoría a FatePal contributors, OpenFate Engineering, OpenFate y Donald Cross. El software se publica bajo la licencia MIT.

[Código fuente](https://github.com/PRCrecluse/fatepal/tree/main/experiments/house-comparison) · [JSON](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/observations.json) · [CSV](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/placements.csv) · [Chart Pairs 1.0.0](https://prcrecluse.github.io/fatepal/data/) · [Comprobación de posiciones (en inglés)](https://prcrecluse.github.io/fatepal/verification/) · [Comprobar la hora local (en inglés)](https://prcrecluse.github.io/fatepal/birth-time/) · [OpenFate 0.3.0](https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6) · [Astronomy Engine 2.1.19](https://github.com/cosinekitty/astronomy) · [NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

