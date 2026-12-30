# Quelles données se cachent derrière un thème ? · FatePal

Choisissez A ou B dans une paire de cas fictifs. Suivez une même entrée en BaZi, en Zi Wei Dou Shu et en astrologie occidentale pour citer les lignes exactes des fichiers Parquet.

[Lignes sources](https://prcrecluse.github.io/fatepal/fr/case-rows/) · [Guide des jeux de données](https://prcrecluse.github.io/fatepal/fr/datasets/) · [JSON](https://prcrecluse.github.io/fatepal/case-rows/index.json) · [CSV](https://prcrecluse.github.io/fatepal/case-rows/rows.csv)

## Dix tables sources · FPX-025-B

Utilisez l’identifiant de paire et le côté pour les entrées, puis l’identifiant complet avec le côté pour les horaires. Consultez aliases séparément pour les palais et les maisons. Reliez les évaluations aux définitions par system et rule.

Les deux bornes sont incluses. Les indices Python commencent à 0 et le guide des données numérote les lignes à partir de 1.

[FPX-025-B](https://prcrecluse.github.io/fatepal/fr/case-rows/#FPX-025-B) · [Ouvrir le thème (en)](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en&side=B) · [Détail des horaires (en)](https://prcrecluse.github.io/fatepal/timing-data/#FPX-025-B/cycle)

Heure locale · 2024-02-29 01:04 UTC+08:00 · 2024-02-28T17:04:00Z

Heure du BaZi · 2024-02-29T00:31:26 · 甲辰 丙寅 癸亥 壬子

| Parquet | Champs de recherche | Indice à partir de 0 | Ligne à partir de 1 |
|---|---|---|---|
| [pairs](https://prcrecluse.github.io/fatepal/fr/datasets/#pairs) | FPX-025 | 24 | 25 |
| [inputs](https://prcrecluse.github.io/fatepal/fr/datasets/#inputs) | FPX-025 · b | 49 | 50 |
| [rules](https://prcrecluse.github.io/fatepal/fr/datasets/#rules) | system + rule | 0–146 | 1–147 |
| [evaluations](https://prcrecluse.github.io/fatepal/fr/datasets/#evaluations) | FPX-025 · b | 7203–7349 | 7204–7350 |
| [endpoints](https://prcrecluse.github.io/fatepal/fr/datasets/#endpoints) | FPX-025-B | 49 | 50 |
| [birth_seconds](https://prcrecluse.github.io/fatepal/fr/datasets/#birth_seconds) | FPX-025-B | 2940–2999 | 2941–3000 |
| [ziwei_layers](https://prcrecluse.github.io/fatepal/fr/datasets/#ziwei_layers) | FPX-025-B | 980–999 | 981–1000 |
| [transit_aspects](https://prcrecluse.github.io/fatepal/fr/datasets/#transit_aspects) | FPX-025-B | 5880–5999 | 5881–6000 |
| [ziwei_borrowing](https://prcrecluse.github.io/fatepal/fr/datasets/#ziwei_borrowing) | FPX-001-A | 0–11 | 1–12 |
| [house_placements](https://prcrecluse.github.io/fatepal/fr/datasets/#house_placements) | FPX-025-A | 240–249 | 241–250 |

## Quatre exemples à examiner

### Pourquoi une entrée a-t-elle deux identifiants de thème ?

Cherchez FPX-025-B dans la liste aliases de chaque table. Celle des palais utilise FPX-001-A aux indices 0–11 et celle des maisons FPX-025-A aux indices 240–249. Seules 88 des 336 entrées correspondent directement à chart_id dans les deux tables. En dépliant séparément les listes d’alias, on retrouve les 336 entrées.

[FPX-025-B](https://prcrecluse.github.io/fatepal/fr/case-rows/#FPX-025-B)

### Deux résumés identiques peuvent-ils cacher un déplacement des étoiles ?

Dans FPX-022, avancer le changement de jour de minuit à 23 h fait passer la date du Zi Wei du 4 au 5 octobre 2020. Les deux résumés horaires indiquent les mêmes étoiles principales. Pourtant, quatre étoiles auxiliaires se déplacent et touchent sept palais. Ainsi, 恩光 passe de 僕役 à l’indice 504 à 遷移 à l’indice 517. Les résumés distinguent 124 thèmes et la table des palais en distingue 125.

[FPX-022-B](https://prcrecluse.github.io/fatepal/fr/case-rows/#FPX-022-B)

### Quelle horloge a une seconde d’avance ?

L’heure consignée pour FPX-026-B est 03:04. À l’indice 51 de inputs, le BaZi utilise 02:57:15 et le Zi Wei 02:57:16. La valeur 1 de clock_delta_seconds indique l’écart entre ces deux horloges. Cet écart apparaît pour 11 entrées.

[FPX-026-B](https://prcrecluse.github.io/fatepal/fr/case-rows/#FPX-026-B)

### Faut-il compter un début de cycle manquant comme zéro ?

Le 7 novembre 2021, il a été 01:30 deux fois à New York. Dans FPX-049, à 05:30 comme à 06:30 UTC, les calculs divergent sur le pilier du mois, 戊戌 ou 己亥. Laissez vide le début du cycle. Les quatre entrées de FPX-049 et FPX-053 totalisent 240 lignes sans résultat dans birth_seconds.

[FPX-049-B](https://prcrecluse.github.io/fatepal/fr/case-rows/#FPX-049-B)

## Reproduire la recherche en local

Décompressez le kit et installez PyArrow. Placez les quatre ZIP d’origine dans archives et lancez les commandes depuis la racine du kit. Vous pouvez aussi utiliser --data avec le dossier qui contient les jeux de données extraits.

[Kit hors ligne](https://github.com/PRCrecluse/fatepal/releases/download/case-rows-v1.0.0/FatePal-Case-Rows-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/case-rows-v1.0.0/huggingface/case-rows)

```sh
python case_rows.py --archives archives --endpoint FPX-025-B
python case_rows.py --archives archives --endpoint FPX-025-B --table ziwei_borrowing --row 0
python audit_rows.py --archives archives index.json
```

- [FatePal Chart Pairs](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · v1.5.0 · SHA-256 79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669
- [FatePal Rule Evidence](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · v1.5.0 · SHA-256 9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640
- [FatePal Timing](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · timing-data-v1.0.0 · SHA-256 f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684
- [FatePal Chart Studies](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · reports-v1.0.0 · SHA-256 fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b

Vérifiez l’archive à l’aide de SHA256SUMS avant d’exécuter un script. Consultez les mentions relatives aux contenus de tiers.

## Source et réutilisation

Les 168 paires partagent des règles et des lignes de thèmes. Les dix tables contiennent 121 959 lignes sources citées 174 384 fois en comptant les réutilisations. Les exemples fictifs servent à vérifier les calculs et ne prouvent pas la fiabilité des prédictions.

Les contributeurs de FatePal ont préparé ces comparaisons à partir des sources citées. Le logiciel est sous licence MIT et les tables dérivées sous CC BY 4.0.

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
