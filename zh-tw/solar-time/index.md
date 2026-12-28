# 真太陽時會改變八字時柱嗎？

FatePal Solar Time Comparisons 1.0.0 · [FatePal](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/) · [原始碼與驗算步驟](https://github.com/PRCrecluse/fatepal/blob/main/experiments/solar/README.md)

時鐘往回撥時，同一個時間會出現兩次。以當地鐘錶時間排盤，24 組範例中每一組的兩個時柱都相同。兩邊都改用真太陽時後，有 12 組的時柱不同，紫微斗數的命宮地支也跟著改變。

## 同一天的兩個 01:30 · 紐約 · 2021 年 11 月 7 日

依鐘錶時間，兩次都是乙丑時。換算後，一次在 01:00 之前，另一次在 01:00 之後。

| FPX-049 | A | B |
| --- | --- | --- |
| 鐘錶時間 | 01:30:00 · 乙丑 | 01:30:00 · 乙丑 |
| 真太陽時 | 00:50:20 · 甲子 | 01:50:20 · 乙丑 |

這四盤依排盤時間查表都是戊戌月。以 UTC 比較，兩個時刻都已過立冬，得己亥月。往下推算時請分別沿用各自的規則。

## 哪些設定會讓兩邊的結果不同？

每組有 24 對模擬範例，A、B 之間只改一項輸入。先用鐘錶時間算兩邊，再用真太陽時重算兩邊。每根橫條顯示採用同一種時間時，所選欄位在 A、B 兩邊不同的範例數。

| 時柱 | 鐘錶時間 | 真太陽時 |
| --- | --- | --- |
| 換日規則 | 0 / 24 | 0 / 24 |
| 時區回撥 | 0 / 24 | 12 / 24 |
| 跨時辰的一分鐘 | 24 / 24 | 2 / 24 |
| 相差十五分鐘 | 0 / 24 | 0 / 24 |
| 緯度 | 0 / 24 | 0 / 24 |
| 經度 | 0 / 24 | 12 / 24 |

## 23:08 一定已經過了子初嗎？

2000 年 2 月 29 日，東經 120° 的 23:08 換算後是 22:55:32。此時將換日時間從午夜改為 23:00，兩邊仍是丁巳日。若直接用鐘錶時間，兩邊分別是丁巳日與戊午日。 [FPX-002](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-002)

## 時鐘往回撥會改變紫微斗數的命宮嗎？

倫敦的兩個 01:30 相隔一小時。改用真太陽時後，命宮地支分別為戌和酉。無論是否校正，上升星座都從獅子座變為處女座。 [FPX-057](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-057)

## 只差一分鐘，時柱會變嗎？

00:59 與 01:00 正好跨過時辰交界。換算後是 00:46:26 與 00:47:26，都屬壬子時。24 組相差一分鐘的範例用鐘錶時間排盤時，時柱全都改變。換成真太陽時後只剩 2 組改變。 [FPX-073](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-073)

## 為什麼紫微安星日期會回到前一天？

同一瞬間，紫微取時在東經 111° 是 2 月 28 日 23:20:26，在東經 126° 是 29 日 00:20:26。兩邊都在午夜換日，只有前者落在前一天。 [FPX-145](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-145)

## 重做這組實驗

從 FatePal Chart Pairs 1.0.0 的 168 對模擬範例出發。FPX-025 至 FPX-048 原本就用來切換真太陽時，另留在原始資料中。其餘 144 對各算四次，共 576 筆。範例刻意選在交界附近，統計結果不代表實際人口比例，也無法證明解讀有預測效力。

另以 Python、Skyfield 和 JPL DE421 驗算，576 筆的日柱、時柱、紫微安星日期和上升星座都相符。月柱不同的 8 筆集中在 FPX-049 和 FPX-053。288 筆真太陽時中，有 151 筆的紫微取時比八字晚 1 秒，表中分別列出。命宮排法與符合的規則未另行驗算。

```sh
npm ci --ignore-scripts
node experiments/solar/run.mjs FPX-049
node experiments/solar/run.mjs
```

[CSV · 576](https://prcrecluse.github.io/fatepal/solar-time/clocks.csv) · [JSONL · 144](https://prcrecluse.github.io/fatepal/solar-time/comparisons.jsonl) · [JSON · 6 × 18](https://prcrecluse.github.io/fatepal/solar-time/summary.json) · [SHA-256](https://prcrecluse.github.io/fatepal/solar-time/SHA256SUMS)

[獨立驗算](https://prcrecluse.github.io/fatepal/zh-tw/verification/) · [原始對照](https://prcrecluse.github.io/fatepal/zh-tw/data/) · [真太陽時](https://fatepal.ai/zh-tw/learn/calendar/mean-apparent-solar-time) · [原始碼與驗算步驟](https://github.com/PRCrecluse/fatepal/blob/main/experiments/solar/README.md) · [OpenFate · 原始來源與改動](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 方法與範例索引

| ID | 比較欄位 | 鐘錶時間 · 時柱 A → B | 真太陽時 · 時柱 A → B | 真太陽時 · 命宮地支 A → B |
| --- | --- | --- | --- | --- |
| [FPX-001](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-001) | 換日規則 | 甲子 → 甲子 | 甲子 → 甲子 | 寅 → 寅 |
| [FPX-002](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-002) | 換日規則 | 壬子 → 壬子 | 辛亥 → 辛亥 | 卯 → 卯 |
| [FPX-003](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-003) | 換日規則 | 甲子 → 甲子 | 甲子 → 甲子 | 卯 → 卯 |
| [FPX-004](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-004) | 換日規則 | 壬子 → 壬子 | 壬子 → 壬子 | 卯 → 卯 |
| [FPX-005](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-005) | 換日規則 | 丙子 → 丙子 | 丙子 → 丙子 | 巳 → 巳 |
| [FPX-006](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-006) | 換日規則 | 壬子 → 壬子 | 壬子 → 壬子 | 巳 → 巳 |
| [FPX-007](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-007) | 換日規則 | 甲子 → 甲子 | 甲子 → 甲子 | 未 → 未 |
| [FPX-008](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-008) | 換日規則 | 戊子 → 戊子 | 戊子 → 戊子 | 申 → 申 |
| [FPX-009](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-009) | 換日規則 | 壬子 → 壬子 | 壬子 → 壬子 | 申 → 酉 |
| [FPX-010](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-010) | 換日規則 | 丙子 → 丙子 | 丙子 → 丙子 | 戌 → 戌 |
| [FPX-011](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-011) | 換日規則 | 庚子 → 庚子 | 庚子 → 庚子 | 戌 → 戌 |
| [FPX-012](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-012) | 換日規則 | 壬子 → 壬子 | 壬子 → 壬子 | 子 → 子 |
| [FPX-013](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-013) | 換日規則 | 丙子 → 丙子 | 丙子 → 丙子 | 丑 → 丑 |
| [FPX-014](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-014) | 換日規則 | 庚子 → 庚子 | 庚子 → 庚子 | 寅 → 寅 |
| [FPX-015](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-015) | 換日規則 | 庚子 → 庚子 | 庚子 → 庚子 | 卯 → 卯 |
| [FPX-016](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-016) | 換日規則 | 甲子 → 甲子 | 甲子 → 甲子 | 辰 → 辰 |
| [FPX-017](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-017) | 換日規則 | 丙子 → 丙子 | 丙子 → 丙子 | 巳 → 巳 |
| [FPX-018](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-018) | 換日規則 | 壬子 → 壬子 | 壬子 → 壬子 | 午 → 午 |
| [FPX-019](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-019) | 換日規則 | 甲子 → 甲子 | 甲子 → 甲子 | 未 → 未 |
| [FPX-020](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-020) | 換日規則 | 庚子 → 庚子 | 己亥 → 己亥 | 申 → 申 |
| [FPX-021](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-021) | 換日規則 | 甲子 → 甲子 | 甲子 → 甲子 | 酉 → 酉 |
| [FPX-022](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-022) | 換日規則 | 戊子 → 戊子 | 戊子 → 戊子 | 酉 → 酉 |
| [FPX-023](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-023) | 換日規則 | 壬子 → 壬子 | 壬子 → 壬子 | 亥 → 亥 |
| [FPX-024](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-024) | 換日規則 | 甲子 → 甲子 | 甲子 → 甲子 | 子 → 子 |
| [FPX-049](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-049) | 時區回撥 | 乙丑 → 乙丑 | 甲子 → 乙丑 | 亥 → 戌 |
| [FPX-050](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-050) | 時區回撥 | 癸丑 → 癸丑 | 壬子 → 癸丑 | 亥 → 戌 |
| [FPX-051](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-051) | 時區回撥 | 辛丑 → 辛丑 | 庚子 → 辛丑 | 戌 → 酉 |
| [FPX-052](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-052) | 時區回撥 | 己丑 → 己丑 | 戊子 → 己丑 | 亥 → 戌 |
| [FPX-053](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-053) | 時區回撥 | 乙丑 → 乙丑 | 甲子 → 乙丑 | 亥 → 戌 |
| [FPX-054](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-054) | 時區回撥 | 癸丑 → 癸丑 | 壬子 → 癸丑 | 亥 → 戌 |
| [FPX-055](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-055) | 時區回撥 | 辛丑 → 辛丑 | 庚子 → 辛丑 | 戌 → 酉 |
| [FPX-056](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-056) | 時區回撥 | 己丑 → 己丑 | 戊子 → 己丑 | 亥 → 戌 |
| [FPX-057](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-057) | 時區回撥 | 辛丑 → 辛丑 | 庚子 → 辛丑 | 戌 → 酉 |
| [FPX-058](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-058) | 時區回撥 | 己丑 → 己丑 | 戊子 → 己丑 | 亥 → 戌 |
| [FPX-059](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-059) | 時區回撥 | 丁丑 → 丁丑 | 丙子 → 丁丑 | 戌 → 酉 |
| [FPX-060](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-060) | 時區回撥 | 乙丑 → 乙丑 | 甲子 → 乙丑 | 戌 → 酉 |
| [FPX-061](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-061) | 時區回撥 | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 酉 → 酉 |
| [FPX-062](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-062) | 時區回撥 | 己丑 → 己丑 | 己丑 → 己丑 | 戌 → 戌 |
| [FPX-063](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-063) | 時區回撥 | 丁丑 → 丁丑 | 丁丑 → 丁丑 | 酉 → 酉 |
| [FPX-064](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-064) | 時區回撥 | 乙丑 → 乙丑 | 乙丑 → 乙丑 | 酉 → 酉 |
| [FPX-065](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-065) | 時區回撥 | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 寅 → 寅 |
| [FPX-066](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-066) | 時區回撥 | 己丑 → 己丑 | 己丑 → 己丑 | 卯 → 卯 |
| [FPX-067](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-067) | 時區回撥 | 丁丑 → 丁丑 | 丁丑 → 丁丑 | 寅 → 寅 |
| [FPX-068](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-068) | 時區回撥 | 己丑 → 己丑 | 己丑 → 己丑 | 寅 → 寅 |
| [FPX-069](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-069) | 時區回撥 | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 寅 → 寅 |
| [FPX-070](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-070) | 時區回撥 | 己丑 → 己丑 | 己丑 → 己丑 | 卯 → 卯 |
| [FPX-071](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-071) | 時區回撥 | 丁丑 → 丁丑 | 丁丑 → 丁丑 | 寅 → 寅 |
| [FPX-072](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-072) | 時區回撥 | 己丑 → 己丑 | 己丑 → 己丑 | 寅 → 寅 |
| [FPX-073](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-073) | 跨時辰的一分鐘 | 壬子 → 癸丑 | 壬子 → 壬子 | 寅 → 寅 |
| [FPX-074](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-074) | 跨時辰的一分鐘 | 辛丑 → 壬寅 | 辛丑 → 辛丑 | 丑 → 丑 |
| [FPX-075](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-075) | 跨時辰的一分鐘 | 甲寅 → 乙卯 | 甲寅 → 甲寅 | 丑 → 丑 |
| [FPX-076](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-076) | 跨時辰的一分鐘 | 癸卯 → 甲辰 | 癸卯 → 癸卯 | 子 → 子 |
| [FPX-077](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-077) | 跨時辰的一分鐘 | 戊辰 → 己巳 | 己巳 → 己巳 | 子 → 子 |
| [FPX-078](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-078) | 跨時辰的一分鐘 | 乙巳 → 丙午 | 丙午 → 丙午 | 亥 → 亥 |
| [FPX-079](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-079) | 跨時辰的一分鐘 | 戊午 → 己未 | 戊午 → 戊午 | 丑 → 丑 |
| [FPX-080](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-080) | 跨時辰的一分鐘 | 癸未 → 甲申 | 癸未 → 癸未 | 丑 → 丑 |
| [FPX-081](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-081) | 跨時辰的一分鐘 | 戊申 → 己酉 | 己酉 → 己酉 | 亥 → 亥 |
| [FPX-082](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-082) | 跨時辰的一分鐘 | 癸酉 → 甲戌 | 甲戌 → 甲戌 | 子 → 子 |
| [FPX-083](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-083) | 跨時辰的一分鐘 | 戊戌 → 己亥 | 己亥 → 己亥 | 亥 → 亥 |
| [FPX-084](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-084) | 跨時辰的一分鐘 | 辛亥 → 壬子 | 壬子 → 壬子 | 子 → 子 |
| [FPX-085](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-085) | 跨時辰的一分鐘 | 甲子 → 乙丑 | 甲子 → 甲子 | 丑 → 丑 |
| [FPX-086](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-086) | 跨時辰的一分鐘 | 己丑 → 庚寅 | 己丑 → 己丑 | 丑 → 丑 |
| [FPX-087](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-087) | 跨時辰的一分鐘 | 庚寅 → 辛卯 | 庚寅 → 庚寅 | 丑 → 丑 |
| [FPX-088](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-088) | 跨時辰的一分鐘 | 乙卯 → 丙辰 | 乙卯 → 丙辰 | 丑 → 子 |
| [FPX-089](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-089) | 跨時辰的一分鐘 | 戊辰 → 己巳 | 己巳 → 己巳 | 子 → 子 |
| [FPX-090](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-090) | 跨時辰的一分鐘 | 乙巳 → 丙午 | 乙巳 → 乙巳 | 丑 → 丑 |
| [FPX-091](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-091) | 跨時辰的一分鐘 | 戊午 → 己未 | 戊午 → 戊午 | 丑 → 丑 |
| [FPX-092](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-092) | 跨時辰的一分鐘 | 乙未 → 丙申 | 乙未 → 乙未 | 子 → 子 |
| [FPX-093](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-093) | 跨時辰的一分鐘 | 庚申 → 辛酉 | 庚申 → 辛酉 | 丑 → 子 |
| [FPX-094](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-094) | 跨時辰的一分鐘 | 乙酉 → 丙戌 | 丙戌 → 丙戌 | 亥 → 亥 |
| [FPX-095](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-095) | 跨時辰的一分鐘 | 庚戌 → 辛亥 | 辛亥 → 辛亥 | 子 → 子 |
| [FPX-096](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-096) | 跨時辰的一分鐘 | 癸亥 → 甲子 | 甲子 → 甲子 | 子 → 子 |
| [FPX-097](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-097) | 相差十五分鐘 | 壬子 → 壬子 | 壬子 → 壬子 | 寅 → 寅 |
| [FPX-098](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-098) | 相差十五分鐘 | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 丑 → 丑 |
| [FPX-099](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-099) | 相差十五分鐘 | 癸丑 → 癸丑 | 癸丑 → 癸丑 | 寅 → 寅 |
| [FPX-100](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-100) | 相差十五分鐘 | 壬寅 → 壬寅 | 壬寅 → 壬寅 | 丑 → 丑 |
| [FPX-101](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-101) | 相差十五分鐘 | 丙寅 → 丙寅 | 丙寅 → 丙寅 | 卯 → 卯 |
| [FPX-102](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-102) | 相差十五分鐘 | 癸卯 → 癸卯 | 癸卯 → 癸卯 | 寅 → 寅 |
| [FPX-103](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-103) | 相差十五分鐘 | 乙卯 → 乙卯 | 乙卯 → 乙卯 | 辰 → 辰 |
| [FPX-104](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-104) | 相差十五分鐘 | 庚辰 → 庚辰 | 庚辰 → 庚辰 | 辰 → 辰 |
| [FPX-105](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-105) | 相差十五分鐘 | 甲辰 → 甲辰 | 甲辰 → 甲辰 | 辰 → 辰 |
| [FPX-106](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-106) | 相差十五分鐘 | 己巳 → 己巳 | 己巳 → 己巳 | 巳 → 巳 |
| [FPX-107](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-107) | 相差十五分鐘 | 癸巳 → 癸巳 | 癸巳 → 癸巳 | 巳 → 巳 |
| [FPX-108](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-108) | 相差十五分鐘 | 丙午 → 丙午 | 丙午 → 丙午 | 午 → 午 |
| [FPX-109](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-109) | 相差十五分鐘 | 庚午 → 庚午 | 庚午 → 庚午 | 未 → 未 |
| [FPX-110](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-110) | 相差十五分鐘 | 乙未 → 乙未 | 乙未 → 乙未 | 未 → 未 |
| [FPX-111](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-111) | 相差十五分鐘 | 乙未 → 乙未 | 乙未 → 乙未 | 申 → 申 |
| [FPX-112](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-112) | 相差十五分鐘 | 庚申 → 庚申 | 庚申 → 庚申 | 申 → 申 |
| [FPX-113](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-113) | 相差十五分鐘 | 壬申 → 壬申 | 壬申 → 壬申 | 酉 → 酉 |
| [FPX-114](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-114) | 相差十五分鐘 | 己酉 → 己酉 | 己酉 → 己酉 | 酉 → 酉 |
| [FPX-115](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-115) | 相差十五分鐘 | 辛酉 → 辛酉 | 辛酉 → 辛酉 | 戌 → 戌 |
| [FPX-116](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-116) | 相差十五分鐘 | 戊戌 → 戊戌 | 戊戌 → 戊戌 | 酉 → 酉 |
| [FPX-117](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-117) | 相差十五分鐘 | 壬戌 → 壬戌 | 壬戌 → 壬戌 | 亥 → 亥 |
| [FPX-118](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-118) | 相差十五分鐘 | 丁亥 → 丁亥 | 丁亥 → 丁亥 | 戌 → 戌 |
| [FPX-119](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-119) | 相差十五分鐘 | 辛亥 → 辛亥 | 辛亥 → 辛亥 | 子 → 子 |
| [FPX-120](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-120) | 相差十五分鐘 | 甲子 → 甲子 | 甲子 → 甲子 | 子 → 子 |
| [FPX-121](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-121) | 緯度 | 壬子 → 壬子 | 壬子 → 壬子 | 寅 → 寅 |
| [FPX-122](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-122) | 緯度 | 辛丑 → 辛丑 | 辛丑 → 辛丑 | 丑 → 丑 |
| [FPX-123](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-123) | 緯度 | 癸丑 → 癸丑 | 癸丑 → 癸丑 | 寅 → 寅 |
| [FPX-124](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-124) | 緯度 | 壬寅 → 壬寅 | 壬寅 → 壬寅 | 丑 → 丑 |
| [FPX-125](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-125) | 緯度 | 丙寅 → 丙寅 | 丙寅 → 丙寅 | 卯 → 卯 |
| [FPX-126](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-126) | 緯度 | 癸卯 → 癸卯 | 癸卯 → 癸卯 | 寅 → 寅 |
| [FPX-127](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-127) | 緯度 | 乙卯 → 乙卯 | 乙卯 → 乙卯 | 辰 → 辰 |
| [FPX-128](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-128) | 緯度 | 庚辰 → 庚辰 | 庚辰 → 庚辰 | 辰 → 辰 |
| [FPX-129](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-129) | 緯度 | 甲辰 → 甲辰 | 甲辰 → 甲辰 | 辰 → 辰 |
| [FPX-130](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-130) | 緯度 | 己巳 → 己巳 | 己巳 → 己巳 | 巳 → 巳 |
| [FPX-131](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-131) | 緯度 | 癸巳 → 癸巳 | 癸巳 → 癸巳 | 巳 → 巳 |
| [FPX-132](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-132) | 緯度 | 丙午 → 丙午 | 丙午 → 丙午 | 午 → 午 |
| [FPX-133](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-133) | 緯度 | 庚午 → 庚午 | 庚午 → 庚午 | 未 → 未 |
| [FPX-134](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-134) | 緯度 | 乙未 → 乙未 | 乙未 → 乙未 | 未 → 未 |
| [FPX-135](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-135) | 緯度 | 乙未 → 乙未 | 乙未 → 乙未 | 申 → 申 |
| [FPX-136](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-136) | 緯度 | 庚申 → 庚申 | 庚申 → 庚申 | 申 → 申 |
| [FPX-137](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-137) | 緯度 | 壬申 → 壬申 | 壬申 → 壬申 | 酉 → 酉 |
| [FPX-138](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-138) | 緯度 | 己酉 → 己酉 | 己酉 → 己酉 | 酉 → 酉 |
| [FPX-139](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-139) | 緯度 | 辛酉 → 辛酉 | 辛酉 → 辛酉 | 戌 → 戌 |
| [FPX-140](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-140) | 緯度 | 戊戌 → 戊戌 | 戊戌 → 戊戌 | 酉 → 酉 |
| [FPX-141](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-141) | 緯度 | 壬戌 → 壬戌 | 壬戌 → 壬戌 | 亥 → 亥 |
| [FPX-142](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-142) | 緯度 | 丁亥 → 丁亥 | 丁亥 → 丁亥 | 戌 → 戌 |
| [FPX-143](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-143) | 緯度 | 辛亥 → 辛亥 | 辛亥 → 辛亥 | 子 → 子 |
| [FPX-144](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-144) | 緯度 | 甲子 → 甲子 | 甲子 → 甲子 | 子 → 子 |
| [FPX-145](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-145) | 經度 | 壬子 → 壬子 | 壬子 → 壬子 | 寅 → 寅 |
| [FPX-146](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-146) | 經度 | 辛丑 → 辛丑 | 庚子 → 辛丑 | 寅 → 丑 |
| [FPX-147](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-147) | 經度 | 癸丑 → 癸丑 | 癸丑 → 癸丑 | 寅 → 寅 |
| [FPX-148](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-148) | 經度 | 壬寅 → 壬寅 | 辛丑 → 壬寅 | 寅 → 丑 |
| [FPX-149](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-149) | 經度 | 丙寅 → 丙寅 | 丙寅 → 丙寅 | 卯 → 卯 |
| [FPX-150](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-150) | 經度 | 癸卯 → 癸卯 | 壬寅 → 癸卯 | 卯 → 寅 |
| [FPX-151](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-151) | 經度 | 乙卯 → 乙卯 | 乙卯 → 乙卯 | 辰 → 辰 |
| [FPX-152](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-152) | 經度 | 庚辰 → 庚辰 | 己卯 → 庚辰 | 巳 → 辰 |
| [FPX-153](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-153) | 經度 | 甲辰 → 甲辰 | 甲辰 → 甲辰 | 辰 → 辰 |
| [FPX-154](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-154) | 經度 | 己巳 → 己巳 | 戊辰 → 己巳 | 午 → 巳 |
| [FPX-155](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-155) | 經度 | 癸巳 → 癸巳 | 癸巳 → 癸巳 | 巳 → 巳 |
| [FPX-156](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-156) | 經度 | 丙午 → 丙午 | 乙巳 → 丙午 | 未 → 午 |
| [FPX-157](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-157) | 經度 | 庚午 → 庚午 | 庚午 → 庚午 | 未 → 未 |
| [FPX-158](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-158) | 經度 | 乙未 → 乙未 | 甲午 → 乙未 | 申 → 未 |
| [FPX-159](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-159) | 經度 | 乙未 → 乙未 | 乙未 → 乙未 | 申 → 申 |
| [FPX-160](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-160) | 經度 | 庚申 → 庚申 | 己未 → 庚申 | 酉 → 申 |
| [FPX-161](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-161) | 經度 | 壬申 → 壬申 | 壬申 → 壬申 | 酉 → 酉 |
| [FPX-162](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-162) | 經度 | 己酉 → 己酉 | 戊申 → 己酉 | 戌 → 酉 |
| [FPX-163](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-163) | 經度 | 辛酉 → 辛酉 | 辛酉 → 辛酉 | 戌 → 戌 |
| [FPX-164](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-164) | 經度 | 戊戌 → 戊戌 | 丁酉 → 戊戌 | 戌 → 酉 |
| [FPX-165](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-165) | 經度 | 壬戌 → 壬戌 | 壬戌 → 壬戌 | 亥 → 亥 |
| [FPX-166](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-166) | 經度 | 丁亥 → 丁亥 | 丙戌 → 丁亥 | 亥 → 戌 |
| [FPX-167](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-167) | 經度 | 辛亥 → 辛亥 | 辛亥 → 辛亥 | 子 → 子 |
| [FPX-168](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-168) | 經度 | 甲子 → 甲子 | 癸亥 → 甲子 | 丑 → 子 |
