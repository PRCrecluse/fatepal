# Quel jeu de données FatePal répond à ma question ?

Comparez sept jeux de données ouverts sur le BaZi, le Zi Wei Dou Shu et l’astrologie occidentale. Vérifiez une ligne précise avant de télécharger toute la table.

Choisissez un calcul, examinez les lignes d’origine et exécutez l’exemple avec Python ou Hugging Face Datasets. Tous les exemples utilisent des données synthétiques.

[Guide des jeux de données](https://prcrecluse.github.io/fatepal/fr/datasets/) · [Code source](https://github.com/PRCrecluse/fatepal) · [Télécharger les références de toutes les tables](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [Ancienne version à six jeux de données](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

7 jeux de données · 15 tables de test · 1 990 194 lignes au total

Un même thème peut figurer dans plusieurs tables. Le total inclut toutes les lignes, y compris ces recoupements. Ces données servent à tester des logiciels et ne permettent pas d’établir la fiabilité de prédictions.

[Comment retrouver un thème dans les dix tables sources ?](https://prcrecluse.github.io/fatepal/fr/case-rows/) · FPX-025-B

FatePal Pillar Index · [Retrouver des dates à partir des quatre piliers du BaZi, 1900–2099 · 120° Est · UTC+08:00 · Sans heure d’été](https://prcrecluse.github.io/fatepal/fr/pillar-index/) · [Vérifier les cinq lignes d’origine](https://prcrecluse.github.io/fatepal/fr/datasets/#intervals)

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

## FatePal Chart Pairs · Paires de thèmes

Version `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Consulter le guide des champs](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [Code source](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Télécharger le ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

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

## Comment relier les tables ?

Dans Rule Evidence, les valeurs de la colonne side sont en minuscules. Passez-les en majuscules pour effectuer la jointure avec les données temporelles. Dans Chart Studies, créez une ligne par élément de la liste aliases avant la jointure. Les plages horaires ont leurs propres identifiants.

## Source et réutilisation

Vérifiez l’archive à l’aide de SHA256SUMS avant d’exécuter un script. Consultez les mentions relatives aux contenus de tiers.

Citez le nom du jeu de données, sa version, sa configuration, les identifiants des lignes et la source d’origine. Pour tout résultat lié au temps, indiquez aussi le fuseau horaire et les paramètres de calcul.

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [Code source](https://github.com/PRCrecluse/fatepal)
