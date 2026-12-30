# 부산에서 3월 1일 0시 12분을 입력하면 왜 전날 일주가 나올까요?

FatePal Chart Lab 1.5.0 · 부산 · Asia/Seoul

3월 1일 0시 12분을 부산의 진태양시로 보정하면 2월 29일로 넘어갑니다. 일주는 바뀌지만 두 시각 모두 자시입니다.

[계산 결과 · JSON](https://prcrecluse.github.io/fatepal/ko/guides/example.json) · [안내서 원문](https://github.com/PRCrecluse/fatepal/blob/main/README.ko.md)

[영어로 비교 화면 열기](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en)

FatePal Chart Lab은 시간 설정을 하나씩 바꿔 가며 **사주팔자(四柱八字), 자미두수(紫微斗數), 서양 점성술**의 계산 결과를 비교하는 도구입니다. 비교 화면은 영어와 중국어(간체·번체)를 지원합니다. 이 안내서에서는 결과를 읽는 방법을 한국어로 설명합니다.


부산의 한 지점(동경 129.08도, 북위 35.18도)에서 2024년 3월 1일 0시 12분을 한국 표준시(KST, UTC+09:00)로 기록했다고 가정합니다. 날짜가 바뀌는 시각은 자정으로 고정합니다(`midnight: true`). 경도 차이와 균시차를 반영한 **진태양시**로 계산하면 사주와 자미두수 모두 전날 밤을 기준으로 삼습니다. 2024년은 윤년이므로 전날은 2월 29일입니다.

| 확인할 항목 | 표준시 기준 | 진태양시 기준 |
| --- | --- | --- |
| 사주 계산 시각 `baziClock` | 3월 1일 00:12:00 | 2월 29일 23:35:55 |
| 자미두수 계산 시각 `ziweiClock` | 3월 1일 00:12:00 | 2월 29일 23:35:56 |
| 일주 `day` | 갑자(甲子) | 계해(癸亥) |
| 시주 `hour` | 갑자(甲子) | 갑자(甲子) |
| 자미두수에서 별을 배치하는 기준일 `ziweiDate` | 3월 1일 | 2월 29일 |

자정을 사이에 두고 날짜는 달라져도 보정 전후가 모두 자시(子時)에 들어갑니다. 이 예에서는 시주가 그대로입니다. [서양 점성술 계산](https://github.com/PRCrecluse/fatepal/blob/main/src/engines.mjs)에는 두 경우 모두 같은 좌표와 같은 시각(2월 29일 15:12 UTC)을 사용합니다. 그래서 상승점의 황경(`ascendant`)도 **234.4269°**로 같습니다.

[**사주팔자·자미두수·서양 점성술용 로컬 MCP 도구**](https://prcrecluse.github.io/fatepal/ko/local-tools/) · [오프라인 버전 받기](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [입력 형식](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

[이 도시 예시 실행](https://prcrecluse.github.io/fatepal/ko/local-tools/#region) · `node check.mjs --city busan` · [18개 예시 모두 검증](https://prcrecluse.github.io/fatepal/ko/local-tools/#start)

**[21분 동안 두 검색 결과를 더하면 왜 41분이 될까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#pillar_reverse)** 시계가 한 시간 뒤로 돌아간 날에는 같은 시각이 두 번 나타납니다. 실제 행과 Python 예제로 두 검색이 겹치는 구간을 확인하세요. [데이터 세트 10개와 표 31개 살펴보기](https://prcrecluse.github.io/fatepal/ko/datasets/).

[**명반 하나에서 원본 표 10개를 어떻게 찾나요?**](https://prcrecluse.github.io/fatepal/ko/case-rows/#FPX-025-B) FPX-025-B는 자미두수 표의 `FPX-001-A`와 하우스 표의 `FPX-025-A`를 참조합니다. 별칭을 따라 열 개 표의 행을 확인하세요.

[**언제 사주의 시주로 자미두수 후보를 줄일 수 있나요?**](https://prcrecluse.github.io/fatepal/ko/datasets/#mcp_checks) 명궁이 丑, 신궁이 卯일 때 壬子 시주와 대조합니다. 시진의 경계를 모르거나([FPH-646](https://prcrecluse.github.io/fatepal/ko/datasets/#FPH-646)) 두 명반의 경계가 다르면([FPH-074](https://prcrecluse.github.io/fatepal/ko/datasets/#FPH-074)) 후보 두 개를 모두 남깁니다. 경계가 같다고 가정하면([FPH-360](https://prcrecluse.github.io/fatepal/ko/datasets/#FPH-360)) 둘 다 맞지 않습니다. [도구 요청으로 원래 명반 찾기](https://prcrecluse.github.io/fatepal/ko/datasets/#trace=FPX-025-A-2-swap-shared) · [요청 858건 채점](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [데이터셋 10종 모두 내려받기](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

[**출생 시각이 두 번이라면 명반도 달라질까요?**](https://prcrecluse.github.io/fatepal/ko/repeated-time/#repeat=FPX-050-0130-solar_00) 시계를 24번 되돌리는 동안 1,320분이 두 번씩 나타났습니다. 현지 시계 기준으로는 두 시각의 시주가 항상 같았고 진태양시 기준으로는 624분에서 달랐습니다. 시각을 선택해 해당 장을 비교해 보세요. [방법과 자료](https://github.com/PRCrecluse/fatepal/blob/main/experiments/repeated-time/README.md) · [오프라인 자료](https://github.com/PRCrecluse/fatepal/releases/download/repeated-time-v1.0.0/FatePal-Repeated-Time-1.0.0.zip)

**[두 방식으로 각각 123분을 찾았다면 몇 분이 겹칠까요?](https://prcrecluse.github.io/fatepal/ko/datasets/#intervals)** 甲辰 丁卯 戊戌 庚申과 일치하는 시간은 표준시와 진태양시로 각각 123분입니다. 이 가운데 112분이 겹치므로 중복을 빼면 모두 134분입니다. 1900~2099년 · 동경 120도 · UTC+08:00 · 23시 기준 날짜 변경 · 서머타임 미적용.

## 직접 계산하기

시간대 데이터가 포함된 Node.js 20 이상과 npm을 준비하고 [설치 절차](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/README.md#run)에 따라 `main` 브랜치에서 필요한 패키지를 설치하세요. 저장소 최상위 폴더에서 아래 블록을 **Bash**에 한 번에 붙여 넣으세요. `female`은 전통적인 대운 계산 규칙을 선택하기 위해 고정한 예시 값입니다.

```bash
node src/cli.mjs time 2024-03-01T00:12 Asia/Seoul

fatepal_busan() {
  printf '{"date":"2024-03-01","time":"00:12","offset":9,
    "longitude":129.08,"latitude":35.18,"gender":"female",
    "solar":%s,"midnight":true}\n' "$1"
}
node src/cli.mjs compare <(fatepal_busan false) <(fatepal_busan true)
fatepal_busan true | node src/cli.mjs timing -
```

`time` 출력에서 `status`가 `unique`이고 `offset`이 `+09:00`인지 확인하세요. `compare`에서 `changedInputs`가 `["solar"]`이면 `left`는 표준시, `right`는 진태양시 기준입니다. 마지막 명령은 보정 옵션을 켠 입력을 `timing`에 전달합니다. `clockDeltaSeconds`는 자미두수 계산 시각에서 사주 계산 시각을 뺀 값입니다. 부산 예시에서는 **1초**입니다. [입력 형식](https://github.com/PRCrecluse/fatepal/blob/main/docs/api.md#reproduce-a-chart) · [시각 차이 계산 코드](https://github.com/PRCrecluse/fatepal/blob/main/src/timing.mjs)

## 일주가 바뀌면 관계 해설도 달라질까요?

위 함수를 정의한 Bash 창에서 부산 예시의 일지와 시지를 살펴보세요.

```bash
fatepal_busan false | node src/cli.mjs relationship -
fatepal_busan true | node src/cli.mjs relationship -
```

보정 전에는 일지와 시지가 모두 자(子)이고, 보정 후에는 일지가 해(亥)로 바뀝니다. 그런데 두 결과의 `rule.ruleId`는 모두 `day-hour-no-link`입니다. 이 규칙에서 선택한 일지와 시지 사이의 관계가 없어 `selected`가 두 번 다 비어 있습니다. 어떤 글자를 비교했는지는 `basis.pillars.day.branch`와 `basis.pillars.hour.branch`에서 확인할 수 있습니다.

출생 시각을 모를 때는 결과가 다릅니다. 날짜와 성별만 입력하면 `status`가 `unknown-hour`이고 `basis.pillars.hour`는 `null`입니다. 두 경우를 구별하려면 `selected`의 길이보다 `status`를 먼저 확인하세요. [시각을 모르는 경우와 자정을 입력한 경우의 차이(영문)](https://github.com/PRCrecluse/fatepal/blob/main/docs/relationship-reading.md)

## 1초 차이가 언제 중요할까요?

```bash
node src/cli.mjs birth-minute FPW-016 23:00
node src/cli.mjs case FPX-025
```

부산에서는 보정된 두 시각이 모두 같은 날 자시에 속합니다. [공개 예시 FPW-016](https://prcrecluse.github.io/fatepal/birth-time/#FPW-016)에서는 날짜가 바뀌는 기준을 23시로 정했습니다. `birth-minute` 명령으로 2024년 2월 29일 23시(UTC+08:00)의 기록을 조회해 보세요. 사주는 22:59:59, 자미두수는 23:00:00을 사용합니다. 1초 차이로 날짜와 시진이 모두 달라집니다. [분 단위 기록](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/observations.csv)에서 이 사례의 두 번째 행(`row = 1`)을 보면 `daySplit`과 `hourSplit`이 모두 `1`입니다.

[FPX-025](https://github.com/PRCrecluse/fatepal/blob/main/docs/guide.md#fpx-025)에서는 동경 115도, UTC+08:00을 기준으로 01:04가 00:31:26으로 보정되어 시주가 계축(癸丑)에서 임자(壬子)로 바뀝니다. [서울 예시](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/ko.md)에서 같은 날 01:04를 입력하면 00:19:20이 됩니다. 두 예시를 비교할 때는 입력 지점의 경도와 표준시의 기준 경도를 함께 확인하세요.

부산 예시는 [공개 비교 자료 168쌍](https://github.com/PRCrecluse/fatepal/blob/main/data/README.md)과 별도로 만든 가상 입력입니다. 결과는 선택한 계산 규칙에 따라 달라지며 운세 예측의 정확성을 입증하지 않습니다.

## 로컬 MCP에서 1초 차이가 날짜나 시진을 바꿨는지 확인하기

부산 예시에서 보정을 켠 입력을 [`local_chart` 도구(영문 안내)](https://prcrecluse.github.io/fatepal/local-mcp/)의 `input`에 넣어 보세요. `timing.clockDeltaSeconds`는 `1`이지만 `timing.clockSplit`의 `day`와 `hour`는 모두 `false`입니다. 여기서는 보정 후 사주와 자미두수가 같은 날짜와 시진을 쓰는지 비교합니다. 보정 전후의 일주는 위 표에서 확인할 수 있습니다.

[릴리스 페이지](https://github.com/PRCrecluse/fatepal/releases/tag/local-mcp-v1.5.0)에서 `FatePal-Local-MCP-1.5.0.zip`을 내려받아 압축을 푼 뒤 해당 폴더에서 Bash를 여세요. `shasum`과 Node.js 20 이상으로 동봉된 예시를 실행할 수 있습니다.

```bash
shasum -a 256 -c SHA256SUMS
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
```

17번 응답의 `result.checks.children`에서 자미두수 규칙 `lights-together`의 세부 조건을 확인해 보세요. 별도 사례인 [`wealth-prison`(영문)](https://prcrecluse.github.io/fatepal/ziwei-rules/#wealth-prison)에서는 04:59에 무곡(武曲)이, 05:00에 염정(廉貞)이 명궁에 있습니다. 두 별이 함께 있지 않아 판정은 두 번 다 `miss`입니다.

각 장에는 중국어 원문과 별도로 작성한 영어 해설이 있습니다. MCP 클라이언트가 입력과 결과를 저장하거나 외부로 전송하는지 확인하세요.

## 개인정보와 출처

설치 후에는 [명령줄 도구](https://github.com/PRCrecluse/fatepal/blob/main/src/cli.mjs)를 오프라인으로 실행할 수 있습니다. 실제 생년월일과 좌표가 셸 기록에 남지 않도록 주의하고, 입력 정보가 담긴 보고서를 공개 이슈에 올리지 마세요.

비교 기능과 검증 예시는 FatePal contributors가 만들었습니다. 세 계산 엔진과 중국어 해설의 바탕이 된 규칙은 OpenFate에서 가져왔습니다. 소프트웨어에는 [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE), [Chart Pairs](https://github.com/PRCrecluse/fatepal/blob/main/data/attribution.txt)와 [Birth Time Windows 예시 자료](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/NOTICE.md), 규칙 목록과 각색한 해설에는 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)이 적용됩니다. 재배포할 때는 [NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)에 따라 원출처와 라이선스, 변경 사항을 밝혀 주세요.

## 일주가 바뀌었는데 시주는 왜 그대로일까요?

부산의 3월 1일 0시 12분을 진태양시로 바꾸면 2월 29일 23시 35분 55초입니다. [FatePal 사주 입력 검사](https://fatepal.ai/ko/developers/examples)에 아래 네 기둥을 붙여 넣어 보세요.

```text
甲辰 丙寅 癸亥 甲子
```

검사기는 화면에 적힌 일간 계(癸)를 기준으로 자시를 계산해 임자(壬子)를 제시합니다. 이 예제에서는 자정까지 계해일을 유지하지만 시각의 천간은 밤 11시부터 다음 날의 갑(甲)을 기준으로 삼아 갑자(甲子)가 됩니다. [자시에 날짜를 바꾸는 두 방식](https://fatepal.ai/ko/learn/calendar/zi-hour-rollover)을 비교한 뒤 표준시로 돌아가면 일주와 시주가 모두 갑자입니다.

## 시각과 계산 방식에 따라 달라지는 세 가지 결과

- [사주팔자로 날짜와 시간 역산하기, 1900–2099년](https://prcrecluse.github.io/fatepal/ko/pillar-index/#qingming) 동경 120도에서 진태양시로 계산하면 甲辰 丁卯 戊戌 庚申에 해당하는 시간은 2024년 4월 4일에는 3분, 2084년 3월 20일에는 2시간입니다.
- [사주로 시간대 찾기](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/) 동경 120도, UTC+08:00의 표준시로 계산하면 1995년 6월 15일 09:00부터 10:59까지 사주가 乙亥 壬午 丁丑 乙巳로 같습니다. 09:37도 여기에 포함됩니다.
- [자미두수 궁별 확인](https://prcrecluse.github.io/fatepal/ko/palaces/) FPX-018의 B 명반은 관록궁에 주성이 없어도 문창화과가 있습니다. 대궁인 부부궁의 천기와 천량은 따로 표시됩니다.
- [하우스 체계 비교](https://prcrecluse.github.io/fatepal/ko/houses/) 타이베이 예시에서 금성의 황경은 그대로입니다. 홀 사인 방식에서는 3하우스에, 상승점을 기준으로 한 이퀄 하우스 방식에서는 2하우스에 놓입니다.

부산의 0시 12분을 태양시로 보정하면 명궁은 그대로인데 주성이 달라집니다. 서울의 예에서는 새벽 3시와 4시에 태양이 어느 하우스에 놓이는지 비교해 보세요. 모두 가상으로 만든 예시입니다.

[FatePal.ai · Developer examples](https://fatepal.ai/en/developers/examples)

## 다른 지역의 예시

- [日本語 · 札幌](https://prcrecluse.github.io/fatepal/ja/guides/index.md)
- [Tiếng Việt · TP.HCM](https://prcrecluse.github.io/fatepal/vi/guides/index.md)
- [Bahasa Indonesia · Jakarta](https://prcrecluse.github.io/fatepal/id/guides/index.md)
- [Deutsch · Berlin](https://prcrecluse.github.io/fatepal/de/guides/index.md)
- [Português (Brasil) · Cuiabá](https://prcrecluse.github.io/fatepal/pt-br/guides/index.md)
- [Español · Las Palmas](https://prcrecluse.github.io/fatepal/es/guides/index.md)
- [Français · Brest](https://prcrecluse.github.io/fatepal/fr/guides/index.md)
- [Italiano · Napoli](https://prcrecluse.github.io/fatepal/it/guides/index.md)
