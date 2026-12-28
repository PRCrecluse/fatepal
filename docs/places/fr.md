# À Paris, la correction solaire peut-elle faire changer de date ?

[Exemples par ville](README.md) · [Outils en français](https://fatepal.ai/fr/tools) · [Code du calcul](../../examples/places.mjs)

**Oui. Dans cet exemple, le 1er juillet 2024 à 1 h 34, heure civile de Paris, correspond au 30 juin à 23 h 39 min 30 s en heure solaire vraie.** Le calcul du BaZi utilise alors la date de la veille. Les deux calculs correspondent toujours au même instant, le 30 juin à 23 h 34 UTC.

## D’où vient l’écart ?

La zone `Europe/Paris` est à UTC+02:00 ce jour-là, en [heure d’été](https://www.timeanddate.com/time/change/france/paris?year=2024). Le point choisi se situe à 2,3522° E et 48,8566° N. Le méridien de référence pour ce décalage est à 30° E. À raison de quatre minutes par degré, la longitude explique environ 1 h 50 min 35 s de retard. L’équation du temps complète la correction.

| Grandeur | A · Heure civile | B · Heure solaire vraie |
| --- | --- | --- |
| Date du calcul local | 1er juillet | 30 juin |
| Pilier du jour | 丙寅 | 乙丑 |
| Pilier de l’heure | 己丑 | 戊子 |
| Longitude de l’ascendant | 11,5526° | 11,5526° |

Le changement de jour est fixé à minuit dans les deux cas. Nous changeons uniquement l’option `solar`. Le premier caractère du pilier du jour, appelé [Maître du jour](https://fatepal.ai/fr/explore/day-master), passe de 丙 à 乙. L’ascendant occidental dépend de l’instant et des coordonnées, qui restent identiques.

## Refaire le calcul

Suivez les [instructions d’installation](README.md#run), puis lancez la commande à la racine du projet.

```sh
node examples/places.mjs fr
```

Comparez la date et l’heure dans `left.baziClock` et `right.baziClock` avant de lire `day`. Si vous appliquez déjà une correction externe, conservez l’heure d’origine pour éviter de corriger deux fois la même saisie.

Les données sont fictives. Elles permettent de vérifier le comportement du logiciel, sans établir la validité de prédictions. [Sources et licences](../../NOTICE.md)
