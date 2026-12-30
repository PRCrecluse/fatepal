# 명반 계산에 쓰인 행을 찾아보세요 · FatePal

가상 사례의 A나 B를 선택하면 같은 입력값이 사주, 자미두수, 서양 점성술에서 어떤 기록과 연결되는지 볼 수 있습니다. 인용할 때는 Parquet 파일명과 정확한 행 번호를 남길 수 있습니다.

[원본 행 찾기](https://prcrecluse.github.io/fatepal/ko/case-rows/) · [데이터셋 안내](https://prcrecluse.github.io/fatepal/ko/datasets/) · [JSON](https://prcrecluse.github.io/fatepal/case-rows/index.json) · [CSV](https://prcrecluse.github.io/fatepal/case-rows/rows.csv)

## 원본 표 10개 · FPX-025-B

입력 표에서는 사례 ID와 A 또는 B를, 시간 표에서는 A 또는 B가 포함된 전체 ID를 씁니다. 궁과 하우스 표는 각각의 aliases를 확인합니다. 규칙 정의와 판정은 system과 rule로 연결합니다.

범위는 양 끝을 포함합니다. Python 오프셋은 0부터, 데이터셋 안내의 행 번호는 1부터 셉니다.

[FPX-025-B](https://prcrecluse.github.io/fatepal/ko/case-rows/#FPX-025-B) · [명반 열기 (en)](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en&side=B) · [시간 정보 보기 (en)](https://prcrecluse.github.io/fatepal/timing-data/#FPX-025-B/cycle)

현지 시각 · 2024-02-29 01:04 UTC+08:00 · 2024-02-28T17:04:00Z

사주 계산 시각 · 2024-02-29T00:31:26 · 甲辰 丙寅 癸亥 壬子

| Parquet | 조회 필드 | 0부터 세는 오프셋 | 1부터 세는 행 번호 |
|---|---|---|---|
| [pairs](https://prcrecluse.github.io/fatepal/ko/datasets/#pairs) | FPX-025 | 24 | 25 |
| [inputs](https://prcrecluse.github.io/fatepal/ko/datasets/#inputs) | FPX-025 · b | 49 | 50 |
| [rules](https://prcrecluse.github.io/fatepal/ko/datasets/#rules) | system + rule | 0–146 | 1–147 |
| [evaluations](https://prcrecluse.github.io/fatepal/ko/datasets/#evaluations) | FPX-025 · b | 7203–7349 | 7204–7350 |
| [endpoints](https://prcrecluse.github.io/fatepal/ko/datasets/#endpoints) | FPX-025-B | 49 | 50 |
| [birth_seconds](https://prcrecluse.github.io/fatepal/ko/datasets/#birth_seconds) | FPX-025-B | 2940–2999 | 2941–3000 |
| [ziwei_layers](https://prcrecluse.github.io/fatepal/ko/datasets/#ziwei_layers) | FPX-025-B | 980–999 | 981–1000 |
| [transit_aspects](https://prcrecluse.github.io/fatepal/ko/datasets/#transit_aspects) | FPX-025-B | 5880–5999 | 5881–6000 |
| [ziwei_borrowing](https://prcrecluse.github.io/fatepal/ko/datasets/#ziwei_borrowing) | FPX-001-A | 0–11 | 1–12 |
| [house_placements](https://prcrecluse.github.io/fatepal/ko/datasets/#house_placements) | FPX-025-A | 240–249 | 241–250 |

## 놓치기 쉬운 사례 네 가지

### 한 입력에 명반 ID가 두 개 있는 이유는 무엇인가요?

각 표의 aliases에서 FPX-025-B를 찾습니다. 자미두수 표는 FPX-001-A의 오프셋 0–11, 하우스 표는 FPX-025-A의 240–249를 사용합니다. 두 표에서 chart_id가 직접 일치하는 입력은 336개 중 88개입니다. 별칭 목록을 각각 펼치면 336개가 모두 나옵니다.

[FPX-025-B](https://prcrecluse.github.io/fatepal/ko/case-rows/#FPX-025-B)

### 요약이 같아도 별의 위치가 달라지나요?

FPX-022에서 날짜 경계를 자정에서 23시로 바꾸면 자미두수 날짜는 2020년 10월 4일에서 5일로 넘어갑니다. 시간 표의 두 요약에 표시된 주성은 같지만 잡요 네 개가 옮겨 일곱 궁의 구성이 달라집니다. 은광(恩光)은 오프셋 504의 僕役에서 517의 遷移로 옮깁니다. 요약으로는 명반 124개, 원본 궁 표로는 125개를 구별할 수 있습니다.

[FPX-022-B](https://prcrecluse.github.io/fatepal/ko/case-rows/#FPX-022-B)

### 어느 쪽 시각이 1초 앞서나요?

FPX-026-B의 기록 시각은 03:04입니다. inputs의 오프셋 51을 보면 사주 시각은 02:57:15, 자미두수 시각은 02:57:16입니다. clock_delta_seconds의 1은 이 두 값의 차이입니다. 입력 11개에서 같은 차이가 납니다.

[FPX-026-B](https://prcrecluse.github.io/fatepal/ko/case-rows/#FPX-026-B)

### 대운 시작 시각이 비어 있으면 0으로 봐도 되나요?

2021년 11월 7일 뉴욕에는 01:30이 두 번 있었습니다. FPX-049에서 UTC 05:30과 06:30 모두 월주가 戊戌과 己亥로 엇갈리므로 시작 시각을 비워 둡니다. FPX-049와 FPX-053의 입력 네 개에서 계산할 수 없는 초 단위 기록은 총 240개입니다.

[FPX-049-B](https://prcrecluse.github.io/fatepal/ko/case-rows/#FPX-049-B)

## 내 컴퓨터에서 재현하기

도구 모음의 압축을 풀고 PyArrow를 설치합니다. 원본 ZIP 4개를 archives에 넣고 도구 모음의 최상위 폴더에서 다음 명령을 실행합니다. 이미 풀어 둔 데이터 폴더의 상위 경로는 --data로 지정할 수 있습니다.

[오프라인 도구 모음](https://github.com/PRCrecluse/fatepal/releases/download/case-rows-v1.0.0/FatePal-Case-Rows-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/case-rows-v1.0.0/huggingface/case-rows)

```sh
python case_rows.py --archives archives --endpoint FPX-025-B
python case_rows.py --archives archives --endpoint FPX-025-B --table ziwei_borrowing --row 0
python audit_rows.py --archives archives index.json
```

- [FatePal Chart Pairs](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · v1.5.0 · SHA-256 79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669
- [FatePal Rule Evidence](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · v1.5.0 · SHA-256 9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640
- [FatePal Timing](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · timing-data-v1.0.0 · SHA-256 f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684
- [FatePal Chart Studies](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · reports-v1.0.0 · SHA-256 fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b

스크립트를 실행하기 전에 SHA256SUMS로 내려받은 파일을 검증하세요. 제삼자 자료에 관한 고지 사항도 확인하세요.

## 출처와 재사용

비교 사례 168쌍이 규칙 정의와 명반 행을 공유합니다. 표 10개의 원본 행은 총 121,959개이며 중복 사용을 포함한 참조 횟수는 174,384회입니다. 가상 기록은 계산 방식을 확인하는 용도이며 예측 정확도를 입증하지 않습니다.

FatePal 기여자가 명시한 출처를 바탕으로 비교 자료를 작성했습니다. 프로그램은 MIT, 파생 데이터 표는 CC BY 4.0을 따릅니다.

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
