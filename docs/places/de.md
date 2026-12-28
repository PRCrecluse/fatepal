# Berlin als Ausgangspunkt · Was ändert sich mit dem Breitengrad?

[Alle Rechenbeispiele](README.md) · [Werkzeuge auf Deutsch](https://fatepal.ai/de/tools) · [Quellcode](../../examples/places.mjs)

**Der Aszendent verschiebt sich von 103,6352° auf 99,3555°. Das Medium Coeli bleibt bei 340,1496°.** Beide Aszendenten liegen im Zeichen Krebs. Ein Vergleich nur nach Tierkreiszeichen würde die Verschiebung übersehen.

## Zwei Punkte auf demselben Längengrad

Wir rechnen für den 29. Februar 2024 um 12:18 Uhr in `Europe/Berlin`, UTC+01:00. Punkt A liegt bei 52,52° nördlicher Breite und 13,405° östlicher Länge. Punkt B ist ein fiktiver Vergleichspunkt weiter südlich auf demselben Meridian. Die Uhrzeit wird in beiden Fällen ohne Sonnenzeitkorrektur verwendet.

| Größe | A · 52,52° N | B · 48,2° N |
| --- | --- | --- |
| Weltzeit | 11:18 UTC | 11:18 UTC |
| Aszendent | 103,6352° | 99,3555° |
| Medium Coeli | 340,1496° | 340,1496° |
| Tagessäule | 癸亥 | 癸亥 |
| Stundensäule | 戊午 | 戊午 |

Der Breitengrad verändert den lokalen Horizont. Die geozentrische Berechnung des Medium Coeli verwendet dagegen denselben Zeitpunkt und denselben Meridian. Aus dem ersten Zeichen der Tagessäule lässt sich in beiden Fällen derselbe [Tagesmeister](https://fatepal.ai/de/explore/day-master) ablesen.

## Nachrechnen und die Uhrzeit prüfen

Nach der [Einrichtung](README.md#run) im Projektverzeichnis ausführen.

```sh
node examples/places.mjs de
node src/cli.mjs time 2024-03-31T02:30 Europe/Berlin
```

Der zweite Aufruf prüft einen anderen Tag. Bei der [Zeitumstellung am 31. März](https://www.timeanddate.com/time/change/germany/berlin?year=2024) sprang die Uhr von 02:00 auf 03:00 Uhr. Daher liefert 02:30 den Status `gap` und keinen möglichen Zeitpunkt. Für eine solche Angabe ist ein Blick in den Originalbeleg nötig.

Das Beispiel verwendet synthetische Daten und prüft eine Rechenkonvention. Es belegt keine Vorhersagekraft. [Quellen und Lizenzen](../../NOTICE.md)
