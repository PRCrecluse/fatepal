# 紫微時間層對照 · FatePal

從同一顆星出發，對照大限、小限、流年與流月。逐日查看命宮何時改變，了解同一顆星為何會對應不同的宮名。

[English](https://prcrecluse.github.io/fatepal/ziwei-timing/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-timing/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-timing/)

本頁不會傳送或儲存輸入的資料，也不會把資料寫入連結。切換語言後會重新載入範例。 本工具用於核對傳統排盤規則，無法預測事件。日期與宮位可能讓人辨認出命盤，分享前請留意隱私。

## 模擬範例 · 閏月十五至十六

1995-06-15 · 09:37 UTC+08:00 · 女 · 民用時間 · 00:00 換日 · 2025-08-08 → 2025-08-09

### 紫微時間層 · 2025-08-08

農曆2025年閏6月15日 · 虛歲 31

每一層都在原盤的某個宮位起命宮。第二欄干支中的天干決定這一層的四化。

| 層次 | 干支 | 索引 | 對應本命宮位 | 該宮地支 |
| --- | --- | --- | --- | --- |
| 本命 | 乙亥 | 11 | 命宮 | 丑 |
| 大限 | 己卯 | 1 | 福德 | 卯 |
| 小限 | 癸未 | 5 | 遷移 | 未 |
| 流年 | 乙巳 | 3 | 官祿 | 巳 |
| 流月 | 癸未 | 9 | 夫妻 | 亥 |

大限虛歲 26–35 · `/palaces/1/decadeAges`

生年地支為亥，小限從虛歲一歲起算 · `(11 − 30) mod 12 = 5`

流月命宮索引，每 12 宮循環 · `(3 − 5 + 5 + 6) mod 12 = 9`

依序代入流年命宮索引、換算後的生月、出生時辰序號與換算後的目標月。閏月從十六日起按下一個月計算。

#### 四化落點

每格依序列出星名、原盤索引和這一層的宮名。

| 層次 | 祿 | 權 | 科 | 忌 |
| --- | --- | --- | --- | --- |
| 本命 | 天機 [1] 福德 | 天梁 [3] 官祿 | 紫微 [2] 田宅 | 太陰 [11] 命宮 |
| 大限 | 武曲 [10] 子女 | 貪狼 [0] 兄弟 | 天梁 [3] 福德 | 文曲 [7] 遷移 |
| 小限 | 破軍 [8] 田宅 | 巨門 [1] 財帛 | 太陰 [11] 遷移 | 貪狼 [0] 疾厄 |
| 流年 | 天機 [1] 夫妻 | 天梁 [3] 命宮 | 紫微 [2] 兄弟 | 太陰 [11] 財帛 |
| 流月 | 破軍 [8] 兄弟 | 巨門 [1] 官祿 | 太陰 [11] 福德 | 貪狼 [0] 田宅 |

#### 核對一顆星

兩層天干相同，原盤索引 11 的太陰在兩層都化科。兩層命宮起點不同，因此這顆星對應的宮名也不同。

- 小限 癸未 [5] → 遷移
- 流月 癸未 [9] → 福德

- 本命星曜 · `/palaces/11/majorStars/1/name` = `太陰`
- 原盤四化 · `/palaces/11/majorStars/1/transformation` = `忌`
- 天干四化表 · `/heavenlyStems/guiHeavenly/mutagen/2` = `taiyinMaj`

### 逐日核對 · 2025-08-08 → 2025-08-09

共核對 2 個日期。首列為起點，之後每逢農曆初一都列出，即使四層都沒有改變。

| 日期 | 農曆 | 分界 | 命宮索引改變 | 四化星曜改變 | 流月干支與索引 |
| --- | --- | --- | --- | --- | --- |
| 2025-08-08 | 農曆2025年閏6月15日 | 起點 | — | — | 癸未 [9] |
| 2025-08-09 | 農曆2025年閏6月16日 | 閏月十六 | 流月 | 流月 | 甲申 [10] |

只比較起訖日期時有差異的層次 · 流月

即使宮位未動，起訖比較也會計入童限結束、超出表格範圍等狀態變化。每個日期都分別計算。

## 五個可以重算的問題

### [太陰為何會有兩個宮名？](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-timing/#case-leap)

2025-08-08，小限與流月同為癸未，原盤索引 11 的太陰在兩層都化科。兩層命宮分別從 5 和 9 算起，太陰便分別對應遷移與福德。原盤記載的太陰化忌仍然保留。

1995-06-15 · 09:37 UTC+08:00 · 女 · 民用時間 · 00:00 換日 · 2025-08-08 → 2025-08-09

### [每逢初一都會換層嗎？](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-timing/#case-month)

這 32 天裡，7 月 25 日是閏六月初一，8 月 23 日是七月初一，這兩天都沒有換層。實際變化發生在 8 月 9 日閏六月十六，流月從癸未 [9] 轉為甲申 [10]。

1995-06-15 · 09:37 UTC+08:00 · 女 · 民用時間 · 00:00 換日 · 2025-07-24 → 2025-08-24

### [虛歲何時增加一歲？](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-timing/#case-year)

2026-02-17 是農曆新年，虛歲從 31 增至 32，流年從乙巳轉為丙午。大限仍在索引 1，涵蓋虛歲 26 至 35。小限與流月都換了位置。

1995-06-15 · 09:37 UTC+08:00 · 女 · 民用時間 · 00:00 換日 · 2026-02-16 → 2026-02-17

### [進入大限時，宮位會維持原位嗎？](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-timing/#case-child)

1994 年出生的這張水二局命盤，童限與第一個大限都用丁丑 [11]。1995-01-31 進入虛歲 2，狀態改變，這一層的命宮與四化星曜都沒變。

1994-06-15 · 09:37 UTC+08:00 · 女 · 民用時間 · 00:00 換日 · 1995-01-30 → 1995-01-31

### [小限為何留白？](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-timing/#case-limit)

1901 年的模擬命盤在 2021-02-12 到了虛歲 121。小限表只列到 120，這一層的四化留白。索引 9 的大限仍可查到虛歲 124。表格範圍與壽命無關。

1901-06-15 · 09:37 UTC+08:00 · 女 · 民用時間 · 00:00 換日 · 2021-02-11 → 2021-02-12

## 如何核對

本命盤採用 OpenFate 中州派設定與 iztro 預設四化表。流年與虛歲以農曆新年為界，閏月十六日起按下個月計算。這裡只對照大限、小限、流年與流月，未推算流日或流時。

命令列範例列出 8 月 8 日的命盤，並逐日核對 7 月 24 日至 8 月 24 日這 32 天。在網頁上選擇「兩次初一」即可重算這段期間。

```sh
node examples/ziwei-timing.mjs zh-TW
node experiments/ziwei-timing/verify.mjs
```

- [範例與公式](https://github.com/PRCrecluse/fatepal/blob/main/docs/ziwei-timing.md)
- [計算原始碼](https://github.com/PRCrecluse/fatepal/blob/main/src/ziwei-timing.mjs)
- [天干四化表](https://github.com/PRCrecluse/fatepal/blob/main/vendor/openfate/ziwei-engine/vendor/iztro/lib/data/heavenlyStems.js)
- [重算驗證](https://github.com/PRCrecluse/fatepal/blob/main/experiments/ziwei-timing/README.md)
- [紫微十二宮](https://prcrecluse.github.io/fatepal/zh-tw/palaces/)
- [個人報告](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/)
- [來源與授權](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)

OpenFate Zi Wei 0.3.0 · iztro 2.5.8 · Zhongzhou · split-halves · lunar-lite 0.2.9 · lunar-typescript 1.8.7

FatePal contributors · OpenFate Engineering · SylarLong · 6tail · MIT · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
