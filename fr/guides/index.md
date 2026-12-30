# À Brest, comment obtenir le pilier du 1er juillet avec une heure solaire du 30 juin ?

FatePal Chart Lab 1.5.0 · Brest · Europe/Paris

À Brest, dans cet exemple, le calcul solaire ramène l’horloge au 30 juin. Si le jour commence à 23 h, le pilier du jour est déjà celui du 1er juillet.

[Résultats · JSON](https://prcrecluse.github.io/fatepal/fr/guides/example.json) · [Source du guide](https://github.com/PRCrecluse/fatepal/blob/main/README.fr.md)

Il faut distinguer l’heure retenue pour dresser le thème et le moment où commence la journée. Prenons une naissance fictive à Brest, le **1er juillet 2024 à 2 h 05**, heure locale. Une fois la correction solaire appliquée, il est encore le 30 juin. Avec la convention qui fait commencer le jour à 23 h, le calcul utilise déjà le pilier du 1er juillet.

FatePal Chart Lab compare le **BaZi (les Quatre Piliers du destin)**, le **Zi Wei Dou Shu** et l’**astrologie occidentale**. L’interface de comparaison est disponible en anglais, en chinois simplifié et en chinois traditionnel. Voici comment isoler les deux réglages sur votre ordinateur.

[**Outils MCP locaux pour le BaZi, le Zi Wei Dou Shu et l’astrologie occidentale**](https://prcrecluse.github.io/fatepal/fr/local-tools/) · [Télécharger le ZIP](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [Schémas d’entrée](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

[Rejouer ce cas local](https://prcrecluse.github.io/fatepal/fr/local-tools/#region) · `node check.mjs --city brest` · [Vérifier les 18 exemples](https://prcrecluse.github.io/fatepal/fr/local-tools/#start)

### Partir de l’heure inscrite sur le document

Après [installation des dépendances](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/README.md#run), placez-vous à la racine du projet. Utilisez Node.js 20 ou une version ultérieure, avec les données de fuseaux horaires.

```bash
node src/cli.mjs time 2024-07-01T02:05 Europe/Paris
```

Pour cette date, le seul décalage proposé est `+02:00`. L’instant correspond au 1er juillet à **00 h 05 UTC**. Nous gardons cet instant et les mêmes coordonnées, 48,39° N et 4,49° O, tout au long du calcul.

### Faire varier un seul réglage à la fois

Dans le premier essai, on conserve l’heure civile. Dans le deuxième, `solar` active l’heure solaire vraie, qui tient compte de la longitude et de l’équation du temps. Dans le dernier, on conserve cette correction et on passe à `midnight: false` pour faire commencer le jour à 23 h. Le paramètre `female` reste fixe pour le calcul traditionnel des cycles.

```bash
node --input-type=module <<'JS'
import { chart } from './src/index.mjs'

const brest = {
  date: '2024-07-01', time: '02:05', offset: 2,
  latitude: 48.39, longitude: -4.49, gender: 'female'
}
for (const [solar, midnight] of [[false, true], [true, true], [true, false]]) {
  const { summary } = chart({ ...brest, solar, midnight })
  const { baziClock, ziweiClock, day, hour, ziweiDate, ascendant, instant } = summary
  console.log(JSON.stringify({
    solar, midnight, baziClock, ziweiClock, day, hour, ziweiDate, ascendant, instant
  }))
}
JS
```

| Heure retenue et début du jour | Heure du BaZi · `baziClock` | Pilier du jour · `day` | Pilier de l’heure · `hour` | Date retenue en Zi Wei · `ziweiDate` |
| --- | --- | --- | --- | --- |
| Civile, minuit | 1er juillet à 02:05:00 | 丙寅 | 己丑 | 1er juillet |
| Solaire, minuit | 30 juin à 23:43:08 | 乙丑 | 戊子 | 30 juin |
| Solaire, 23 h | 30 juin à 23:43:08 | 丙寅 | 戊子 | 1er juillet |

Lisez les deux dernières lignes ensemble. Le BaZi indique 23:43:08 et le Zi Wei Dou Shu (`ziweiClock`) indique 23:43:09 dans les deux cas. Cette seconde d’écart entre les moteurs ne franchit aucun seuil ici. Seule la convention de début de journée change entre les deux essais.

La longitude de l’ascendant (`ascendant`) reste à **13,3096°** dans les trois calculs. Le [moteur d’astrologie occidentale](https://github.com/PRCrecluse/fatepal/blob/main/src/engines.mjs) reçoit toujours les mêmes coordonnées et le même instant (`instant`).

### Quelle date le serveur MCP local retient-il pour placer les étoiles ?

Décompressez `FatePal-Local-MCP-1.5.0.zip`, proposé sur la [page de la version](https://github.com/PRCrecluse/fatepal/releases/tag/local-mcp-v1.5.0). Dans le dossier obtenu, lancez les exemples fictifs sous Bash avec `shasum` et Node.js 20 ou ultérieur. La requête 6 montre comment demander le détail des heures.

```bash
shasum -a 256 -c SHA256SUMS
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
```

Pour reprendre le cas de Brest avec [`local_chart` (guide en anglais)](https://prcrecluse.github.io/fatepal/local-mcp/), passez `includeClocks: true` à côté de `input`. Gardez `solar: true` dans `input`. En passant de `midnight: true` à `false`, vous lirez toujours le 30 juin à 23 h 43 min 09 s dans `clocks.ziweiClock`. En revanche, `clocks.ziweiDate` passe du 30 juin au 1er juillet.

L’[exemple de la règle `shade-seal-body` (en anglais)](https://prcrecluse.github.io/fatepal/ziwei-rules/#shade-seal-body) illustre une autre convention du Zi Wei Dou Shu. Le 15 juin 2020 correspond au 24ᵉ jour du quatrième mois lunaire intercalaire. Le moteur traite séparément les deux moitiés de ce mois (`split-halves`).

Les chapitres proposent le texte chinois d’origine et des notes rédigées séparément en anglais. Vérifiez si votre client MCP conserve ou transmet vos requêtes et les résultats.

### Refaire l’essai avec un autre horaire

Repartez de l’heure civile inscrite sur le document pour éviter une double correction. L’[exemple de Paris](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/fr.md) détaille la part de la longitude dans la correction. Dans [FPX-001](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=en), vous pouvez [vérifier le changement de jour](https://github.com/PRCrecluse/fatepal/blob/main/docs/guide.md#fpx-001) sans aucune correction solaire.

Les données utilisées pour Brest sont fictives. Ces essais vérifient des conventions de calcul et ne permettent pas de valider des prédictions. Une fois les dépendances installées, tout se calcule en local. Évitez de publier des données de naissance, y compris dans une copie du terminal.

Les contributeurs de FatePal ont conçu la comparaison. Les moteurs et les règles d’interprétation d’origine proviennent d’OpenFate. Le code est sous [licence MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE). Les [données de Chart Pairs](https://github.com/PRCrecluse/fatepal/blob/main/data/attribution.txt), le catalogue des règles et les textes adaptés sont sous [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). En cas de réutilisation, conservez les [mentions d’origine](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md), citez la licence et précisez vos modifications.

**[Que change le passage au jour suivant à 23 h ?](https://prcrecluse.github.io/fatepal/fr/datasets/#pairs)** Dans le cas FPX-001, l’heure de naissance reste fixée à 23 h 55. Comparez les deux piliers du jour et les dates utilisées en Zi Wei à partir du fichier Parquet. [Consulter les 31 tables de dix jeux de données](https://prcrecluse.github.io/fatepal/fr/datasets/).

[**Comment retrouver un thème dans les dix tables sources ?**](https://prcrecluse.github.io/fatepal/fr/case-rows/#FPX-025-B) Pour FPX-025-B, les palais renvoient à `FPX-001-A` et les maisons à `FPX-025-A`. Chaque liste d’alias permet de retrouver les lignes à citer.

[**Quand le pilier horaire du BaZi permet-il d’écarter une configuration du Zi Wei ?**](https://prcrecluse.github.io/fatepal/fr/datasets/#mcp_checks) Avec le palais de la Vie en 丑, celui du Corps en 卯 et le pilier horaire 壬子, on garde les deux possibilités si les limites horaires sont inconnues ([FPH-646](https://prcrecluse.github.io/fatepal/fr/datasets/#FPH-646)) ou différentes ([FPH-074](https://prcrecluse.github.io/fatepal/fr/datasets/#FPH-074)). Si elles coïncident ([FPH-360](https://prcrecluse.github.io/fatepal/fr/datasets/#FPH-360)), aucune ne convient. [Retrouver le thème d’origine à partir d’une requête](https://prcrecluse.github.io/fatepal/fr/datasets/#trace=FPX-025-A-2-swap-shared) · [Évaluer 858 requêtes](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Télécharger les dix jeux de données](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

[**Le passage à l’heure d’hiver change-t-il mon thème natal ?**](https://prcrecluse.github.io/fatepal/fr/repeated-time/#repeat=FPX-050-0130-solar_00) Lors de 24 changements d’heure, 1 320 minutes se sont répétées. En heure légale, le pilier de l’heure est identique dans chaque paire. En heure solaire vraie, il diffère pour 624 minutes. Sélectionnez une minute pour ouvrir les chapitres correspondants. [Méthode et données](https://github.com/PRCrecluse/fatepal/blob/main/experiments/repeated-time/README.md) · [Kit hors ligne](https://github.com/PRCrecluse/fatepal/releases/download/repeated-time-v1.0.0/FatePal-Repeated-Time-1.0.0.zip)

**[Chaque recherche donne 123 minutes. Combien ont-elles en commun ?](https://prcrecluse.github.io/fatepal/fr/datasets/#intervals)** Pour 甲辰 丁卯 戊戌 庚申, la recherche en heure civile et celle en heure solaire vraie donnent chacune 123 minutes. Elles ont 112 minutes en commun. On obtient donc 134 minutes distinctes. 1900–2099 · 120° E · UTC+08:00 · Changement de jour à 23 h · Sans heure d’été.

## Pourquoi le contrôle propose-t-il 丙子 à la place de 戊子 ?

À Brest, les deux calculs en heure solaire donnent 23 h 43 min 08 s le 30 juin. Copiez les quatre piliers obtenus avec le changement de jour à minuit dans le [vérificateur de saisie de FatePal](https://fatepal.ai/fr/developers/examples).

```text
甲辰 庚午 乙丑 戊子
```

Le vérificateur part du tronc 乙 affiché pour le jour et en déduit 丙子. Le calcul de la carte utilise déjà le tronc du lendemain pour l’heure, d’où 戊子. Remplacez uniquement le pilier du jour 乙丑 par 丙寅. Le contrôle retrouve alors 戊子. Vous pouvez [comparer les deux conventions de changement de jour](https://fatepal.ai/fr/learn/calendar/zi-hour-rollover) en gardant la même heure.

## Trois calculs à vérifier dans le navigateur

- [Retrouver des dates à partir des quatre piliers du BaZi, 1900–2099](https://prcrecluse.github.io/fatepal/fr/pillar-index/#qingming) À 120° Est, en heure solaire vraie, 甲辰 丁卯 戊戌 庚申 correspond à trois minutes le 4 avril 2024 et à deux heures le 20 mars 2084.
- [Retrouver les heures compatibles avec les quatre piliers](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/) Le 15 juin 1995, à 120° de longitude est et en heure civile UTC+08:00, toutes les minutes de 9 h à 10 h 59 donnent les mêmes quatre piliers. 9 h 37 est une possibilité parmi 120.
- [Examiner un palais du Zi Wei Dou Shu](https://prcrecluse.github.io/fatepal/fr/palaces/) Dans le thème B de FPX-018, le palais de la Carrière ne contient aucun astre principal. Wen Chang y porte pourtant Hua Ke. Tian Ji et Tian Liang se trouvent dans le palais opposé.
- [Comparer deux systèmes de maisons](https://prcrecluse.github.io/fatepal/fr/houses/) Dans le cas de Taipei, la longitude de Vénus reste identique. Elle se trouve en maison 3 avec les signes entiers et en maison 2 avec les maisons égales à partir de l’Ascendant.

À Brest, le 1ᵉʳ juillet à 02:05 en heure légale, la correction solaire ramène l’horloge à la veille. Comparez les deux conventions de changement de jour en BaZi et en Zi Wei Dou Shu. Pour les maisons astrologiques, gardez 00:05 UTC. Les données de naissance sont fictives.

[FatePal.ai · Developer examples](https://fatepal.ai/en/developers/examples)

## Autres villes

- [日本語 · 札幌](https://prcrecluse.github.io/fatepal/ja/guides/index.md)
- [한국어 · 부산](https://prcrecluse.github.io/fatepal/ko/guides/index.md)
- [Tiếng Việt · TP.HCM](https://prcrecluse.github.io/fatepal/vi/guides/index.md)
- [Bahasa Indonesia · Jakarta](https://prcrecluse.github.io/fatepal/id/guides/index.md)
- [Deutsch · Berlin](https://prcrecluse.github.io/fatepal/de/guides/index.md)
- [Português (Brasil) · Cuiabá](https://prcrecluse.github.io/fatepal/pt-br/guides/index.md)
- [Español · Las Palmas](https://prcrecluse.github.io/fatepal/es/guides/index.md)
- [Italiano · Napoli](https://prcrecluse.github.io/fatepal/it/guides/index.md)
