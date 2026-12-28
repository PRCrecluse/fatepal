# One date, two birth times and three different clocks

[简体中文](#简体中文) · [繁體中文](#繁體中文) · [Recorded inputs, tools and results](observations.json)

Both charts list 癸未 for 2002–2011. At 13:00 on 1 December 2002, only the second has reached the start of that cycle. Both show a Sun–Jupiter conjunction within 6°. The first is getting closer to exact and the second is moving away. Both have a 辛亥 lunar month, yet its Life palace lands in a different place.

The synthetic births are **15 June 1995 at 09:37 and 13:37**, 120° E, 30° N, female setting. Both births and the target use UTC+08:00 with no daylight saving or solar correction. The Chinese charts use a day beginning at 23:00. Zi Wei splits leap months into halves. The main comparison uses second zero at both births. A separate BaZi check below varies the birth second. BaZi compares nominal local labels, Zi Wei uses the target calendar date, and the transit instant is **2002-12-01T05:00:00Z**.

| Measure | 09:37 | 13:37 |
| --- | --- | --- |
| Pillars in year, month, day, hour order | 乙亥 壬午 丁丑 乙巳 | 乙亥 壬午 丁丑 丁未 |
| First cycle begins at local civil time | 2002-12-17 09:37:00 | 2002-11-27 13:37:00 |
| At the target second | Before onset | 癸未 active |
| Monthly Life seat on the natal chart, 寅 = 0 | 2 · 辰 · 田宅 Property | 4 · 午 · 疾厄 Health |
| Fixed natal Jupiter | 248.821090642° | 248.801180694° |
| Transit Sun minus natal Jupiter | −0.004811542° applying | +0.015098406° separating |
| Absolute separation at 13:01 | 0.004107545° | 0.015802403° |
| Within 0.01° at 13:00 | Yes | No |

## Which questions can the tools answer?

Each column covers the tested local source entry. The [inventory](observations.json) records both `tools/list` replies as names and top-level arguments. A trailing `?` marks an optional argument. The [runner](run.mjs) shows every request used for the calculations. The `asked` arrays identify exactly which tools received calls. The other listed tools received no functional assessment here.

| Question | OpenFate MCP 0.8.0 | FatePal local source 1.5.0 with all four options |
| --- | --- | --- |
| When does the first cycle begin? | `calculate_bazi_chart` directly returns `chart.daYun`, including the start, timing record and nine rows. Compare the target label with the start separately. | `local_luck_cycle` returns the target segment. With `includeTable` and `includeClocks` both true, `study.bazi.engineDaYun` matches the full object for each birth. The table alone omits civil years and the raw object. |
| What if the record gives birth seconds? | `calculate_bazi_chart` accepts a `second` directly and returns the complete chart. Repeat for each second to inspect a minute. | `local_bazi_seconds` checks a single BaZi birth second or groups all 60 candidates for a minute. Its detailed single-second result includes the native cycle object. |
| Which roles do repeated branches occupy? | `detect_bazi_interactions` gives role-specific IDs. Repeat with a branch omitted to test its effect. | `local_branch_interactions` returns the same ordered rows, groups their indices by role and checks each omission. An unknown hour can be left out on both sides. |
| Which palace becomes Life in this lunar month? | `calculate_ziwei_chart` supplies natal palaces and transformations. The checker uses additional charts and a month calculation to reconstruct the answer. | `local_ziwei_timing` directly returns the five layers, carrier references and the steps used to locate the month. |
| Is this contact applying or separating? | `calculate_western_natal_chart` provides longitudes and speeds directly, even for a target with no coordinates. Compare two charts and hold the natal point fixed. | `local_compare_houses` matches the ten geocentric longitudes. `local_transit_aspects` returns the signed error, direction and orb test across the charts. |
| What changes across both births at this target? | No single equivalent in the advertised tools. The calculations below use multiple calls and explicit rules. | `local_timing_report` returns a paired result. The default structured study agreed across English and both Chinese scripts. |

## What a birth second changes

OpenFate takes seconds directly in its general BaZi chart call. The dedicated FatePal `local_bazi_seconds` tool takes `birth` and optional `includeClocks` and `language`. With `birth.time` set to `09:37:01` and `includeClocks` true, `structuredContent.study.precision.engineDaYun` matches OpenFate's `structuredContent.data.chart.daYun` in full. With clocks hidden, the compact reading omits this raw object, the exact onset and the timing receipt.

At `09:37:01` the interval to 小暑 falls from 1,945,440 to 1,945,439 seconds. Under `DAYUN_SECOND_V2` each complete 30 seconds contributes one symbolic hour. The 29-second remainder leaves one fewer hour, so the onset becomes **2002-12-17 08:37:01**. Rounding the birth would change this answer.

With `birth.time` set to `09:37`, `local_bazi_seconds` evaluates every integer second from 00 to 59. Read `counts` and `runs` for totals and inclusive groups. Each group includes its first and last result. Clocks appear only when requested. The minute response omits the 60 individual records and full cycle objects. Use a stated second to retrieve one in detail.

| Synthetic civil birth minute | Inclusive second groups | What changes at the boundaries |
| --- | --- | --- |
| 1995-06-15 09:37 | 00 · 01–30 · 31–59 | All 60 share the same four pillars. On 17 December 2002 the groups begin at 09:37:00, 08:37:01 and 07:37:31. |
| 2002-02-04 08:24 | 00–04 · 05–34 · 35–59 | At 05, Li Chun changes the year and month from 辛巳 辛丑 to 壬午 壬寅. The first cycle changes from forward 壬寅 to reverse 辛丑. At 35 only the whole-hour offset changes. |

The checker requests each of these 120 seconds from **both** servers and reconstructs the groups from OpenFate's replies. Each minute yields 60 distinct onset labels. A group describes a shared calculation state. It cannot identify a missing birth second.

The working precision depends on the entry point. `local_luck_cycle` and `local_timing_report` both reject `09:37:01` as a birth with `-32602`. The [three-system form](../../web/date-study/data.mjs) also accepts births only to the minute. All three accept a target such as `13:00:00`. The runner exercises the form's local input function without opening a browser. The separate seconds tool covers BaZi only. The [last three example calls](../../examples/local-timing.jsonl) show the exact and minute requests.

A successful request alone cannot prove support for a target date. The unadvertised `targetDate` field produced the same BaZi answer in a direct OpenFate call. Its Zi Wei and Western chart calls returned `isError`. Clients may reject undeclared arguments earlier.

## Reconstruct the differences

- **BaZi.** Read `structuredContent.data.chart.daYun.timing` in the OpenFate reply. The next term is 小暑 at `1995-07-07T14:01:00Z` for both births. The second interval is 1,931,040 seconds. [The checks](proof.mjs) reconstruct each offset and split each onset day at the exact second. Both charts change annual designation from 辛巳 to 壬午 at 08:24:05 on 4 February 2002. Separate birth-chart calls one second apart confirm the annual boundary.
- **Branch roles.** The second chart has nine interactions including two 丑未 clashes. One uses the hour and the other uses the decade. Dropping the decade leaves six, dropping the annual branch leaves five, and dropping both leaves three. The 午未 combination between those two roles appears in both removal counts. Before onset, the first chart has no active-cycle relations in its segment. A separate question supplying only its four natal branches and the annual 午 returns four rows.
- **Zi Wei.** The target chart gives lunar month 10, day 27, with no leap month. For these inputs use `(annual index 4 − birth month 5 + hour index 5 or 7 + target month 10) mod 12`. This gives 2 or 4. The tenth palace in a separate target chart gives the regular month pair 辛亥 by the same stem sequence. This step uses the lunar month. The BaZi solar-term month has a different definition. Separate natal charts for the required stems confirm the carrier names. Only the two original natal charts supply the locations. The 辛 sequence is 巨門祿, 太陽權, 文曲科, 文昌忌. Wen Qu moves from natal index 7 to 9 and retains the monthly label 僕役. The 40 checks cover four marks on each natal, decade, age, year and month layer for both births.
- **Western.** The geocentric tropical Sun is at 248.816279101°, moving forward at 1.013755543° per day. Wrap the longitude difference to [−180°, 180°) and follow the distance to the selected angle with natal Jupiter fixed. All 120 pairs per birth use ten transiting bodies against ten natal bodies plus the Ascendant and Midheaven. The checker compares the nearest of 0°, 60°, 90°, 120° and 180° and rechecks direction one minute later. The 6° limit is inclusive on unrounded values. At 0.01° only the first contact qualifies and `equal.inOrbPhase` is `null`. A one-minute check does not locate an exact crossing.

## Run locally

Use Node 26.13.1 as tested, this full FatePal source tree and a separate trusted, compiled [OpenFate MCP 0.8.0 checkout at 610e1ed](https://github.com/openfate-ai/openfate-mcp/tree/610e1ede20f245992b64cdfe11660e7d6a124d74). Follow the [offline setup](../stdio-comparison/README.md#run-from-trusted-source-copies) with locked dependencies and TypeScript 5.9.3. From the FatePal root set `OPENFATE_MCP` to that checkout's absolute path.

```sh
node experiments/timing-comparison/run.mjs "$OPENFATE_MCP"
node experiments/timing-comparison/run.mjs "$OPENFATE_MCP" --json
node experiments/timing-comparison/run.mjs "$OPENFATE_MCP" --sources
```

The default compares live calculations with the recorded observations. `--json` prints a fresh set after the field checks. `--sources` prints current SHA-256 digests of selected local files with LF line endings and the dependency versions. The shared helper checks the pinned OpenFate source and compiled digest and direct runtime dependencies. Both child processes receive read access to their own tree with no write or network grant. OpenFate also needs worker permission. These controls require trusted copies. The script declines to launch either server on Node versions lacking network permission controls.

The local entry is `src/local-mcp.mjs --allow-local-inputs --allow-personal-reports --allow-chart-studies --allow-timing`. The default public example server and distribution bundles are outside this test. Only synthetic data is used. A start date may repeat the birth time and exact angles can identify a chart.

## 简体中文

同一天的两张合成盘都标着 2002–2011 年癸未运。出生设为 1995 年 6 月 15 日 09:37 和 13:37，女，东经 120°、北纬 30°，统一用 UTC+8 民用时，23 点换日，不校正真太阳时。查 2002 年 12 月 1 日 13:00:00，前者要到 12 月 17 日 09:37 才起运，后者已于 11 月 27 日 13:37 起运。按年份查表会漏掉这段差别。

- OpenFate 直接给出九步大运和起运依据。FatePal 查指定时刻，`includeTable` 与 `includeClocks` 同时开启可取相同的完整对象。OpenFate 的八字排盘可直接输入出生秒。把第一盘改为 09:37:01，到小暑的间隔少一秒，按每满 30 秒折算一小时的规则，余 29 秒，起运变成 12 月 17 日 08:37:01。FatePal 的 `local_bazi_seconds` 单独查八字。`birth.time` 填 `09:37:01` 并开启 `includeClocks`，可取与上游相同的完整大运对象。
- `birth.time` 只填 `09:37` 时，工具逐秒计算 60 个候选，返回 `counts`、`runs` 和各段首尾结果，省略完整大运表。00、01–30、31–59 秒三段四柱相同，起运时刻却有 60 个。另查 2002 年 2 月 4 日 08:24 出生的合成例，00–04、05–34、35–59 秒分成三段。立春在第 05 秒，年柱、月柱和首运同时变化，从顺行壬寅变为逆行辛丑。到第 35 秒，仅折算小时变化。两边的 120 个单秒结果都已逐一核对。分组不能用来推断出生秒。
- `local_luck_cycle`、`local_timing_report` 和[三盘对照页](../../web/date-study/data.mjs)的出生时间仍只填到分钟，目标时间可到秒。以上两个接口收到带秒的出生时间会返回 `-32602`。[末尾三个示例](../../examples/local-timing.jsonl)演示专用工具的单秒、整分钟和时间显示选项。
- 两边都能按角色查地支关系，也可省去未知的时支。第二盘九条关系中，丑未冲分别涉及日支与时支、日支与大运。去掉大运剩六条，去掉流年剩五条，两者都去掉剩三条。大运与流年那条午未合会重复计入两次减少量。
- 农历十月廿七，两盘都在辛亥流月。以寅为 0，按「流年宫位 4 减出生月 5，加时辰序号 5 或 7，再加目标月 10」除以 12 取余，流月命宫分别落在本命辰宫田宅和午宫疾厄。文曲化科在两张本命盘的索引为 7 和 9，流月都标为仆役宫。
- 当时行运太阳黄经 248.816279101°，减去固定的本命木星黄经，差值分别为 −0.004811542° 和 +0.015098406°。前者趋近合相，后者远离。容许度缩到 0.01° 后只有前者在内。OpenFate 可直接取本命盘、行星位置和速度。本实验另算流月和跨盘相位，再对照 FatePal 的指定日期工具及双盘结果。上游工具清单中没有直接完成这组双盘对照的单一接口。

依照上方 `Run locally` 准备两份可信源码，设好绝对路径后执行第一条命令。`--json` 查看复算值，`--sources` 查看当前版本与摘要。[工具清单](observations.json)中 `?` 表示可选。仅核验本机开源接口和合成输入。起运时间与精确角度可能暴露原始资料，请勿放入个人数据。

## 繁體中文

兩張合成命盤的首步大運都寫著 2002–2011 年癸未。出生時間分別設為 1995 年 6 月 15 日 09:37 和 13:37，女，東經 120°、北緯 30°，統一使用 UTC+8 民用時間，23 時換日，未校正真太陽時。查詢 2002 年 12 月 1 日 13:00:00，第一張盤要等到 12 月 17 日 09:37 才起運，第二張盤已在 11 月 27 日 13:37 起運。只看年份會漏掉這段差異。

- OpenFate 直接提供九步大運和起運依據。FatePal 可查指定時刻，同時啟用 `includeTable` 與 `includeClocks` 就能取得相同的完整物件。OpenFate 的八字排盤可直接輸入出生秒數。若將第一張盤改為 09:37:01，距離小暑少了一秒。依每滿 30 秒折算一小時的規則，餘下 29 秒，起運改為 12 月 17 日 08:37:01。FatePal 的 `local_bazi_seconds` 專供八字使用。將 `birth.time` 填為 `09:37:01` 並開啟 `includeClocks`，即可取得與上游相同的完整大運物件。
- 若 `birth.time` 只填 `09:37`，工具會逐秒計算 60 個可能的時刻，傳回 `counts`、`runs` 及每組首尾的結果，省略完整大運表。00、01–30、31–59 秒這三組的四柱相同，起運時刻卻有 60 種。另取 2002 年 2 月 4 日 08:24 出生的合成範例，分為 00–04、05–34、35–59 秒三組。第 05 秒交立春，年柱和月柱一起改變，首運也由順行壬寅轉為逆行辛丑。到第 35 秒，只有折算時數改變。兩邊的 120 筆單秒結果都已逐一核對。無法據此推斷出生秒數。
- `local_luck_cycle`、`local_timing_report` 和[三盤比較頁](../../web/date-study/data.mjs)的出生時間仍只填到分，查詢時間可到秒。前兩項工具若收到含秒數的出生時間，會傳回 `-32602`。[最後三個範例](../../examples/local-timing.jsonl)示範專用工具如何查詢單一秒數、整分鐘及選擇是否顯示時刻。
- 兩邊都能查地支的關係並區分來源，時支不明時也可省略。第二張盤共有九筆關係，日支的丑分別與時支、大運的未相沖。移除大運剩六筆，移除流年剩五筆，兩者都移除剩三筆。大運與流年的午未合會同時列入兩次減少的筆數。
- 農曆十月廿七，兩張盤都在辛亥流月。以寅為 0，將流年宮位 4 減去出生月 5，加上時辰序號 5 或 7，再加上目標月份 10，除以 12 取餘數。流月命宮分別落在本命辰宮的田宅宮和午宮的疾厄宮。文曲化科在兩張本命盤的索引為 7 和 9，流月都標為僕役宮。
- 行運太陽黃經為 248.816279101°，減去固定的本命木星黃經，差值依序為 −0.004811542° 和 +0.015098406°。前者趨近合相，後者逐漸遠離。容許度縮至 0.01° 後只有前者符合。OpenFate 可直接取得本命盤、行星位置和速度。實驗另外推算流月與跨盤相位，再和 FatePal 的指定日期工具及雙盤結果核對。上游工具清單中沒有可一次完成這組雙盤比較的介面。

請依上方 `Run locally` 備妥兩份可信任的原始碼，設定絕對路徑後執行第一行指令。`--json` 可檢視重算數值，`--sources` 列出目前版本與摘要。[工具清單](observations.json)中的 `?` 代表選填。本次只核對本機開源介面與合成範例。起運時間與精確角度可能透露原始資料，請勿代入個人資料。

## Scope and attribution

The servers share OpenFate BaZi 2.2.0, Zi Wei 0.3.0 and Western 0.3.0 calculation code. The examples use lunar-javascript 1.7.7, Zhongzhou placements with iztro 2.5.8 and Astronomy Engine 2.1.19. Shared code limits the independence of the checks. This comparison covers interface behavior on these fixtures only. It provides no measure of reading quality, validation of predictions or evidence about either website.

See the [cycle](../luck-cycle/README.md), [Zi Wei](../ziwei-timing/README.md) and [transit](../transit-aspects/README.md) studies. Code by FatePal contributors is [MIT](../../LICENSE). The new explanations and synthetic observations are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit FatePal contributors, OpenFate Engineering and OpenFate. Retain the [engine and dependency notices](../../NOTICE.md), including [iztro](../../vendor/openfate/ziwei-engine/vendor/iztro/LICENSE) and [Astronomy Engine](../../vendor/openfate/astrology-licenses.txt).
