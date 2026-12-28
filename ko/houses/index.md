# 홀사인과 이퀄 하우스 비교

UTC 날짜와 시각, 위도와 경도를 입력하면 같은 차트에서 홀사인과 이퀄 하우스를 비교할 수 있습니다. 10개 천체의 하우스와 12개 경계를 확인하세요. 장소를 모르면 지구 중심 황경만 계산할 수 있습니다. 모든 계산은 브라우저에서 이루어집니다.

[홀사인과 이퀄 하우스 비교 계산기 · FatePal](https://prcrecluse.github.io/fatepal/ko/houses/) · [English](https://prcrecluse.github.io/fatepal/houses/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/houses/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/houses/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/houses/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/houses/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/houses/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/houses/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/houses/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/houses/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/houses/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/houses/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/houses/index.md)

현지 시각을 UTC로 바꾸고 날짜도 확인하세요. 시계를 뒤로 돌려 같은 시각이 두 번 나타나는 날에는 어느 쪽인지 먼저 확인하세요. 이 페이지에서만 계산합니다. 입력값을 저장하거나 URL에 넣지 않습니다.

## 타이베이 · 금성은 왜 한 하우스 앞으로 옮겨 갈까요?

타이베이 현지 시각으로 2024년 4월 9일 오전 2시(UTC+08:00)는 UTC로 전날인 4월 8일 18:00:00입니다. 북위 25.033°, 동경 121.5654°에서 상승점의 황경은 307.73473863°입니다. 물병자리 안에서 7.73473863°인 지점입니다. 홀사인은 물병자리의 첫 지점인 300°에서, 이퀄 하우스는 상승점에서 1하우스를 시작합니다.

금성의 황경은 4.42743609°로 같습니다. 홀사인의 3하우스는 0°에서 시작합니다. 이퀄의 2하우스는 337.73473863°부터 0°를 지나 7.73473863° 직전까지 이어집니다. 금성은 이 구간에 들어갑니다. 명왕성은 1하우스에서 12하우스로 옮겨 가고 나머지 8개 천체의 하우스는 그대로입니다.

| 천체 | 황경 | 별자리 | 홀사인 | 이퀄 |
| --- | --- | --- | --- | --- |
| 태양 | 19.386169234202555° | 양자리 | 3 | 3 |
| 달 | 19.183407417781382° | 양자리 | 3 | 3 |
| 수성 | 24.804845298367695° | 양자리 | 3 | 3 |
| 금성 | 4.427436087322974° | 양자리 | 3 | 2 |
| 화성 | 343.0402106413709° | 물고기자리 | 2 | 2 |
| 목성 | 49.04157185247101° | 황소자리 | 4 | 4 |
| 토성 | 344.45219616504414° | 물고기자리 | 2 | 2 |
| 천왕성 | 51.170277139901884° | 황소자리 | 4 | 4 |
| 해왕성 | 358.1927736424227° | 물고기자리 | 2 | 2 |
| 명왕성 | 301.9671437120037° | 물병자리 | 1 | 12 |

상승점 307.7347386321086° · 중천(MC) 231.47417551575214°

### 12개 하우스의 시작점

양자리 0°에서 잰 황경입니다. 각 구간은 시작점을 포함하고 끝점은 제외합니다.

| 하우스 | 홀사인 | 이퀄 |
| --- | --- | --- |
| 1 | 300° | 307.7347386321086° |
| 2 | 330° | 337.7347386321086° |
| 3 | 0° | 7.734738632108588° |
| 4 | 30° | 37.73473863210859° |
| 5 | 60° | 67.73473863210859° |
| 6 | 90° | 97.73473863210859° |
| 7 | 120° | 127.73473863210859° |
| 8 | 150° | 157.7347386321086° |
| 9 | 180° | 187.7347386321086° |
| 10 | 210° | 217.7347386321086° |
| 11 | 240° | 247.7347386321086° |
| 12 | 270° | 277.7347386321086° |

### 금성 · 참조 필드

trace의 경로는 JSON 전체를 기준으로 하고, chart 안에서 애스펙트가 참조하는 경로는 chart를 기준으로 합니다.

```
{
  "body": "Venus",
  "longitude": 4.427436087322974,
  "longitudeRef": "/chart/positions/3/longitude",
  "ascendant": 307.7347386321086,
  "ascendantRef": "/chart/angles/ascendant",
  "wholeSign": {
    "house": 3,
    "houseRef": "/comparison/positions/3/wholeSignHouse",
    "firstCusp": 300,
    "firstCuspRef": "/comparison/wholeSignCusps/0/longitude",
    "intervalHouse": 3,
    "formulaHouse": 3,
    "arcDegrees": 64.42743608732297,
    "nearestCuspDegrees": 4.427436087322974,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 0,
      "endExclusive": 30,
      "startRef": "/comparison/wholeSignCusps/2/longitude",
      "endRef": "/comparison/wholeSignCusps/3/longitude"
    }
  },
  "equal": {
    "house": 2,
    "houseRef": "/comparison/positions/3/equalHouse",
    "firstCusp": 307.7347386321086,
    "firstCuspRef": "/comparison/equalCusps/0/longitude",
    "intervalHouse": 2,
    "formulaHouse": 2,
    "arcDegrees": 56.692697455214386,
    "nearestCuspDegrees": 3.307302544785614,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 337.7347386321086,
      "endExclusive": 7.734738632108588,
      "startRef": "/comparison/equalCusps/1/longitude",
      "endRef": "/comparison/equalCusps/2/longitude"
    }
  },
  "changed": true
}
```

## 서울에서 새벽 3시와 4시의 태양은 왜 다른 하우스에 있을까요?

서울의 북위 37.5665°, 동경 126.978°에서 2024년 4월 9일 오전 3시와 4시를 비교합니다. 한국 표준시(UTC+09:00)에서 9시간을 빼면 각각 전날인 4월 8일 18:00 UTC와 19:00 UTC입니다.

한 시간 동안 태양의 황경은 19.386169°에서 19.427125°로 변합니다. 두 시각 모두 상승점은 물병자리에 있어 홀사인의 태양은 3하우스에 머뭅니다. 이퀄 방식의 3하우스 시작점은 양자리 7.165312°에서 27.679109°로 옮겨 갑니다. 그래서 오전 3시에 3하우스에 있던 태양이 오전 4시에는 2하우스에 들어갑니다.

### 서울 03:00

2024-04-09T03:00:00+09:00 = 2024-04-08T18:00:00Z

- 상승점 · 307.1653120326009°

- 태양 · 황경 · 19.386169234202555°

- 홀사인 → 이퀄 · 3 → 3

- 변경 · 2 / 10

```
printf '%s\n' '{"datetime":"2024-04-08T18:00:00Z","latitude":37.5665,"longitude":126.978}' | node experiments/house-comparison/run.mjs --trace Sun
```

### 서울 04:00

2024-04-09T04:00:00+09:00 = 2024-04-08T19:00:00Z

- 상승점 · 327.6791092411325°

- 태양 · 황경 · 19.42712545040058°

- 홀사인 → 이퀄 · 3 → 2

- 변경 · 9 / 10

```
printf '%s\n' '{"datetime":"2024-04-08T19:00:00Z","latitude":37.5665,"longitude":126.978}' | node experiments/house-comparison/run.mjs --trace Sun
```

## 하우스 계산 방법

천체와 상승점이 각각의 별자리 시작점에서 몇 도 떨어져 있는지 비교하세요. 천체의 도수가 더 작으면 이퀄 방식에서 한 칸 앞의 하우스에 들어갑니다. 1하우스 앞은 12하우스입니다. 경계 근처라면 소수점 자릿수를 줄이기 전의 값을 확인하세요.

A는 상승점의 황경, L은 천체의 황경, h는 1부터 12까지의 하우스 번호입니다. 각도 단위는 도입니다. 지평선과 황도가 동쪽에서 만나는 점이 상승점입니다. 중천(MC)은 별도로 계산하므로 10하우스의 시작점과 다를 수 있습니다.

```
wrap(x) = ((x % 360) + 360) % 360
홀사인 · B = 30 × floor(A / 30)
이퀄 · B = A
cusp(h) = wrap(B + 30 × (h − 1))
house(L) = 1 + floor(wrap(L − cusp(1)) / 30)
```

## UTC 날짜와 시각만 안다면

위치 입력을 끄세요. 10개 천체의 지구 중심 황경, 운행 방향과 애스펙트는 계속 확인할 수 있습니다. 상승점, 중천과 하우스는 결정할 수 없습니다. 위도와 경도를 모두 0으로 입력하면 적도와 본초 자오선이 만나는 지점을 지정하게 됩니다.

그레고리력 기준으로 1900년부터 2099년까지의 UTC 날짜를 입력할 수 있습니다. 위도와 경도는 십진수로 입력하고 북위와 동경을 양수로 표시하세요. 위도는 −90°와 +90°를 제외하고, 경도는 −180°와 +180°를 포함합니다. 동쪽 교점을 정할 수 없으면 위치를 사용하는 계산이 중단됩니다.

### 날짜 변경선

북위 5°에서 2024년 1월 1일 00:25(UTC+14:00)와 2023년 12월 31일 00:25(UTC−10:00)는 모두 2023년 12월 31일 10:25 UTC입니다. 이 시각에 경도를 +180°와 −180°로 각각 입력해 보세요. 같은 자오선에 해당하므로 천체별 하우스가 일치합니다. 하우스 방식을 바꾸면 천체 4개의 하우스가 달라집니다.

## 소수점 아래 네 자리만 보면 놓치는 차이

타이베이 예시와 UTC 시각은 같게 두고 위도를 0°로 설정합니다. 동경 166.5794380492573°와 166.5794400492573°에서 리더가 표시하는 상승점은 모두 4.4274°입니다. 하지만 이퀄 방식에서 금성은 첫 번째 지점에서는 1하우스, 두 번째 지점에서는 12하우스에 들어갑니다. 수치 경계를 확인하기 위해 만든 두 좌표입니다.

경계에 정확히 위치한 점은 거기서 시작하는 하우스에 속합니다. 360°는 다시 0°가 됩니다. 표에 보이는 황경은 소수점 다섯째 자리부터 버린 값입니다. 계산에는 원래 값을 사용하고 구간도 따로 확인합니다. 부동 소수점의 정밀도 한계에서 두 판정이 달라질 수 있습니다. 0.0001° 미만이라는 알림은 표시 정밀도에 관한 안내입니다.

## 공개 예시 336건 중 하나를 골라 계산하기

계산용으로 만든 168쌍에는 서로 다른 UTC 시각이 232개 있습니다. 중국 역법 설정만 바꾼 쌍도 양쪽 모두 포함하면 336건입니다. 시각과 위도, 경도의 조합에서 중복을 제거하면 서로 다른 차트 288개가 남습니다. 차트마다 10개 천체를 비교합니다.

| 대상 | 차트 | 배치 수 | 변경 | 동일 |
| --- | --- | --- | --- | --- |
| 전체 | 336 | 3360 | 1659 | 1701 |
| 중복 제외 | 288 | 2880 | 1375 | 1505 |

336건 중 FPX-007-A를 포함한 42건은 모든 천체의 하우스가 같습니다. FPX-001-A를 포함한 37건은 10개 천체 모두 하우스가 달라집니다. 이 수치는 이번 예시 모음에만 해당합니다.

저장해 둔 Skyfield 및 DE421의 상승점, 태양, 달 기준값을 사용해 두 방식으로 확인한 태양과 달의 하우스는 총 1,344건에서 모두 일치했습니다. 나머지 8개 천체는 엔진 결과와 구간 판정만 대조했습니다. 이 검사는 하우스 계산을 검증하며 예측의 정확도는 평가하지 않습니다.

## 출처와 오프라인 사용법

회귀 황도대를 사용하며 해당 날짜의 실제 황도를 기준으로 지구 중심 좌표를 계산합니다. 주요 애스펙트 5종의 오브는 6°입니다. 기존 리더의 홀사인 결과는 그대로 두고 여기에서 이퀄 하우스와 비교합니다. 이퀄 방식으로 해석문을 다시 쓰거나 패턴을 재판정하지 않습니다.

개인 정보를 입력하기 전에 페이지를 HTML 전용으로 저장하세요. 자바스크립트를 켠 최신 브라우저로 파일을 열면 오프라인에서도 계산할 수 있습니다. 언어를 바꾸면 새 페이지에서 타이베이 예시로 시작합니다.

소스 코드의 최상위 디렉터리에서 Node.js 20 이상을 사용하고 잠금 파일에 지정된 의존 패키지를 설치한 뒤 아래 명령을 실행하세요.

```
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
node experiments/house-comparison/run.mjs < experiments/house-comparison/instant.json
node experiments/house-comparison/verify.mjs
```

FatePal contributors가 Chart Pairs 1.0.0의 가상 시각과 좌표로 하우스를 비교했습니다. 데이터 및 설명에는 CC BY 4.0이 적용됩니다. FatePal contributors, OpenFate Engineering, OpenFate 및 Donald Cross를 출처로 표시하세요. 소프트웨어는 MIT 라이선스로 제공됩니다.

[소스 코드](https://github.com/PRCrecluse/fatepal/tree/main/experiments/house-comparison) · [JSON](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/observations.json) · [CSV](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/placements.csv) · [Chart Pairs 1.0.0](https://prcrecluse.github.io/fatepal/data/) · [천체 위치 검증(영어)](https://prcrecluse.github.io/fatepal/verification/) · [현지 시각 확인 예시(영어)](https://prcrecluse.github.io/fatepal/birth-time/) · [OpenFate 0.3.0](https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6) · [Astronomy Engine 2.1.19](https://github.com/cosinekitty/astronomy) · [NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

