# 내 컴퓨터에서 쓰는 사주·자미두수 MCP · FatePal

사주팔자, 자미두수, 서양 점성술 도구 18개를 Node.js로 실행해 보세요. 예시를 재현하고 풀이에 쓰인 값을 결과에서 직접 확인할 수 있습니다.

[도구 안내](https://prcrecluse.github.io/fatepal/ko/local-tools/) · [오프라인 버전 받기](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [JSON](https://prcrecluse.github.io/fatepal/local-tools/catalog.json) · [입력 형식](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

## 태어난 시각을 1분씩 바꾸면 어떻게 될까요?

2024년 4월 4일, 동경 120°, UTC+08:00에서 진태양시를 적용한 예시입니다. 10개 시각에 걸쳐 일을 돌아보는 문장은 세 가지로 달라집니다. 마지막 질문은 그대로인데 근거는 매분 달라집니다.

지난 인수인계에서 어떤 과정이 눈에 띄었나요?

- A · 15:00–15:02 · 한정된 자원 배분하기 / 신뢰할 수 있는 지침으로 결정 확인하기
- B · 15:03–15:05 · 동료가 활용할 수 있는 초안 만들기 / 신뢰할 수 있는 지침으로 결정 확인하기
- C · 15:06–15:09 · 동료가 활용할 수 있는 초안 만들기 / 동료와 업무를 절반씩 나누기

[이 예시 보기](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_birth_time_report)

## 개인정보와 한계

예시는 모두 가상 자료입니다. 서버는 오프라인으로 작동하지만 클라이언트가 내용을 저장하거나 전송할 수 있습니다. 신뢰할 수 있는 클라이언트에서 당사자의 동의를 받고 이름은 빼 주세요. 문화적 이해를 위한 자료로, 출생 시각이나 미래의 사건을 알아낼 수는 없습니다.

## 부산에서는 왜 3월 1일 00:12가 전날로 바뀌나요?

부산 · 2024-03-01 · Asia/Seoul

진태양시로 환산하면 2월 29일 23:35:55입니다. 자정에 날짜를 바꾸는 조건에서 일주는 甲子에서 癸亥로 바뀌지만 시주는 甲子로 같습니다.

| 기록과 설정 | 사주 계산 시각 | 사주 | 명궁 |
| --- | --- | --- | --- |
| 한국 표준시 | 00:12:00 | 甲辰 丙寅 甲子 甲子 | 寅 |
| 진태양시 | 2024-02-29 23:35:55 | 甲辰 丙寅 癸亥 甲子 | 寅 |

이 도시 예시 실행

```sh
node check.mjs --city busan
```

[계산 과정 보기](https://prcrecluse.github.io/fatepal/ko/guides/) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/cities/busan.jsonl) · [요청 내용 · JSON](https://prcrecluse.github.io/fatepal/local-tools/cities.json) · [코드와 예시 자료](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/guides/cities.mjs)

## 시작하기

압축을 푼 폴더에서 터미널을 열고 Node.js 20 이상으로 예시 하나 또는 전체를 실행하세요. 추가 패키지나 API 키는 필요하지 않습니다.

예시 하나 실행

```sh
node check.mjs local_birth_time_report
```

18개 예시 모두 검증

```sh
node check.mjs
```

경로는 result.structuredContent에서 시작합니다. 개수는 배열의 길이입니다. 명령어를 실행하면 구조화된 결과 전체를 볼 수 있습니다. 원본 필드는 요청이나 엔진의 언어를 따릅니다. 71개 검증 항목은 이 예시에만 적용됩니다.

## 도구 선택

첫 번째 옵션으로 입력을 허용하면 기본 도구 7개가 열립니다. 필요한 그룹만 추가하세요. stdio 클라이언트에는 Node와 fatepal.mjs의 절대 경로를 넣고 각 옵션을 별도 인수로 전달합니다. 이 페이지는 명령어만 만듭니다.

```sh
node fatepal.mjs --allow-local-inputs
```

- 기본 도구 (7) · `--allow-local-inputs`
- 개인 보고서 비교 (+1) · `--allow-personal-reports`
- 명반 분석 (+3) · `--allow-chart-studies`
- 운의 주기와 시각 (+6) · `--allow-timing`
- 출생 시각 미상 (+1) · `--allow-birth-time-report`

## 기본 도구

### 01 · 뉴욕의 01:30은 언제인가요?

2021년 11월 7일에는 01:30이 두 번 있었습니다. UTC로 05:30과 06:30입니다. 시차가 확인될 때까지 두 후보를 모두 남겨 둡니다.

[`local_resolve_time`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_resolve_time)

예시 하나 실행

```sh
node check.mjs local_resolve_time
```

예상 결과 · `result.structuredContent`

- `/status` → `"fold"`
- `/candidates/0/utc` → `"2021-11-07T05:30:00Z"`
- `/candidates/1/utc` → `"2021-11-07T06:30:00Z"`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "local_resolve_time",
    "arguments": {
      "local": "2021-11-07T01:30",
      "timeZone": "America/New_York"
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs
```

[원본 예시 행 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L5) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_resolve_time.jsonl)

### 02 · 출생 정보 없이 자미두수 목차를 볼 수 있나요?

네. 목차에는 13개 장과 규칙 ID 83개가 있습니다. 첫 장의 ID는 life입니다. 목차만 볼 때는 출생 정보가 필요 없습니다.

[`local_catalog`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_catalog)

예시 하나 실행

```sh
node check.mjs local_catalog
```

예상 결과 · `result.structuredContent`

- `/system` → `"ziwei"`
- 개수 `/chapters` → `13`
- 개수 `/rules` → `83`
- `/chapters/0/id` → `"life"`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_catalog",
    "arguments": {
      "system": "ziwei"
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs
```

[원본 예시 행 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L4) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_catalog.jsonl)

### 03 · 첫 번째 01:30을 선택하면 어떤 결과가 나오나요?

UTC−04:00을 지정하면 앞선 시각이 선택됩니다. 사주는 辛丑 戊戌 己未 乙丑이고 명궁은 술(戌), 상승궁은 처녀자리입니다.

[`local_chart`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_chart)

예시 하나 실행

```sh
node check.mjs local_chart
```

예상 결과 · `result.structuredContent`

- `/zoneChecks/input/occurrence` → `1`
- `/summary/pillars` → `"辛丑 戊戌 己未 乙丑"`
- `/summary/lifeBranch` → `"戌"`
- `/summary/ascendantSign` → `"Virgo"`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_chart",
    "arguments": {
      "input": {
        "date": "2021-11-07",
        "time": "01:30",
        "gender": "female",
        "longitude": -74.006,
        "latitude": 40.7128,
        "offset": -4,
        "solar": false,
        "midnight": true,
        "timeZone": "America/New_York"
      },
      "includeClocks": true,
      "includeCycle": true
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs
```

[원본 예시 행 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L7) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chart.jsonl)

### 04 · 첫 장에 두 별이 나오는 이유는 무엇인가요?

축(丑)에 있는 명궁에 태양(太陽)과 태음(太陰)이 함께 있습니다. 인용한 지지와 별의 목록에서 풀이에 쓰인 규칙을 확인할 수 있습니다.

[`local_chapter`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_chapter)

예시 하나 실행

```sh
node check.mjs local_chapter
```

예상 결과 · `result.structuredContent`

- `/chapter` → `1`
- `/fields/~1palaces~111~1branch` → `"丑"`
- `/fields/~1palaces~111~1stars` → `["太陽","太陰"]`
- `/rule` → `"zw.life.seat.太陽+太陰.change"`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "local_chapter",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "ziwei",
      "chapter": 1,
      "language": "both"
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs
```

[원본 예시 행 8](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L8) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chapter.jsonl)

### 05 · 그랜드 트라인이 성립하나요?

조건을 충족한 조합은 0개입니다. 가장 가까운 조합도 세 가지 검사를 통과하지 못했습니다. 실패한 조건을 하나씩 확인하세요.

[`local_rule`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_rule)

예시 하나 실행

```sh
node check.mjs local_rule
```

예상 결과 · `result.structuredContent`

- `/result/id` → `"grand-trine"`
- `/result/status` → `"miss"`
- 개수 `/result/instances` → `0`
- 개수 `/evidence/failedChecks` → `3`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 8,
  "method": "tools/call",
  "params": {
    "name": "local_rule",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "western",
      "rule": "grand-trine"
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs
```

[원본 예시 행 9](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L9) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_rule.jsonl)

### 06 · 관계에 관한 질문은 어느 지지를 인용하나요?

일지 축(丑)과 시지 미(未)가 충을 이룹니다. 경로는 한 사람의 명식 안에 있는 관계를 가리킵니다. 두 사람의 궁합을 판단할 수는 없습니다.

[`local_relationship`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_relationship)

예시 하나 실행

```sh
node check.mjs local_relationship
```

예상 결과 · `result.structuredContent`

- `/rule/ruleId` → `"day-hour-clash"`
- `/selected/0/id` → `"CLASH:day:丑|hour:未"`
- `/selected/0/pointer` → `"/interactions/0/id"`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 11,
  "method": "tools/call",
  "params": {
    "name": "local_relationship",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "13:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      }
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs
```

[원본 예시 행 12](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L12) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_relationship.jsonl)

### 07 · 풀이가 같아도 근거가 다를 수 있나요?

09:37을 13:37로 바꾸면 사주 연애 장의 영문은 그대로지만 인용 경로와 필드 값은 모두 바뀝니다.

[`local_compare_chapter`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_compare_chapter)

예시 하나 실행

```sh
node check.mjs local_compare_chapter
```

예상 결과 · `result.structuredContent`

- `/id` → `"love"`
- `/readings/en/kind` → `"evidence-only"`
- `/readings/en/changed/reading` → `false`
- `/readings/en/changed/evidence` → `true`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 13,
  "method": "tools/call",
  "params": {
    "name": "local_compare_chapter",
    "arguments": {
      "left": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "right": {
        "date": "1995-06-15",
        "time": "13:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "bazi",
      "chapter": 4,
      "language": "en"
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs
```

[원본 예시 행 14](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L14) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_chapter.jsonl)

## 개인 보고서 비교

### 08 · 날짜를 자정 대신 23시에 바꾸면 어떤 차이가 있나요?

같은 23:36을 두 기준으로 비교하면 업무 보고서에서 5개 항목이 같고 5개 항목이 달라집니다. 일간은 임(壬)에서 계(癸)로 바뀝니다.

[`local_personal_report`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_personal_report)

예시 하나 실행

```sh
node check.mjs local_personal_report
```

예상 결과 · `result.structuredContent`

- `/comparison/changedInputs` → `["midnight"]`
- 개수 `/comparison/stable` → `5`
- 개수 `/comparison/changed` → `5`
- `/comparison/changed/0` → `"日干 · 壬 → 癸"`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_personal_report",
    "arguments": {
      "topic": "work",
      "language": "zh-CN",
      "left": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": true
      },
      "right": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": false
      }
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs --allow-personal-reports
```

[원본 예시 행 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-personal-report.jsonl#L4) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_personal_report.jsonl)

## 명반 분석

### 09 · 네 기둥이 모두 일치하는 시간은 몇 분인가요?

08:30부터 11:30까지 양 끝을 포함한 181분 중 120분입니다. 0부터 센 30~149번째 값은 09:00부터 10:59까지입니다.

[`local_reverse_pillars`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_reverse_pillars)

예시 하나 실행

```sh
node check.mjs local_reverse_pillars
```

예상 결과 · `result.structuredContent`

- `/coverage/checked` → `181`
- `/coverage/matchingMinutes` → `120`
- `/matches/0/fromMinute` → `30`
- `/matches/0/toMinute` → `149`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_reverse_pillars",
    "arguments": {
      "input": {
        "pillars": "乙亥 壬午 丁丑 乙巳",
        "from": "1995-06-15T08:30",
        "to": "1995-06-15T11:30",
        "longitude": 120,
        "solar": false,
        "midnight": false,
        "offset": 8,
        "probe": "1995-06-15T09:37"
      },
      "language": "en"
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[원본 예시 행 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L4) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_reverse_pillars.jsonl)

### 10 · 명궁과 신궁이 같은 곳에 있나요?

둘 다 인덱스가 4입니다. 배열은 0부터 시작하므로 다섯 번째 항목에서 지지 오(午)와 주성 칠살(七殺)을 볼 수 있습니다.

[`local_ziwei_palaces`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_ziwei_palaces)

예시 하나 실행

```sh
node check.mjs local_ziwei_palaces
```

예상 결과 · `result.structuredContent`

- `/lifePalaceIndex` → `4`
- `/bodyPalaceIndex` → `4`
- `/palaces/4/branch` → `"午"`
- `/palaces/4/majorStars/0/name` → `"七殺"`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_ziwei_palaces",
    "arguments": {
      "input": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": true
      },
      "language": "en"
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[원본 예시 행 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L7) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_palaces.jsonl)

### 11 · 하우스 체계를 바꾸면 금성이 움직이나요?

금성의 황경은 그대로입니다. 첫 하우스의 시작점이 달라 홀 사인 방식은 3하우스, 이퀄 방식은 2하우스에 배치합니다.

[`local_compare_houses`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_compare_houses)

예시 하나 실행

```sh
node check.mjs local_compare_houses
```

예상 결과 · `result.structuredContent`

- `/trace/body` → `"Venus"`
- `/trace/wholeSign/house` → `3`
- `/trace/equal/house` → `2`
- `/trace/changed` → `true`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "local_compare_houses",
    "arguments": {
      "input": {
        "datetime": "2024-04-09T02:00:00+08:00",
        "latitude": 25.033,
        "longitude": 121.5654
      },
      "language": "en",
      "body": "Venus"
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[원본 예시 행 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L10) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_houses.jsonl)

## 운의 주기와 시각

### 12 · 2002년은 왜 세 구간으로 나뉘나요?

세운이 辛巳에서 壬午로 바뀐 뒤 첫 대운 癸未가 시작됩니다. 두 경계를 나누면 대운이 시작되기 전후를 구분할 수 있습니다.

[`local_luck_cycle`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_luck_cycle)

예시 하나 실행

```sh
node check.mjs local_luck_cycle
```

예상 결과 · `result.structuredContent`

- `/study/bazi/status` → `"CALCULATED"`
- `/study/bazi/first/ganZhi` → `"癸未"`
- `/study/bazi/first/version` → `"DAYUN_SECOND_V2"`
- 개수 `/study/bazi/segments` → `3`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_luck_cycle",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "query": {
        "year": 2002,
        "termOffset": 8
      }
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[원본 예시 행 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L4) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_luck_cycle.jsonl)

### 13 · 2025년 8월 8일의 유월은 어떻게 확인하나요?

세는나이 31세에서 유월 인덱스는 9, 간지는 癸未입니다. 유월의 간지와 같은 번호의 본명반 궁을 따로 읽으세요.

[`local_ziwei_timing`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_ziwei_timing)

예시 하나 실행

```sh
node check.mjs local_ziwei_timing
```

예상 결과 · `result.structuredContent`

- `/study/ziwei/nominalAge` → `31`
- `/study/ziwei/layers/monthly/index` → `9`
- `/study/ziwei/layers/monthly/stem` → `"癸"`
- `/study/ziwei/layers/monthly/branch` → `"未"`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "local_ziwei_timing",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "date": "2025-08-08",
      "language": "zh-TW"
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[원본 예시 행 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L5) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_timing.jsonl)

### 14 · 운행 중인 태양이 출생 차트의 목성에 다가가나요?

네. 이미 합의 허용 범위 안에 있습니다. 단계 값이 applying이므로 두 천체의 각거리는 계속 좁아지고 있습니다.

[`local_transit_aspects`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_transit_aspects)

예시 하나 실행

```sh
node check.mjs local_transit_aspects
```

예상 결과 · `result.structuredContent`

- `/study/western/rows/0/id` → `"Sun:conjunction:Jupiter"`
- `/study/western/rows/0/inOrb` → `true`
- `/study/western/rows/0/phase` → `"applying"`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "local_transit_aspects",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "target": {
        "date": "2002-12-01",
        "time": "13:00:00",
        "offset": 8,
        "transit": "Sun",
        "natal": "Jupiter",
        "aspect": "conjunction",
        "orb": 6
      },
      "language": "en"
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[원본 예시 행 6](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L6) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_transit_aspects.jsonl)

### 15 · 출생 시각을 네 시간 바꿔도 같은 결과는 무엇인가요?

09:37과 13:37은 사주와 자미두수의 유월 인덱스가 다릅니다. 첫 대운과 선택한 각은 같습니다. 항목별 비교 결과를 확인하세요.

[`local_timing_report`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_timing_report)

예시 하나 실행

```sh
node check.mjs local_timing_report
```

예상 결과 · `result.structuredContent`

- `/study/equal/pillars` → `false`
- `/study/equal/firstCycle` → `true`
- `/study/equal/monthlyIndex` → `false`
- `/study/equal/aspect` → `true`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_timing_report",
    "arguments": {
      "left": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "right": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "13:37"
      },
      "target": {
        "date": "2002-12-01",
        "time": "13:00:00",
        "offset": 8,
        "transit": "Sun",
        "natal": "Jupiter",
        "aspect": "conjunction",
        "orb": 6
      },
      "language": "zh-CN"
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[원본 예시 행 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L7) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_timing_report.jsonl)

