# ¿Por qué las 02:30 de Madrid pueden dar dos ascendentes distintos?

[Ejemplos por ciudad](README.md) · [Herramientas en español](https://fatepal.ai/es/tools) · [Código del ejemplo](../../examples/places.mjs)

**El 27 de octubre de 2024 hubo dos momentos en los que el reloj marcó las 02:30 en Madrid.** Al [terminar el horario de verano](https://boe.es/buscar/doc.php?id=BOE-A-2022-4026&lang=es), el reloj pasó de las 03:00 a las 02:00. La primera lectura corresponde a las 00:30 UTC y la segunda a las 01:30 UTC.

## La diferencia entre el grado y el signo

Para este ejemplo usamos `Europe/Madrid`, 40,4168° N y 3,7038° O. Mantenemos la hora civil sin corrección solar y el cambio de día a medianoche. Solo varía el desfase con respecto a UTC.

| Campo | A · UTC+02:00 | B · UTC+01:00 |
| --- | --- | --- |
| Hora local | 02:30 | 02:30 |
| Longitud del ascendente | 140,2113° | 152,0190° |
| Signo ascendente | Leo | Virgo |
| Pilar del día | 甲子 | 甲子 |
| Pilar de la hora | 乙丑 | 乙丑 |

El ascendente cruza los 150°, donde comienza Virgo en el zodiaco tropical. Los pilares conservan los mismos valores porque la hora civil sigue siendo la misma en ambos cálculos. En [São Paulo](pt-br.md), la diferencia de una hora también mueve el ascendente, pero el signo se mantiene.

## Cómo reproducir los dos resultados

Después de [instalar el proyecto](README.md#run), ejecuta estos comandos desde la carpeta raíz.

```sh
node src/cli.mjs time 2024-10-27T02:30 Europe/Madrid
node examples/places.mjs es
```

Comprueba que `clockA.status` sea `fold` y consulta `clockA.candidates`. Si el documento original no permite distinguir los dos horarios, conserva ambas posibilidades. Para interpretar el primer carácter del pilar del día, consulta el [Maestro del día](https://fatepal.ai/es/explore/day-master).

FatePal utiliza datos sintéticos para poner a prueba el cálculo. Estos resultados no demuestran la validez de una predicción. [Fuentes y licencias](../../NOTICE.md)
