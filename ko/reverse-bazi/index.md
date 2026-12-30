# 사주팔자로 날짜와 시각 찾기

같은 사주가 나오는 시각은 몇 개일까요? 알고 있는 기간을 정하면 네 기둥이 모두 일치하는 시각을 1분 단위로 찾고, 각 구간의 처음과 끝에서 사주를 다시 계산합니다.

[역산 도구 열기](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/) · [English](https://prcrecluse.github.io/fatepal/reverse-bazi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/reverse-bazi/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/reverse-bazi/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/reverse-bazi/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/reverse-bazi/index.md)

FatePal Pillar Index · [사주팔자로 날짜와 시간 역산하기, 1900–2099년 · 동경 120도 · UTC+08:00 · 서머타임 미적용](https://prcrecluse.github.io/fatepal/ko/pillar-index/)

## 검색 조건

연주, 월주, 일주, 시주 순서로 네 쌍의 간지를 입력하세요. 경도는 −180도에서 180도 사이로 입력하며 서경에는 마이너스 기호를 붙입니다. 시간대는 서머타임을 반영한 고정 시차(+09:00 등)나 지역 이름(Asia/Seoul 등) 중 하나로 지정하세요.

시작과 끝을 모두 포함합니다. 1901년부터 2098년 사이에서 최대 366일까지 검색할 수 있습니다. 따로 확인할 시각은 검색 범위 안에서 분 단위로 입력하세요.

검색 범위와 따로 확인할 시각은 모두 현지 시계에 표시된 시간으로 입력합니다. 사주는 선택한 시각을 기준으로 계산합니다. 그 시계의 자정이나 밤 11시에 날짜를 바꿀 수 있습니다. 같은 시진 안에서도 절기가 바뀌면 연주나 월주가 달라질 수 있습니다.

일치한 구간은 UTC 순으로 표시합니다. 시차, 같은 시각이 나타나는 순서, 후보 수 가운데 하나라도 달라지면 구간을 나눕니다. 각 구간의 양 끝과 따로 지정한 시각 중 계산 가능한 시각에 대해 chart()로 UTC, 사주 계산 시각, 네 기둥을 다시 확인합니다. 함수에 필요한 성별과 위도에는 고정된 시험 값을 씁니다. 이 두 값은 여기서 네 기둥을 계산할 때 영향을 주지 않습니다.

시계를 뒤로 돌려 같은 시각이 두 번 표시돼도 현지 시각으로는 한 번만 셉니다. 이에 해당하는 협정 세계시(UTC) 시각은 두 개일 수 있습니다. 시계가 건너뛴 시각에는 대응하는 UTC 시각이 없습니다.

## 부산에서 3월 1일 0시 12분이 갑자일에 들어가는 조건은?

부산의 동경 129.08도 지점에서 한국 표준시(KST, UTC+09:00)로 기록했다고 가정합니다. 2024년 2월 29일 22:45부터 3월 1일 02:05까지 甲辰 丙寅 甲子 甲子와 일치하는 시각을 찾습니다. 진태양시를 쓰고 하루가 시작되는 시각만 바꿉니다.

| 하루 시작 | 첫 시각(KST) | 마지막 시각(KST) |
| --- | --- | --- |
| 00:00 | 03-01 00:37 | 03-01 01:36 |
| 23:00 | 02-29 23:37 | 03-01 01:36 |

3월 1일 00:12를 진태양시로 바꾸면 2월 29일 23:35:55입니다. 자정에 날짜를 바꾸면 일주는 계해(癸亥), 밤 11시에 바꾸면 갑자(甲子)입니다. 시주는 둘 다 갑자입니다. 찾는 네 기둥이 모두 일치하는 시간은 60분에서 120분으로 늘어납니다. 표의 날짜는 월-일 순입니다.

### 부산의 두 조건을 직접 계산하기(Bash)

잠금 파일에 지정된 의존 패키지를 설치한 FatePal 프로젝트의 최상위 폴더에서 Node.js 20 이상으로 다음 명령을 실행하세요.

```bash
node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "甲辰 丙寅 甲子 甲子",
  "from": "2024-02-29T22:45",
  "to": "2024-03-01T02:05",
  "timeZone": "Asia/Seoul",
  "longitude": 129.08,
  "solar": true,
  "midnight": true,
  "probe": "2024-03-01T00:12"
}
JSON

node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "甲辰 丙寅 甲子 甲子",
  "from": "2024-02-29T22:45",
  "to": "2024-03-01T02:05",
  "timeZone": "Asia/Seoul",
  "longitude": 129.08,
  "solar": true,
  "midnight": false,
  "probe": "2024-03-01T00:12"
}
JSON
```

## 예시 결과

1995년 6월 15일, 동경 120도, UTC+08:00을 기준으로 합니다. 현지 시각 09:37은 진태양시로 09:36:44입니다. 날짜가 바뀌는 시각을 밤 11시로 정하고 乙亥 壬午 丁丑 乙巳와 일치하는 시각을 찾습니다.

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

### 구간의 처음과 끝에서 사주 다시 계산하기

| 현지 시각 | UTC | 사주 계산 시각 | 사주팔자 |
| --- | --- | --- | --- |
| 1995-06-15 09:00 | 1995-06-15 01:00:00Z | 1995-06-15 09:00:00 | 乙亥 壬午 丁丑 乙巳 |
| 1995-06-15 10:59 | 1995-06-15 02:59:00Z | 1995-06-15 10:59:00 | 乙亥 壬午 丁丑 乙巳 |

## 조건에 따라 무엇이 달라질까요?

### 16초 차이로 첫 시각이 1분 늦어지는 경우

| 사주 계산에 쓸 시각 | 일치하는 현지 시각 | 09:37의 계산 시각 |
| --- | --- | --- |
| 현지 시각 | 09:00–10:59 | 09:37:00 |
| 진태양시 | 09:01–11:00 | 09:36:44 |

각 분의 0초에만 대조합니다. 1995년 한 해를 현지 시각으로 검색하면 정각 중에서는 09:00과 10:00만 일치합니다. 분 단위로는 총 120개가 일치합니다. 사주만으로는 예시에서 선택한 09:37을 다른 시각보다 우선할 근거가 없습니다.

### 왜 01:30이 두 번 나올까요?

2024년 11월 3일 뉴욕에서는 01:30이 두 번 있었습니다. 현지 시각으로 계산하면 둘 다 甲辰 甲戌 辛未 己丑입니다. 서경 74.006도에서 진태양시를 적용하면 첫 번째 시각의 시주만 바뀝니다.

| UTC와의 시차 | UTC | 진태양시 | 시주 |
| --- | --- | --- | --- |
| UTC−04:00 | 05:30 | 00:50:27 | 戊子 |
| UTC−05:00 | 06:30 | 01:50:27 | 己丑 |

00:30부터 03:15까지 검색하면 현지 시각 기준으로 120개가 일치합니다. 이에 해당하는 UTC 시각은 180개입니다. 진태양시 기준으로는 각각 100개와 120개입니다. 같은 해 3월 10일에는 02:30을 건너뛰었습니다. 시차를 고정하면 이런 시계 변경을 감지할 수 없습니다.

## 시간대 자료와 정밀도

브라우저에 내장된 과거의 시간대 자료를 씁니다. 이 페이지에서는 버전을 알 수 없으며 기기에 따라 결과가 달라질 수 있습니다. 재계산할 때 같은 버전을 요구하려면 명령줄에서 requiredTzdb를 사용하세요. 해당 시각 전후 각 36시간을 30분 간격으로 살펴보므로 아주 짧은 기간에만 적용된 시차를 놓칠 수 있습니다.

계산할 수 있는 시차는 UTC−12부터 UTC+14까지이며 분 단위여야 합니다. 초 단위가 포함된 시차는 그대로 표시하고 사주 계산에서 제외합니다. 경도와 시간대는 입력한 값을 쓰며 실제 위치와 맞는지 따로 확인하지 않습니다. 각 분의 0초에 일치해도 그 뒤의 모든 초에 일치한다는 보장은 없습니다.

## 내 기기에서 사용하기와 개인정보 보호

내용을 입력하기 전에 원본 HTML 파일을 저장하면 오프라인에서 쓸 수 있습니다. 계산은 브라우저의 백그라운드에서 이루어집니다. 화면을 함께 쓴다면 사용 후 입력 내용을 지우세요. 언어를 바꾸거나 Markdown, 소스 코드 링크로 이동해도 입력 내용은 전달되지 않습니다.

모든 예시는 가상 자료입니다. 달력 계산 결과만으로 출생 시각을 분 단위로 특정하거나 개인을 식별할 수 없습니다. 달력과 문화에 대한 학습용으로 활용하세요.

## 한 해 전체의 예시 다시 계산하기

잠금 파일에 지정된 의존 패키지를 설치한 FatePal 프로젝트의 최상위 폴더에서 Node.js 20 이상으로 다음 명령을 실행하세요.

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
node experiments/pillar-reverse/verify.mjs
```

## 출처와 오픈 소스 저작자 표시

FatePal 기여자들은 OpenFate의 한 시간 간격 검색 예시를 분 단위로 확장했습니다. 각 구간의 처음과 끝에서는 사주를 다시 계산합니다. 코드에는 MIT 라이선스가, 예시와 설명, 가공한 명식 항목에는 CC BY 4.0이 적용됩니다.

FatePal Chart Lab 1.5.0 · OpenFate Engineering / OpenFate · BaZi Engine 2.2.0 · True Solar Time 4.0.2 · 6tail / lunar-javascript 1.7.7

- [소스 코드 · reversePillars](https://github.com/PRCrecluse/fatepal/tree/main/experiments/pillar-reverse)
- [예시 계산 기록](https://github.com/PRCrecluse/fatepal/blob/main/experiments/pillar-reverse/observations.json)
- [부산의 표준시와 진태양시 비교(한국어)](https://github.com/PRCrecluse/fatepal/blob/main/README.ko.md)
- [OpenFate MCP 0.8.0](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L138-L184)
- [FatePal · NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [출생 시간대 비교하기(영어)](https://prcrecluse.github.io/fatepal/birth-time/)
