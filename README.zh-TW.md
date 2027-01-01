# FatePal 排盤實驗室

[**線上試算**](https://prcrecluse.github.io/fatepal/#lang=zh-TW) · [開發者指南](https://fatepal.ai/zh-tw/developers) · [下載離線版](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Chart-Lab.html)

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md)

FatePal 排盤實驗室可以同時試算八字、紫微斗數與西洋占星。想知道兩份命盤為什麼不同，先固定其他條件，只改動一項設定。你可以逐欄查看差異，或開啟其中一張命盤，查閱各章引用的星曜、宮位與干支。

[**八字流月日曆與個人報告**](https://prcrecluse.github.io/fatepal/zh-tw/solar-months/) · [對照兩個月](https://prcrecluse.github.io/fatepal/zh-tw/solar-months/#compare) · [比較兩種規則](https://prcrecluse.github.io/fatepal/zh-tw/solar-months/#leap) · [下載 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/solar-months-v1.0.0/FatePal-Solar-Months-1.0.0.zip)

[為什麼兩本日曆都寫 15:40，月柱卻不同？](https://prcrecluse.github.io/fatepal/zh-tw/solar-months/#liqiu) 2017 年 8 月 7 日香港立秋，歷表算出 15:40:01，獨立驗算得到 15:39:59.85。兩者取最接近的整分鐘都是 15:40。在 15:40:00，前者仍為丁未月，後者已是戊申月。從第 01 秒到第 59 秒，兩者都是戊申月。 [重做模型對照](experiments/solar-months/README.md)

[**八字、紫微斗數與西洋占星的本機 MCP 工具**](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/) · [下載離線版](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [輸入格式](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

[臺北清明前後，兩次校時會改到同一柱嗎？](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#region) 14:58 換算真太陽時後是 15:01:22，時柱由己未變成庚申，命宮也從申移到未。15:02 換算後是 15:05:23，這次變的是月柱，從丁卯換成戊辰。 `node check.mjs --city taipei` · [檢查全部 18 例](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#start)

[**產生個人命盤報告**](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/) · [輸入時間與地點排出三張命盤](https://prcrecluse.github.io/fatepal/#view=reader&lang=zh-TW) · [用原始碼重算](docs/personal-report.md)

回想一次工作交接、一個約定或一天裡的空檔。報告會從三張命盤分別提問，提出另一種可能，並列出引用的欄位。可填入一個時間，也可保留兩組設定做比較。資料在裝置上計算，亦可[用本機 MCP 讀取報告](docs/local-personal-report.md)。

**不確定出生時辰，八字還能看什麼？** [選擇一整天或大約的時段來比較](https://prcrecluse.github.io/fatepal/zh-tw/birth-time-report/)。在 15 組模擬時段的 225 項比較中，有 110 項的問法相同，其中 26 項引用的命盤資料卻有變化。[試算相鄰的 3 分鐘](https://prcrecluse.github.io/fatepal/zh-tw/birth-time-report/#three) · [逐項核對依據](experiments/time-report/README.zh-TW.md)

**同一組八字，為什麼一次只符合 3 分鐘，另一次卻有 2 小時？** 查「甲辰 丁卯 戊戌 庚申」，固定東經 120°、UTC+08:00，依真太陽時於 23 點換日。符合的鐘錶時間為 2024 年 4 月 4 日 15:03–15:05 和 2084 年 3 月 20 日 15:08–17:07，起訖時間都算在內。 [四柱反查 1900 至 2099 年](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/#qingming) · [下載 Parquet 資料](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)

**北京 16:25 和 16:29，為什麼月柱有時相同、有時不同？** 2024 年 2 月 4 日立春，兩次換算出的真太陽時都還沒到 16:27。依出生時刻查表，第二次已進入甲辰年、丙寅月。[比較兩種取法如何影響工作解讀](https://prcrecluse.github.io/fatepal/zh-tw/personal-report/#lichun) · [按秒重算](docs/start-of-spring.md)

**年表都寫 2002 年，哪張命盤已經起運？**

12 月 1 日比對同一時刻，A 尚未起運，B 已進入癸未運。兩盤的流月四化星相同，流月命宮不同。行運太陽與兩盤本命木星合相，一張正在接近，另一張已經遠離。 [完整重算步驟](docs/date-study.zh-TW.md)

[同日比對兩張命盤](https://prcrecluse.github.io/fatepal/zh-tw/date-study/) · [八字起運與大運](https://prcrecluse.github.io/fatepal/zh-tw/luck-cycle/) · [出生秒數核對](https://prcrecluse.github.io/fatepal/zh-tw/birth-seconds/) · [紫微流月與四化](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-timing/) · [西占行運相位](https://prcrecluse.github.io/fatepal/zh-tw/transit-aspects/)

[本機 MCP 的六項時間與地支查詢](docs/local-timing.md) · [下載離線 MCP 套件](https://github.com/PRCrecluse/fatepal/releases/download/timing-v1.0.0/FatePal-Timing-MCP-1.0.0.zip) · [開啟三表計算筆記本](notebooks/chart-studies/FatePal-Chart-Studies.ipynb) · [使用 Hugging Face Datasets 重算](notebooks/chart-studies/README.md)

[逐欄篩選三盤對照資料](https://prcrecluse.github.io/fatepal/zh-tw/data/) · [48 筆四柱輸入檢查](https://prcrecluse.github.io/fatepal/zh-tw/data/four-pillars/) · [重現步驟](docs/data-pages.md)

[查詢十神、藏干與納音](https://prcrecluse.github.io/fatepal/zh-tw/pillars/) · [35 個紫微斗數範例](experiments/ziwei/README.md)

[**凌晨零點出生，日柱仍是前一天？**](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/) 這個八字排盤範例中，零點換算成真太陽時是前一天的 23:59:59。17 個時段共有 93 筆時柱提示，依 UTC 時間比對後只剩 61 個時間點與一組四柱。[用六套資料集重算](experiments/late-zi/README.md)。

[**依問題查資料集**](https://prcrecluse.github.io/fatepal/zh-tw/datasets/) · [查詢起運、流月和行運的原始紀錄](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/) · [執行雙語筆記本](notebooks/timing/README.md)

[**如何從命盤查回十張原始資料表？**](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/#FPX-025-B) FPX-025-B 在紫微宮位表對應 `FPX-001-A`，在西洋占星宮位表對應 `FPX-025-A`。可下載十張表的列號，用 [Python 和 SQLite 分別核對](huggingface/case-rows/README.md)。

[**何時可以用八字時柱排除紫微命盤的候選組合？**](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#mcp_checks) 命宮在丑、身宮在卯，以壬子時核對。時辰分界尚未確認（[FPH-646](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#FPH-646)）或兩者不同（[FPH-074](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#FPH-074)），兩組都保留。假設分界相同（[FPH-360](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#FPH-360)），兩組都不符。 [從工具請求查回原始命盤](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#trace=FPX-025-A-2-swap-shared) · [核對 858 筆工具請求](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [下載全部十組資料集](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

[**出生時間碰上時鐘回撥，命盤會變嗎？**](https://prcrecluse.github.io/fatepal/zh-tw/repeated-time/#repeat=FPX-050-0130-solar_00) 24 次時鐘回撥共有 1,320 個重複分鐘。採鐘錶時間，兩次的時柱都一樣。改採真太陽時，有 624 個分鐘的兩次時柱不同。選定時間後，可逐章比對。 [方法與資料](experiments/repeated-time/README.md) · [離線版](https://github.com/PRCrecluse/fatepal/releases/download/repeated-time-v1.0.0/FatePal-Repeated-Time-1.0.0.zip)

晚一秒出生，為什麼起運時間反而提早將近一小時？[比對 FPX-002-A 的第 10 秒和第 11 秒](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#birth_seconds)，再用 Hugging Face Datasets 核對原始紀錄。指南收錄十組資料集的 31 張測試表，每張都附上可執行的 Python 範例。

**[兩種計時方式各查到 123 分鐘，有幾分鐘重疊？](https://prcrecluse.github.io/fatepal/zh-tw/datasets/#intervals)** 反查甲辰 丁卯 戊戌 庚申，按鐘錶時間和真太陽時各找到 123 分鐘。其中有 112 分鐘重疊，扣掉重複的部分後，共有 134 分鐘符合。 1900–2099 年 · 東經 120° · UTC+08:00 · 23 點換日 · 不計日光節約時間。

## 怎麼反查四柱、查紫微單宮和比較宮位制？

- [八字四柱反查](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/)　在東經 120°、UTC+08:00 的設定下，採用鐘錶時間排盤，1995 年 6 月 15 日共有 120 個整分符合「乙亥 壬午 丁丑 乙巳」。09:00 和 09:37 都符合，無法只憑四柱推定出生的確切分鐘。
- [紫微斗數單宮查詢](https://prcrecluse.github.io/fatepal/zh-tw/palaces/)　為什麼空宮也有四化？FPX-018 的 B 盤官祿宮沒有主星，仍有文昌化科。借來的天機、天梁位於對宮夫妻宮，天機化權也留在夫妻宮。
- [整宮制與等宮制比較](https://prcrecluse.github.io/fatepal/zh-tw/houses/)　臺北範例中，金星的黃經維持在 4.42743609°。把第一宮宮頭從上升星座的起點改為上升點，金星就從第 3 宮改落第 2 宮。

請參閱[計算步驟](docs/chart-studies.zh-TW.md)，以模擬資料重算三個範例。

## 為什麼只查整點會找不到這組四柱？

2024 年 2 月 4 日，採東經 120°、UTC+08:00、鐘錶時間及子初換日，曆表記載的立春時刻為 16:27:07。每分鐘取第 0 秒，**16:28 至 16:59** 這 32 筆都符合甲辰 丙寅 戊戌 庚申。只查整點會全部漏掉。[核對這段時間與前後一分鐘](experiments/clock-resolution/README.zh-TW.md)，或從[兩種取時和兩種換日設定](experiments/clock-settings/README.md)查出日柱改變的原因。

[三組 Hugging Face 測試資料](huggingface/studies/README.md)分別收錄 73 筆反查請求、1,500 筆紫微宮位紀錄及 2,880 筆行星落宮比較。

[本機 MCP 的三項工具](docs/local-chart-studies.md)可直接反查四柱、核對紫微十二宮及比較宮制。以原始碼啟動時，可分別啟用這三項工具與個人報告，兩者都啟用時共 11 項。已發布的本機套件保留 7 項，公開範例服務保留 12 項。

## 如何透過 MCP 在本機排八字、查紫微命盤？

[本機版的 7 項工具](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/)可核對指定時刻、八字起運、紫微宮位和西洋占星相位。下載[獨立壓縮檔](https://github.com/PRCrecluse/fatepal/releases/download/local-mcp-v1.5.0/FatePal-Local-MCP-1.5.0.zip)，解壓縮後，在該資料夾用 Node.js 20 或更新版本執行 15 個模擬範例。

```sh
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
```

- 2021 年 11 月 7 日，[紐約的 01:30](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#fold) 出現了兩次，分別對應 UTC 05:30 和 06:30。紀錄不足時請保留兩種可能。同時填入時區和時差，就能辨識被跳過的分鐘或不相符的時差。
- 把 09:37 改為 13:37，[英文八字筆記第 4 章](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#comparison)用字相同，引用的時干十神卻從偏印變成比肩。
- [紫微命宮](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#life)在丑，太陽與太陰同坐。[日月同臨](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#lights)的兩項判定可分別查閱主星紀錄。西洋占星的 [T 三角](https://prcrecluse.github.io/fatepal/zh-tw/local-mcp/#square)則能逐一核對與目標角度的差距。

原有的 [12 項公開範例工具](docs/agents.md)維持獨立。若要自行輸入時刻，請只連接可信任的用戶端。用戶端可能儲存或轉送輸入與結果。[參數說明](docs/local-mcp.md#本机排盘工具) · [與 OpenFate MCP 同題試算](experiments/stdio-comparison/README.md#中文摘要)

## 出生時間只差幾分鐘，哪些解讀會跟著變？

[在本機比對兩份報告](https://prcrecluse.github.io/fatepal/zh-tw/compare/)，逐章核對 **39 章解讀**的文字和依據，再展開 **147 條格局規則**，查看兩張盤分別符合哪些條件。下載網頁後即可離線使用。匯出的報告含兩組輸入資料，請妥善保管。

| 想查的問題 | 可自行重算的範例 |
| --- | --- |
| 兩段解讀文字相同，引用的欄位也相同嗎？ | [03:02 的真太陽時範例](docs/reading-comparison.md)校正為 02:55:27，時干十神從正官變成偏財，英文感情短評卻沒有改變。 |
| 差一個條件就不成格嗎？ | [化火格](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#bazi-transform-fire)在 1990 年 5 月 18 日 12:59 符合條件，13:00 有一項不符，仍待確認。第三筆範例 16:30 才判為明確不符。 |
| 換日或調整時刻會影響幾條規則？ | [FPX-001](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-001)改採 23:00 換日後，有 9 條判定改變。[FPX-099](https://prcrecluse.github.io/fatepal/zh-tw/patterns/#FPX-099)將時鐘往後調 15 分鐘，上升點度數改變，147 條判定都相同。 |

[格局查詢](https://prcrecluse.github.io/fatepal/zh-tw/patterns/)支援繁簡中文、英文與別名。原有 168 組模擬盤涵蓋 106 條規則的符合範例。加上[另選的 81 個時刻](experiments/pattern-coverage/README.md)，共有 139 條可比對符合與明確不符的範例。另有 6 條只找到不符範例，2 條需要當事人補充經歷。這些數字描述測試涵蓋範圍，無法用來判斷預測準確率。

[在本機核對個人資料](docs/local-rule-evidence.md) · [用 MCP 重算公開範例](docs/pattern-evidence.md) · [中英資料分析教學](notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb) · [下載 49,392 筆原始判定](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip)

### 為什麼六種紫微格局一直找不到符合的範例？

[金輿扶駕相差一分鐘的兩張命盤](https://prcrecluse.github.io/fatepal/zh-tw/ziwei-rules/#lights-emperor)中，2004 年 6 月 15 日 18:59 紫微坐命。到了 19:00，太陽、太陰夾命時，紫微已移到別宮。兩項條件必須在同一張命盤同時成立。[逐項核對六種格局](experiments/ziwei-six/README.zh-CN.md)共用到 103,680 組邏輯取值，其中包含實際曆法不會出現的組合。結論僅適用於此版安星規則，無法據此估算出現機率。

## 只記得大概的出生時段，哪些結果仍可參考？

[逐分鐘比對出生時段](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/)。輸入起訖時間，查看八字、紫微斗數與西洋占星哪些欄位有變，並逐章核對解讀和引用依據。還能查看身宮所在的大限、起運時間及日時關係。下載 HTML 檔即可離線使用。

以 2024 年 2 月 29 日 22:45 至 23:15 為例，[子初換日](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-001)有 6 個欄位全程相同，[午夜換日](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-002)則有 9 個。另有[只差一秒就跨過子初的範例](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-016)。這些結果可以協助核對排盤方式，無法藉此推斷真正的出生時間。

[17 組重算步驟](experiments/window/README.md) · [1,841 筆觀測](experiments/window/observations.csv) · [獨立星曆核對](experiments/window/reference/README.md) · [紫微規則的原盤欄位](src/ziwei-evidence.mjs) · [用 Hugging Face Datasets 讀取兩份資料表](huggingface/windows/README.md)

## 晚上十一點以後出生，日柱要算哪一天？

以 **FPX-001** 為例。當地時間是 2024 年 2 月 29 日 23:55，UTC+8，東經 120°、北緯 30.25°，未校正真太陽時。採午夜換日，日柱是癸亥。改成子初換日，日柱是甲子。這套算法在兩種設定下都排出甲子時。

紫微的安星日期從 2 月 29 日移到 3 月 1 日。西占採用的時間點與座標沒有變，上升點黃經同為 237.9188°。可以對照[子時換日的逐分鐘範例](https://fatepal.ai/zh-tw/learn/calendar/zi-hour-rollover)與[紫微三方四正查詢](https://fatepal.ai/zh-tw/explore/palace-directions)。

![兩種換日設定的逐欄比較](docs/assets/comparison-tw.png)

## 真太陽時和換日方式分別影響哪一柱？

每組只調整一個設定。24 組換日範例的日柱都改變了，時柱則完全相同。另外 24 組比較當地時間與真太陽時，其中 14 組的時柱改變，日柱皆相同。這些範例特別選在交界附近，比例僅適用於這批測試。

| 調整項目 | 八字 | 紫微斗數 | 西洋占星 |
| --- | --- | --- | --- |
| [從午夜改為子初換日](https://prcrecluse.github.io/fatepal/zh-tw/data/#FPX-001-note) | 24 組日柱改變 | 24 組安星日期改變 | 上升星座皆相同 |
| [套用真太陽時](https://prcrecluse.github.io/fatepal/zh-tw/data/#FPX-025-note) | 14 組時柱改變 | 14 組命宮地支改變 | 上升星座皆相同 |
| [重複鐘點改用另一個時差](https://prcrecluse.github.io/fatepal/zh-tw/data/#FPX-049-note) | 時柱皆相同 | 安星日期皆相同 | 7 組上升星座改變 |

[開啟可執行的 Notebook](examples/chart_comparisons.ipynb) · [查看七組實驗的統計圖](docs/assets/field-changes.png) · [以 Python 核對 216 筆資料](docs/huggingface.md)

## 時鐘往回撥時，八字時柱和紫微命宮都會改變嗎？

以紐約的兩個 01:30 為例，依鐘錶時間排盤，兩次都是乙丑時，命宮都在戌。兩邊都改用真太陽時後，八字取時分別是 00:50:20 和 01:50:20，時柱分別為甲子和乙丑，紫微命宮也分別在亥和戌。兩次的上升點各為 152.4349° 和 164.2864°，校正前後各自維持不變。

24 組時鐘往回撥的範例中，採用鐘錶時間時，每一組的兩個時柱都相同。改用真太陽時後，有 12 組的時柱和命宮地支出現差異。這個比例只適用於這批範例。

[逐欄看四次排盤](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/#case=FPX-049) · [144 組範例索引](https://prcrecluse.github.io/fatepal/zh-tw/solar-time/index.md) · [下載 576 筆計算資料](https://prcrecluse.github.io/fatepal/solar-time/clocks.csv) · [驗算程式](experiments/solar/README.md)

## 紐約時鐘撥慢一小時，月柱會改變嗎？

2021 年 11 月 7 日，紐約出現兩次 01:30，分別對應 05:30 和 06:30 UTC。兩個時刻都已過立冬。原報告直接拿排盤時間查表，兩筆的月柱都是戊戌。把出生時間和交節時間換算到同一時區後，兩筆都是己亥。差異來自採用的時間基準。報告保留原有月柱，並提醒起運時間無法精確到秒。

[開啟紐約範例](https://prcrecluse.github.io/fatepal/#case=FPX-049&lang=zh-TW) · [核對 336 筆資料](https://prcrecluse.github.io/fatepal/zh-tw/verification/) · [獨立驗算程式](verification/check.py) · [逐筆差異表](verification/rows.csv)

使用 Skyfield、JPL DE421 星曆和時區資料重新計算，336 筆中有 4 筆的月柱不同。年柱、日柱、時柱、UTC 時刻、上升星座和紫微安星日期皆相符。可執行 `node src/cli.mjs verify FPX-049`，或使用 MCP 1.5.0 的 `verify_case`。核對範圍限於上述項目，無法證明解讀有預測效力。

## 月支藏干相同，為什麼十神會變？

[FPX-001 的 A 盤](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=zh-TW&side=A&system=bazi&chapter=temperament)在午夜換日，日干是癸。寅月以甲木為本氣，對癸水來說是傷官。[B 盤](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=zh-TW&side=B&system=bazi&chapter=temperament)改在晚上 11 點換日，日干變成甲。藏干與日干相同，十神就變成比肩。展開第一章的命盤依據，可以逐一核對。

[紫微命宮](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=zh-TW&side=A&system=ziwei&chapter=life)沒有主星，天機、太陰落在對宮的遷移宮。[西洋占星的相位](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=zh-TW&side=A&system=western&chapter=aspect)顯示，水星與木星相距 59.5664°，與精確的六分相相差 0.4336°。

切換至 English 可閱讀 FatePal 依相同主題撰寫的 [39 章英文說明](docs/english.md)，也能展開中文原文。每一章都分開呈現計算結果、傳統解讀與自我觀察的問題。只有公開範例提供章節連結。下載的個人報告含有出生資料，請妥善保管。

## 時柱相同，時干十神也會變嗎？

會。FPX-001 兩邊都是甲子時。[癸日的甲](https://prcrecluse.github.io/fatepal/zh-tw/pillars/#FPB-GUI-01)是傷官，[甲日的甲](https://prcrecluse.github.io/fatepal/zh-tw/pillars/#FPB-JIA-01)是比肩。子中所藏的癸，也從比肩變成正印。這批 24 組換日對照，時柱都相同，時干十神卻全數改變。

[輸入四柱](https://prcrecluse.github.io/fatepal/zh-tw/pillars/#four)可以逐項查詢十神、藏干、十二長生與納音。十個日干搭配六十個年柱，形成 [600 組附日期的範例](experiments/pillars/README.md)，每一組都能驗算。

## 紫微主星沒換地支，為什麼宮名變了？

在 1995 年 6 月 15 日的範例中，09:30 改成 11:30，十四主星都留在原地支，所在宮位的名稱卻都變了。天機仍在卯，從福德宮變成田宅宮。固定 09:30 改到隔天，十四主星才全數更換地支。[35 個紫微斗數範例](experiments/ziwei/README.md)也記錄了兩個 iztro 版本對酉位太陽亮度的不同標示。

## 如何試算？

下載 [FatePal-Chart-Lab.html](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Chart-Lab.html)，用瀏覽器開啟後選擇繁體中文。選一組實驗，切換範例編號，勾選「僅看變化」。開啟 A 盤或 B 盤後，每套命盤各有 13 章中文解讀，並可下載 Markdown 檔。

開發者可安裝 Node.js 20 以上版本及 npm，執行下列指令。

[v1.2.0](https://github.com/PRCrecluse/fatepal/releases/tag/v1.2.0) 包含英文報告、8 個 MCP 工具、九個當地時間範例與資料讀取程式。[v1.1.0](https://github.com/PRCrecluse/fatepal/releases/tag/v1.1.0) 提供交節核對與 7 個工具。若要重現舊版，可選有 6 個工具的 [mcp-v1.1.0](https://github.com/PRCrecluse/fatepal/releases/tag/mcp-v1.1.0)，或保留原有 4 個工具與計算器的 [v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/v1.0.0)。

```sh
git clone --depth 1 https://github.com/PRCrecluse/fatepal.git
cd fatepal
npm ci --ignore-scripts
node src/cli.mjs case FPX-001
node src/cli.mjs time 2021-11-07T01:30 America/New_York
```

最後一行會列出紐約當天凌晨 1:30 對應的兩個時刻，分別為 05:30 UTC 和 06:30 UTC。原始紀錄若沒寫時差，先保留兩個候選值。另見[海外出生時間換算](https://fatepal.ai/zh-tw/learn/calendar/birth-time-zone-conversion)。

| 想核對的設定 | 範例 | 觀察重點 |
| --- | --- | --- |
| [真太陽時](https://fatepal.ai/zh-tw/learn/calendar/mean-apparent-solar-time) | FPX-025 | 東經 115°，01:04 校正為 00:31:26，從丑時回到子時 |
| [時柱交界](https://fatepal.ai/zh-tw/learn/bazi-basics/hour-pillar) | FPX-073 | 從 00:59 到 01:00，時柱從壬子變為癸丑 |
| [出生時間相差 15 分鐘](https://fatepal.ai/zh-tw/learn/ascendant-birth-time) | FPX-099 | 上升點從 268.8755° 移到 272.3361°，從射手座進入摩羯座 |
| [經度與天頂](https://fatepal.ai/zh-tw/learn/midheaven-longitude) | FPX-145 | 只改經度，日月的地心黃經相同，天頂黃經改變 |

[168 組對照索引](docs/cases.md) · [147 條規則](docs/rules.md) · [資料集說明](data/README.md) · [JSONL](data/pairs.jsonl) · [MCP 設定](docs/agents.md)

`npm test` 檢查盤面、章節依據與 MCP。`npm run verify` 重新計算並比對結果。`npm run build` 會產生可單獨開啟的 `dist/index.html`。

## 在 AI 用戶端使用本機排盤工具

[下載 MCP 1.5.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/fatepal-chart-lab-1.5.0.mcpb) · [校驗檔](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS) · [線上產生請求](https://prcrecluse.github.io/fatepal/zh-tw/mcp/) · [重算範例](examples/birth-windows.jsonl)

[舊版 MCP 1.4.0](https://github.com/PRCrecluse/fatepal/releases/download/mcp-v1.4.0/fatepal-chart-lab-1.4.0.mcpb) · [校驗檔](https://github.com/PRCrecluse/fatepal/releases/download/mcp-v1.4.0/SHA256SUMS) · [線上產生請求](https://prcrecluse.github.io/fatepal/zh-tw/mcp/) · [重算範例](examples/birth-windows.jsonl)

### 解讀文字一樣，依據也會一樣嗎？

不一定。[FPW-002](https://prcrecluse.github.io/fatepal/zh-tw/birth-time/#FPW-002) 中，22:45 與 23:15 的八字英文第 4 章內容相同，時干十神卻從比肩變成傷官。用 `compare_window_chapter` 比對，`changed.reading` 是 `false`，`changed.evidence` 是 `true`。兩筆資料都能從 `/pillars/hour/stemTenGod` 核對。

```sh
node src/cli.mjs window-chapter FPW-002 1 31 bazi 4 en
node src/cli.mjs birth-minute FPW-003 01:30
```

第二個範例傳回紐約時鐘回撥時的兩個 01:30。時柱同為乙丑，天頂卻從金牛座換到雙子座。查閱[範例原始資料](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-003.json)時可看 `/rows/10` 與 `/rows/31`。比對章節時，紀錄編號從 1 起算，請填 11 與 32。

[歷史版本 MCP 擴充套件 1.3.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.2.0/fatepal-chart-lab-1.3.0.mcpb) · [檔案校驗值](https://github.com/PRCrecluse/fatepal/releases/download/v1.2.0/SHA256SUMS) · [設定與範例](docs/agents.md)

若用戶端支援未簽署的 Node 擴充套件，可直接匯入 .mcpb 檔。安裝原始碼所需的套件後，也能以 `node src/mcp.mjs` 啟動。用 `english_chapter` 可以查詢同一範例的英文說明、欄位依據與章節連結。新版 12 個唯讀工具只接受公開範例的編號、選項、分鐘和規則代碼，無須提供個人出生資料。

可以問「校正真太陽時後，24 組中有幾組的時柱改變？請列出編號，並說明 FPX-025。」以 `summarize_changes` 查詢 `solar` 和 `hour`，會得到 14 組。再用 `compare_case` 可核對 01:04 如何校正為 00:31:26，時柱從癸丑變成壬子。[查看這組範例](https://prcrecluse.github.io/fatepal/zh-tw/data/#FPX-025-note)

## 九個城市的時間與位置範例

[東京](docs/places/ja.md)示範換日設定，[首爾](docs/places/ko.md)和[巴黎](docs/places/fr.md)校正真太陽時，[胡志明市](docs/places/vi.md)與[羅馬](docs/places/it.md)調整紀錄時間。[聖保羅](docs/places/pt-br.md)和[馬德里](docs/places/es.md)示範時鐘往回撥的情況，[柏林](docs/places/de.md)和[雅加達](docs/places/id.md)則分別調整緯度與經度。

[九種語言的範例索引](docs/places/README.md)列出重現步驟。這些範例未計入 168 組對照資料，操作介面仍提供英文、簡中和繁中。可透過 [Hugging Face Datasets 範例](docs/huggingface.md)直接讀取本機或公開檔案。

**切換各地的時間範例**　[札幌](https://prcrecluse.github.io/fatepal/ja/guides/) · [부산](https://prcrecluse.github.io/fatepal/ko/guides/) · [TP.HCM](https://prcrecluse.github.io/fatepal/vi/guides/) · [Cuiabá](https://prcrecluse.github.io/fatepal/pt-br/guides/) · [Las Palmas](https://prcrecluse.github.io/fatepal/es/guides/) · [Brest](https://prcrecluse.github.io/fatepal/fr/guides/) · [Berlin](https://prcrecluse.github.io/fatepal/de/guides/) · [Napoli](https://prcrecluse.github.io/fatepal/it/guides/) · [Jakarta](https://prcrecluse.github.io/fatepal/id/guides/)

**為什麼排盤結果看似完整，核對四柱時卻要再確認子時？** 以法國布雷斯特為例，換算成真太陽時是前一天 23:43:08。採午夜換日，排盤結果為乙丑日、戊子時。若只依日干乙推算，子時會得出丙子。可先核對[子時換日的兩種算法](https://fatepal.ai/zh-tw/learn/calendar/zi-hour-rollover)，再查看[計算步驟](docs/places/city-pillars.md)與[九座城市的 29 組設定](examples/city-pillars.jsonl)。

## 相同的地支出現兩次，解讀採用哪一個？

以乙亥、辛巳、丙寅、己亥為例，年支和時支都是亥。日、時兩支的寅亥六合，取日支寅和時支亥。月、時兩支的巳亥相沖，取月支巳和時支亥。若只搜尋第一個「亥」，就會誤用年支。[查看排盤條件與欄位](docs/relationship-reading.md) · [在本機試算](examples/relationship-reading.mjs)。只有日期時，程式會保留時辰未知的狀態。

執行 `node src/cli.mjs relationship -`，透過標準輸入讀取[本機排盤設定](docs/api.md#reproduce-a-chart)。每筆結果都附有 `basis`，可依照路徑核對判讀依據。 公開範例中有 [20 組](docs/relationship-reading.md#does-this-happen-in-the-public-examples)的英文短評相同，日支與時支的關係判讀卻有變化。

## 用 Python 核對兩個 01:30

在專案根目錄依照 [Hugging Face Datasets 說明](docs/python-birth-windows.md)安裝套件，再執行 `python3 examples/load_birth_windows.py FPW-003 01:30`。紐約的這兩個時刻分別是 05:30 和 06:30 UTC。程式預設讀取本機檔案，加上 `--public` 才會讀取公開副本。結果可與[繁中分鐘查詢](https://prcrecluse.github.io/fatepal/zh-tw/mcp/#FPW-003@0130)逐筆比對。

## 資料與授權

在主分支依照 [Hugging Face 打包說明](huggingface/README.md)操作，即可在本機建立兩組資料集和一個靜態 Space。驗證程式會比對全部 20 個檔案，逐欄核對 216 筆資料。打包時無須登入，也不會上傳資料。

範例全為合成資料，僅用來檢查演算法。命理解讀供文化研究與自我觀察。請勿在公開討論區貼出真實出生資料。

FatePal 製作對照實驗、時區檢查、瀏覽器介面及開發工具。排盤和中文解讀規則來自 [OpenFate](https://github.com/openfate-ai)。[軟體](LICENSE)與[四柱輸入檢查範例](data/checks/LICENSE)均採用 MIT 授權。三盤對照資料與改編解讀依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 標示出處。請保留[版本及改編說明](NOTICE.md)，引用時附上[軟體版本](CITATION.cff)和範例編號。
