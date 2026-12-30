# 내 질문에 맞는 FatePal 데이터셋은 무엇일까요?

사주, 자미두수, 서양 점성술을 다루는 공개 데이터셋 10개를 비교해 보세요. 표 전체를 내려받기 전에 원하는 행을 먼저 확인할 수 있습니다.

궁금한 계산을 고르고 근거가 된 행을 살펴보세요. Python이나 Hugging Face Datasets로 예시를 직접 실행할 수 있습니다. 모든 예시는 가상 데이터로 만들었습니다.

[데이터셋 안내](https://prcrecluse.github.io/fatepal/ko/datasets/) · [소스 코드](https://github.com/PRCrecluse/fatepal) · [모든 표의 참조 정보 다운로드](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [데이터셋 7종을 담은 이전 판](https://github.com/PRCrecluse/fatepal/blob/repeated-time-v1.0.0/web/datasets/catalog.json) · [이전 버전의 데이터셋 6개](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

10 데이터셋 수 · 31 test에 포함된 표 수 · 2,008,589 전체 행 수

같은 명식이나 차트를 여러 표에서 다시 사용합니다. 전체 행 수에는 중복도 포함됩니다. 소프트웨어 검증용 자료이므로 운세 예측의 정확성을 판단할 수 없습니다.

[명반 하나에서 원본 표 10개를 어떻게 찾나요?](https://prcrecluse.github.io/fatepal/ko/case-rows/) · FPX-025-B

FatePal Pillar Index · [사주팔자로 날짜와 시간 역산하기, 1900–2099년 · 동경 120도 · UTC+08:00 · 서머타임 미적용](https://prcrecluse.github.io/fatepal/ko/pillar-index/) · [원본 표 5개 행 확인](https://prcrecluse.github.io/fatepal/ko/datasets/#intervals)

[같은 시주를 넣어도 후보가 두 개 남거나 모두 사라지는 이유는?](https://prcrecluse.github.io/fatepal/ko/datasets/#mcp_checks) · [데이터셋 10종 모두 내려받기 · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [dataset-guide-v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0)

## 질문별로 찾기

- [하루가 23:00에 시작하면 무엇이 달라질까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#pairs) · `pairs`
- [사주에서 세 기둥만 입력해도 읽을 수 있을까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#checks) · `checks`
- [현지 시각으로 정한 구간에서 분 단위 관측값은 몇 개일까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#windows) · `windows`
- [뉴욕에서 두 번 나타난 01:30 중 어느 쪽일까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#observations) · `observations`
- [사주가 나왔는데도 대운 시작 시각을 알 수 없는 이유는 무엇일까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#inputs) · `inputs`
- [정관격 판정을 보류한 사례는 몇 건일까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#rules) · `rules`
- [날짜가 바뀌는 기준을 옮기면 격국 판정도 달라질까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#evaluations) · `evaluations`
- [21분 구간을 두 번 역조회했는데 왜 일치 건수가 41건일까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#pillar_reverse) · `pillar_reverse`
- [주성이 없는 궁에도 사화가 있을까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#ziwei_borrowing) · `ziwei_borrowing`
- [토성은 왜 하우스 체계에 따라 7하우스 또는 6하우스에 놓일까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#house_placements) · `house_placements`
- [연도만 보면 대운을 잘못 고를 수 있을까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#endpoints) · `endpoints`
- [출생 시각이 1초 늦어지면 계산상 대운 시작이 한 시간 가까이 앞당겨질까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#birth_seconds) · `birth_seconds`
- [같은 별에 붙는 사화가 본명반과 유월반에서도 같을까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#ziwei_layers) · `ziwei_layers`
- [금성의 각도 편차가 허용 범위 6° 안에 들어갈까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#transit_aspects) · `transit_aspects`
- [두 방식으로 각각 123분을 찾았다면 몇 분이 겹칠까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#intervals) · `intervals`
- [시진이 달라도 명궁과 신궁은 같을 수 있나요?](https://prcrecluse.github.io/fatepal/ko/datasets/#hours) · `hours`
- [두 명반의 시주를 맞바꾸면 어떻게 되나요?](https://prcrecluse.github.io/fatepal/ko/datasets/#side_checks) · `side_checks`
- [언제 사주의 시주로 자미두수 후보를 줄일 수 있나요?](https://prcrecluse.github.io/fatepal/ko/datasets/#mcp_checks) · `mcp_checks`
- [사주와 자미두수의 계산 시각은 초까지 일치하나요?](https://prcrecluse.github.io/fatepal/ko/datasets/#clock_settings) · `clock_settings`
- [대조 사례 한쪽의 시각 설정을 어떻게 찾나요?](https://prcrecluse.github.io/fatepal/ko/datasets/#clock_references) · `clock_references`
- [시계를 뒤로 돌리면 세 명반이 모두 달라지나요?](https://prcrecluse.github.io/fatepal/ko/datasets/#repeat_comparisons) · `repeat_comparisons`
- [시계를 뒤로 돌릴 때 어떤 시간이 두 번 나타나나요?](https://prcrecluse.github.io/fatepal/ko/datasets/#repeat_windows) · `repeat_windows`
- [첫 번째와 두 번째 01:00 중 어느 시각으로 계산했나요?](https://prcrecluse.github.io/fatepal/ko/datasets/#repeat_readings) · `repeat_readings`
- [시계는 같은 시각인데 상승궁 별자리가 왜 달라지나요?](https://prcrecluse.github.io/fatepal/ko/datasets/#repeat_reference) · `repeat_reference`
- [별을 배치하는 달과 시지로 문창의 위치를 찾으려면?](https://prcrecluse.github.io/fatepal/ko/datasets/#placements) · `placements`
- [명궁과 신궁만으로 시진을 알 수 있나요?](https://prcrecluse.github.io/fatepal/ko/datasets/#life_body) · `life_body`
- [문창의 위치를 추가하면 어떤 후보가 남나요?](https://prcrecluse.github.io/fatepal/ko/datasets/#triplets) · `triplets`
- [어떤 두 항목으로 144가지 배치를 모두 구별할 수 있나요?](https://prcrecluse.github.io/fatepal/ko/datasets/#observation_pairs) · `observation_pairs`
- [언제 단서 세 가지가 모두 필요한가요?](https://prcrecluse.github.io/fatepal/ko/datasets/#minimal_triples) · `minimal_triples`
- [시지가 같아도 별을 배치하는 달이 달라질 수 있나요?](https://prcrecluse.github.io/fatepal/ko/datasets/#palace_reference) · `palace_reference`
- [달과 시진 중 무엇이 바뀌면 문창이 이동하나요?](https://prcrecluse.github.io/fatepal/ko/datasets/#palace_charts) · `palace_charts`

## FatePal Chart Pairs · 설정을 달리한 두 명식 비교

버전 `1.2.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [필드 설명 보기](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/HOURS.md) · [소스 코드](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[ZIP 다운로드](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

먼저 전체 압축 파일을 푸세요. 각 폴더에 데이터 설명과 이용 허가 조건, 파일별 체크섬이 있습니다.

[초판 대조표 · 1.0.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [필드 설명 보기](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [소스 코드](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### 하루가 23:00에 시작하면 무엇이 달라질까요?

FPX-001에서는 출생 시각을 23:55로 고정했습니다. 날짜가 바뀌는 기준을 옮기면 일주와 자미두수에서 별을 배치하는 기준일이 달라집니다.

설정 하나만 달리해 계산한 한 쌍의 명식입니다.

[pairs](https://prcrecluse.github.io/fatepal/ko/datasets/#pairs) · [해당 프로그램 열기 (EN)](https://prcrecluse.github.io/fatepal/compare/)

- 파일 · `fatepal-chart-pairs/test.parquet`
- 행 수 168 · 분할 이름 `test` · 구성 이름 `default`
- 조회 필드 · `id`
- 열 이름 · `id`, `topic`, `a`, `b`, `zone`, `guide`, `version`, `changedInputs`, `left`, `right`, `changed`, `stable`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 1**

- `id` = `FPX-001`
- `a.time` = `23:55`
- `changedInputs` = `["midnight"]`
- `left.day` = `癸亥`
- `right.day` = `甲子`
- `left.ziweiDate` = `2024-02-29`
- `right.ziweiDate` = `2024-03-01`

**확인할 점** · 시각 때문에 생긴 차이인지 판단하기 전에 두 쪽의 입력과 결과를 함께 비교하세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 시진이 달라도 명궁과 신궁은 같을 수 있나요?

명궁이 丑이고 신궁이 卯일 때 축시라면 ZW-01-01, 미시라면 ZW-07-07이 남습니다. 문창이 酉에 있다면 두 번째 후보를 제외합니다.

이미 알려진 배치 하나와 대조할 시지 하나의 조합입니다.

[hours](https://prcrecluse.github.io/fatepal/ko/datasets/#hours) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal-mcp/ko/#FPX-025-A) · [노트북](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- 파일 · `fatepal-chart-pairs/hours.parquet`
- 행 수 1,728 · 분할 이름 `test` · 구성 이름 `hours`
- 조회 필드 · `id`
- 열 이름 · `id`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `probePillar`, `probeBranch`, `offset`, `result`, `selected`, `withWenchang`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 14**

- `id` = `ZW-01-01-01`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `乙丑`
- `result` = `original`
- `selected` = `ZW-01-01`
- `withWenchang` = `ZW-01-01`

**행 번호 20**

- `id` = `ZW-01-01-07`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `辛未`
- `result` = `alternative`
- `selected` = `ZW-07-07`
- `withWenchang` = `null`

**행 번호 15**

- `id` = `ZW-01-01-02`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `丙寅`
- `result` = `none`
- `selected` = `null`
- `withWenchang` = `null`

**확인할 점** · 시험용 시주의 천간은 예시입니다. 시지만 비교하므로 일간까지 검증할 수는 없습니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 두 명반의 시주를 맞바꾸면 어떻게 되나요?

FPX-025에서 시계 시각 01:04를 진태양시로 바꾸면 00:31:26이 되고 시주는 癸丑에서 壬子로 바뀝니다. 같은 경계를 가정하고 시주를 바꾸면 양쪽 모두 맞지 않습니다.

한 쌍 중 한쪽 명반에 원래 시주와 상대편 시주를 각각 대입한 결과입니다.

[side_checks](https://prcrecluse.github.io/fatepal/ko/datasets/#side_checks) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal-mcp/ko/#FPX-025-A) · [노트북](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb) · [FPX-025-B](https://prcrecluse.github.io/fatepal-mcp/ko/#FPX-025-B)

- 파일 · `fatepal-chart-pairs/side_checks.parquet`
- 행 수 336 · 분할 이름 `test` · 구성 이름 `side_checks`
- 조회 필드 · `id`
- 열 이름 · `id`, `pair`, `side`, `topic`, `solar`, `dayBoundary`, `baziClock`, `ziweiClock`, `deltaSeconds`, `ziweiDate`, `pillars`, `hourPillar`, `printedOK`, `clockOK`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `aligned`, `crossPillar`, `crossed`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 49**

- `id` = `FPX-025-A`
- `baziClock` = `2024-02-29T01:04:00`
- `ziweiClock` = `2024-02-29T01:04:00`
- `hourPillar` = `癸丑`
- `crossPillar` = `壬子`
- `aligned` = `ZW-01-01`
- `crossed` = `null`

**행 번호 50**

- `id` = `FPX-025-B`
- `baziClock` = `2024-02-29T00:31:26`
- `ziweiClock` = `2024-02-29T00:31:26`
- `hourPillar` = `壬子`
- `crossPillar` = `癸丑`
- `aligned` = `ZW-01-00`
- `crossed` = `null`

**확인할 점** · crossed가 비었으면 그 가정에 맞는 배치가 없다는 뜻입니다. 두 원본 명반은 그대로 남아 있습니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 언제 사주의 시주로 자미두수 후보를 줄일 수 있나요?

명궁이 丑, 신궁이 卯일 때 壬子 시주와 대조합니다. 시진의 경계를 모르거나(FPH-646) 두 명반의 경계가 다르면(FPH-074) 후보 두 개를 모두 남깁니다. 경계가 같다고 가정하면(FPH-360) 둘 다 맞지 않습니다.

비교 도구에 보낸 서로 다른 인수 한 묶음과 예상되는 후보 목록입니다.

[mcp_checks](https://prcrecluse.github.io/fatepal/ko/datasets/#mcp_checks) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal-mcp/ko/#FPX-025-A) · [노트북](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- 파일 · `fatepal-chart-pairs/mcp_checks.parquet`
- 행 수 858 · 분할 이름 `test` · 구성 이름 `mcp_checks`
- 조회 필드 · `id`
- 열 이름 · `id`, `group`, `pair_ids`, `source_calls`, `frequency`, `arguments_json`, `basis`, `life`, `body`, `wenchang`, `hour_pillar`, `status`, `applied`, `matches`, `same_branch`, `prior_count`, `count`

#### 같은 시주를 넣어도 후보가 두 개 남거나 모두 사라지는 이유는?

명궁은 丑, 신궁은 卯, 대조할 시주는 壬子 · [丑 + 卯](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#pair)

두 명반에서 시진을 나누는 기준

- 확인 전 · [`FPH-646`](https://prcrecluse.github.io/fatepal/ko/datasets/#FPH-646) · 남은 배치 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#ZW-07-07)
- 서로 다름 · [`FPH-074`](https://prcrecluse.github.io/fatepal/ko/datasets/#FPH-074) · 남은 배치 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#ZW-07-07)
- 서로 같음 · [`FPH-360`](https://prcrecluse.github.io/fatepal/ko/datasets/#FPH-360) · 남은 배치 0 · 일치하는 배치 없음

두 후보를 모두 남깁니다. 시진을 나누는 기준이 같다고 확인해야 시지로 후보를 걸러낼 수 있습니다.

가능한 시지는 丑과 未입니다. 같은 기준을 적용하면 子는 어느 쪽에도 맞지 않습니다.

서로 다른 입력 858건에 무조건 시지 조건을 적용하면 382건에서 후보가 틀립니다. 합성 사례로 두 규칙을 비교한 결과입니다.

[요청 858건 채점 · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/experiments/hour-policy)

#### 도구 요청으로 원래 명반 찾기

가상의 명반 336개 중 하나를 골라 단서, 시주를 가져올 명반, 시진의 경계를 바꿔 보세요. 실제 테스트에 기록된 결과가 표시됩니다.

- [FPX-025-A](https://prcrecluse.github.io/fatepal/ko/datasets/#trace=FPX-025-A-2-swap-shared)
- [FPX-009-B](https://prcrecluse.github.io/fatepal/ko/datasets/#trace=FPX-009-B-2-swap-shared)
- [FPX-049-A](https://prcrecluse.github.io/fatepal/ko/datasets/#trace=FPX-049-A-2-swap-shared)

여기서는 시진의 경계가 같다고 가정하므로 시지도 일치해야 합니다.

시진의 경계를 모르거나 서로 다르면 단서에 맞는 모든 후보를 남깁니다.

행 번호는 1부터 시작합니다. 표 이름을 선택하면 항목 설명이 열립니다. 정확한 행 번호는 JSON 파일에 있습니다.

[336개 명반의 대조 기록 다운로드 · JSON](https://prcrecluse.github.io/fatepal/datasets/case-traces.json) · [필드 설명 보기](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/TRACE.md)

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 646**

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

**행 번호 74**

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

**행 번호 360**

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

**확인할 점** · 원래 호출 4,032건에는 같은 인수가 반복됩니다. 그룹별로 평가할 때는 group 값이 같은 행을 함께 두세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

## FatePal Four Pillars Checks · 사주 입력 검증

버전 `1.0.0` · [MIT](https://opensource.org/license/mit) · [필드 설명 보기](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-four-pillars-checks.md.in) · [소스 코드](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[ZIP 다운로드](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### 사주에서 세 기둥만 입력해도 읽을 수 있을까요?

FP-013에는 세 기둥만 있습니다. 형식 검사에서 오류가 나므로 월주와 시주를 확인하는 단계까지 가지 않습니다.

입력한 문자열과 검증 결과입니다.

[checks](https://prcrecluse.github.io/fatepal/ko/datasets/#checks) · [해당 프로그램 열기 (EN)](https://prcrecluse.github.io/fatepal/data/four-pillars/)

- 파일 · `fatepal-four-pillars-checks/test.parquet`
- 행 수 48 · 분할 이름 `test` · 구성 이름 `default`
- 조회 필드 · `id`
- 열 이름 · `id`, `synthetic`, `category`, `title`, `input`, `pillars`, `ok`, `exit_code`, `failed`, `skipped`, `expected_month`, `expected_hour`, `note`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 13**

- `id` = `FP-013`
- `input` = `壬午 庚戌 壬申`
- `ok` = `false`
- `failed` = `["format"]`
- `skipped` = `[]`
- `expected_month` = `null`
- `expected_hour` = `null`

**확인할 점** · 건너뛴 검사와 실제로 실행했다가 실패한 검사를 구분하세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

## FatePal Birth Time Windows · 출생 시각 범위

버전 `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [필드 설명 보기](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/windows/fields.md.in) · [소스 코드](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[ZIP 다운로드](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Birth-Time-Windows.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `a21f4aa55ce0dd7abe89c5ea7ec9344f22c7caf67e0c8c26bc57079867aed2ab`

### 현지 시각으로 정한 구간에서 분 단위 관측값은 몇 개일까요?

FPW-003에서 뉴욕의 시계에 표시되는 시각은 분 단위로 21개입니다. 시계를 뒤로 돌려 같은 시간대가 반복되므로 관측값은 42개입니다.

현지 시각으로 지정한 한 구간과 계산 설정, 결과 요약입니다.

[windows](https://prcrecluse.github.io/fatepal/ko/datasets/#windows) · [해당 프로그램 열기 (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- 파일 · `fatepal-birth-time-windows/windows.parquet`
- 행 수 17 · 분할 이름 `test` · 구성 이름 `windows`
- 조회 필드 · `id`
- 열 이름 · `id`, `version`, `input`, `clock`, `stats`, `segments`, `chapters`, `values`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 3**

- `id` = `FPW-003`
- `input.date` = `2021-11-07`
- `input.zone` = `America/New_York`
- `input.from` = `01:20`
- `input.to` = `01:40`
- `clock.wallMinutes` = `21`
- `stats.observations` = `42`

**확인할 점** · 현지 시계에 표시되는 분과 UTC로 구별되는 시각을 따로 세세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 뉴욕에서 두 번 나타난 01:30 중 어느 쪽일까요?

FPW-003에서 첫 번째 01:30은 05:30 UTC에, 두 번째는 06:30 UTC에 해당합니다.

현지 시계가 해당 시각을 가리킨 한 번의 기록입니다. UTC와의 시차도 포함합니다.

[observations](https://prcrecluse.github.io/fatepal/ko/datasets/#observations) · [해당 프로그램 열기 (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- 파일 · `fatepal-birth-time-windows/observations.parquet`
- 행 수 1,841 · 분할 이름 `test` · 구성 이름 `observations`
- 조회 필드 · `case + row`
- 열 이름 · `case`, `row`, `local`, `offset`, `utc`, `occurrence`, `candidates`, `year`, `month`, `day`, `hour`, `ziweiDate`, `lifeBranch`, `lifeStars`, `bodyBranch`, `ascendantSign`, `mcSign`, `sunSign`, `moonSign`, `ascendant`, `midheaven`, `sun`, `moon`, `baziClock`, `ziweiClock`, `clockDeltaSeconds`, `daySplit`, `hourSplit`, `termDifferences`, `instantYear`, `instantMonth`, `onsetStatus`, `onsetReason`, `cycleStart`, `cycleDirection`, `firstCycle`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 73**

- `case` = `FPW-003`
- `row` = `10`
- `local` = `2021-11-07T01:30`
- `offset` = `-04:00`
- `utc` = `2021-11-07T05:30:00Z`
- `occurrence` = `1`
- `candidates` = `2`

**행 번호 94**

- `case` = `FPW-003`
- `row` = `31`
- `local` = `2021-11-07T01:30`
- `offset` = `-05:00`
- `utc` = `2021-11-07T06:30:00Z`
- `occurrence` = `2`
- `candidates` = `2`

**확인할 점** · 현지 시각별로 묶을 때는 UTC와의 시차와 같은 시각이 몇 번째로 나타났는지 함께 남겨 두세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

## FatePal Rule Evidence · 격국 판정 규칙과 근거

버전 `v1.5.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [필드 설명 보기](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/rule-evidence/FIELDS.md) · [소스 코드](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[ZIP 다운로드](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640`

### 사주가 나왔는데도 대운 시작 시각을 알 수 없는 이유는 무엇일까요?

FPX-049에서 명식 계산에 쓴 시각으로 구한 월주는 무술(戊戌)입니다. 실제 출생 순간은 절입 후라서 기해(己亥)가 됩니다. 이 경우 계산 엔진은 대운 시작 시각을 반환하지 않습니다.

비교 대상 중 한쪽의 입력과 두 가지 계산 시각입니다.

[inputs](https://prcrecluse.github.io/fatepal/ko/datasets/#inputs) · [해당 프로그램 열기 (EN)](https://prcrecluse.github.io/fatepal/compare/) · [노트북](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- 파일 · `fatepal-rule-evidence/inputs.parquet`
- 행 수 336 · 분할 이름 `test` · 구성 이름 `inputs`
- 조회 필드 · `id + side`
- 열 이름 · `id`, `side`, `topic`, `changed_input`, `date`, `time`, `gender`, `longitude`, `latitude`, `offset`, `zone`, `fold`, `solar`, `midnight`, `instant`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `clock_delta_seconds`, `four_pillars`, `instant_pillars`, `term_differences`, `onset_status`, `onset_reason`, `onset_fallback`, `source_resource`, `input_pointer`, `case_url`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 97**

- `id` = `FPX-049`
- `side` = `a`
- `instant` = `2021-11-07T05:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**행 번호 98**

- `id` = `FPX-049`
- `side` = `b`
- `instant` = `2021-11-07T06:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**확인할 점** · 시각이 비어 있으면 먼저 onset_reason 필드에서 그 이유를 확인하세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 정관격 판정을 보류한 사례는 몇 건일까요?

사주의 정관격(正官格) 규칙을 적용하면 12건은 조건을 충족하고 320건은 충족하지 않습니다. 4건은 판정 보류입니다.

격국 판정 규칙 하나와 전체 입력 명식에 대한 판정 집계입니다.

[rules](https://prcrecluse.github.io/fatepal/ko/datasets/#rules) · [해당 프로그램 열기 (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [노트북](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- 파일 · `fatepal-rule-evidence/rules.parquet`
- 행 수 147 · 분할 이름 `test` · 구성 이름 `rules`
- 조회 필드 · `system + rule`
- 열 이름 · `system`, `rule`, `name`, `group`, `aliases`, `english`, `positive_sides`, `negative_sides`, `unresolved_sides`, `changed_pairs`, `observed_statuses`, `description`, `engine_source`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 1**

- `system` = `bazi`
- `rule` = `officer`
- `name` = `正官格`
- `positive_sides` = `12`
- `negative_sides` = `320`
- `unresolved_sides` = `4`

**확인할 점** · 검증을 위해 고른 사례의 집계입니다. 전체 인구에서 정관격이 얼마나 흔한지는 추정할 수 없습니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 날짜가 바뀌는 기준을 옮기면 격국 판정도 달라질까요?

FPX-001의 A는 상관격(傷官格)의 조건을 충족하고 B는 조건에서 벗어납니다.

한 쌍 중 한쪽에 규칙 하나를 적용한 결과입니다.

[evaluations](https://prcrecluse.github.io/fatepal/ko/datasets/#evaluations) · [해당 프로그램 열기 (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [노트북](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- 파일 · `fatepal-rule-evidence/evaluations.parquet`
- 행 수 49,392 · 분할 이름 `test` · 구성 이름 `evaluations`
- 조회 필드 · `id + side + system + rule`
- 열 이름 · `id`, `side`, `system`, `rule`, `name`, `status`, `outcome`, `basis`, `field_count`, `status_changed`, `other_status`, `is_witness`, `topic`, `date`, `time`, `offset`, `solar`, `midnight`, `instant`, `timing_warning`, `instance_count`, `has_closest`, `fields`, `scope`, `root_document`, `root_sha256`, `replay`, `result_json`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 8**

- `id` = `FPX-001`
- `side` = `a`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `match`
- `other_status` = `outside`
- `status_changed` = `true`

**행 번호 155**

- `id` = `FPX-001`
- `side` = `b`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `outside`
- `other_status` = `match`
- `status_changed` = `true`

**확인할 점** · 같은 변화가 양쪽 행에 표시됩니다. 비교 쌍과 규칙이 같으면 한 번만 세세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

## FatePal Chart Studies · 시각 역조회와 궁·하우스 비교

버전 `reports-v1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [필드 설명 보기](https://github.com/PRCrecluse/fatepal/blob/reports-v1.0.0/huggingface/studies/FIELDS.md) · [소스 코드](https://github.com/PRCrecluse/fatepal/tree/reports-v1.0.0/huggingface)

[ZIP 다운로드](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/SHA256SUMS)

SHA-256 · `fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b`

### 21분 구간을 두 번 역조회했는데 왜 일치 건수가 41건일까요?

FPW-004.1은 현지 시각 20개와, FPW-004.2는 21개와 일치합니다. UTC로 구분하면 두 결과에 포함된 시각은 모두 42개입니다.

찾을 사주와 시간 구간을 지정한 역조회 한 건입니다.

[pillar_reverse](https://prcrecluse.github.io/fatepal/ko/datasets/#pillar_reverse) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/) · [노트북](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- 파일 · `fatepal-chart-studies/pillar_reverse.parquet`
- 행 수 73 · 분할 이름 `test` · 구성 이름 `pillar_reverse`
- 조회 필드 · `id`
- 열 이름 · `id`, `source`, `window_id`, `query_json`, `status`, `error_code`, `cli_exit`, `target`, `solar`, `midnight`, `wall_minutes`, `gap_minutes`, `fold_minutes`, `instants`, `checked`, `unsupported`, `matching_minutes`, `matching_instants`, `probe_status`, `probe_candidates`, `segments`, `anomalies`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 16**

- `id` = `FPW-004.1`
- `target` = `辛丑 戊戌 己未 甲子`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `20`
- `matching_instants` = `20`

**행 번호 17**

- `id` = `FPW-004.2`
- `target` = `辛丑 戊戌 己未 乙丑`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `21`
- `matching_instants` = `22`

**확인할 점** · 같은 현지 시각이 두 검색 조건에 모두 맞을 수 있습니다. 두 건수를 더하면 겹치는 분이 중복 집계됩니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 주성이 없는 궁에도 사화가 있을까요?

FPX-002-B와 FPX-020-B의 부부궁은 모두 대궁의 주성을 빌립니다. 부부궁에 있는 별 자체에 사화가 붙는 쪽은 두 번째 명반뿐입니다.

궁 하나와 그 해석에 쓰인 별의 출처입니다.

[ziwei_borrowing](https://prcrecluse.github.io/fatepal/ko/datasets/#ziwei_borrowing) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal/ko/palaces/) · [노트북](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- 파일 · `fatepal-chart-studies/ziwei_borrowing.parquet`
- 행 수 1,500 · 분할 이름 `test` · 구성 이름 `ziwei_borrowing`
- 조회 필드 · `chart_id + palace_index`
- 열 이름 · `chart_id`, `aliases`, `chart_sha256`, `palace_index`, `palace`, `native_name`, `stem`, `branch`, `is_life`, `is_body`, `empty`, `trines`, `opposite`, `major_stars`, `minor_stars`, `auxiliary_stars`, `local_change_refs`, `chapter`, `chapter_id`, `rule`, `mode`, `source_index`, `source_pointer`, `source_names`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 47**

- `chart_id` = `FPX-002-B`
- `palace_index` = `10`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `4`
- `source_names` = `["天同","太陰"]`
- `local_change_refs` = `[]`

**행 번호 472**

- `chart_id` = `FPX-020-B`
- `palace_index` = `3`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `9`
- `source_names` = `["廉貞","貪狼"]`
- `local_change_refs` = `["/palaces/3/minorStars/0/transformation"]`

**확인할 점** · 살펴보는 본궁과 주성을 빌려 오는 대궁을 구분하세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 토성은 왜 하우스 체계에 따라 7하우스 또는 6하우스에 놓일까요?

FPX-051-A에서 토성은 홀 사인 방식으로는 7하우스에 있습니다. 이퀄 하우스 방식으로는 다음 하우스의 경계 바로 앞인 6하우스에 있습니다.

한 차트에서 같은 천체의 위치를 두 하우스 체계로 비교한 결과입니다.

[house_placements](https://prcrecluse.github.io/fatepal/ko/datasets/#house_placements) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal/ko/houses/) · [노트북](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- 파일 · `fatepal-chart-studies/house_placements.parquet`
- 행 수 2,880 · 분할 이름 `test` · 구성 이름 `house_placements`
- 조회 필드 · `chart_id + body`
- 열 이름 · `chart_id`, `aliases`, `utc`, `latitude`, `longitude`, `body`, `body_index`, `changed`, `asc_deg`, `body_deg`, `whole_house`, `equal_house`, `whole_margin_deg`, `equal_margin_deg`, `reference_asc_deg`, `reference_body_deg`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 527**

- `chart_id` = `FPX-051-A`
- `body` = `Saturn`
- `asc_deg` = `150.51489059931964`
- `body_deg` = `330.51340970589524`
- `whole_house` = `7`
- `equal_house` = `6`

**확인할 점** · 천체가 하우스 경계를 넘었는지는 반올림하기 전의 황경으로 판정하세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

## FatePal Timing · 대운, 자미두수 시기별 변화, 트랜짓

버전 `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [필드 설명 보기](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/huggingface/timing/FIELDS.md) · [소스 코드](https://github.com/PRCrecluse/fatepal/tree/timing-data-v1.0.0/huggingface)

[ZIP 다운로드](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/SHA256SUMS)

SHA-256 · `f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684`

Timing의 모든 표에서 기준 일시는 2025년 8월 9일 12:00(UTC+08:00)입니다. 초 단위 비교표에서만 출생 시각의 초를 바꿔 계산합니다.

### 연도만 보면 대운을 잘못 고를 수 있을까요?

FPX-103-A는 연도별 표에서 제2대운에 해당합니다. 교운 시각까지 따지면 기준 일시에는 아직 제1대운입니다.

한 출생 기록을 공통 기준 일시에 대입한 결과입니다.

[endpoints](https://prcrecluse.github.io/fatepal/ko/datasets/#endpoints) · [해당 프로그램 열기 (EN)](https://prcrecluse.github.io/fatepal/luck-cycle/) · [노트북](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- 파일 · `fatepal-timing/endpoints.parquet`
- 행 수 336 · 분할 이름 `test` · 구성 이름 `endpoints`
- 조회 필드 · `endpoint_id`
- 열 이름 · `endpoint_id`, `pair_id`, `side`, `topic`, `birth_date`, `birth_time`, `offset_min`, `zone`, `gender`, `longitude`, `latitude`, `solar`, `midnight`, `birth_utc`, `fold_occurrence`, `candidate_offsets_min`, `pillar_clock`, `pillars`, `seconds_calculated`, `distinct_onsets`, `runs`, `cycle_status`, `cycle_reason`, `first_onset`, `cycle_table`, `annual_pair`, `cycle_phase`, `cycle_index`, `active_cycle`, `year_cycle_index`, `year_label_matches`, `cycle_basis`, `branch_ids`, `ziwei_clock`, `placement_date`, `lunar_year`, `lunar_month`, `lunar_day`, `leap`, `hour_index`, `nominal_age`, `ziwei`, `natal`, `in_orb_count`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**[행 번호 205](https://prcrecluse.github.io/fatepal/timing-data/#FPX-103-A/cycle)**

- `endpoint_id` = `FPX-103-A`
- `first_onset` = `2015-09-05 16:22:00`
- `cycle_phase` = `ACTIVE`
- `year_cycle_index` = `2`
- `cycle_index` = `1`
- `active_cycle` = `甲申`

**확인할 점** · 시작 연도만으로는 대운이 바뀌는 월, 일, 시각을 알 수 없습니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 출생 시각이 1초 늦어지면 계산상 대운 시작이 한 시간 가까이 앞당겨질까요?

FPX-002-A에서 출생 시각의 초를 10에서 11로 바꾸면 대운 시작이 같은 날 20:08:10에서 19:08:11로 앞당겨집니다.

분까지 기록된 출생 시각에 초 단위 후보 하나를 적용한 결과입니다.

[birth_seconds](https://prcrecluse.github.io/fatepal/ko/datasets/#birth_seconds) · [해당 프로그램 열기 (EN)](https://prcrecluse.github.io/fatepal/birth-seconds/) · [노트북](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- 파일 · `fatepal-timing/birth_seconds.parquet`
- 행 수 20,160 · 분할 이름 `test` · 구성 이름 `birth_seconds`
- 조회 필드 · `endpoint_id + second`
- 열 이름 · `endpoint_id`, `pair_id`, `side`, `second`, `run_index`, `local`, `utc`, `pillar_clock`, `pillars`, `status`, `reason`, `jie`, `jie_utc`, `interval_seconds`, `remainder_seconds`, `forward`, `years`, `months`, `days`, `hours`, `onset`, `first_cycle`, `engine_start_age`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**[행 번호 131](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/10)**

- `endpoint_id` = `FPX-002-A`
- `second` = `10`
- `interval_seconds` = `401670`
- `remainder_seconds` = `0`
- `onset` = `2001-09-15 20:08:10`

**[행 번호 132](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/11)**

- `endpoint_id` = `FPX-002-A`
- `second` = `11`
- `interval_seconds` = `401669`
- `remainder_seconds` = `29`
- `onset` = `2001-09-15 19:08:11`

**확인할 점** · 환산할 때 30초 미만의 나머지는 버립니다. 계산의 출발점인 출생 시각도 1초 늦어집니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 같은 별에 붙는 사화가 본명반과 유월반에서도 같을까요?

FPX-002-A의 무곡(武曲)은 본명반에서 화권(權), 유월반에서는 화과(科)입니다.

자미두수에서 한 시기의 사화 중 하나를 나타냅니다.

[ziwei_layers](https://prcrecluse.github.io/fatepal/ko/datasets/#ziwei_layers) · [해당 프로그램 열기 (EN)](https://prcrecluse.github.io/fatepal/ziwei-timing/) · [노트북](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- 파일 · `fatepal-timing/ziwei_layers.parquet`
- 행 수 6,720 · 분할 이름 `test` · 구성 이름 `ziwei_layers`
- 조회 필드 · `endpoint_id + layer + mark`
- 열 이름 · `endpoint_id`, `pair_id`, `side`, `target_date`, `nominal_age`, `layer`, `state`, `layer_pair`, `seat_index`, `seat_name`, `seat_branch`, `seat_ref`, `proof_json`, `mark`, `star`, `star_key`, `star_index`, `natal_palace`, `layer_palace`, `natal_mark`, `star_ref`, `natal_mark_ref`, `rule_ref`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**[행 번호 42](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/natal/quan)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `natal`
- `mark` = `權`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `命宮`

**[행 번호 59](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/monthly/ke)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `monthly`
- `mark` = `科`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `田宅`

**확인할 점** · 궁 이름을 비교할 때는 별 이름과 어느 시기의 명반인지 함께 기록하세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 금성의 각도 편차가 허용 범위 6° 안에 들어갈까요?

금성과 출생 차트의 토성이 이루는 각의 편차는 FPX-082-B에서 기준보다 조금 작고 FPX-034-A에서 조금 큽니다. 반올림하면 둘 다 6.000°로 표시됩니다.

트랜짓 천체 하나와 출생 차트에서 위치가 고정된 지점 하나의 조합입니다.

[transit_aspects](https://prcrecluse.github.io/fatepal/ko/datasets/#transit_aspects) · [해당 프로그램 열기 (EN)](https://prcrecluse.github.io/fatepal/transit-aspects/) · [노트북](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- 파일 · `fatepal-timing/transit_aspects.parquet`
- 행 수 40,320 · 분할 이름 `test` · 구성 이름 `transit_aspects`
- 조회 필드 · `endpoint_id + transit + natal`
- 열 이름 · `endpoint_id`, `pair_id`, `side`, `row_index`, `target_utc`, `transit`, `natal`, `aspect`, `angle_deg`, `transit_deg`, `natal_deg`, `separation_deg`, `signed_error_deg`, `deviation_deg`, `margin_deg`, `in_orb`, `nearest_tie`, `motion`, `speed_deg_day`, `orb_rate_deg_day`, `trend`, `phase`, `refs`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**[행 번호 19,590](https://prcrecluse.github.io/fatepal/timing-data/#FPX-082-B/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-082-B`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `5.999993658385904`
- `in_orb` = `true`
- `phase` = `applying`

**[행 번호 7,944](https://prcrecluse.github.io/fatepal/timing-data/#FPX-034-A/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-034-A`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `6.000308333624105`
- `in_orb` = `false`
- `phase` = `null`

**확인할 점** · 화면에 표시할 자릿수로 반올림하기 전에 원래 편차를 비교하세요. 상한과 같은 값까지 포함합니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

## FatePal Pillar Index · 분 단위 사주 역조회 색인

버전 `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [필드 설명 보기](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/FIELDS.md) · [소스 코드](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/huggingface)

[ZIP 다운로드](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/SHA256SUMS)

SHA-256 · `2491052e252f5969feaa967e8392eb84410fab93c05b075841f6093d49490467`

### 두 방식으로 각각 123분을 찾았다면 몇 분이 겹칠까요?

甲辰 丁卯 戊戌 庚申과 일치하는 시간은 표준시와 진태양시로 각각 123분입니다. 이 가운데 112분이 겹치므로 중복을 빼면 모두 134분입니다.

네 가지 설정에서 각각 사주가 바뀌지 않고 이어지는 한 구간입니다.

[intervals](https://prcrecluse.github.io/fatepal/ko/datasets/#intervals) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal/ko/pillar-index/#qingming) · [노트북](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/FatePal-Clock-Overlap.ipynb)

- 파일 · `fatepal-pillar-index/intervals.parquet`
- 행 수 1,866,256 · 분할 이름 `test` · 구성 이름 `intervals`
- 조회 필드 · `start`
- 열 이름 · `start`, `stop`, `minutes`, `solar_23`, `solar_00`, `civil_23`, `civil_00`

#### 두 가지 시간 기준 비교

1900~2099년 · 동경 120도 · UTC+08:00 · 23시 기준 날짜 변경 · 서머타임 미적용

그림의 시각은 모두 표준시이며 시작 분과 마지막 분을 포함합니다.

| 두 가지 시간 기준 비교 | 2024-04-04 | 2084-03-20 | 분 |
| --- | --- | --- | ---: |
| 표준시 | 15:00–15:02 | 15:00–16:59 | 123 |
| 진태양시 | 15:03–15:05 | 15:08–17:07 | 123 |
| 두 방식 모두 일치 | — | 15:08–16:59 | 112 |
| 하나 이상 일치 | 15:00–15:05 | 15:00–17:07 | 134 |
| 한 방식만 일치 | 15:00–15:05 | 15:00–15:07 · 17:00–17:07 | 22 |

2024년 4월 4일에는 3분씩 두 구간이 맞닿지만 겹치지 않습니다. 2084년 3월 20일에는 15:08부터 16:59까지 112분이 겹칩니다.

[두 가지 시간 기준 비교 · JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 1,159,606**

- `start` = `2024-04-04T15:00`
- `stop` = `2024-04-04T15:03`
- `minutes` = `3`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**행 번호 1,159,607**

- `start` = `2024-04-04T15:03`
- `stop` = `2024-04-04T15:06`
- `minutes` = `3`
- `civil_23` = `甲辰 戊辰 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 戊辰 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**행 번호 1,719,053**

- `start` = `2084-03-20T15:00`
- `stop` = `2084-03-20T15:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**행 번호 1,719,054**

- `start` = `2084-03-20T15:08`
- `stop` = `2084-03-20T17:00`
- `minutes` = `112`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**행 번호 1,719,055**

- `start` = `2084-03-20T17:00`
- `stop` = `2084-03-20T17:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 辛酉`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 辛酉`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**확인할 점** · 원본 표는 시작 시각인 start를 포함하고 끝 시각인 stop은 제외합니다. 2084년 3월 20일 17:00에 표준시 기준 시주가 바뀌어도 진태양시로는 17:07까지 일치합니다.

[두 방식 모두 14분인데 왜 1분도 겹치지 않을까요?](https://prcrecluse.github.io/fatepal/ko/pillar-index/#apart) · [검증 방법과 데이터](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

## FatePal MCP Clock Settings for BaZi and Zi Wei · 시각 설정

버전 `1.1.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [필드 설명 보기](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/CLOCKS.md) · [소스 코드](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[ZIP 다운로드](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

먼저 전체 압축 파일을 푸세요. 각 폴더에 데이터 설명과 이용 허가 조건, 파일별 체크섬이 있습니다.

### 사주와 자미두수의 계산 시각은 초까지 일치하나요?

FPX-001-A의 solar_23 설정에서 사주는 23:42:36, 자미두수는 23:42:37을 씁니다. 둘 다 자시입니다. 날짜가 바뀌는 기준을 자정으로 옮기면 일주가 달라집니다.

같은 입력을 네 가지 시각 설정 중 하나로 계산한 결과입니다.

[clock_settings](https://prcrecluse.github.io/fatepal/ko/datasets/#clock_settings) · [해당 프로그램 열기 (EN)](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- 파일 · `fatepal-mcp-clock-settings/settings.parquet`
- 행 수 1,236 · 분할 이름 `test` · 구성 이름 `settings`
- 조회 필드 · `input_id + profile`
- 열 이름 · `input_id`, `example`, `profile`, `date`, `time`, `offset`, `longitude`, `latitude`, `gender`, `utc`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `pillars`, `life`, `body`, `onset_status`, `ziwei_sha256`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 1**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**행 번호 2**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**행 번호 3**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**행 번호 4**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**확인할 점** · 시진으로 묶기 전에 초 단위까지 확인하세요. 시지가 같아도 초는 다를 수 있습니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 대조 사례 한쪽의 시각 설정을 어떻게 찾나요?

FPX-001-A와 FPX-001-B의 입력 ID는 같습니다. A는 civil_00, B는 civil_23을 씁니다. 설정 표와 연결할 때 input_id와 profile을 함께 사용하세요.

사례 ID와 입력 ID, 시각 설정을 연결한 행입니다.

[clock_references](https://prcrecluse.github.io/fatepal/ko/datasets/#clock_references) · [해당 프로그램 열기 (EN)](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- 파일 · `fatepal-mcp-clock-settings/references.parquet`
- 행 수 371 · 분할 이름 `test` · 구성 이름 `references`
- 조회 필드 · `case`
- 열 이름 · `case`, `input_id`, `profile`, `zone`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 1**

- `case` = `FPX-001-A`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `zone` = `null`

**행 번호 2**

- `case` = `FPX-001-B`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `zone` = `null`

**확인할 점** · zone이 비어 있어도 UTC라고 단정할 수 없습니다. 설정 표에서 UTC와의 시차를 확인하세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

## FatePal Repeated Birth Times for BaZi, Zi Wei and Western Astrology · 시계가 뒤로 가는 날의 중복 시각

버전 `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [필드 설명 보기](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/REPEATED.md) · [소스 코드](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[ZIP 다운로드](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

먼저 전체 압축 파일을 푸세요. 각 폴더에 데이터 설명과 이용 허가 조건, 파일별 체크섬이 있습니다.

### 시계를 뒤로 돌리면 세 명반이 모두 달라지나요?

FPX-049의 두 01:00을 시계 시각으로 계산하면 사주와 명궁, 신궁은 같고 상승궁 별자리는 달라집니다. 영어와 중국어 해설에서 각각 13개 장이 바뀝니다.

같은 설정에서 두 번 나타난 현지 시각을 비교한 결과입니다.

[repeat_comparisons](https://prcrecluse.github.io/fatepal/ko/datasets/#repeat_comparisons) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal/ko/repeated-time/#repeat=FPX-049-0100-civil_00)

- 파일 · `fatepal-repeated-birth-times/comparisons.parquet`
- 행 수 2,640 · 분할 이름 `test` · 구성 이름 `comparisons`
- 조회 필드 · `id + time + profile`
- 열 이름 · `id`, `time`, `profile`, `sample`, `pillars`, `life`, `body`, `rising`, `placement`, `angle`, `meridian`, `en_text`, `en_cited`, `en_evidence_only`, `en_chapters`, `zh_text`, `zh_cited`, `zh_evidence_only`, `zh_chapters`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `pillars` = `false`
- `life` = `false`
- `body` = `false`
- `rising` = `true`
- `zh_text` = `13`
- `en_text` = `13`

**행 번호 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `solar_00`
- `pillars` = `true`
- `life` = `true`
- `body` = `true`
- `rising` = `true`
- `zh_text` = `39`
- `en_text` = `37`

**확인할 점** · 차이 항목의 false는 두 값이 같다는 뜻입니다. 바뀐 장의 수는 언어별로 비교하세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 시계를 뒤로 돌릴 때 어떤 시간이 두 번 나타나나요?

뉴욕에서는 2021년 11월 7일 01:00부터 01:59까지, 오클랜드에서는 2024년 4월 7일 02:00부터 02:59까지 두 번 나타납니다. 각각 60분입니다.

특정 날짜와 시간대에서 반복되는 구간입니다.

[repeat_windows](https://prcrecluse.github.io/fatepal/ko/datasets/#repeat_windows) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal/ko/repeated-time/#repeat=FPX-049-0100-civil_00) · [FPX-072 · 02:53](https://prcrecluse.github.io/fatepal/ko/repeated-time/#repeat=FPX-072-0253-solar_00)

- 파일 · `fatepal-repeated-birth-times/windows.parquet`
- 행 수 24 · 분할 이름 `test` · 구성 이름 `windows`
- 조회 필드 · `id`
- 열 이름 · `id`, `zone`, `date`, `latitude`, `longitude`, `gender`, `sample`, `first`, `last`, `minutes`, `earlier_offset`, `later_offset`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 1**

- `id` = `FPX-049`
- `zone` = `America/New_York`
- `date` = `2021-11-07`
- `first` = `01:00`
- `last` = `01:59`
- `minutes` = `60`
- `earlier_offset` = `-4`
- `later_offset` = `-5`

**행 번호 24**

- `id` = `FPX-072`
- `zone` = `Pacific/Auckland`
- `date` = `2024-04-07`
- `first` = `02:00`
- `last` = `02:59`
- `minutes` = `60`
- `earlier_offset` = `13`
- `later_offset` = `12`

**확인할 점** · 시작과 끝의 분을 모두 포함합니다. 해당 날짜에 실제로 적용된 현지 시차를 사용하세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 첫 번째와 두 번째 01:00 중 어느 시각으로 계산했나요?

FPX-049에서 첫 01:00은 05:00 UTC로 상승궁이 사자자리입니다. 두 번째는 06:00 UTC로 처녀자리입니다. 두 시주 모두 乙丑입니다.

반복 시각 중 한 번의 관측값과 시각 설정, 명반 결과입니다.

[repeat_readings](https://prcrecluse.github.io/fatepal/ko/datasets/#repeat_readings) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal/ko/repeated-time/#repeat=FPX-049-0100-civil_00)

- 파일 · `fatepal-repeated-birth-times/readings.parquet`
- 행 수 5,280 · 분할 이름 `test` · 구성 이름 `readings`
- 조회 필드 · `id + time + profile + side`
- 열 이름 · `id`, `time`, `profile`, `side`, `zone`, `date`, `offset`, `utc`, `bazi_clock`, `ziwei_clock`, `placement_date`, `pillars`, `life`, `body`, `ascendant`, `rising`, `midheaven`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `A`
- `offset` = `-4`
- `utc` = `2021-11-07T05:00:00Z`
- `rising` = `Leo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**행 번호 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `B`
- `offset` = `-5`
- `utc` = `2021-11-07T06:00:00Z`
- `rising` = `Virgo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**확인할 점** · A와 B로 두 시각을 구분하고 UTC와의 시차를 남기세요. 현지 시각만으로는 두 행이 나옵니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 시계는 같은 시각인데 상승궁 별자리가 왜 달라지나요?

FPX-049의 두 01:00에서 상승점 황경은 약 146.54°와 158.35°입니다. 별자리 경계인 150°를 사이에 두고 위치합니다.

한 시점의 값을 별도로 계산한 참조 기록입니다.

[repeat_reference](https://prcrecluse.github.io/fatepal/ko/datasets/#repeat_reference) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal/ko/repeated-time/#repeat=FPX-049-0100-civil_00)

- 파일 · `fatepal-repeated-birth-times/reference.parquet`
- 행 수 2,640 · 분할 이름 `test` · 구성 이름 `reference`
- 조회 필드 · `id + time + side`
- 열 이름 · `id`, `time`, `side`, `date`, `zone`, `offset`, `utc`, `solar_clock`, `sun_deg`, `asc_deg`, `mc_deg`, `rising`, `civil_pillars`, `solar_pillars`, `civil_date`, `solar_date`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `A`
- `utc` = `2021-11-07T05:00:00Z`
- `solar_clock` = `2021-11-07T00:20:18.497`
- `asc_deg` = `146.5379791`
- `rising` = `Leo`

**행 번호 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `B`
- `utc` = `2021-11-07T06:00:00Z`
- `solar_clock` = `2021-11-07T01:20:18.352`
- `asc_deg` = `158.3503945`
- `rising` = `Virgo`

**확인할 점** · 반올림한 각도를 비교하기 전에 두 UTC 시각을 확인하세요. 참조값은 원래 명반과 별도로 계산합니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

## FatePal Zi Wei Dou Shu Palaces and Star Placements · 자미두수 궁과 별의 배치

버전 `1.1.0` · [MIT](https://opensource.org/license/mit) · [필드 설명 보기](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/PALACES.md) · [소스 코드](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[ZIP 다운로드](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

먼저 전체 압축 파일을 푸세요. 각 폴더에 데이터 설명과 이용 허가 조건, 파일별 체크섬이 있습니다.

### 별을 배치하는 달과 시지로 문창의 위치를 찾으려면?

정월 축시에는 문창이 酉에 있고 칠월 미시에는 卯에 있습니다. 재백궁은 둘 다 酉에 있습니다.

144가지 배치 중 달과 시지 한 쌍입니다.

[placements](https://prcrecluse.github.io/fatepal/ko/datasets/#placements) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#ZW-07-07)

- 파일 · `fatepal-ziwei-palaces/placements.parquet`
- 행 수 144 · 분할 이름 `test` · 구성 이름 `placements`
- 조회 필드 · `id`
- 열 이름 · `id`, `month`, `hour`, `life`, `siblings`, `spouse`, `children`, `wealth`, `health`, `travel`, `friends`, `career`, `home`, `fortune`, `parents`, `body`, `zuofu`, `youbi`, `wenchang`, `wenqu`, `dikong`, `dijie`, `bodyIn`, `zuofuIn`, `youbiIn`, `wenchangIn`, `wenquIn`, `dikongIn`, `dijieIn`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 2**

- `id` = `ZW-01-01`
- `month` = `1`
- `hour` = `丑`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `wealth` = `酉`

**행 번호 80**

- `id` = `ZW-07-07`
- `month` = `7`
- `hour` = `未`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `wealth` = `酉`

**확인할 점** · 명반의 음력 규칙에 따라 별을 배치하는 달을 정하세요. 양력 월만으로는 찾을 수 없습니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 명궁과 신궁만으로 시진을 알 수 있나요?

명궁이 丑, 신궁이 卯이면 두 가지 후보가 있습니다. 신궁을 辰으로 바꾸면 이 규칙에 맞는 조합이 없습니다.

명궁과 신궁의 지지를 순서대로 기록한 조합입니다.

[life_body](https://prcrecluse.github.io/fatepal/ko/datasets/#life_body) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#pair) · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#ZW-07-07)

- 파일 · `fatepal-ziwei-palaces/life_body.parquet`
- 행 수 144 · 분할 이름 `test` · 구성 이름 `life_body`
- 조회 필드 · `life + body`
- 열 이름 · `life`, `body`, `count`, `first`, `second`, `firstWenchang`, `secondWenchang`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 16**

- `life` = `丑`
- `body` = `卯`
- `count` = `2`
- `first` = `ZW-01-01`
- `second` = `ZW-07-07`
- `firstWenchang` = `酉`
- `secondWenchang` = `卯`

**행 번호 17**

- `life` = `丑`
- `body` = `辰`
- `count` = `0`
- `first` = `null`
- `second` = `null`
- `firstWenchang` = `null`
- `secondWenchang` = `null`

**확인할 점** · 후보가 0이면 단서가 서로 어긋난다는 의미입니다. 빈 후보 칸도 대조 결과입니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 문창의 위치를 추가하면 어떤 후보가 남나요?

명궁이 丑이고 신궁이 卯일 때 문창이 酉이면 ZW-01-01, 卯이면 ZW-07-07이 남습니다. 未라면 둘 다 제외합니다.

명궁과 신궁, 문창이 놓인 지지의 조합입니다.

[triplets](https://prcrecluse.github.io/fatepal/ko/datasets/#triplets) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#resolved) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#ZW-07-07)

- 파일 · `fatepal-ziwei-palaces/triplets.parquet`
- 행 수 1,728 · 분할 이름 `test` · 구성 이름 `triplets`
- 조회 필드 · `life + body + wenchang`
- 열 이름 · `life`, `body`, `wenchang`, `status`, `id`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 190**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `status` = `unique`
- `id` = `ZW-01-01`

**행 번호 184**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `status` = `unique`
- `id` = `ZW-07-07`

**행 번호 188**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `未`
- `status` = `wenchang-conflict`
- `id` = `null`

**확인할 점** · 문창은 별입니다. 별이 있는 지지와 해당 궁의 이름을 구별하세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 어떤 두 항목으로 144가지 배치를 모두 구별할 수 있나요?

명궁과 형제궁의 조합은 12가지로 각각 후보가 12개 남습니다. 명궁과 좌보의 조합은 144가지로 각각 후보가 하나만 남습니다.

명반에서 읽을 수 있는 항목 두 개와 관측값마다 남는 후보 수입니다.

[observation_pairs](https://prcrecluse.github.io/fatepal/ko/datasets/#observation_pairs) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#pair)

- 파일 · `fatepal-ziwei-palaces/observation_pairs.parquet`
- 행 수 325 · 분할 이름 `test` · 구성 이름 `observation_pairs`
- 조회 필드 · `a + b`
- 열 이름 · `a`, `b`, `patterns`, `remaining`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 1**

- `a` = `life`
- `b` = `siblings`
- `patterns` = `12`
- `remaining` = `12`

**행 번호 13**

- `a` = `life`
- `b` = `zuofu`
- `patterns` = `144`
- `remaining` = `1`

**확인할 점** · 조합 수는 이 모형 안에서의 구별 능력을 보여 줍니다. 실제로 얼마나 자주 나타나는지는 알 수 없습니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 언제 단서 세 가지가 모두 필요한가요?

body, bodyIn, youbiIn 중 두 개만 고르면 조합에 따라 후보가 2개, 3개, 4개 남습니다. 셋을 함께 쓰면 하나로 좁혀집니다.

하나라도 빠지면 전체 배치를 구분할 수 없는 세 항목입니다.

[minimal_triples](https://prcrecluse.github.io/fatepal/ko/datasets/#minimal_triples) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#triple)

- 파일 · `fatepal-ziwei-palaces/minimal_triples.parquet`
- 행 수 5 · 분할 이름 `test` · 구성 이름 `minimal_triples`
- 조회 필드 · `a + b + c`
- 열 이름 · `a`, `b`, `c`, `ab`, `ac`, `bc`, `abc`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 1**

- `a` = `body`
- `b` = `bodyIn`
- `c` = `youbiIn`
- `ab` = `2`
- `ac` = `3`
- `bc` = `4`
- `abc` = `1`

**확인할 점** · body는 신궁의 지지입니다. bodyIn과 youbiIn은 각각 신궁과 우필이 놓인 궁의 이름입니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 시지가 같아도 별을 배치하는 달이 달라질 수 있나요?

FPX-009 양쪽 모두 자시입니다. 자미두수에 쓰는 날짜가 2007년 9월 10일에서 11일로 바뀌면서 배치에 쓰는 달이 음력 7월에서 8월로 넘어갑니다.

날짜가 있는 사례와 대응하는 배치입니다.

[palace_reference](https://prcrecluse.github.io/fatepal/ko/datasets/#palace_reference) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal-mcp/ko/#FPX-009-A)

- 파일 · `fatepal-ziwei-palaces/reference.parquet`
- 행 수 768 · 분할 이름 `test` · 구성 이름 `reference`
- 조회 필드 · `sample`
- 열 이름 · `sample`, `id`, `placementDate`, `hourIndex`, `rolledDate`, `lunarMonth`, `lunarDay`, `isLeap`, `leapRule`, `month`, `hour`, `life`, `body`, `wenchang`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 449**

- `sample` = `FPX-009-A`
- `id` = `ZW-07-00`
- `placementDate` = `2007-09-10`
- `month` = `7`
- `hour` = `子`
- `life` = `申`
- `body` = `申`
- `wenchang` = `戌`

**행 번호 450**

- `sample` = `FPX-009-B`
- `id` = `ZW-08-00`
- `placementDate` = `2007-09-11`
- `month` = `8`
- `hour` = `子`
- `life` = `酉`
- `body` = `酉`
- `wenchang` = `戌`

**확인할 점** · 음력으로 바꾸기 전에 날짜가 넘어가는 기준을 확인하세요. 이 사례에서는 시계 시각이 같습니다.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

### 달과 시진 중 무엇이 바뀌면 문창이 이동하나요?

달이 바뀐 FPX-009에서는 명궁과 신궁이 이동하고 문창은 그대로입니다. 시진이 바뀐 FPX-025에서는 셋 다 이동합니다.

한 쌍의 사례에 해당하는 배치 ID 두 개와 위치가 바뀐 항목입니다.

[palace_charts](https://prcrecluse.github.io/fatepal/ko/datasets/#palace_charts) · [해당 프로그램 열기](https://prcrecluse.github.io/fatepal-mcp/ko/#FPX-009-A) · [FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/ko/#FPX-025-A)

- 파일 · `fatepal-ziwei-palaces/chart_pairs.parquet`
- 행 수 168 · 분할 이름 `test` · 구성 이름 `chart_pairs`
- 조회 필드 · `case`
- 열 이름 · `case`, `a_ref`, `b_ref`, `a_id`, `b_id`, `change`, `life_changed`, `body_changed`, `wenchang_changed`

일부 필드만 표시합니다. 배포된 Parquet 파일의 행 번호는 1부터 시작합니다.

**행 번호 9**

- `case` = `FPX-009`
- `a_ref` = `449`
- `b_ref` = `450`
- `a_id` = `ZW-07-00`
- `b_id` = `ZW-08-00`
- `change` = `month`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `false`

**행 번호 25**

- `case` = `FPX-025`
- `a_ref` = `481`
- `b_ref` = `482`
- `a_id` = `ZW-01-01`
- `b_id` = `ZW-01-00`
- `change` = `hour`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `true`

**확인할 점** · a_ref와 b_ref는 날짜가 있는 참조표의 행 번호로 1부터 시작합니다. Python에서는 1을 빼세요.

#### 예시 재현하기

ZIP 파일의 압축을 풀고 Python의 datasets 패키지를 준비하세요. 선택한 Parquet 파일이 있는 폴더에서 아래 코드를 실행하면 로컬 파일을 읽습니다. 행 인덱스는 0부터 시작합니다.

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

## 표를 연결하는 방법

Rule Evidence의 side 값은 소문자입니다. Timing과 조인할 때는 대문자로 바꾸세요. Chart Studies는 aliases 목록의 각 값을 별도 행으로 펼친 뒤 조인하세요. Birth Time Windows는 별도의 ID 체계를 씁니다.

## 출처와 재사용

스크립트를 실행하기 전에 SHA256SUMS로 내려받은 파일을 검증하세요. 제삼자 자료에 관한 고지 사항도 확인하세요.

인용할 때는 데이터셋 이름, 버전, 구성 이름, 행 식별자와 원출처를 밝혀 주세요. 시각과 관련된 결과에는 시간대와 계산 설정도 함께 적어 주세요.

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [소스 코드](https://github.com/PRCrecluse/fatepal)
