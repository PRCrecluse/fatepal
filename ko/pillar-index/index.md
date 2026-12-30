# 이 사주에 맞는 날짜와 시간은 언제일까요?

사주 네 기둥에 맞는 양력 날짜와 시간을 분 단위로 검색합니다. 동경 120도, UTC+08:00에서 진태양시와 시계 시각, 23시와 자정의 날짜 변경 기준을 비교합니다.

동경 120도 · UTC+08:00 · 서머타임 미적용

[일치하는 시간대 찾기](https://prcrecluse.github.io/fatepal/ko/pillar-index/)

[청명 · 3분](https://prcrecluse.github.io/fatepal/ko/pillar-index/#qingming) · [입춘 · 1분](https://prcrecluse.github.io/fatepal/ko/pillar-index/#lichun) · [야자시](https://prcrecluse.github.io/fatepal/ko/pillar-index/#zi) · [6월 · 2시간](https://prcrecluse.github.io/fatepal/ko/pillar-index/#june)

비교 연구 · 2024-04-04

## 2024년 4월 4일에는 왜 3분만 일치하나요?

**甲辰 丁卯 戊戌 庚申** · 진태양시 · 23:00

- 2024-04-04 15:03 – 15:05 · 3 분
- 2084-03-20 15:08 – 17:07 · 120 분

시계 시각으로 표시하며 시작 분과 마지막 분을 모두 포함합니다.

이 달력의 청명 절입 시각은 15시 02분 17초입니다. 시계가 15시 03분일 때 진태양시는 15시 00분 07초입니다. 이미 신시지만 월주는 아직 丁卯입니다. 시계가 15시 05분을 가리키면 진태양시는 15시 02분 07초로 절입 10초 전입니다. 15시 06분에는 월주가 戊辰으로 바뀝니다. 2084년 3월 20일에도 같은 사주가 나옵니다.

| 시계 시각 | 진태양시 | 보정 월주 | 보정 시주 |
| --- | --- | --- | --- |
| 15:02 | 14:59:07 | 丁卯 | 己未 |
| 15:03 | 15:00:07 | 丁卯 | 庚申 |
| 15:04 | 15:01:07 | 丁卯 | 庚申 |
| 15:05 | 15:02:07 | 丁卯 | 庚申 |
| 15:06 | 15:03:07 | 戊辰 | 庚申 |

## 하루 12개 시각만 추리면 어떤 조합이 빠질까요?

1900년 1월 1일부터 2026년 11월 22일까지 동경 120도, 진태양시 23시를 날짜 변경 기준으로 삼아 OpenFate 공개 자료와 대조했습니다. 대표 시각 556,164개에서 서로 다른 사주 402,736개가 나왔습니다. 총 66,739,680분을 모두 확인하면 403,429개입니다. 추가로 확인한 693개 중 692개는 절입에 맞닿아 있고 1개는 비교 기간 끝에 있습니다. 이 비교는 시각을 추출하는 간격에 따른 차이만 다룹니다.

[OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0) · [추가된 693개 시간대](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)

## 사주만으로 출생 시각을 특정할 수 있나요?

수십 년 뒤에도 같은 사주가 나올 수 있습니다. 이 검색은 시차를 고정하고 매분 0초를 사용합니다. 절입도 선택한 시각으로 판단합니다. 다른 경도나 과거 표준시 변경, 분 안의 변화는 별도 계산이 필요합니다. 검색 결과만으로 개인이나 실제 출생 시각을 특정할 수 없습니다.

[FatePal에서 태어난 시각 비교하기](https://fatepal.ai/ko/tools/birth-hour)

## FatePal Pillar Index 1.0.0

전체 105,190,560분에 네 가지 설정을 적용한 표는 1,866,256행입니다. 한 열의 시간대 수를 계산하려면 맞닿은 결과부터 합치세요.

- [표 내려받기](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip)
- [Parquet](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet)
- [소스 코드와 테스트](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/experiments/pillar-index)
- [FatePal Pillar Index 1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)
- [추가된 693개 시간대](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)
- [JSON](https://prcrecluse.github.io/fatepal/pillar-index/summary.json)
- [OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0)
- [출처 및 라이선스](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/attribution.txt)
- [다른 지역 검색](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/pillar-index/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/) · [日本語](https://prcrecluse.github.io/fatepal/ja/pillar-index/) · [한국어](https://prcrecluse.github.io/fatepal/ko/pillar-index/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/pillar-index/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/pillar-index/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/) · [Español](https://prcrecluse.github.io/fatepal/es/pillar-index/) · [Français](https://prcrecluse.github.io/fatepal/fr/pillar-index/) · [Deutsch](https://prcrecluse.github.io/fatepal/de/pillar-index/) · [Italiano](https://prcrecluse.github.io/fatepal/it/pillar-index/)