### 16 · 대운과 세운을 모두 넣어야 생기는 관계가 있나요?

여섯 위치에서 찾은 관계 9개 중 인덱스 5인 한 건이 두 지지를 모두 사용합니다. 지지가 같아도 위치별로 계산합니다.

[`local_branch_interactions`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_branch_interactions)

예시 하나 실행

```sh
node check.mjs local_branch_interactions
```

예상 결과 · `result.structuredContent`

- 개수 `/study/branchStudy/supplied` → `6`
- 개수 `/study/branchStudy/interactions` → `9`
- 개수 `/study/branchStudy/indices/joint` → `1`
- `/study/branchStudy/indices/joint/0` → `5`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "local_branch_interactions",
    "arguments": {
      "branches": {
        "yearBranch": "亥",
        "monthBranch": "午",
        "dayBranch": "丑",
        "hourBranch": "未",
        "dayunBranch": "未",
        "annualBranch": "午"
      },
      "language": "zh-CN"
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[원본 예시 행 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L10) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_branch_interactions.jsonl)

### 17 · 같은 분에 태어나도 대운 시작 시각이 달라지나요?

09:37의 60초 동안 네 기둥은 모두 같지만 대운 시작 시각은 60가지입니다. 분만으로는 하나를 고를 수 없습니다.

