# 個人命盤報告 · FatePal

從八字、紫微斗數和西洋占星看同一個問題，再用親身經歷核對。

[English](https://prcrecluse.github.io/fatepal/personal-report/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/)

[時辰不詳的個人報告](https://prcrecluse.github.io/fatepal/zh-tw/birth-time-report/)

計算時不會上傳資料，也不儲存紀錄。匯出的檔案可能含有可辨識身分的資訊。 傳統解讀僅供回顧經歷，無法預測結果或推斷出生時間。

## 四個可以重算的時間問題

### 23 點換日會改變什麼？

2016 年 6 月 19 日 23:36，時差為 UTC+08:00。若於 23 點換日，紫微安星日期會移至 6 月 20 日。官祿宮的主星讀法改變，文昌化科仍在本宮。兩盤對應同一個 UTC 時刻。

[模擬範例 FPX-018](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/#midnight)

```sh
node examples/personal-report.mjs work zh-TW FPX-018 both
```

### 凌晨 01:30 也會出現兩次嗎？

紐約在 2021 年 11 月 7 日將時鐘往回撥。當地 01:30 分別對應 05:30Z 和 06:30Z，時差為 −04:00 和 −05:00。這題選取的命盤標記相同，仍須分開檢查文字與依據。只有獨立紀錄能確認是哪一次。

[模擬範例 FPX-049](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/#fold)

```sh
node examples/personal-report.mjs connection zh-TW FPX-049 both
```

### 真太陽時會跨時辰嗎？

東經 115°、UTC+08:00，2024 年 2 月 29 日 01:04 依這套算法換算為八字真太陽時是 00:31:26，跨過 01:00 的子丑交界。兩張西洋占星盤採用同一個 UTC 時刻。

[模擬範例 FPX-025](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/#solar)

```sh
node examples/personal-report.mjs rhythm zh-TW FPX-025 both
```

### 立春前後四分鐘，哪兩柱會變？

北京，2024 年 2 月 4 日。16:25 和 16:29 分別落在 16:27 立春的前後。依實際時刻查表，年柱和月柱從癸卯、乙丑變為甲辰、丙寅。兩次校正的真太陽時都早於 16:27。開啟報告，確認工作解讀引用哪組年月。第二組改用鐘錶時間重排，起運時間為 19:29。

[模擬範例 FPJ-001](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/#lichun)

```sh
node examples/personal-report.mjs work zh-TW FPJ-001 both
```

## 模擬範例 · FPX-018

### 最近一項工作裡，別人在哪一步看見了我的貢獻？

兩組輸入對應同一個 UTC 時刻。A 的官祿宮由破軍坐守，B 的官祿宮借對宮的天機、天梁。兩邊的官祿宮都保留文昌化科。

> 這些傳統讀法用來提出可回想的問題，無法證明經歷、預測結果或反推出生時刻。

#### 兩組輸入的差異

選讀的 5 章中文原文中，3 章文字有變，0 章只有引用依據改變。這次只比較兩組輸入。

改動的排盤輸入 · `midnight`

##### 有變化

- 日干 · 壬 → 癸
- 月干與十神 · 甲 · 食神 → 甲 · 傷官
- 時干與十神 · 壬 · 比肩 → 壬 · 劫財
- 主星讀法 · 本宮 · 破軍 → 借對宮 · 天機、天梁
- 對宮四化 · 無 → 天機化權

##### 相同

- 本宮與地支 · 官祿宮在戌
- 本宮四化 · 文昌化科
- 天頂 · 射手座 · 第 10 宮
- 天頂黃經 · 262.9198°
- 整宮制第 10 宮 · 射手座 · 月亮、土星

##### 原章比對

- bazi 2 · `work` · 文字和依據均改變
- bazi 8 · `voice` · 文字和依據均改變
- ziwei 9 · `work` · 文字和依據均改變
- western 11 · `ascendant` · 文字和依據相同
- western 12 · `midheaven` · 文字和依據相同

#### A

上一次交接裡，試著找出「與同伴平分一項工作」這一步。它和「做出別人能沿用的初稿」一樣受人注意嗎？

**另一種解釋** · 給回饋的人也許只看過定稿。先核對「重新安排原有的分工」那一步誰在場，再想想沒有被提到的原因。

- 當地 · `2016-06-19T23:36+08:00`
- UTC · `2016-06-19T15:36:00.000Z`
- 民用時間 · 換日 00:00
- 八字時鐘 · `2016-06-19T23:36:00`
- 紫微時鐘 · `2016-06-19T23:36:00` · 安星日期 2016-06-19

##### 八字 · 交代的任務和多做的一步

以日干壬為準，月干甲是食神，時干壬是比肩。把同一件工作拆開來看。「做出別人能沿用的初稿」有沒有寫進最初的要求？「與同伴平分一項工作」是否做到一半才冒出來？

##### 紫微 · 官祿宮

官祿宮在戌，主星為破軍，這一章直接讀本宮。對宮夫妻宮在辰。本宮四化為「文昌化科」，對宮四化為「無」。成果亮相之前，有誰看見了「重新安排原有的分工」這部分工作？

##### 西占 · 天頂與公開的工作

天頂在射手座第 10 宮，黃經 262.9198°。上升在雙魚座，按整宮制順數，第 10 宮是射手座。盤中落在第 10 宮的天體有月亮、土星。天頂和第 10 宮同星座，這個重合只算一次觀察。別人描述你的工作時，有沒有特別提到「提出範圍更大的問題」？

#### B

上一次交接裡，試著找出「分配有限的資源」這一步。它和「指出慣用流程的問題」一樣受人注意嗎？

**另一種解釋** · 「按變化調整計畫、守住共同認可的標準」也可能是協調交接的人做的。借來的主星無法分配功勞，還要核對誰做了哪一步。

- 當地 · `2016-06-19T23:36+08:00`
- UTC · `2016-06-19T15:36:00.000Z`
- 民用時間 · 換日 23:00
- 八字時鐘 · `2016-06-19T23:36:00`
- 紫微時鐘 · `2016-06-19T23:36:00` · 安星日期 2016-06-20

##### 八字 · 交代的任務和多做的一步

以日干癸為準，月干甲是傷官，時干壬是劫財。把同一件工作拆開來看。「指出慣用流程的問題」有沒有寫進最初的要求？「分配有限的資源」是否做到一半才冒出來？

##### 紫微 · 官祿宮

官祿宮在戌，沒有主星。對宮夫妻宮在辰，這一章借讀對宮的天機、天梁。四化仍各留在原宮。本宮四化為「文昌化科」，對宮四化為「天機化權」。成果亮相之前，有誰看見了「按變化調整計畫、守住共同認可的標準」這部分工作？

##### 西占 · 天頂與公開的工作

天頂在射手座第 10 宮，黃經 262.9198°。上升在雙魚座，按整宮制順數，第 10 宮是射手座。盤中落在第 10 宮的天體有月亮、土星。天頂和第 10 宮同星座，這個重合只算一次觀察。別人描述你的工作時，有沒有特別提到「提出範圍更大的問題」？

#### 回到實際經歷核對

1. 翻一份初稿或交接記錄。「做出別人能沿用的初稿」和「與同伴平分一項工作」各留下了什麼痕跡？兩者都沒有也可以。
2. 回想一句具體的回饋。對方提到的是「提出範圍更大的問題」、最後的成果，還是別的事？
3. 翻一份初稿或交接記錄。「指出慣用流程的問題」和「分配有限的資源」各留下了什麼痕跡？兩者都沒有也可以。
4. 用同一份記錄核對兩種讀法，哪一點兩邊都有依據？其餘差異先留白。

#### 讀法限制

- 只填 UTC 偏移無法查出跳時或回撥。需要核對時，請一併提供當地適用的歷史時區。
- B · 按 23:00 換日，紫微安星日期為 2016-06-20，需和鐘面日期分開看。
- 時間與盤面細節可能讓別人辨認出這份記錄，分享前請先核對匯出內容。

#### 來源欄位

原章指標與這些問題選取的欄位可能不同。各指標均從該側標明的盤面根節點讀取。

##### A · 八字 · 交代的任務和多做的一步

**原章引用**

- bazi 2 · 工作與職涯選擇 · `work` · `/pillars/month/stemTenGod` `/pillars/year` `/pillars/month` `/pillars/day` `/pillars/hour` `/pillars/year/hiddenStems/2` `/pillars/hour/stemTenGod` `/interactions/0` `/pillars/month/hiddenStems/1` `/pillars/day/hiddenStems/2` `/pillars/year/hiddenStems/0` `/pillars/month/hiddenStems/0` `/pillars/year/stem` `/pillars/month/stem` `/pillars/hour/stem`
- bazi 8 · 表達、創作與被聽見 · `voice` · `/pillars/month/stemTenGod` `/pillars/year` `/pillars/month` `/pillars/day` `/pillars/hour` `/pillars/year/hiddenStems/2` `/pillars/hour/stemTenGod` `/pillars/month/hiddenStems/0` `/interactions/0` `/interactions/1` `/pillars/month/hiddenStems/1` `/pillars/day/hiddenStems/2` `/pillars/year/stemTenGod` `/pillars/year/hiddenStems/0`

**此處採用的欄位** · `systems.bazi.chart`

- `/pillars/day/stem` = `"壬"`
- `/pillars/month/stem` = `"甲"`
- `/pillars/month/stemTenGod` = `"食神"`
- `/pillars/hour/stem` = `"壬"`
- `/pillars/hour/stemTenGod` = `"比肩"`

##### A · 紫微 · 官祿宮

**原章引用**

- ziwei 9 · 官祿宮｜工作裡最常接下什麼責任 · `work` · `zw.work.seat.破軍.change` · `/palaces/8/name` `/palaces/8/branch` `/palaces/8/stars` `/palaces/8/opposite` `/palaces/2/name` `/palaces/2/stars` `/palaces/8/changes`

**此處採用的欄位** · `systems.ziwei.chart`

- `/palaces/8/name` = `"官祿"`
- `/palaces/8/branch` = `"戌"`
- `/palaces/8/stars` = `["破軍"]`
- `/palaces/8/changes` = `["文昌化科"]`
- `/palaces/8/opposite` = `2`
- `/palaces/2/name` = `"夫妻"`
- `/palaces/2/branch` = `"辰"`
- `/palaces/2/stars` = `["紫微","天相"]`
- `/palaces/2/changes` = `[]`
- `/palaces/2/opposite` = `8`

##### A · 西占 · 天頂與公開的工作

**原章引用**

- western 11 · 上升｜第一次見面 · `ascendant` · `we.ascendant.Pisces` · `/ascendant/sign` `/ascendant/longitude`
- western 12 · 天頂｜別人怎麼記得你的工作 · `midheaven` · `we.midheaven.Sagittarius` · `/midheaven/sign` `/midheaven/longitude`

**此處採用的欄位** · `systems.western.chart`

- `/houseSystem` = `"whole-sign"`
- `/ascendant/sign` = `"Pisces"`
- `/midheaven/sign` = `"Sagittarius"`
- `/midheaven/longitude` = `262.9198`
- `/positions/0/house` = `4`
- `/positions/1/house` = `10`
- `/positions/1/body` = `"Moon"`
- `/positions/2/house` = `4`
- `/positions/3/house` = `5`
- `/positions/4/house` = `9`
- `/positions/5/house` = `7`
- `/positions/6/house` = `10`
- `/positions/6/body` = `"Saturn"`
- `/positions/7/house` = `2`
- `/positions/8/house` = `1`
- `/positions/9/house` = `11`

##### B · 八字 · 交代的任務和多做的一步

**原章引用**

- bazi 2 · 工作與職涯選擇 · `work` · `/pillars/month/stemTenGod` `/pillars/year` `/pillars/month` `/pillars/day` `/pillars/hour` `/pillars/year/hiddenStems/2` `/pillars/hour/stemTenGod` `/interactions/0` `/pillars/month/hiddenStems/1` `/pillars/year/hiddenStems/0` `/pillars/month/hiddenStems/0` `/pillars/year/stem` `/pillars/month/stem` `/pillars/hour/stem`
- bazi 8 · 表達、創作與被聽見 · `voice` · `/pillars/month/stemTenGod` `/pillars/year` `/pillars/month` `/pillars/day` `/pillars/hour` `/pillars/year/hiddenStems/2` `/pillars/hour/stemTenGod` `/pillars/month/hiddenStems/0` `/interactions/0` `/interactions/1` `/pillars/month/hiddenStems/1` `/pillars/year/stemTenGod` `/pillars/year/hiddenStems/0`

**此處採用的欄位** · `systems.bazi.chart`

- `/pillars/day/stem` = `"癸"`
- `/pillars/month/stem` = `"甲"`
- `/pillars/month/stemTenGod` = `"伤官"`
- `/pillars/hour/stem` = `"壬"`
- `/pillars/hour/stemTenGod` = `"劫财"`

##### B · 紫微 · 官祿宮

**原章引用**

- ziwei 9 · 官祿宮｜工作裡最常接下什麼責任 · `work` · `zw.work.borrow.天機+天梁.change` · `/palaces/8/name` `/palaces/8/branch` `/palaces/8/stars` `/palaces/8/opposite` `/palaces/2/name` `/palaces/2/stars` `/palaces/8/changes`

**此處採用的欄位** · `systems.ziwei.chart`

- `/palaces/8/name` = `"官祿"`
- `/palaces/8/branch` = `"戌"`
- `/palaces/8/stars` = `[]`
- `/palaces/8/changes` = `["文昌化科"]`
- `/palaces/8/opposite` = `2`
- `/palaces/2/name` = `"夫妻"`
- `/palaces/2/branch` = `"辰"`
- `/palaces/2/stars` = `["天機","天梁"]`
- `/palaces/2/changes` = `["天機化權"]`
- `/palaces/2/opposite` = `8`

##### B · 西占 · 天頂與公開的工作

**原章引用**

- western 11 · 上升｜第一次見面 · `ascendant` · `we.ascendant.Pisces` · `/ascendant/sign` `/ascendant/longitude`
- western 12 · 天頂｜別人怎麼記得你的工作 · `midheaven` · `we.midheaven.Sagittarius` · `/midheaven/sign` `/midheaven/longitude`

**此處採用的欄位** · `systems.western.chart`

- `/houseSystem` = `"whole-sign"`
- `/ascendant/sign` = `"Pisces"`
- `/midheaven/sign` = `"Sagittarius"`
- `/midheaven/longitude` = `262.9198`
- `/positions/0/house` = `4`
- `/positions/1/house` = `10`
- `/positions/1/body` = `"Moon"`
- `/positions/2/house` = `4`
- `/positions/3/house` = `5`
- `/positions/4/house` = `9`
- `/positions/5/house` = `7`
- `/positions/6/house` = `10`
- `/positions/6/body` = `"Saturn"`
- `/positions/7/house` = `2`
- `/positions/8/house` = `1`
- `/positions/9/house` = `11`

#### 來源與授權

- FatePal 1.5.0 · `fatepal-personal-report/1` · `1.0.0`
- FatePal contributors · https://github.com/PRCrecluse/fatepal · MIT
- OpenFate · adapted selection, presentation and optional script conversion
- Chart computation and chapter topics adapted from OpenFate Engineering. English notes by FatePal contributors. CC BY 4.0.
- <https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0>
- <https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0>
- <https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0>
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 方法與來源

- [重算說明](https://github.com/PRCrecluse/fatepal/blob/main/docs/personal-report.md)
- [報告原始碼](https://github.com/PRCrecluse/fatepal/blob/main/src/personal-report.mjs)
- [立春重算步驟](https://github.com/PRCrecluse/fatepal/blob/main/docs/start-of-spring.md)
- [香港天文台 2024 年 2 月曆](https://www.hko.gov.hk/en/gts/astron2024/files/2024cal02.pdf)
- [測試案例](https://github.com/PRCrecluse/fatepal/blob/main/test/personal-report.test.mjs)
- [對照 39 章](https://prcrecluse.github.io/fatepal/zh-tw/compare/)
- [紫微十二宮](https://prcrecluse.github.io/fatepal/zh-tw/palaces/)
- [時區檢查](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#fold)
- [逐分鐘反查四柱](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/)
- [宮制對照](https://prcrecluse.github.io/fatepal/zh-tw/houses/)
- [來源與授權](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
