# Quel jeu de données FatePal répond à ma question ?

Comparez dix jeux de données ouverts sur le BaZi, le Zi Wei Dou Shu et l’astrologie occidentale. Vérifiez une ligne précise avant de télécharger toute la table.

Choisissez un calcul, examinez les lignes d’origine et exécutez l’exemple avec Python ou Hugging Face Datasets. Tous les exemples utilisent des données synthétiques.

[Guide des jeux de données](https://prcrecluse.github.io/fatepal/fr/datasets/) · [Code source](https://github.com/PRCrecluse/fatepal) · [Télécharger les références de toutes les tables](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [Ancienne édition à sept jeux de données](https://github.com/PRCrecluse/fatepal/blob/repeated-time-v1.0.0/web/datasets/catalog.json) · [Ancienne version à six jeux de données](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

10 jeux de données · 31 tables de test · 2 008 589 lignes au total

Un même thème peut figurer dans plusieurs tables. Le total inclut toutes les lignes, y compris ces recoupements. Ces données servent à tester des logiciels et ne permettent pas d’établir la fiabilité de prédictions.

[Comment retrouver un thème dans les dix tables sources ?](https://prcrecluse.github.io/fatepal/fr/case-rows/) · FPX-025-B

FatePal Pillar Index · [Retrouver des dates à partir des quatre piliers du BaZi, 1900–2099 · 120° Est · UTC+08:00 · Sans heure d’été](https://prcrecluse.github.io/fatepal/fr/pillar-index/) · [Vérifier les cinq lignes d’origine](https://prcrecluse.github.io/fatepal/fr/datasets/#intervals)

[Pourquoi un même pilier de l’heure laisse-t-il deux possibilités ou aucune ?](https://prcrecluse.github.io/fatepal/fr/datasets/#mcp_checks) · [Télécharger les dix jeux de données · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [dataset-guide-v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0)

## Choisir une question

- [Qu’est-ce qui change si le jour commence à 23:00 ?](https://prcrecluse.github.io/fatepal/fr/datasets/#pairs) · `pairs`
- [Le programme accepte-t-il une saisie de trois piliers ?](https://prcrecluse.github.io/fatepal/fr/datasets/#checks) · `checks`
- [À combien d’instants une même plage horaire peut-elle correspondre ?](https://prcrecluse.github.io/fatepal/fr/datasets/#windows) · `windows`
- [À New York, l’horloge indique deux fois 01:30. À quel instant cette ligne correspond-elle ?](https://prcrecluse.github.io/fatepal/fr/datasets/#observations) · `observations`
- [Pourquoi l’heure de début du premier cycle de chance manque-t-elle ?](https://prcrecluse.github.io/fatepal/fr/datasets/#inputs) · `inputs`
- [À quelle fréquence le statut de la configuration « Direct Officer » reste-t-il indéterminé ?](https://prcrecluse.github.io/fatepal/fr/datasets/#rules) · `rules`
- [Le résultat de la règle change-t-il si l’on déplace le début du jour ?](https://prcrecluse.github.io/fatepal/fr/datasets/#evaluations) · `evaluations`
- [Comment deux recherches sur 21 minutes peuvent-elles donner 41 correspondances ?](https://prcrecluse.github.io/fatepal/fr/datasets/#pillar_reverse) · `pillar_reverse`
- [Un palais sans étoile principale peut-il présenter une transformation ?](https://prcrecluse.github.io/fatepal/fr/datasets/#ziwei_borrowing) · `ziwei_borrowing`
- [Pourquoi le choix du système place-t-il Saturne en maison 7 ou en maison 6 ?](https://prcrecluse.github.io/fatepal/fr/datasets/#house_placements) · `house_placements`
- [L’année seule peut-elle conduire à choisir le mauvais cycle de dix ans ?](https://prcrecluse.github.io/fatepal/fr/datasets/#endpoints) · `endpoints`
- [Une seconde peut-elle avancer de près d’une heure le début théorique du cycle ?](https://prcrecluse.github.io/fatepal/fr/datasets/#birth_seconds) · `birth_seconds`
- [Une étoile porte-t-elle la même transformation à chaque échelle de temps ?](https://prcrecluse.github.io/fatepal/fr/datasets/#ziwei_layers) · `ziwei_layers`
- [Vénus se trouve-t-elle encore dans la limite de 6° ?](https://prcrecluse.github.io/fatepal/fr/datasets/#transit_aspects) · `transit_aspects`
- [Chaque recherche donne 123 minutes. Combien ont-elles en commun ?](https://prcrecluse.github.io/fatepal/fr/datasets/#intervals) · `intervals`
- [La Vie et le Corps peuvent-ils rester au même endroit si l’heure change ?](https://prcrecluse.github.io/fatepal/fr/datasets/#hours) · `hours`
- [Que se passe-t-il si l’on échange les piliers horaires des deux thèmes ?](https://prcrecluse.github.io/fatepal/fr/datasets/#side_checks) · `side_checks`
- [Quand le pilier horaire du BaZi permet-il d’écarter une configuration du Zi Wei ?](https://prcrecluse.github.io/fatepal/fr/datasets/#mcp_checks) · `mcp_checks`
- [Le BaZi et le Zi Wei utilisent-ils la même seconde ?](https://prcrecluse.github.io/fatepal/fr/datasets/#clock_settings) · `clock_settings`
- [Comment retrouver les réglages d’un thème de la paire ?](https://prcrecluse.github.io/fatepal/fr/datasets/#clock_references) · `clock_references`
- [Les trois thèmes changent-ils quand on recule l’horloge ?](https://prcrecluse.github.io/fatepal/fr/datasets/#repeat_comparisons) · `repeat_comparisons`
- [Quelles minutes reviennent deux fois au changement d’heure ?](https://prcrecluse.github.io/fatepal/fr/datasets/#repeat_windows) · `repeat_windows`
- [Quelle occurrence de 01:00 a servi à calculer le thème ?](https://prcrecluse.github.io/fatepal/fr/datasets/#repeat_readings) · `repeat_readings`
- [Pourquoi l’ascendant change-t-il de signe si l’horloge indique la même heure ?](https://prcrecluse.github.io/fatepal/fr/datasets/#repeat_reference) · `repeat_reference`
- [Où se trouve Wen Chang pour un mois et une branche horaire donnés ?](https://prcrecluse.github.io/fatepal/fr/datasets/#placements) · `placements`
- [Les palais de la Vie et du Corps suffisent-ils à trouver l’heure ?](https://prcrecluse.github.io/fatepal/fr/datasets/#life_body) · `life_body`
- [Quelle possibilité reste-t-il après ajout de Wen Chang ?](https://prcrecluse.github.io/fatepal/fr/datasets/#triplets) · `triplets`
- [Quels sont les deux champs qui distinguent les 144 configurations ?](https://prcrecluse.github.io/fatepal/fr/datasets/#observation_pairs) · `observation_pairs`
- [Quand les trois indices sont-ils nécessaires ?](https://prcrecluse.github.io/fatepal/fr/datasets/#minimal_triples) · `minimal_triples`
- [Le mois de placement peut-il changer à branche horaire constante ?](https://prcrecluse.github.io/fatepal/fr/datasets/#palace_reference) · `palace_reference`
- [Quel changement déplace Wen Chang ?](https://prcrecluse.github.io/fatepal/fr/datasets/#palace_charts) · `palace_charts`

## FatePal Chart Pairs · Paires de thèmes

Version `1.2.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulter le guide des champs](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/HOURS.md) · [Code source](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Télécharger le ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Décompressez d’abord l’archive complète. Chaque dossier contient une fiche descriptive, les conditions de licence et les sommes de contrôle des fichiers.

[Paires de thèmes d’origine · 1.0.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [Consulter le guide des champs](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [Code source](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### Qu’est-ce qui change si le jour commence à 23:00 ?

Dans FPX-001, l’heure de naissance reste fixée à 23:55. Modifier le début du jour change le pilier du jour et la date retenue pour le Zi Wei.

Une paire de thèmes où un seul paramètre est modifié.

[pairs](https://prcrecluse.github.io/fatepal/fr/datasets/#pairs) · [Ouvrir le programme correspondant (EN)](https://prcrecluse.github.io/fatepal/compare/)

- Fichier · `fatepal-chart-pairs/test.parquet`
- Lignes 168 · Partition `test` · Configuration `default`
- Champs de recherche · `id`
- Noms des colonnes · `id`, `topic`, `a`, `b`, `zone`, `guide`, `version`, `changedInputs`, `left`, `right`, `changed`, `stable`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 1**

- `id` = `FPX-001`
- `a.time` = `23:55`
- `changedInputs` = `["midnight"]`
- `left.day` = `癸亥`
- `right.day` = `甲子`
- `left.ziweiDate` = `2024-02-29`
- `right.ziweiDate` = `2024-03-01`

**Point à vérifier** · Comparez les deux thèmes de la paire avant d’attribuer un écart à l’heure.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("test.parquet").resolve(strict=True)
digest = "3806248de9c9e48d10a5fe0d3d9f7309b5751c7500e4346aa7e6aadcbd0a9679"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 168
fields = [
    "id",
    "a.time",
    "changedInputs",
    "left.day",
    "right.day",
    "left.ziweiDate",
    "right.ziweiDate",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### La Vie et le Corps peuvent-ils rester au même endroit si l’heure change ?

Avec la Vie en 丑 et le Corps en 卯, la branche 丑 donne ZW-01-01 et la branche 未 donne ZW-07-07. Si Wen Chang est en 酉, la seconde possibilité est exclue.

Une configuration connue confrontée à l’une des douze branches horaires.

[hours](https://prcrecluse.github.io/fatepal/fr/datasets/#hours) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal-mcp/fr/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- Fichier · `fatepal-chart-pairs/hours.parquet`
- Lignes 1 728 · Partition `test` · Configuration `hours`
- Champs de recherche · `id`
- Noms des colonnes · `id`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `probePillar`, `probeBranch`, `offset`, `result`, `selected`, `withWenchang`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 14**

- `id` = `ZW-01-01-01`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `乙丑`
- `result` = `original`
- `selected` = `ZW-01-01`
- `withWenchang` = `ZW-01-01`

**Ligne 20**

- `id` = `ZW-01-01-07`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `辛未`
- `result` = `alternative`
- `selected` = `ZW-07-07`
- `withWenchang` = `null`

**Ligne 15**

- `id` = `ZW-01-01-02`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `丙寅`
- `result` = `none`
- `selected` = `null`
- `withWenchang` = `null`

**Point à vérifier** · Le tronc céleste du pilier de test sert d’exemple. Le contrôle porte sur la branche et ne valide pas le tronc du jour.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("hours.parquet").resolve(strict=True)
digest = "350d7654f1a91ea876c27063a058ec9659002e59ed9ae2a74960ff7dbe967b1a"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1728
fields = [
    "id",
    "life",
    "body",
    "wenchang",
    "probePillar",
    "result",
    "selected",
    "withWenchang",
]
for i in [13, 19, 14]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Que se passe-t-il si l’on échange les piliers horaires des deux thèmes ?

Dans FPX-025, 01:04 à l’horloge devient 00:31:26 en temps solaire vrai. Le pilier passe de 癸丑 à 壬子. Si les limites sont identiques, aucun des deux piliers ne convient après l’échange.

Un thème de la paire, testé avec son propre pilier horaire puis avec celui de l’autre.

[side_checks](https://prcrecluse.github.io/fatepal/fr/datasets/#side_checks) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal-mcp/fr/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb) · [FPX-025-B](https://prcrecluse.github.io/fatepal-mcp/fr/#FPX-025-B)

- Fichier · `fatepal-chart-pairs/side_checks.parquet`
- Lignes 336 · Partition `test` · Configuration `side_checks`
- Champs de recherche · `id`
- Noms des colonnes · `id`, `pair`, `side`, `topic`, `solar`, `dayBoundary`, `baziClock`, `ziweiClock`, `deltaSeconds`, `ziweiDate`, `pillars`, `hourPillar`, `printedOK`, `clockOK`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `aligned`, `crossPillar`, `crossed`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 49**

- `id` = `FPX-025-A`
- `baziClock` = `2024-02-29T01:04:00`
- `ziweiClock` = `2024-02-29T01:04:00`
- `hourPillar` = `癸丑`
- `crossPillar` = `壬子`
- `aligned` = `ZW-01-01`
- `crossed` = `null`

**Ligne 50**

- `id` = `FPX-025-B`
- `baziClock` = `2024-02-29T00:31:26`
- `ziweiClock` = `2024-02-29T00:31:26`
- `hourPillar` = `壬子`
- `crossPillar` = `癸丑`
- `aligned` = `ZW-01-00`
- `crossed` = `null`

**Point à vérifier** · Un champ crossed vide indique qu’aucune configuration ne répond à l’hypothèse. Les deux thèmes d’origine restent disponibles.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("side_checks.parquet").resolve(strict=True)
digest = "671d372eaba5f32389e9b7e7c18b8f650cec655afe7063ac1a13d958c26ca461"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "id",
    "baziClock",
    "ziweiClock",
    "hourPillar",
    "crossPillar",
    "aligned",
    "crossed",
]
for i in [48, 49]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Quand le pilier horaire du BaZi permet-il d’écarter une configuration du Zi Wei ?

Avec le palais de la Vie en 丑, celui du Corps en 卯 et le pilier horaire 壬子, on garde les deux possibilités si les limites horaires sont inconnues (FPH-646) ou différentes (FPH-074). Si elles coïncident (FPH-360), aucune ne convient.

Un jeu distinct d’arguments de l’outil de comparaison et les résultats attendus.

[mcp_checks](https://prcrecluse.github.io/fatepal/fr/datasets/#mcp_checks) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal-mcp/fr/#FPX-025-A) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- Fichier · `fatepal-chart-pairs/mcp_checks.parquet`
- Lignes 858 · Partition `test` · Configuration `mcp_checks`
- Champs de recherche · `id`
- Noms des colonnes · `id`, `group`, `pair_ids`, `source_calls`, `frequency`, `arguments_json`, `basis`, `life`, `body`, `wenchang`, `hour_pillar`, `status`, `applied`, `matches`, `same_branch`, `prior_count`, `count`

#### Pourquoi un même pilier de l’heure laisse-t-il deux possibilités ou aucune ?

Palais de la Vie en 丑, palais du Corps en 卯 et pilier horaire 壬子 · [丑 + 卯](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#pair)

Limites des heures doubles dans les deux thèmes

- À confirmer · [`FPH-646`](https://prcrecluse.github.io/fatepal/fr/datasets/#FPH-646) · Combinaisons retenues 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#ZW-07-07)
- Différentes · [`FPH-074`](https://prcrecluse.github.io/fatepal/fr/datasets/#FPH-074) · Combinaisons retenues 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#ZW-07-07)
- Identiques · [`FPH-360`](https://prcrecluse.github.io/fatepal/fr/datasets/#FPH-360) · Combinaisons retenues 0 · Aucune combinaison compatible

Conservez les deux possibilités. La branche horaire ne peut exclure une configuration que si les deux thèmes partagent les mêmes limites.

Les deux branches possibles sont 丑 et 未. Si les limites sont identiques, 子 ne correspond à aucune des deux.

Sur 858 entrées distinctes, le filtrage systématique par branche horaire donne 382 sélections erronées. Cette comparaison repose sur des exemples synthétiques.

[Évaluer 858 requêtes · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/experiments/hour-policy)

#### Retrouver le thème d’origine à partir d’une requête

Choisissez l’un des 336 thèmes fictifs. Modifiez les indices, l’origine du pilier horaire ou les limites horaires. Les résultats proviennent des essais enregistrés.

- [FPX-025-A](https://prcrecluse.github.io/fatepal/fr/datasets/#trace=FPX-025-A-2-swap-shared)
- [FPX-009-B](https://prcrecluse.github.io/fatepal/fr/datasets/#trace=FPX-009-B-2-swap-shared)
- [FPX-049-A](https://prcrecluse.github.io/fatepal/fr/datasets/#trace=FPX-049-A-2-swap-shared)

On suppose ici que les limites coïncident. La branche horaire doit aussi correspondre.

Si les limites sont inconnues ou différentes, on conserve toutes les possibilités compatibles avec les indices.

La numérotation commence à 1. Le nom de la table ouvre son guide. Le fichier JSON précise les numéros des lignes.

[Télécharger les relevés des 336 thèmes · JSON](https://prcrecluse.github.io/fatepal/datasets/case-traces.json) · [Consulter le guide des champs](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/TRACE.md)

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 646**

- `id` = `FPH-646`
- `basis` = `unknown`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `["ZW-01-01","ZW-07-07"]`
- `status` = `keep-separate`
- `group` = `FPX-001`
- `frequency` = `2`

**Ligne 74**

- `id` = `FPH-074`
- `basis` = `separate`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `["ZW-01-01","ZW-07-07"]`
- `status` = `keep-separate`
- `group` = `FPX-001`
- `frequency` = `2`

**Ligne 360**

- `id` = `FPH-360`
- `basis` = `shared`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `[]`
- `status` = `incompatible-hour`
- `group` = `FPX-001`
- `frequency` = `2`

**Point à vérifier** · Les 4 032 appels initiaux contiennent des répétitions. Pour l’évaluation par groupe, gardez ensemble les lignes portant la même valeur de group.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("mcp_checks.parquet").resolve(strict=True)
digest = "153f69d732c29f6d6f55c81d0d9096bb0008e078c73a137ec34097d4a308a248"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 858
fields = [
    "id",
    "basis",
    "life",
    "body",
    "hour_pillar",
    "prior_count",
    "matches",
    "status",
    "group",
    "frequency",
]
for i in [645, 73, 359]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Four Pillars Checks · Contrôle des Quatre Piliers

Version `1.0.0` · [MIT](https://opensource.org/license/mit) · [Consulter le guide des champs](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-four-pillars-checks.md.in) · [Code source](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Télécharger le ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### Le programme accepte-t-il une saisie de trois piliers ?

FP-013 contient trois piliers. Le contrôle du format échoue avant que le programme puisse vérifier le mois ou l’heure.

Un texte saisi et le résultat de sa validation.

[checks](https://prcrecluse.github.io/fatepal/fr/datasets/#checks) · [Ouvrir le programme correspondant (EN)](https://prcrecluse.github.io/fatepal/data/four-pillars/)

- Fichier · `fatepal-four-pillars-checks/test.parquet`
- Lignes 48 · Partition `test` · Configuration `default`
- Champs de recherche · `id`
- Noms des colonnes · `id`, `synthetic`, `category`, `title`, `input`, `pillars`, `ok`, `exit_code`, `failed`, `skipped`, `expected_month`, `expected_hour`, `note`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 13**

- `id` = `FP-013`
- `input` = `壬午 庚戌 壬申`
- `ok` = `false`
- `failed` = `["format"]`
- `skipped` = `[]`
- `expected_month` = `null`
- `expected_hour` = `null`

**Point à vérifier** · Distinguez un contrôle non exécuté d’un contrôle qui a échoué.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("test.parquet").resolve(strict=True)
digest = "2c140bb7427b9d41c79316d2f1c57c6c268cab6649c114fb962595928a1d4c0d"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 48
fields = [
    "id",
    "input",
    "ok",
    "failed",
    "skipped",
    "expected_month",
    "expected_hour",
]
for i in [12]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Birth Time Windows · Plages horaires de naissance

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulter le guide des champs](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/windows/fields.md.in) · [Code source](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Télécharger le ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Birth-Time-Windows.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `a21f4aa55ce0dd7abe89c5ea7ec9344f22c7caf67e0c8c26bc57079867aed2ab`

### À combien d’instants une même plage horaire peut-elle correspondre ?

Dans FPW-003, l’horloge affiche 21 minutes distinctes à New York. Comme la même heure se répète, on obtient 42 observations.

Un intervalle en heure locale avec ses paramètres de calcul et un bilan des résultats.

[windows](https://prcrecluse.github.io/fatepal/fr/datasets/#windows) · [Ouvrir le programme correspondant (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- Fichier · `fatepal-birth-time-windows/windows.parquet`
- Lignes 17 · Partition `test` · Configuration `windows`
- Champs de recherche · `id`
- Noms des colonnes · `id`, `version`, `input`, `clock`, `stats`, `segments`, `chapters`, `values`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 3**

- `id` = `FPW-003`
- `input.date` = `2021-11-07`
- `input.zone` = `America/New_York`
- `input.from` = `01:20`
- `input.to` = `01:40`
- `clock.wallMinutes` = `21`
- `stats.observations` = `42`

**Point à vérifier** · Comptez séparément les minutes affichées en heure locale et les instants en UTC.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("windows.parquet").resolve(strict=True)
digest = "bc917719be998d408cb057ebd9f171f3938e6562129b5125385b6cf3d4aef51b"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 17
fields = [
    "id",
    "input.date",
    "input.zone",
    "input.from",
    "input.to",
    "clock.wallMinutes",
    "stats.observations",
]
for i in [2]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### À New York, l’horloge indique deux fois 01:30. À quel instant cette ligne correspond-elle ?

Dans FPW-003, 01:30 correspond à 05:30 UTC au premier passage et à 06:30 UTC au second.

Une occurrence précise d’une minute locale, avec son décalage par rapport à UTC.

[observations](https://prcrecluse.github.io/fatepal/fr/datasets/#observations) · [Ouvrir le programme correspondant (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- Fichier · `fatepal-birth-time-windows/observations.parquet`
- Lignes 1 841 · Partition `test` · Configuration `observations`
- Champs de recherche · `case + row`
- Noms des colonnes · `case`, `row`, `local`, `offset`, `utc`, `occurrence`, `candidates`, `year`, `month`, `day`, `hour`, `ziweiDate`, `lifeBranch`, `lifeStars`, `bodyBranch`, `ascendantSign`, `mcSign`, `sunSign`, `moonSign`, `ascendant`, `midheaven`, `sun`, `moon`, `baziClock`, `ziweiClock`, `clockDeltaSeconds`, `daySplit`, `hourSplit`, `termDifferences`, `instantYear`, `instantMonth`, `onsetStatus`, `onsetReason`, `cycleStart`, `cycleDirection`, `firstCycle`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 73**

- `case` = `FPW-003`
- `row` = `10`
- `local` = `2021-11-07T01:30`
- `offset` = `-04:00`
- `utc` = `2021-11-07T05:30:00Z`
- `occurrence` = `1`
- `candidates` = `2`

**Ligne 94**

- `case` = `FPW-003`
- `row` = `31`
- `local` = `2021-11-07T01:30`
- `offset` = `-05:00`
- `utc` = `2021-11-07T06:30:00Z`
- `occurrence` = `2`
- `candidates` = `2`

**Point à vérifier** · Si vous regroupez les lignes par heure locale, conservez le décalage et le numéro d’occurrence.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("observations.parquet").resolve(strict=True)
digest = "d6f4722a1d761e41fb1d282821ecd6da2e2f38245282bc910bee4e1f323dfad5"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1841
fields = [
    "case",
    "row",
    "local",
    "offset",
    "utc",
    "occurrence",
    "candidates",
]
for i in [72, 93]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Rule Evidence · Reconnaissance des configurations et justificatifs

Version `v1.5.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulter le guide des champs](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/rule-evidence/FIELDS.md) · [Code source](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Télécharger le ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640`

### Pourquoi l’heure de début du premier cycle de chance manque-t-elle ?

Dans FPX-049, l’heure retenue pour dresser le thème donne 戊戌 pour le pilier du mois. L’instant de naissance se situe après le changement de terme solaire et donne 己亥. Le programme ne fournit donc pas l’heure de début du cycle.

L’un des deux thèmes d’une paire, avec les deux indications horaires.

[inputs](https://prcrecluse.github.io/fatepal/fr/datasets/#inputs) · [Ouvrir le programme correspondant (EN)](https://prcrecluse.github.io/fatepal/compare/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Fichier · `fatepal-rule-evidence/inputs.parquet`
- Lignes 336 · Partition `test` · Configuration `inputs`
- Champs de recherche · `id + side`
- Noms des colonnes · `id`, `side`, `topic`, `changed_input`, `date`, `time`, `gender`, `longitude`, `latitude`, `offset`, `zone`, `fold`, `solar`, `midnight`, `instant`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `clock_delta_seconds`, `four_pillars`, `instant_pillars`, `term_differences`, `onset_status`, `onset_reason`, `onset_fallback`, `source_resource`, `input_pointer`, `case_url`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 97**

- `id` = `FPX-049`
- `side` = `a`
- `instant` = `2021-11-07T05:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**Ligne 98**

- `id` = `FPX-049`
- `side` = `b`
- `instant` = `2021-11-07T06:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**Point à vérifier** · Si l’heure manque, consultez le motif dans le champ onset_reason avant de conclure à une absence de résultat.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("inputs.parquet").resolve(strict=True)
digest = "aa9331a0b837d7773029d90d643a0d1127d09f1064abef068deaad05a5b1618c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "id",
    "side",
    "instant",
    "four_pillars",
    "instant_pillars",
    "onset_status",
    "onset_reason",
]
for i in [96, 97]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### À quelle fréquence le statut de la configuration « Direct Officer » reste-t-il indéterminé ?

Pour la règle de BaZi associée à 正官格, on obtient 12 résultats positifs, 320 négatifs et 4 indéterminés.

Une règle de reconnaissance d’une configuration, avec le décompte des résultats sur l’ensemble des thèmes soumis.

[rules](https://prcrecluse.github.io/fatepal/fr/datasets/#rules) · [Ouvrir le programme correspondant (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Fichier · `fatepal-rule-evidence/rules.parquet`
- Lignes 147 · Partition `test` · Configuration `rules`
- Champs de recherche · `system + rule`
- Noms des colonnes · `system`, `rule`, `name`, `group`, `aliases`, `english`, `positive_sides`, `negative_sides`, `unresolved_sides`, `changed_pairs`, `observed_statuses`, `description`, `engine_source`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 1**

- `system` = `bazi`
- `rule` = `officer`
- `name` = `正官格`
- `positive_sides` = `12`
- `negative_sides` = `320`
- `unresolved_sides` = `4`

**Point à vérifier** · Ces chiffres décrivent une sélection de cas de test. Ils ne permettent pas d’estimer la fréquence de cette configuration dans la population.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("rules.parquet").resolve(strict=True)
digest = "7689c1d5421e56f4f5d689fec5b084784c34ed73463a9f876b568ee6547628fe"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 147
fields = [
    "system",
    "rule",
    "name",
    "positive_sides",
    "negative_sides",
    "unresolved_sides",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Le résultat de la règle change-t-il si l’on déplace le début du jour ?

Dans FPX-001, le thème A remplit les conditions de la règle 傷官格. Le thème B ne les remplit pas.

L’évaluation d’une règle sur l’un des deux thèmes d’une paire.

[evaluations](https://prcrecluse.github.io/fatepal/fr/datasets/#evaluations) · [Ouvrir le programme correspondant (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Fichier · `fatepal-rule-evidence/evaluations.parquet`
- Lignes 49 392 · Partition `test` · Configuration `evaluations`
- Champs de recherche · `id + side + system + rule`
- Noms des colonnes · `id`, `side`, `system`, `rule`, `name`, `status`, `outcome`, `basis`, `field_count`, `status_changed`, `other_status`, `is_witness`, `topic`, `date`, `time`, `offset`, `solar`, `midnight`, `instant`, `timing_warning`, `instance_count`, `has_closest`, `fields`, `scope`, `root_document`, `root_sha256`, `replay`, `result_json`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 8**

- `id` = `FPX-001`
- `side` = `a`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `match`
- `other_status` = `outside`
- `status_changed` = `true`

**Ligne 155**

- `id` = `FPX-001`
- `side` = `b`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `outside`
- `other_status` = `match`
- `status_changed` = `true`

**Point à vérifier** · Le changement est signalé des deux côtés. Comptez une seule fois la combinaison de la paire et de la règle.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("evaluations.parquet").resolve(strict=True)
digest = "cabf42d37f626b44c61e96b2289784667e69baded66d8939e88adb13b8c4727f"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 49392
fields = [
    "id",
    "side",
    "system",
    "rule",
    "name",
    "status",
    "other_status",
    "status_changed",
]
for i in [7, 154]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Chart Studies · Recherche inversée, palais et maisons

Version `reports-v1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulter le guide des champs](https://github.com/PRCrecluse/fatepal/blob/reports-v1.0.0/huggingface/studies/FIELDS.md) · [Code source](https://github.com/PRCrecluse/fatepal/tree/reports-v1.0.0/huggingface)

[Télécharger le ZIP](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/SHA256SUMS)

SHA-256 · `fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b`

### Comment deux recherches sur 21 minutes peuvent-elles donner 41 correspondances ?

FPW-004.1 donne 20 minutes distinctes sur l’horloge locale et FPW-004.2 en donne 21. Ensemble, ces résultats couvrent 42 instants en UTC.

Une recherche inversée avec une cible et une plage horaire définies.

[pillar_reverse](https://prcrecluse.github.io/fatepal/fr/datasets/#pillar_reverse) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Fichier · `fatepal-chart-studies/pillar_reverse.parquet`
- Lignes 73 · Partition `test` · Configuration `pillar_reverse`
- Champs de recherche · `id`
- Noms des colonnes · `id`, `source`, `window_id`, `query_json`, `status`, `error_code`, `cli_exit`, `target`, `solar`, `midnight`, `wall_minutes`, `gap_minutes`, `fold_minutes`, `instants`, `checked`, `unsupported`, `matching_minutes`, `matching_instants`, `probe_status`, `probe_candidates`, `segments`, `anomalies`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 16**

- `id` = `FPW-004.1`
- `target` = `辛丑 戊戌 己未 甲子`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `20`
- `matching_instants` = `20`

**Ligne 17**

- `id` = `FPW-004.2`
- `target` = `辛丑 戊戌 己未 乙丑`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `21`
- `matching_instants` = `22`

**Point à vérifier** · Une même minute affichée peut correspondre aux deux cibles. L’addition des deux résultats compte ces minutes deux fois.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("pillar_reverse.parquet").resolve(strict=True)
digest = "bc1046e44fb243e7b9679b88b6fba19206b9e3d5e23b0e2f37c45c83afca8ddd"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 73
fields = [
    "id",
    "target",
    "wall_minutes",
    "instants",
    "matching_minutes",
    "matching_instants",
]
for i in [15, 16]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Un palais sans étoile principale peut-il présenter une transformation ?

Dans FPX-002-B et FPX-020-B, le Palais du couple emprunte ses étoiles principales au palais opposé. Seul le second cas présente une transformation dans le Palais du couple lui-même.

Un palais et la source de son interprétation.

[ziwei_borrowing](https://prcrecluse.github.io/fatepal/fr/datasets/#ziwei_borrowing) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal/fr/palaces/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Fichier · `fatepal-chart-studies/ziwei_borrowing.parquet`
- Lignes 1 500 · Partition `test` · Configuration `ziwei_borrowing`
- Champs de recherche · `chart_id + palace_index`
- Noms des colonnes · `chart_id`, `aliases`, `chart_sha256`, `palace_index`, `palace`, `native_name`, `stem`, `branch`, `is_life`, `is_body`, `empty`, `trines`, `opposite`, `major_stars`, `minor_stars`, `auxiliary_stars`, `local_change_refs`, `chapter`, `chapter_id`, `rule`, `mode`, `source_index`, `source_pointer`, `source_names`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 47**

- `chart_id` = `FPX-002-B`
- `palace_index` = `10`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `4`
- `source_names` = `["天同","太陰"]`
- `local_change_refs` = `[]`

**Ligne 472**

- `chart_id` = `FPX-020-B`
- `palace_index` = `3`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `9`
- `source_names` = `["廉貞","貪狼"]`
- `local_change_refs` = `["/palaces/3/minorStars/0/transformation"]`

**Point à vérifier** · Distinguez le palais étudié de celui où se trouvent les étoiles empruntées.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("ziwei_borrowing.parquet").resolve(strict=True)
digest = "4cd41e85b9869e7ef93d3b12046757aa7d7d6fc27ffb0cd1f7762018903bd02c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1500
fields = [
    "chart_id",
    "palace_index",
    "palace",
    "native_name",
    "empty",
    "source_index",
    "source_names",
    "local_change_refs",
]
for i in [46, 471]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Pourquoi le choix du système place-t-il Saturne en maison 7 ou en maison 6 ?

Dans FPX-051-A, le système des signes entiers place Saturne en maison 7. En maisons égales, Saturne se trouve en maison 6, juste avant la cuspide suivante.

La position d’un astre dans un même thème selon deux systèmes de maisons.

[house_placements](https://prcrecluse.github.io/fatepal/fr/datasets/#house_placements) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal/fr/houses/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Fichier · `fatepal-chart-studies/house_placements.parquet`
- Lignes 2 880 · Partition `test` · Configuration `house_placements`
- Champs de recherche · `chart_id + body`
- Noms des colonnes · `chart_id`, `aliases`, `utc`, `latitude`, `longitude`, `body`, `body_index`, `changed`, `asc_deg`, `body_deg`, `whole_house`, `equal_house`, `whole_margin_deg`, `equal_margin_deg`, `reference_asc_deg`, `reference_body_deg`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 527**

- `chart_id` = `FPX-051-A`
- `body` = `Saturn`
- `asc_deg` = `150.51489059931964`
- `body_deg` = `330.51340970589524`
- `whole_house` = `7`
- `equal_house` = `6`

**Point à vérifier** · Utilisez la longitude sans l’arrondir pour vérifier si l’astre a franchi une cuspide.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("house_placements.parquet").resolve(strict=True)
digest = "a4b5769ffb96b3f0afcf6a8ad3ab46f85729998de67feca11e35c3f906ad5d91"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2880
fields = [
    "chart_id",
    "body",
    "asc_deg",
    "body_deg",
    "whole_house",
    "equal_house",
]
for i in [526]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Timing · Cycles de chance, échelles de temps et transits

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulter le guide des champs](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/huggingface/timing/FIELDS.md) · [Code source](https://github.com/PRCrecluse/fatepal/tree/timing-data-v1.0.0/huggingface)

[Télécharger le ZIP](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/SHA256SUMS)

SHA-256 · `f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684`

Les tables de calcul temporel ont toutes pour référence le 9 août 2025 à 12:00 (UTC+08:00). Seule la table qui détaille chaque seconde fait varier les secondes de l’heure de naissance.

### L’année seule peut-elle conduire à choisir le mauvais cycle de dix ans ?

Pour FPX-103-A, la table annuelle indique le cycle 2. Si l’on tient compte de l’instant précis du changement, la date de référence se situe encore dans le cycle 1.

Une fiche de naissance examinée à la date de référence commune.

[endpoints](https://prcrecluse.github.io/fatepal/fr/datasets/#endpoints) · [Ouvrir le programme correspondant (EN)](https://prcrecluse.github.io/fatepal/luck-cycle/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Fichier · `fatepal-timing/endpoints.parquet`
- Lignes 336 · Partition `test` · Configuration `endpoints`
- Champs de recherche · `endpoint_id`
- Noms des colonnes · `endpoint_id`, `pair_id`, `side`, `topic`, `birth_date`, `birth_time`, `offset_min`, `zone`, `gender`, `longitude`, `latitude`, `solar`, `midnight`, `birth_utc`, `fold_occurrence`, `candidate_offsets_min`, `pillar_clock`, `pillars`, `seconds_calculated`, `distinct_onsets`, `runs`, `cycle_status`, `cycle_reason`, `first_onset`, `cycle_table`, `annual_pair`, `cycle_phase`, `cycle_index`, `active_cycle`, `year_cycle_index`, `year_label_matches`, `cycle_basis`, `branch_ids`, `ziwei_clock`, `placement_date`, `lunar_year`, `lunar_month`, `lunar_day`, `leap`, `hour_index`, `nominal_age`, `ziwei`, `natal`, `in_orb_count`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**[Ligne 205](https://prcrecluse.github.io/fatepal/timing-data/#FPX-103-A/cycle)**

- `endpoint_id` = `FPX-103-A`
- `first_onset` = `2015-09-05 16:22:00`
- `cycle_phase` = `ACTIVE`
- `year_cycle_index` = `2`
- `cycle_index` = `1`
- `active_cycle` = `甲申`

**Point à vérifier** · L’année de début ne précise ni le mois, ni le jour, ni l’heure du changement de cycle.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("endpoints.parquet").resolve(strict=True)
digest = "efda68c553ce91f5dd04630c42b915bb10d03c76a84acabbc3f3f44a06192624"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "endpoint_id",
    "first_onset",
    "cycle_phase",
    "year_cycle_index",
    "cycle_index",
    "active_cycle",
]
for i in [204]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Une seconde peut-elle avancer de près d’une heure le début théorique du cycle ?

Dans FPX-002-A, si la seconde de naissance passe de 10 à 11, le début du cycle passe de 20:08:10 à 19:08:11 le même jour.

Une seconde possible dans la minute de naissance enregistrée.

[birth_seconds](https://prcrecluse.github.io/fatepal/fr/datasets/#birth_seconds) · [Ouvrir le programme correspondant (EN)](https://prcrecluse.github.io/fatepal/birth-seconds/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Fichier · `fatepal-timing/birth_seconds.parquet`
- Lignes 20 160 · Partition `test` · Configuration `birth_seconds`
- Champs de recherche · `endpoint_id + second`
- Noms des colonnes · `endpoint_id`, `pair_id`, `side`, `second`, `run_index`, `local`, `utc`, `pillar_clock`, `pillars`, `status`, `reason`, `jie`, `jie_utc`, `interval_seconds`, `remainder_seconds`, `forward`, `years`, `months`, `days`, `hours`, `onset`, `first_cycle`, `engine_start_age`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**[Ligne 131](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/10)**

- `endpoint_id` = `FPX-002-A`
- `second` = `10`
- `interval_seconds` = `401670`
- `remainder_seconds` = `0`
- `onset` = `2001-09-15 20:08:10`

**[Ligne 132](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/11)**

- `endpoint_id` = `FPX-002-A`
- `second` = `11`
- `interval_seconds` = `401669`
- `remainder_seconds` = `29`
- `onset` = `2001-09-15 19:08:11`

**Point à vérifier** · La conversion écarte tout reste inférieur à 30 secondes. L’heure de naissance enregistrée avance elle aussi d’une seconde.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("birth_seconds.parquet").resolve(strict=True)
digest = "949dc0d0489c5b0fbe1616c156cc2db89cba6170491e291ab225a4702e6ce3b1"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 20160
fields = [
    "endpoint_id",
    "second",
    "interval_seconds",
    "remainder_seconds",
    "onset",
]
for i in [130, 131]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Une étoile porte-t-elle la même transformation à chaque échelle de temps ?

Dans FPX-002-A, 武曲 porte la transformation 權 dans le thème natal et 科 à l’échelle du mois.

Une transformation à une échelle de temps donnée du Zi Wei.

[ziwei_layers](https://prcrecluse.github.io/fatepal/fr/datasets/#ziwei_layers) · [Ouvrir le programme correspondant (EN)](https://prcrecluse.github.io/fatepal/ziwei-timing/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Fichier · `fatepal-timing/ziwei_layers.parquet`
- Lignes 6 720 · Partition `test` · Configuration `ziwei_layers`
- Champs de recherche · `endpoint_id + layer + mark`
- Noms des colonnes · `endpoint_id`, `pair_id`, `side`, `target_date`, `nominal_age`, `layer`, `state`, `layer_pair`, `seat_index`, `seat_name`, `seat_branch`, `seat_ref`, `proof_json`, `mark`, `star`, `star_key`, `star_index`, `natal_palace`, `layer_palace`, `natal_mark`, `star_ref`, `natal_mark_ref`, `rule_ref`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**[Ligne 42](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/natal/quan)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `natal`
- `mark` = `權`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `命宮`

**[Ligne 59](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/monthly/ke)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `monthly`
- `mark` = `科`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `田宅`

**Point à vérifier** · Pour comparer les noms des palais, gardez à la fois le nom de l’étoile et l’échelle de temps.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("ziwei_layers.parquet").resolve(strict=True)
digest = "a85795aebdea695a8a7227d31d74f4d059a582fc2cc20266e1a5a0ce09e56180"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 6720
fields = [
    "endpoint_id",
    "layer",
    "mark",
    "target_date",
    "star",
    "natal_palace",
    "layer_palace",
]
for i in [41, 58]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Vénus se trouve-t-elle encore dans la limite de 6° ?

Pour l’aspect entre Vénus en transit et Saturne du thème natal, FPX-082-B est juste en deçà de la limite et FPX-034-A juste au-delà. Les deux écarts arrondis valent 6,000°.

Un astre en transit associé à un point fixe du thème natal.

[transit_aspects](https://prcrecluse.github.io/fatepal/fr/datasets/#transit_aspects) · [Ouvrir le programme correspondant (EN)](https://prcrecluse.github.io/fatepal/transit-aspects/) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Fichier · `fatepal-timing/transit_aspects.parquet`
- Lignes 40 320 · Partition `test` · Configuration `transit_aspects`
- Champs de recherche · `endpoint_id + transit + natal`
- Noms des colonnes · `endpoint_id`, `pair_id`, `side`, `row_index`, `target_utc`, `transit`, `natal`, `aspect`, `angle_deg`, `transit_deg`, `natal_deg`, `separation_deg`, `signed_error_deg`, `deviation_deg`, `margin_deg`, `in_orb`, `nearest_tie`, `motion`, `speed_deg_day`, `orb_rate_deg_day`, `trend`, `phase`, `refs`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**[Ligne 19 590](https://prcrecluse.github.io/fatepal/timing-data/#FPX-082-B/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-082-B`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `5.999993658385904`
- `in_orb` = `true`
- `phase` = `applying`

**[Ligne 7 944](https://prcrecluse.github.io/fatepal/timing-data/#FPX-034-A/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-034-A`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `6.000308333624105`
- `in_orb` = `false`
- `phase` = `null`

**Point à vérifier** · Comparez l’écart non arrondi à la limite avant de le mettre en forme pour l’affichage. La valeur limite est incluse.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("transit_aspects.parquet").resolve(strict=True)
digest = "439fd5df15c9fc5b3d3b2734be22b47616302f8634f5e7ac4a25e4ff74b8a748"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 40320
fields = [
    "endpoint_id",
    "transit",
    "natal",
    "aspect",
    "deviation_deg",
    "in_orb",
    "phase",
]
for i in [19589, 7943]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Pillar Index · Index des Quatre Piliers à la minute

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulter le guide des champs](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/FIELDS.md) · [Code source](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/huggingface)

[Télécharger le ZIP](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/SHA256SUMS)

SHA-256 · `2491052e252f5969feaa967e8392eb84410fab93c05b075841f6093d49490467`

### Chaque recherche donne 123 minutes. Combien ont-elles en commun ?

Pour 甲辰 丁卯 戊戌 庚申, la recherche en heure civile et celle en heure solaire vraie donnent chacune 123 minutes. Elles ont 112 minutes en commun. On obtient donc 134 minutes distinctes.

Un intervalle continu durant lequel les Quatre Piliers restent constants pour chacun des quatre réglages.

[intervals](https://prcrecluse.github.io/fatepal/fr/datasets/#intervals) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal/fr/pillar-index/#qingming) · [Notebook](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/FatePal-Clock-Overlap.ipynb)

- Fichier · `fatepal-pillar-index/intervals.parquet`
- Lignes 1 866 256 · Partition `test` · Configuration `intervals`
- Champs de recherche · `start`
- Noms des colonnes · `start`, `stop`, `minutes`, `solar_23`, `solar_00`, `civil_23`, `civil_00`

#### Comparer les deux heures

1900–2099 · 120° E · UTC+08:00 · Changement de jour à 23 h · Sans heure d’été

Le graphique indique les heures civiles. La première et la dernière minute affichées sont incluses.

| Comparer les deux heures | 2024-04-04 | 2084-03-20 | min |
| --- | --- | --- | ---: |
| Heure civile | 15:00–15:02 | 15:00–16:59 | 123 |
| Heure solaire vraie | 15:03–15:05 | 15:08–17:07 | 123 |
| Les deux | — | 15:08–16:59 | 112 |
| Au moins une | 15:00–15:05 | 15:00–17:07 | 134 |
| Une seule | 15:00–15:05 | 15:00–15:07 · 17:00–17:07 | 22 |

Le 4 avril 2024, les deux intervalles de 3 minutes se suivent sans se chevaucher. Le 20 mars 2084, les deux résultats coïncident de 15:08 à 16:59 incluses, soit 112 minutes.

[Comparer les deux heures · JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 1 159 606**

- `start` = `2024-04-04T15:00`
- `stop` = `2024-04-04T15:03`
- `minutes` = `3`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Ligne 1 159 607**

- `start` = `2024-04-04T15:03`
- `stop` = `2024-04-04T15:06`
- `minutes` = `3`
- `civil_23` = `甲辰 戊辰 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 戊辰 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Ligne 1 719 053**

- `start` = `2084-03-20T15:00`
- `stop` = `2084-03-20T15:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Ligne 1 719 054**

- `start` = `2084-03-20T15:08`
- `stop` = `2084-03-20T17:00`
- `minutes` = `112`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Ligne 1 719 055**

- `start` = `2084-03-20T17:00`
- `stop` = `2084-03-20T17:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 辛酉`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 辛酉`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Point à vérifier** · Dans le fichier, la minute de début start est incluse et celle de fin stop est exclue. Le 20 mars 2084, le pilier de l’heure change à 17 h en heure civile. En heure solaire vraie, il correspond encore à 17 h 07.

[Comment deux intervalles de 14 minutes peuvent-ils n’avoir aucune minute en commun ?](https://prcrecluse.github.io/fatepal/fr/pillar-index/#apart) · [Méthode et données](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("intervals.parquet").resolve(strict=True)
digest = "2355fde83d117c7036f718edc829cb9b79eb5b4fd15719c90bb5595c017f48e2"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1866256
fields = [
    "start",
    "stop",
    "minutes",
    "civil_23",
    "solar_23",
    "civil_00",
    "solar_00",
]
for i in [1159605, 1159606, 1719052, 1719053, 1719054]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)

import pyarrow.compute as pc

table = ds.with_format("arrow")[:]
target = "甲辰 丁卯 戊戌 庚申"
civil = pc.equal(table["civil_23"], target)
solar = pc.equal(table["solar_23"], target)
either = pc.or_(civil, solar)
both = pc.and_(civil, solar)
assert pc.indices_nonzero(either).to_pylist() == [
    1159605, 1159606, 1719052, 1719053, 1719054
]
def minutes(mask):
    return pc.sum(pc.filter(table["minutes"], mask)).as_py()

counts = [
    minutes(civil), minutes(solar), minutes(both),
    minutes(either), minutes(pc.xor(civil, solar))
]
assert counts == [123, 123, 112, 134, 22]
print(counts)
```

## FatePal MCP Clock Settings for BaZi and Zi Wei · Réglages horaires

Version `1.1.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulter le guide des champs](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/CLOCKS.md) · [Code source](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Télécharger le ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Décompressez d’abord l’archive complète. Chaque dossier contient une fiche descriptive, les conditions de licence et les sommes de contrôle des fichiers.

### Le BaZi et le Zi Wei utilisent-ils la même seconde ?

Pour FPX-001-A avec solar_23, le BaZi utilise 23:42:36 et le Zi Wei 23:42:37. Les deux instants relèvent de l’heure 子. Reporter le changement de jour à minuit modifie le pilier du jour.

Une entrée fixe calculée selon l’un des quatre réglages horaires.

[clock_settings](https://prcrecluse.github.io/fatepal/fr/datasets/#clock_settings) · [Ouvrir le programme correspondant (EN)](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- Fichier · `fatepal-mcp-clock-settings/settings.parquet`
- Lignes 1 236 · Partition `test` · Configuration `settings`
- Champs de recherche · `input_id + profile`
- Noms des colonnes · `input_id`, `example`, `profile`, `date`, `time`, `offset`, `longitude`, `latitude`, `gender`, `utc`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `pillars`, `life`, `body`, `onset_status`, `ziwei_sha256`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 1**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**Ligne 2**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**Ligne 3**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**Ligne 4**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**Point à vérifier** · Comparez les heures à la seconde près avant de les regrouper. Une même branche peut masquer une seconde d’écart.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("settings.parquet").resolve(strict=True)
digest = "d23f8fe9595b74c810854cf134e432a93c27b8a5e1c268bf8c11794d958eb0b8"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1236
fields = [
    "input_id",
    "profile",
    "example",
    "bazi_clock",
    "ziwei_clock",
    "pillars",
    "life",
    "body",
]
for i in [0, 1, 2, 3]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Comment retrouver les réglages d’un thème de la paire ?

FPX-001-A et FPX-001-B ont le même identifiant d’entrée. A utilise civil_00 et B utilise civil_23. Pour joindre la table des réglages, utilisez à la fois input_id et profile.

Le lien entre un cas, son identifiant d’entrée et son profil horaire.

[clock_references](https://prcrecluse.github.io/fatepal/fr/datasets/#clock_references) · [Ouvrir le programme correspondant (EN)](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- Fichier · `fatepal-mcp-clock-settings/references.parquet`
- Lignes 371 · Partition `test` · Configuration `references`
- Champs de recherche · `case`
- Noms des colonnes · `case`, `input_id`, `profile`, `zone`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 1**

- `case` = `FPX-001-A`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `zone` = `null`

**Ligne 2**

- `case` = `FPX-001-B`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `zone` = `null`

**Point à vérifier** · Un champ zone vide n’implique pas une heure UTC. Consultez le décalage indiqué dans la table des réglages.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("references.parquet").resolve(strict=True)
digest = "fcd15f1b7a9b0ffbbe56650b8da0f867be9eba52bcae0ec0bb7fa45b19e2d8a2"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 371
fields = [
    "case",
    "input_id",
    "profile",
    "zone",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Repeated Birth Times for BaZi, Zi Wei and Western Astrology · Heures locales répétées

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulter le guide des champs](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/REPEATED.md) · [Code source](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Télécharger le ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Décompressez d’abord l’archive complète. Chaque dossier contient une fiche descriptive, les conditions de licence et les sommes de contrôle des fichiers.

### Les trois thèmes changent-ils quand on recule l’horloge ?

Dans FPX-049, à 01:00 en heure civile, les Quatre Piliers et les palais de la Vie et du Corps coïncident. Le signe ascendant change. En anglais comme en chinois, 13 chapitres changent.

Comparaison de deux occurrences de la même minute locale pour un même réglage.

[repeat_comparisons](https://prcrecluse.github.io/fatepal/fr/datasets/#repeat_comparisons) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal/fr/repeated-time/#repeat=FPX-049-0100-civil_00)

- Fichier · `fatepal-repeated-birth-times/comparisons.parquet`
- Lignes 2 640 · Partition `test` · Configuration `comparisons`
- Champs de recherche · `id + time + profile`
- Noms des colonnes · `id`, `time`, `profile`, `sample`, `pillars`, `life`, `body`, `rising`, `placement`, `angle`, `meridian`, `en_text`, `en_cited`, `en_evidence_only`, `en_chapters`, `zh_text`, `zh_cited`, `zh_evidence_only`, `zh_chapters`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `pillars` = `false`
- `life` = `false`
- `body` = `false`
- `rising` = `true`
- `zh_text` = `13`
- `en_text` = `13`

**Ligne 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `solar_00`
- `pillars` = `true`
- `life` = `true`
- `body` = `true`
- `rising` = `true`
- `zh_text` = `39`
- `en_text` = `37`

**Point à vérifier** · Dans les colonnes d’écart, false indique deux valeurs identiques. Le nombre de chapitres dépend de la langue.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("comparisons.parquet").resolve(strict=True)
digest = "54bb6683d7a0605f989ef3baec4283191157718627a8a9ffa54cefe4b42a7f05"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2640
fields = [
    "id",
    "time",
    "profile",
    "pillars",
    "life",
    "body",
    "rising",
    "zh_text",
    "en_text",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Quelles minutes reviennent deux fois au changement d’heure ?

À New York, le 7 novembre 2021, les minutes de 01:00 à 01:59 se répètent. À Auckland, le 7 avril 2024, il s’agit des minutes de 02:00 à 02:59. Chaque intervalle compte 60 minutes.

Un intervalle répété à une date donnée dans un fuseau horaire.

[repeat_windows](https://prcrecluse.github.io/fatepal/fr/datasets/#repeat_windows) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal/fr/repeated-time/#repeat=FPX-049-0100-civil_00) · [FPX-072 · 02:53](https://prcrecluse.github.io/fatepal/fr/repeated-time/#repeat=FPX-072-0253-solar_00)

- Fichier · `fatepal-repeated-birth-times/windows.parquet`
- Lignes 24 · Partition `test` · Configuration `windows`
- Champs de recherche · `id`
- Noms des colonnes · `id`, `zone`, `date`, `latitude`, `longitude`, `gender`, `sample`, `first`, `last`, `minutes`, `earlier_offset`, `later_offset`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 1**

- `id` = `FPX-049`
- `zone` = `America/New_York`
- `date` = `2021-11-07`
- `first` = `01:00`
- `last` = `01:59`
- `minutes` = `60`
- `earlier_offset` = `-4`
- `later_offset` = `-5`

**Ligne 24**

- `id` = `FPX-072`
- `zone` = `Pacific/Auckland`
- `date` = `2024-04-07`
- `first` = `02:00`
- `last` = `02:59`
- `minutes` = `60`
- `earlier_offset` = `13`
- `later_offset` = `12`

**Point à vérifier** · Les deux bornes sont incluses. Utilisez le décalage UTC en vigueur sur place à cette date.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("windows.parquet").resolve(strict=True)
digest = "6ce67fb5ad6cd2d3975ca445c06c328defc5ad8d2df44a6e19898bd08f8ad8f9"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 24
fields = [
    "id",
    "zone",
    "date",
    "first",
    "last",
    "minutes",
    "earlier_offset",
    "later_offset",
]
for i in [0, 23]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Quelle occurrence de 01:00 a servi à calculer le thème ?

Dans FPX-049, la première occurrence de 01:00 correspond à 05:00 UTC, avec un ascendant Lion. La seconde correspond à 06:00 UTC, avec un ascendant Vierge. Le pilier horaire reste 乙丑.

Une occurrence de l’heure locale, le réglage retenu et le résultat du calcul.

[repeat_readings](https://prcrecluse.github.io/fatepal/fr/datasets/#repeat_readings) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal/fr/repeated-time/#repeat=FPX-049-0100-civil_00)

- Fichier · `fatepal-repeated-birth-times/readings.parquet`
- Lignes 5 280 · Partition `test` · Configuration `readings`
- Champs de recherche · `id + time + profile + side`
- Noms des colonnes · `id`, `time`, `profile`, `side`, `zone`, `date`, `offset`, `utc`, `bazi_clock`, `ziwei_clock`, `placement_date`, `pillars`, `life`, `body`, `ascendant`, `rising`, `midheaven`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `A`
- `offset` = `-4`
- `utc` = `2021-11-07T05:00:00Z`
- `rising` = `Leo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**Ligne 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `B`
- `offset` = `-5`
- `utc` = `2021-11-07T06:00:00Z`
- `rising` = `Virgo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**Point à vérifier** · Distinguez les occurrences A et B et conservez le décalage UTC. L’heure locale seule renvoie à deux lignes.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("readings.parquet").resolve(strict=True)
digest = "0e1cd3dfe5f72475f271b6a03d5c45e2cf1d6ef643e2b34a5d51d1f652100467"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 5280
fields = [
    "id",
    "time",
    "profile",
    "side",
    "offset",
    "utc",
    "rising",
    "pillars",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Pourquoi l’ascendant change-t-il de signe si l’horloge indique la même heure ?

Pour les deux occurrences de 01:00 dans FPX-049, la longitude écliptique de l’ascendant vaut environ 146,54° et 158,35°. Ces valeurs encadrent la limite de signe à 150°.

Un calcul de référence effectué séparément pour une occurrence.

[repeat_reference](https://prcrecluse.github.io/fatepal/fr/datasets/#repeat_reference) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal/fr/repeated-time/#repeat=FPX-049-0100-civil_00)

- Fichier · `fatepal-repeated-birth-times/reference.parquet`
- Lignes 2 640 · Partition `test` · Configuration `reference`
- Champs de recherche · `id + time + side`
- Noms des colonnes · `id`, `time`, `side`, `date`, `zone`, `offset`, `utc`, `solar_clock`, `sun_deg`, `asc_deg`, `mc_deg`, `rising`, `civil_pillars`, `solar_pillars`, `civil_date`, `solar_date`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `A`
- `utc` = `2021-11-07T05:00:00Z`
- `solar_clock` = `2021-11-07T00:20:18.497`
- `asc_deg` = `146.5379791`
- `rising` = `Leo`

**Ligne 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `B`
- `utc` = `2021-11-07T06:00:00Z`
- `solar_clock` = `2021-11-07T01:20:18.352`
- `asc_deg` = `158.3503945`
- `rising` = `Virgo`

**Point à vérifier** · Vérifiez les deux instants UTC avant d’interpréter les angles arrondis. Les valeurs de référence et le thème sont calculés séparément.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("reference.parquet").resolve(strict=True)
digest = "ba78bea97854b3b94cadf69f8599db39f4478542060f5877f02d440727bec825"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2640
fields = [
    "id",
    "time",
    "side",
    "utc",
    "solar_clock",
    "asc_deg",
    "rising",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Zi Wei Dou Shu Palaces and Star Placements · Palais et étoiles du Zi Wei

Version `1.1.0` · [MIT](https://opensource.org/license/mit) · [Consulter le guide des champs](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/PALACES.md) · [Code source](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Télécharger le ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Décompressez d’abord l’archive complète. Chaque dossier contient une fiche descriptive, les conditions de licence et les sommes de contrôle des fichiers.

### Où se trouve Wen Chang pour un mois et une branche horaire donnés ?

Au premier mois, à l’heure 丑, Wen Chang est en 酉. Au septième mois, à l’heure 未, l’étoile est en 卯. Le palais de la Richesse reste en 酉 dans les deux cas.

L’une des 144 combinaisons de mois et de branche horaire pour placer les étoiles.

[placements](https://prcrecluse.github.io/fatepal/fr/datasets/#placements) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#ZW-07-07)

- Fichier · `fatepal-ziwei-palaces/placements.parquet`
- Lignes 144 · Partition `test` · Configuration `placements`
- Champs de recherche · `id`
- Noms des colonnes · `id`, `month`, `hour`, `life`, `siblings`, `spouse`, `children`, `wealth`, `health`, `travel`, `friends`, `career`, `home`, `fortune`, `parents`, `body`, `zuofu`, `youbi`, `wenchang`, `wenqu`, `dikong`, `dijie`, `bodyIn`, `zuofuIn`, `youbiIn`, `wenchangIn`, `wenquIn`, `dikongIn`, `dijieIn`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 2**

- `id` = `ZW-01-01`
- `month` = `1`
- `hour` = `丑`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `wealth` = `酉`

**Ligne 80**

- `id` = `ZW-07-07`
- `month` = `7`
- `hour` = `未`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `wealth` = `酉`

**Point à vérifier** · Déterminez le mois selon la convention lunaire du thème. Le seul numéro du mois grégorien ne suffit pas.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("placements.parquet").resolve(strict=True)
digest = "7625496e74de7d28b00a204f757407dd494a7718ced28af629c0b3e9dba65ca1"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 144
fields = [
    "id",
    "month",
    "hour",
    "life",
    "body",
    "wenchang",
    "wealth",
]
for i in [1, 79]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Les palais de la Vie et du Corps suffisent-ils à trouver l’heure ?

La Vie en 丑 et le Corps en 卯 laissent deux possibilités. Si le Corps passe en 辰, aucune configuration ne convient dans ce modèle.

Les branches des palais dans l’ordre Vie puis Corps.

[life_body](https://prcrecluse.github.io/fatepal/fr/datasets/#life_body) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#pair) · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#ZW-07-07)

- Fichier · `fatepal-ziwei-palaces/life_body.parquet`
- Lignes 144 · Partition `test` · Configuration `life_body`
- Champs de recherche · `life + body`
- Noms des colonnes · `life`, `body`, `count`, `first`, `second`, `firstWenchang`, `secondWenchang`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 16**

- `life` = `丑`
- `body` = `卯`
- `count` = `2`
- `first` = `ZW-01-01`
- `second` = `ZW-07-07`
- `firstWenchang` = `酉`
- `secondWenchang` = `卯`

**Ligne 17**

- `life` = `丑`
- `body` = `辰`
- `count` = `0`
- `first` = `null`
- `second` = `null`
- `firstWenchang` = `null`
- `secondWenchang` = `null`

**Point à vérifier** · Un total de zéro signale des indices incompatibles. Les champs de candidats vides sont alors un résultat à part entière.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("life_body.parquet").resolve(strict=True)
digest = "fdb2e49fb1bbd6cf98b3b0741df87fa87dcb5ea51a44324ee9d472ce72e44311"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 144
fields = [
    "life",
    "body",
    "count",
    "first",
    "second",
    "firstWenchang",
    "secondWenchang",
]
for i in [15, 16]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Quelle possibilité reste-t-il après ajout de Wen Chang ?

Avec la Vie en 丑 et le Corps en 卯, Wen Chang en 酉 désigne ZW-01-01 et en 卯 désigne ZW-07-07. En 未, les deux possibilités sont exclues.

Une combinaison des branches de la Vie, du Corps et de Wen Chang.

[triplets](https://prcrecluse.github.io/fatepal/fr/datasets/#triplets) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#resolved) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#ZW-07-07)

- Fichier · `fatepal-ziwei-palaces/triplets.parquet`
- Lignes 1 728 · Partition `test` · Configuration `triplets`
- Champs de recherche · `life + body + wenchang`
- Noms des colonnes · `life`, `body`, `wenchang`, `status`, `id`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 190**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `status` = `unique`
- `id` = `ZW-01-01`

**Ligne 184**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `status` = `unique`
- `id` = `ZW-07-07`

**Ligne 188**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `未`
- `status` = `wenchang-conflict`
- `id` = `null`

**Point à vérifier** · Wen Chang est une étoile. Distinguez la branche de sa position du nom du palais qui l’abrite.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("triplets.parquet").resolve(strict=True)
digest = "dad19707b92e4fc224fd93081d24211add9b16448d0509feb2f63f10700743f3"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1728
fields = [
    "life",
    "body",
    "wenchang",
    "status",
    "id",
]
for i in [189, 183, 187]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Quels sont les deux champs qui distinguent les 144 configurations ?

Les palais de la Vie et de la Fratrie donnent 12 motifs avec 12 possibilités chacun. Le palais de la Vie et Zuo Fu donnent 144 motifs avec une seule possibilité chacun.

Deux champs observables et le nombre de possibilités par observation.

[observation_pairs](https://prcrecluse.github.io/fatepal/fr/datasets/#observation_pairs) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#pair)

- Fichier · `fatepal-ziwei-palaces/observation_pairs.parquet`
- Lignes 325 · Partition `test` · Configuration `observation_pairs`
- Champs de recherche · `a + b`
- Noms des colonnes · `a`, `b`, `patterns`, `remaining`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 1**

- `a` = `life`
- `b` = `siblings`
- `patterns` = `12`
- `remaining` = `12`

**Ligne 13**

- `a` = `life`
- `b` = `zuofu`
- `patterns` = `144`
- `remaining` = `1`

**Point à vérifier** · Le nombre de motifs mesure la capacité à distinguer les cas dans ce modèle. Il ne renseigne pas sur leur fréquence réelle.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("observation_pairs.parquet").resolve(strict=True)
digest = "7dce08e0846f2bbd7632047fe37ab8be7c753af372f804245a2de7818381fb7b"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 325
fields = [
    "a",
    "b",
    "patterns",
    "remaining",
]
for i in [0, 12]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Quand les trois indices sont-ils nécessaires ?

En prenant deux des champs body, bodyIn et youbiIn, il reste 2, 3 ou 4 possibilités selon la paire. Avec les trois, il n’en reste qu’une.

Trois champs dont aucun ne peut être retiré si l’on veut distinguer toutes les configurations.

[minimal_triples](https://prcrecluse.github.io/fatepal/fr/datasets/#minimal_triples) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#triple)

- Fichier · `fatepal-ziwei-palaces/minimal_triples.parquet`
- Lignes 5 · Partition `test` · Configuration `minimal_triples`
- Champs de recherche · `a + b + c`
- Noms des colonnes · `a`, `b`, `c`, `ab`, `ac`, `bc`, `abc`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 1**

- `a` = `body`
- `b` = `bodyIn`
- `c` = `youbiIn`
- `ab` = `2`
- `ac` = `3`
- `bc` = `4`
- `abc` = `1`

**Point à vérifier** · body indique une branche. bodyIn et youbiIn donnent le nom du palais où se trouvent respectivement le Corps et You Bi.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("minimal_triples.parquet").resolve(strict=True)
digest = "b6d0aa3f4ef471e9820c4c29aa663b343f46d041c6f14db230d44d8079ca5786"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 5
fields = [
    "a",
    "b",
    "c",
    "ab",
    "ac",
    "bc",
    "abc",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Le mois de placement peut-il changer à branche horaire constante ?

Les deux thèmes de FPX-009 utilisent l’heure 子. La date retenue pour le Zi Wei passe du 10 au 11 septembre 2007 et le mois de placement passe de 7 à 8.

Un exemple daté relié à la configuration correspondante.

[palace_reference](https://prcrecluse.github.io/fatepal/fr/datasets/#palace_reference) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal-mcp/fr/#FPX-009-A)

- Fichier · `fatepal-ziwei-palaces/reference.parquet`
- Lignes 768 · Partition `test` · Configuration `reference`
- Champs de recherche · `sample`
- Noms des colonnes · `sample`, `id`, `placementDate`, `hourIndex`, `rolledDate`, `lunarMonth`, `lunarDay`, `isLeap`, `leapRule`, `month`, `hour`, `life`, `body`, `wenchang`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 449**

- `sample` = `FPX-009-A`
- `id` = `ZW-07-00`
- `placementDate` = `2007-09-10`
- `month` = `7`
- `hour` = `子`
- `life` = `申`
- `body` = `申`
- `wenchang` = `戌`

**Ligne 450**

- `sample` = `FPX-009-B`
- `id` = `ZW-08-00`
- `placementDate` = `2007-09-11`
- `month` = `8`
- `hour` = `子`
- `life` = `酉`
- `body` = `酉`
- `wenchang` = `戌`

**Point à vérifier** · Vérifiez l’heure du changement de jour avant de convertir la date en calendrier lunaire. L’horloge indique la même heure dans les deux cas.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("reference.parquet").resolve(strict=True)
digest = "bda7163e93a067f6c8dd9b7e73ede7d3ded6e2fcf3edb0d89e081d19d7a1207c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 768
fields = [
    "sample",
    "id",
    "placementDate",
    "month",
    "hour",
    "life",
    "body",
    "wenchang",
]
for i in [448, 449]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Quel changement déplace Wen Chang ?

Dans FPX-009, le changement de mois déplace la Vie et le Corps, tandis que Wen Chang reste en place. Dans FPX-025, le changement d’heure déplace les trois.

Une paire de cas avec les identifiants des deux configurations et les positions modifiées.

[palace_charts](https://prcrecluse.github.io/fatepal/fr/datasets/#palace_charts) · [Ouvrir le programme correspondant](https://prcrecluse.github.io/fatepal-mcp/fr/#FPX-009-A) · [FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/fr/#FPX-025-A)

- Fichier · `fatepal-ziwei-palaces/chart_pairs.parquet`
- Lignes 168 · Partition `test` · Configuration `chart_pairs`
- Champs de recherche · `case`
- Noms des colonnes · `case`, `a_ref`, `b_ref`, `a_id`, `b_id`, `change`, `life_changed`, `body_changed`, `wenchang_changed`

Seuls certains champs sont affichés. Les numéros correspondent aux lignes du fichier Parquet archivé, à partir de 1.

**Ligne 9**

- `case` = `FPX-009`
- `a_ref` = `449`
- `b_ref` = `450`
- `a_id` = `ZW-07-00`
- `b_id` = `ZW-08-00`
- `change` = `month`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `false`

**Ligne 25**

- `case` = `FPX-025`
- `a_ref` = `481`
- `b_ref` = `482`
- `a_id` = `ZW-01-01`
- `b_id` = `ZW-01-00`
- `change` = `hour`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `true`

**Point à vérifier** · a_ref et b_ref désignent les numéros de ligne à partir de 1 dans la table de référence datée. Retirez 1 pour obtenir l’indice Python.

#### Reproduire l’exemple

Décompressez le ZIP. Une fois le paquet Python datasets installé, exécutez ce code dans le dossier qui contient le fichier Parquet choisi. Le code lit le fichier local et numérote les lignes à partir de zéro.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("chart_pairs.parquet").resolve(strict=True)
digest = "c8687f728f10500dc71b8dbed4d7f4ffa3945d912174e3983ca98be3a20376c7"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 168
fields = [
    "case",
    "a_ref",
    "b_ref",
    "a_id",
    "b_id",
    "change",
    "life_changed",
    "body_changed",
    "wenchang_changed",
]
for i in [8, 24]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## Comment relier les tables ?

Dans Rule Evidence, les valeurs de la colonne side sont en minuscules. Passez-les en majuscules pour effectuer la jointure avec les données temporelles. Dans Chart Studies, créez une ligne par élément de la liste aliases avant la jointure. Les plages horaires ont leurs propres identifiants.

## Source et réutilisation

Vérifiez l’archive à l’aide de SHA256SUMS avant d’exécuter un script. Consultez les mentions relatives aux contenus de tiers.

Citez le nom du jeu de données, sa version, sa configuration, les identifiants des lignes et la source d’origine. Pour tout résultat lié au temps, indiquez aussi le fuseau horaire et les paramètres de calcul.

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [Code source](https://github.com/PRCrecluse/fatepal)