[`local_bazi_seconds`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_bazi_seconds)

예시 하나 실행

```sh
node check.mjs local_bazi_seconds
```

예상 결과 · `result.structuredContent`

- `/study/precision/counts/seconds` → `60`
- `/study/precision/counts/calculated` → `60`
- `/study/precision/counts/distinctPillars` → `1`
- `/study/precision/counts/distinctOnsets` → `60`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "method": "tools/call",
  "params": {
    "name": "local_bazi_seconds",
    "arguments": {
      "birth": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "language": "zh-CN",
      "includeClocks": true
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[원본 예시 행 15](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L15) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_bazi_seconds.jsonl)

## 출생 시각 미상

### 18 · 15:00부터 15:09까지 어떤 질문이 그대로인가요?

회고 문장은 15:03과 15:06에 바뀝니다. 마지막 질문의 문구는 하나지만 근거는 열 가지입니다. 지속 시간과 반복 횟수로 출생 시각을 추정할 수 없습니다.

[`local_birth_time_report`](https://prcrecluse.github.io/fatepal/ko/local-tools/#local_birth_time_report)

예시 하나 실행

```sh
node check.mjs local_birth_time_report
```

예상 결과 · `result.structuredContent`

- `/coverage/calculated` → `10`
- `/prompts/1/id` → `"finding"`
- `/prompts/1/distinct` → `3`
- `/prompts/4/id` → `"check2"`
- `/prompts/4/distinct` → `1`
- `/prompts/4/bases` → `10`

요청 내용

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_birth_time_report",
    "arguments": {
      "input": {
        "date": "2024-04-04",
        "offset": 8,
        "latitude": 30.25,
        "longitude": 120,
        "gender": "female",
        "solar": true,
        "midnight": false,
        "from": "15:00",
        "to": "15:09"
      },
      "topic": "work",
      "language": "zh-CN",
      "line": "finding"
    }
  }
}
```

최소 실행 명령어

```sh
node fatepal.mjs --allow-local-inputs --allow-birth-time-report
```

[원본 예시 행 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-birth-time-report.jsonl#L4) · [재생 파일 · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_birth_time_report.jsonl)

## 인용 방법

도구 이름과 해당 버전의 입력 행, 사용한 결과 필드를 인용하세요. 비교 시 시간대와 날짜 변경 기준도 기록합니다. 배포판 버전은 1.0.0이고 서버가 표시하는 공통 프로그램 버전은 1.5.0입니다.

[출처와 라이선스](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/NOTICE.md) · [검증 방법](https://github.com/PRCrecluse/fatepal/tree/local-guide-v1.0.0/web/local-tools) · [도구 안내 · JSON](https://prcrecluse.github.io/fatepal/local-tools/answers.json) · [재생 파일 · 18](https://prcrecluse.github.io/fatepal/local-tools/requests.jsonl) · [개발자 안내](https://fatepal.ai/ko/developers) · [데이터 세트](https://prcrecluse.github.io/fatepal/ko/datasets/) · [MCP 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) · [stdio](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) · [tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

## 언어

[English](https://prcrecluse.github.io/fatepal/local-tools/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/local-tools/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/local-tools/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/local-tools/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/local-tools/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/local-tools/index.md) · [Português do Brasil](https://prcrecluse.github.io/fatepal/pt-br/local-tools/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/local-tools/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/local-tools/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/local-tools/index.md)
