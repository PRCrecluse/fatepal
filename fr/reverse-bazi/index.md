# Retrouver une date à partir des Quatre Piliers

À quelles heures les piliers de l’année, du mois, du jour et de l’heure concordent-ils ? Choisissez une période, puis vérifiez le calcul aux deux extrémités de chaque plage trouvée.

[Ouvrir le formulaire](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/) · [English](https://prcrecluse.github.io/fatepal/reverse-bazi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/reverse-bazi/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/reverse-bazi/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/reverse-bazi/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/reverse-bazi/index.md)

FatePal Pillar Index · [Retrouver des dates à partir des quatre piliers du BaZi, 1900–2099 · 120° Est · UTC+08:00 · Sans heure d’été](https://prcrecluse.github.io/fatepal/fr/pillar-index/)

## Paramètres

Saisissez les paires dans l’ordre année, mois, jour, heure. La longitude est comprise entre −180° et 180°, avec un signe moins à l’ouest. Indiquez soit un décalage fixe, par exemple +02:00 en tenant compte de l’heure d’été, soit un nom de fuseau tel que Europe/Paris.

La première et la dernière minute sont incluses. Choisissez au maximum 366 jours entre 1901 et 2098. Pour vérifier une minute précise, choisissez-la dans la période indiquée.

Saisissez toujours la période et la minute à vérifier en heure civile locale. Les piliers sont calculés selon l’heure que vous retenez pour le BaZi. La journée commence à minuit ou à 23 h sur cette horloge. Le début d’un terme solaire peut modifier le pilier de l’année ou du mois au cours d’une même heure.

Les plages sont classées par ordre chronologique en UTC. Une nouvelle plage commence si le décalage, le rang de l’occurrence ou le nombre de possibilités change. Aux deux extrémités et à chaque occurrence vérifiable de la minute choisie, chart() recalcule l’instant UTC, l’heure du BaZi et les quatre piliers. Les champs de sexe et de latitude exigés par la fonction reçoivent des valeurs de test fixes. Ces deux valeurs n’influencent pas les piliers ici.

Quand l’horloge recule, une même minute locale peut correspondre à deux instants en UTC. Cette minute locale compte une seule fois. Une minute sautée ne correspond à aucun instant.

## À Brest, à partir de quelle heure retrouve-t-on le pilier du 1er juillet ?

Le 1er juillet 2024, à Brest (4,49° O), cherchons 甲辰 庚午 丙寅 戊子 entre 1 h et 3 h 45, heure civile (UTC+02:00). Nous utilisons l’heure solaire vraie dans les deux calculs. Seule change l’heure à laquelle commence le jour.

| Début du jour | Première minute | Dernière minute |
| --- | --- | --- |
| Minuit | 02:22 | 03:21 |
| 23 h | 01:22 | 03:21 |

À 2 h 05, il est encore 23 h 43 min 08 s le 30 juin à l’heure solaire. Si le jour commence à minuit, le pilier du jour est 乙丑. Avec la convention de 23 h, il est déjà 丙寅. La plage retenue passe de 60 à 120 minutes. Le tableau donne les heures civiles du 1er juillet.

### Refaire les deux calculs avec Bash

Une fois les dépendances de FatePal installées aux versions fixées par le projet, exécutez ces commandes à la racine du dépôt avec Node.js 20 ou une version ultérieure.

```bash
node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "甲辰 庚午 丙寅 戊子",
  "from": "2024-07-01T01:00",
  "to": "2024-07-01T03:45",
  "timeZone": "Europe/Paris",
  "longitude": -4.49,
  "solar": true,
  "midnight": true,
  "probe": "2024-07-01T02:05"
}
JSON

node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "甲辰 庚午 丙寅 戊子",
  "from": "2024-07-01T01:00",
  "to": "2024-07-01T03:45",
  "timeZone": "Europe/Paris",
  "longitude": -4.49,
  "solar": true,
  "midnight": false,
  "probe": "2024-07-01T02:05"
}
JSON
```

## Exemple de calcul

Le 15 juin 1995, à 120° E avec un décalage de UTC+08:00, il est 09:36:44 à l’heure solaire vraie lorsque l’horloge civile indique 09:37. Nous cherchons 乙亥 壬午 丁丑 乙巳 en faisant commencer la journée à 23 h.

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

### Recalculer la première et la dernière minute

| Heure locale | UTC | Heure du BaZi | Quatre Piliers |
| --- | --- | --- | --- |
| 1995-06-15 09:00 | 1995-06-15 01:00:00Z | 1995-06-15 09:00:00 | 乙亥 壬午 丁丑 乙巳 |
| 1995-06-15 10:59 | 1995-06-15 02:59:00Z | 1995-06-15 10:59:00 | 乙亥 壬午 丁丑 乙巳 |

## Pourquoi le résultat change-t-il ?

### Un écart de 16 secondes décale le début d’une minute

| Heure retenue pour le BaZi | Plage locale | Calcul à 09:37 |
| --- | --- | --- |
| Heure civile | 09:00–10:59 | 09:37:00 |
| Heure solaire vraie | 09:01–11:00 | 09:36:44 |

Le calcul porte sur la seconde zéro de chaque minute. Sur l’ensemble de 1995, la recherche aux seules heures pleines en heure civile retient 09:00 et 10:00. En vérifiant chaque minute, on trouve 120 possibilités. Les quatre piliers ne permettent pas de privilégier 09:37, l’heure choisie pour le test.

### Pourquoi 01:30 apparaît-il deux fois ?

Le 3 novembre 2024 à New York, l’horloge a indiqué 01:30 à deux reprises. En heure civile, les deux instants donnent 甲辰 甲戌 辛未 己丑. À 74,006° O, le passage à l’heure solaire vraie modifie le pilier de l’heure lors de la première occurrence.

| Écart avec UTC | UTC | Heure solaire vraie | Pilier horaire |
| --- | --- | --- | --- |
| UTC−04:00 | 05:30 | 00:50:27 | 戊子 |
| UTC−05:00 | 06:30 | 01:50:27 | 己丑 |

Entre 00:30 et 03:15, le calcul en heure civile retient 120 minutes locales et 180 instants UTC. Avec l’heure solaire vraie, on obtient 100 minutes et 120 instants. Le 10 mars de la même année, l’horloge a sauté 02:30. Un décalage fixe ne permet de repérer aucun de ces deux changements.

## Données horaires et précision

Le navigateur applique son propre historique des fuseaux horaires. La page ne peut pas en lire le numéro de version. Le résultat peut donc varier selon l’appareil. Pour exiger la même version lors d’un nouveau calcul, utilisez requiredTzdb en ligne de commande. Les décalages sont recherchés toutes les 30 minutes pendant les 36 heures précédant et suivant chaque horaire. Un décalage très éphémère peut passer inaperçu.

Le décalage doit correspondre à un nombre entier de minutes entre UTC−12 et UTC+14. Les décalages historiques comportant des secondes sont conservés sans arrondi et exclus du calcul du BaZi. La longitude et le fuseau sont ceux que vous indiquez. Aucune recherche géographique n’est effectuée. Une concordance à la seconde zéro ne garantit rien pour le reste de la minute.

## Utilisation hors ligne et confidentialité

Pour une utilisation hors ligne, enregistrez le fichier HTML d’origine avant la saisie. Le navigateur effectue le calcul en arrière-plan. Si vous partagez votre écran, effacez les données après la consultation. Les liens de langue, de Markdown et de code source ouvrent d’autres pages sans transmettre vos saisies.

Tous les exemples sont fictifs. Une concordance de calendrier ne suffit pas à établir la minute de naissance ou l’identité d’une personne. Cette comparaison sert à étudier les calendriers et les traditions culturelles.

## Reproduire la recherche sur une année

Une fois les dépendances de FatePal installées aux versions fixées par le projet, exécutez ces commandes à la racine du dépôt avec Node.js 20 ou une version ultérieure.

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
node experiments/pillar-reverse/verify.mjs
```

## Sources et crédits des logiciels libres

Les contributeurs de FatePal ont étendu la recherche par heures pleines d’OpenFate à chaque minute et ajouté un nouveau calcul aux deux extrémités des plages. Le code est sous licence MIT. Les exemples, les explications et les champs adaptés du thème sont sous licence CC BY 4.0.

FatePal Chart Lab 1.5.0 · OpenFate Engineering / OpenFate · BaZi Engine 2.2.0 · True Solar Time 4.0.2 · 6tail / lunar-javascript 1.7.7

- [Code source · reversePillars](https://github.com/PRCrecluse/fatepal/tree/main/experiments/pillar-reverse)
- [Relevé des calculs](https://github.com/PRCrecluse/fatepal/blob/main/experiments/pillar-reverse/observations.json)
- [Exemple de Brest à l’origine du calcul (français)](https://github.com/PRCrecluse/fatepal/blob/main/README.fr.md)
- [OpenFate MCP 0.8.0](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L138-L184)
- [FatePal · NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [Comparer une plage de naissance (en anglais)](https://prcrecluse.github.io/fatepal/birth-time/)
