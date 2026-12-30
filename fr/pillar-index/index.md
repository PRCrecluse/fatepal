# Quelles dates correspondent à ces quatre piliers ?

Trouvez les minutes compatibles avec les quatre piliers à 120° Est, UTC+08:00. Comparez heure solaire vraie et heure civile, avec changement de jour à 23 h ou à minuit.

120° Est · UTC+08:00 · Sans heure d’été

[Chercher les plages horaires](https://prcrecluse.github.io/fatepal/fr/pillar-index/)

[Qingming · 3 min](https://prcrecluse.github.io/fatepal/fr/pillar-index/#qingming) · [Début du printemps · 1 min](https://prcrecluse.github.io/fatepal/fr/pillar-index/#lichun) · [Heure Zi avant minuit](https://prcrecluse.github.io/fatepal/fr/pillar-index/#zi) · [Juin · 2 h](https://prcrecluse.github.io/fatepal/fr/pillar-index/#june) · [Deux fois 14 min](https://prcrecluse.github.io/fatepal/fr/pillar-index/#apart)

Étude · 2024-04-04

## Pourquoi trois minutes seulement le 4 avril 2024 ?

**甲辰 丁卯 戊戌 庚申** · Heure solaire vraie · 23:00

- 2024-04-04 15:03 – 15:05 · 3 min
- 2084-03-20 15:08 – 17:07 · 120 min

Heure civile, première et dernière minutes incluses.

Dans ce calendrier, Qingming commence à 15:02:17. À 15:03 en heure civile, l’horloge solaire indique 15:00:07. L’heure Shen a commencé, mais le pilier du mois reste 丁卯. À 15:05, l’heure solaire est 15:02:07, dix secondes avant la transition. À 15:06, le mois est passé à 戊辰. Les mêmes piliers reviennent le 20 mars 2084.

| Heure civile | Heure solaire | Mois corrigé | Heure corrigée |
| --- | --- | --- | --- |
| 15:02 | 14:59:07 | 丁卯 | 己未 |
| 15:03 | 15:00:07 | 丁卯 | 庚申 |
| 15:04 | 15:01:07 | 丁卯 | 庚申 |
| 15:05 | 15:02:07 | 丁卯 | 庚申 |
| 15:06 | 15:03:07 | 戊辰 | 庚申 |

## Que manque-t-on avec douze relevés par jour ?

Nous avons vérifié les données publiques d’OpenFate du 1ᵉʳ janvier 1900 au 22 novembre 2026, à 120° Est, avec changement de jour à 23 h solaires. Les 556 164 instants de référence donnent 402 736 combinaisons distinctes. Les 66 739 680 minutes de la période en donnent 403 429. Sur les 693 combinaisons supplémentaires, 692 touchent un changement de mois solaire et une atteint la fin de la période. Seule la couverture de l’échantillonnage est comparée.

[OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0) · [693 plages supplémentaires](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)

## Comment deux intervalles de 14 minutes peuvent-ils n’avoir aucune minute en commun ?

Le 8 novembre 1921, pour 辛酉 己亥 乙亥 己卯, la recherche en heure solaire vraie donne 06:30–06:43 et celle en heure civile 06:46–06:59. Chaque intervalle dure 14 minutes. Deux minutes les séparent.

Avec un changement de jour à 23 h, l’index de 1900 à 2099 compte 497 270 combinaisons des Quatre Piliers pour lesquelles les deux recherches donnent le même nombre de minutes. Dans seulement 6 533 cas, les minutes coïncident toutes.

[Deux fois 14 min](https://prcrecluse.github.io/fatepal/fr/pillar-index/#apart) · [Méthode et données](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

## Chaque recherche donne 123 minutes. Combien ont-elles en commun ?

Pour 甲辰 丁卯 戊戌 庚申, la recherche en heure civile et celle en heure solaire vraie donnent chacune 123 minutes. Elles ont 112 minutes en commun. On obtient donc 134 minutes distinctes.

[Vérifier les cinq lignes d’origine](https://prcrecluse.github.io/fatepal/fr/datasets/#intervals) · [JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

## Les piliers permettent-ils de connaître l’heure de naissance ?

Une combinaison peut revenir des décennies plus tard. L’index utilise un décalage fixe et la seconde zéro de chaque minute. L’horloge choisie sert aussi à déterminer le mois solaire. Les autres longitudes, les anciens changements de fuseau et les transitions en cours de minute demandent un calcul séparé. Une concordance ne permet de confirmer ni l’identité ni l’heure de naissance d’une personne.

[Comparer les heures de naissance sur FatePal](https://fatepal.ai/fr/tools/birth-hour)

## FatePal Pillar Index 1.0.0

Les quatre réglages couvrent 105 190 560 minutes sur 1 866 256 lignes. Pour compter les plages d’une colonne, réunissez d’abord les résultats contigus.

- [Télécharger le tableau](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip)
- [Parquet](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet)
- [Code et tests](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/experiments/pillar-index)
- [FatePal Pillar Index 1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)
- [693 plages supplémentaires](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)
- [JSON](https://prcrecluse.github.io/fatepal/pillar-index/summary.json)
- [OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0)
- [Crédits et licence](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/attribution.txt)
- [Autres lieux](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/pillar-index/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/) · [日本語](https://prcrecluse.github.io/fatepal/ja/pillar-index/) · [한국어](https://prcrecluse.github.io/fatepal/ko/pillar-index/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/pillar-index/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/pillar-index/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/) · [Español](https://prcrecluse.github.io/fatepal/es/pillar-index/) · [Français](https://prcrecluse.github.io/fatepal/fr/pillar-index/) · [Deutsch](https://prcrecluse.github.io/fatepal/de/pillar-index/) · [Italiano](https://prcrecluse.github.io/fatepal/it/pillar-index/)
