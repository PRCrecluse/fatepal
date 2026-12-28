> 合成示例 · `node examples/personal-report.mjs rhythm zh-TW FPX-009 a`

# 忙完一天，哪段時間真的能由我安排？

想起一次需要「照原先的約定行事」的經歷。當天哪段時間改變計畫還能自己說了算？

> 這些傳統讀法用來提出可回想的問題，無法證明經歷、預測結果或反推出生時刻。

## A

從跟「居家生活」有關的一段空檔想起。原本可以自由選擇的事，從哪一刻開始像是非做不可？

**另一種解釋** · 「劃清界線、照顧既有的成果」也可能是你喜歡的事。同一件事換成別人規定何時做完，感受就可能不同。

- 當地 · `2007-09-10T23:39+08:00`
- UTC · `2007-09-10T15:39:00.000Z`
- 民用時間 · 換日 00:00
- 八字時鐘 · `2007-09-10T23:39:00`
- 紫微時鐘 · `2007-09-10T23:39:00` · 安星日期 2007-09-10

### 八字 · 空檔被什麼填滿

以日干丁為準，日支未的本氣藏干己是食神，時干壬是正官。在原本想留白的時間裡，「替別人把事情做完」和「照原先的約定行事」哪一件佔去的時間較多？也可能兩件都沒發生。

### 紫微 · 福德宮

福德宮在戌，主星為廉貞、天府，這一章直接讀本宮。對宮財帛宮在辰。本宮四化為「無」，對宮四化為「無」。「劃清界線、照顧既有的成果」是你願意用空檔做的事，還是它擠掉了原本想做的事？

### 西占 · 選擇和責任

按整宮制，月亮在處女座第 4 宮，土星在處女座第 4 宮。兩個位置可以從同一個場景「居家生活」想起。例如，你可以選擇「在家安靜坐一會兒」。需要「處理家務」時，這段時間有被打斷過嗎？事情能等一等嗎？

## 回到實際經歷核對

1. 如果記得有過「照原先的約定行事」的情形，記下它開始的時刻。那之前你已經決定好要怎麼過這段時間了嗎？
2. 如果花過時間「替別人把事情做完」，挑兩次比較。分別是誰決定何時停下來？

## 讀法限制

- 只填 UTC 偏移無法查出跳時或回撥。需要核對時，請一併提供當地適用的歷史時區。
- 時間與盤面細節可能讓別人辨認出這份記錄，分享前請先核對匯出內容。

## 來源欄位

原章指標與這些問題選取的欄位可能不同。各指標均從該側標明的盤面根節點讀取。

### A · 八字 · 空檔被什麼填滿

**原章引用**

- bazi 11 · 壓力、休息與能自己安排的時間 · `rest` · `/pillars/hour/stemTenGod` `/pillars/year` `/pillars/month` `/pillars/day` `/pillars/hour` `/pillars/year/hiddenStems/1` `/pillars/day/hiddenStems/0` `/interactions/1` `/pillars/year/hiddenStems/0` `/pillars/hour/hiddenStems/0` `/pillars/day/hiddenStems/2` `/pillars/month/hiddenStems/0` `/pillars/month/stemTenGod`

**此處採用的欄位** · `systems.bazi.chart`

- `/pillars/day/ganZhi` = `"丁未"`
- `/pillars/day/stem` = `"丁"`
- `/pillars/day/branch` = `"未"`
- `/pillars/day/hiddenStems/0/stem` = `"己"`
- `/pillars/day/hiddenStems/0/isMain` = `true`
- `/pillars/day/hiddenStems/0/tenGod` = `"食神"`
- `/pillars/hour/stem` = `"壬"`
- `/pillars/hour/stemTenGod` = `"正官"`

### A · 紫微 · 福德宮

**原章引用**

- ziwei 11 · 福德宮｜什麼休息真的讓你回過神 · `rest` · `zw.rest.seat.廉貞+天府` · `/palaces/8/name` `/palaces/8/branch` `/palaces/8/stars` `/palaces/8/opposite` `/palaces/2/name` `/palaces/2/stars`

**此處採用的欄位** · `systems.ziwei.chart`

- `/palaces/8/name` = `"福德"`
- `/palaces/8/branch` = `"戌"`
- `/palaces/8/stars` = `["廉貞","天府"]`
- `/palaces/8/changes` = `[]`
- `/palaces/8/opposite` = `2`
- `/palaces/2/name` = `"財帛"`
- `/palaces/2/branch` = `"辰"`
- `/palaces/2/stars` = `["七殺"]`
- `/palaces/2/changes` = `[]`
- `/palaces/2/opposite` = `8`

### A · 西占 · 選擇和責任

**原章引用**

- western 2 · 月亮｜怎樣才覺得被照顧 · `moon` · `we.Moon.Virgo.h4.direct` · `/positions/1/body` `/positions/1/sign` `/positions/1/house` `/positions/1/motion`
- western 7 · 土星｜責任要接到哪裡 · `saturn` · `we.Saturn.Virgo.h4.direct` · `/positions/6/body` `/positions/6/sign` `/positions/6/house` `/positions/6/motion`

**此處採用的欄位** · `systems.western.chart`

- `/houseSystem` = `"whole-sign"`
- `/ascendant/sign` = `"Gemini"`
- `/positions/1/body` = `"Moon"`
- `/positions/1/sign` = `"Virgo"`
- `/positions/1/house` = `4`
- `/positions/6/body` = `"Saturn"`
- `/positions/6/sign` = `"Virgo"`
- `/positions/6/house` = `4`

## 來源與授權

- FatePal 1.5.0 · `fatepal-personal-report/1` · `1.0.0`
- FatePal contributors · https://github.com/PRCrecluse/fatepal · MIT
- OpenFate · adapted selection, presentation and optional script conversion
- Chart computation and chapter topics adapted from OpenFate Engineering. English notes by FatePal contributors. CC BY 4.0.
- <https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0>
- <https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0>
- <https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0>
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
