# 出生時辰不詳的個人報告｜八字、紫微斗數與西洋占星 · FatePal

只記得日期就看一整天，記得大致時段就縮小範圍。逐分比對提示和排盤依據，不必猜出生時辰。

[時辰不詳，哪些解讀還成立？](https://prcrecluse.github.io/fatepal/zh-tw/birth-time-report/)

[English](https://prcrecluse.github.io/fatepal/birth-time-report/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/birth-time-report/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/birth-time-report/index.md)

## 只知道日期，前三柱都能保留嗎？

月柱和日柱也可能改變。以 2024 年 4 月 4 日、東經 120°、UTC+08:00 為例，依民用時排盤，15:02 還是丁卯月，15:03 起為戊辰月。若在 23:00 換日，最後一小時的日柱又從戊戌變為己亥。

上方清明範例使用真太陽時。依鐘錶時間，15:03 先換時柱，15:06 才換月柱。另一份節氣表依實際 UTC 時刻查，15:03 至 15:05 這三分鐘要保留兩種結果。

## 五則提示的文字相同，依據也相同嗎？

把工作範例縮到 15:03 至 15:05。三個時刻的四柱都是甲辰 丁卯 戊戌 庚申。四則提示的文字和依據都沒變。最後一則仍在問別人如何評價這份工作，但對應段落引用的天頂黃經依序為 60.9813°、61.2214° 和 61.4613°。

## 為什麼一個 01:30 會有兩份結果？

2024 年 11 月 3 日紐約時鐘回撥。依範例座標和真太陽時計算，UTC−04:00 的 01:30 對應戊子時，UTC−05:00 的 01:30 對應己丑時。要查有時區偏移的紀錄，無法從哪一則解讀較像自己來判斷。

## 只比對文字，會漏掉多少變化？

FatePal 重算了 17 個模擬時段。兩個時段在當地沒有出現，其餘 15 個各看三個主題、五則提示，共 225 項。110 項文字相同，其中 26 項至少有一處引用改變。簡中、繁中與英文的分類一致，每項只計算一次。

試試 2021 年 11 月 7 日紐約 01:20 至 01:40。21 個鐘面分鐘各出現兩次。依民用時，約定主題的五則提示和依據都相同。改用真太陽時，五則文字都隨時間改變。另一個練習只取水星所在星座，全程在天蠍座，宮位仍要分開看。

## 如何重算？

比對實驗選了三個模擬日期。使用 OpenFate MCP 0.8.0 的關係工具時，若省略時辰，會得到 unknown-hour，時柱留空。逐分提供具體時刻後，4,320 組四柱、關係規則和引用值都與 FatePal 一致。雙方使用同一八字引擎。

匯出 JSON 可查看全部引用路徑。依說明逐分重算單一時刻的報告，或用四柱索引核對東經 120° 的範例。

[FPW-003 · 民用時](https://prcrecluse.github.io/fatepal/zh-tw/birth-time-report/#FPW-003) · [FPW-004 · 真太陽時](https://prcrecluse.github.io/fatepal/zh-tw/birth-time-report/#FPW-004)

## 模擬範例 · 清明交節

最近一項工作裡，別人在哪一步看見了我的貢獻？

2024-04-04 · 15:00–15:09 · UTC+08:00 · 120°, 30.25° · 女 · 真太陽時 · 換日時間 23:00

10 個時刻中，年柱 甲辰、日柱 戊戌 始終相同。
五則提示中，1 則文字相同但依據有變，4 則文字隨時刻而變。
可以先查出生紀錄，確認時間是否早於 15:06。月柱在 15:05 是丁卯，到 15:06 變為戊辰。

- 鐘面分鐘數 · 10
- 可計算的時刻 · 10
- 跳過的分鐘 · 0
- 回撥多出的時刻 · 0
- 無法計算的時刻 · 0
- 3 個時刻的年柱或月柱與另一份節氣表不同。這裡沿用八字引擎的結果，請同時核對兩種讀法。

包含頭尾兩個整分，都取第 0 秒。只有提示文字和相關段落引用的每個欄位都相同，才列為維持不變。

這些問題只供文化體驗和自我回顧。時段長短無法說明哪一種讀法更可能，也不能用來推定出生時辰或預測事件。

### 只用部分依據，還能問什麼？ · 隨時間改變

這個練習單獨列出，不計入原來的五則提示。

這題只看月干，以及它相對於日干的十神。沒有用到時柱。

#### 月干丁對日干戊 · 正印

15:00–15:05

在初稿裡找找「查閱可信的指引來核對決定」這一步。交接時有沒有提到是誰做的？如果根本沒做過這件事，就略過。

- 八字 · /pillars/day/stem = 戊
- 八字 · /pillars/month/stem = 丁
- 八字 · /pillars/month/stemTenGod = 正印

#### 月干戊對日干戊 · 比肩

15:06–15:09

在初稿裡找找「與同伴平分一項工作」這一步。交接時有沒有提到是誰做的？如果根本沒做過這件事，就略過。

- 八字 · /pillars/day/stem = 戊
- 八字 · /pillars/month/stem = 戊
- 八字 · /pillars/month/stemTenGod = 比肩

### 排盤依據

| 排盤依據 | 結果 | 取值數 | 時段數 | 內容 |
| --- | --- | --- | --- | --- |
| 四柱 | 隨時間改變 | 3 | 3 | — |
| 年柱 | 維持不變 | 1 | 1 | 甲辰 |
| 月柱 | 隨時間改變 | 2 | 2 | — |
| 日柱 | 維持不變 | 1 | 1 | 戊戌 |
| 時柱 | 隨時間改變 | 2 | 2 | — |
| 紫微安星日期 | 維持不變 | 1 | 1 | 2024-04-04 |
| 日干 | 維持不變 | 1 | 1 | 戊 |
| 月干與十神 | 隨時間改變 | 2 | 2 | — |
| 時干與十神 | 隨時間改變 | 2 | 2 | — |
| 本宮與地支 | 隨時間改變 | 2 | 2 | — |
| 主星讀法 | 隨時間改變 | 2 | 2 | — |
| 本宮四化 | 維持不變 | 1 | 1 | 無 |
| 對宮四化 | 隨時間改變 | 2 | 2 | — |
| 天頂 | 維持不變 | 1 | 1 | 雙子座 · 第 10 宮 |
| 天頂黃經 | 隨時間改變 | 10 | 10 | — |
| 整宮制第 10 宮 | 維持不變 | 1 | 1 | 雙子座 · 十個天體均未落入 |

### 四柱在哪一分鐘改變

| 當地時間 | 四柱在哪一分鐘改變 | 可計算的時刻 |
| --- | --- | --- |
| 15:00–15:02 | 甲辰 丁卯 戊戌 己未 | 3 |
| 15:03–15:05 | 甲辰 丁卯 戊戌 庚申 | 3 |
| 15:06–15:09 | 甲辰 戊辰 戊戌 庚申 | 4 |

### 回看五則提示

#### 先想一想 · 隨時間改變

紫微斗數 · 2 種文字，2 組依據

| 當地時間 | 內容 |
| --- | --- |
| 15:00–15:02 | 從官祿宮回想「在壓力下作決定」這一步。同伴看得見的付出，驗收成果的人也看得到嗎？ |
| 15:03–15:09 | 從官祿宮回想「排出先後順序、在壓力下作決定」這一步。同伴看得見的付出，驗收成果的人也看得到嗎？ |

#### 回想一件事 · 隨時間改變

八字 · 3 種文字，3 組依據

| 當地時間 | 內容 |
| --- | --- |
| 15:00–15:02 | 上一次交接裡，試著找出「分配有限的資源」這一步。它和「查閱可信的指引來核對決定」一樣受人注意嗎？ |
| 15:03–15:05 | 上一次交接裡，試著找出「做出別人能沿用的初稿」這一步。它和「查閱可信的指引來核對決定」一樣受人注意嗎？ |
| 15:06–15:09 | 上一次交接裡，試著找出「做出別人能沿用的初稿」這一步。它和「與同伴平分一項工作」一樣受人注意嗎？ |

#### 另一種解釋 · 隨時間改變

紫微斗數 · 2 種文字，2 組依據

| 當地時間 | 內容 |
| --- | --- |
| 15:00–15:02 | 給回饋的人也許只看過定稿。先核對「在壓力下作決定」那一步誰在場，再想想沒有被提到的原因。 |
| 15:03–15:09 | 給回饋的人也許只看過定稿。先核對「排出先後順序、在壓力下作決定」那一步誰在場，再想想沒有被提到的原因。 |

#### 先核對這一點 · 隨時間改變

八字 · 3 種文字，3 組依據

| 當地時間 | 內容 |
| --- | --- |
| 15:00–15:02 | 翻一份初稿或交接記錄。「查閱可信的指引來核對決定」和「分配有限的資源」各留下了什麼痕跡？兩者都沒有也可以。 |
| 15:03–15:05 | 翻一份初稿或交接記錄。「查閱可信的指引來核對決定」和「做出別人能沿用的初稿」各留下了什麼痕跡？兩者都沒有也可以。 |
| 15:06–15:09 | 翻一份初稿或交接記錄。「與同伴平分一項工作」和「做出別人能沿用的初稿」各留下了什麼痕跡？兩者都沒有也可以。 |

#### 再核對這一點 · 文字相同，依據有變

西洋占星 · 1 種文字，10 組依據

| 當地時間 | 內容 |
| --- | --- |
| 15:00–15:09 | 回想一句具體的回饋。對方提到的是「比對不同說法」、最後的成果，還是別的事？ |

### 用兩個時刻核對

2024-04-04 15:05 UTC+08:00 · 2024-04-04T07:05:00Z

2024-04-04 15:06 UTC+08:00 · 2024-04-04T07:06:00Z

#### 八字

| JSON Pointer | 15:05 | 15:06 |
| --- | --- | --- |
| /pillars/month/stem | "丁" | "戊" |
| /pillars/month/stemTenGod | "正印" | "比肩" |

#### 西洋占星

| JSON Pointer | 15:05 | 15:06 |
| --- | --- | --- |
| /midheaven/longitude | 61.4613 | 61.7011 |

### 計時核對

| UTC | 八字 | 紫微斗數 | 四柱在哪一分鐘改變 | lunar-javascript 1.7.7, UTC+08:00 |
| --- | --- | --- | --- | --- |
| 2024-04-04T07:03:00Z | 2024-04-04T15:00:07 | 2024-04-04T15:00:07 | 甲辰 丁卯 戊戌 庚申 | 甲辰 戊辰 |
| 2024-04-04T07:04:00Z | 2024-04-04T15:01:07 | 2024-04-04T15:01:07 | 甲辰 丁卯 戊戌 庚申 | 甲辰 戊辰 |
| 2024-04-04T07:05:00Z | 2024-04-04T15:02:07 | 2024-04-04T15:02:07 | 甲辰 丁卯 戊戌 庚申 | 甲辰 戊辰 |

JSON 保留各項依據，CSV 逐分列出能計算的時刻。

### 方法與來源

fatepal-birth-time-report/1 · 1.0.0 · zh-TW

FatePal contributors · https://github.com/PRCrecluse/fatepal · MIT

OpenFate · adapted selection, presentation and optional script conversion · CC BY 4.0

- <https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/README.md>
- <https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0>
- <https://github.com/openfate-ai/ziwei-engine/releases/tag/corpus-v1.0.0>
- <https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0>
- <https://github.com/openfate-ai/bazi-engine>
- <https://creativecommons.org/licenses/by/4.0/>

## 如何看結果

- [已知時分，產生完整報告](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/)
- [核對 39 章與 147 條規則](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/)
- [用四柱反查時間](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/)
- [FatePal 官網時辰工具](https://fatepal.ai/zh-tw/tools/birth-hour)
- [官網午夜重算範例](https://fatepal.ai/zh-tw/developers/examples#check-FPW-017-1)
- [方法、命令列與本機 MCP](https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/README.zh-TW.md)
- [225 項比對 · CSV](https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/decisions.csv)
- [複核 Hugging Face 資料表](https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/hub.py)
- [4,320 組比對 · JSON](https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/pair.json)
- [逐分重算程式](https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/replay.mjs)

FatePal 使用 OpenFate 引擎。比對程式採 MIT 授權，改編的解讀和觀測資料採 CC BY 4.0。

- [來源說明](https://github.com/PRCrecluse/fatepal/blob/main/experiments/time-report/NOTICE.md)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [GitHub](https://github.com/PRCrecluse/fatepal)
