# 时间层数据浏览器

336 个合成命盘的八字起运、紫微四化与西占行运。

核对年表与起运时刻的差别，逐秒查看候选记录，追溯紫微四化和行运相位的计算依据。

[打开数据浏览器](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/) · [English](https://prcrecluse.github.io/fatepal/timing-data/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/timing-data/index.md)

合成数据 · timing-data-v1.0.0 · 查询日期 2025-08-09 12:00:00 UTC+08:00 · 04:00 UTC

## 示例导览

展开“筛选样例”，选择文件并输入行号。例如 ziwei_layers.jsonl 第 59 行对应 FPX-002-A 的流月化科。使用 A/B 对照时，两侧保持同一选择条件，排序不同也能核对同一组星体。

### 年表与起运不同

FPX-103-A 的 2025 年表写着乙酉。第一步甲申始于 2015-09-05 16:22。查询日还没到十周年，实际仍是第 1 步。

[FPX-103-A · endpoints.jsonl · 第 205 行](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-103-A/cycle)

### 一秒之差，起运提前

FPX-002-A 的出生秒从 10 变为 11，距节气的间隔从 401,670 秒缩至 401,669 秒。每满 30 秒折算一小时，少一整组，起运从 2001-09-15 的 20:08:10 提前到 19:08:11。

[FPX-002-A · birth_seconds.jsonl · 第 132 行](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-002-A/seconds/11)

[FPX-001-A · birth_seconds.jsonl · 第 8 行](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-001-A/seconds/07)

### 两次 01:30 均缺起运

FPX-049 的 A、B 都是纽约 2021-11-07 的 01:30，对应 05:30 和 06:30 UTC。两边的月柱与节气区间不符，FPX-053 两边也遇到同一问题，共 240 秒保留拒算原因。

[FPX-049-A · birth_seconds.jsonl · 第 5761 行](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-049-A/seconds/00)

### 同一颗星，两种四化

闰六月十六按第 7 月安流月命宫。FPX-002-A 代入 (3 − 1 + 0 + 7) mod 12 = 9，流月命宫在索引 9。武曲始终在索引 0，本命化权，流月化科。

[FPX-002-A · ziwei_layers.jsonl · 第 59 行](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-002-A/ziwei/monthly/ke)

### 看似 6°，实则超出

FPX-034-A 的行运金星与本命土星距精确六分相差 6.000308334°。保留三位小数会显示 6.000°，实际超出 6°。提前舍入会误收 3 行，其中 FPX-034 两边角度相同，FPX-075-B 的火星对本命中天偏差为 6.000411584°。

[FPX-034-A · transit_aspects.jsonl · 第 7944 行](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-034-A/transit/Venus/Saturn)

[FPX-075-B · transit_aspects.jsonl · 第 17905 行](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-075-B/transit/Mars/Midheaven)

### 同一行运星，入相与出相

FPX-003-A 中，同一颗逆行土星正接近与本命月亮的四分相，同时远离与本命土星的四分相。夹角分别为 85.267505463° 和 94.999261068°。带符号偏差一正一负，速度相同，偏差变化率方向相反。可核对 transit_aspects.jsonl 第 496、499 行。

[FPX-003-A · transit_aspects.jsonl · 第 496 行](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-003-A/transit/Saturn/Moon)

[FPX-003-A · transit_aspects.jsonl · 第 499 行](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-003-A/transit/Saturn/Saturn)

## 哪 10 例按年查表会提前一步？

有 4 例尚未起运，另 6 例到 9 月才结束第一步。按年份查表都会提前一步。最后一列为出生秒固定在 00 时的下一次起运或交运时刻。

| 样例 | 年表 | 查询日 | 下一分界 |
| --- | --- | --- | --- |
| [FPX-058-A · L115](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-058-A/cycle) | 辛亥 | 未起运 | 2025-08-20 08:30:00 |
| [FPX-058-B · L116](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-058-B/cycle) | 辛亥 | 未起运 | 2025-08-15 08:30:00 |
| [FPX-062-A · L123](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-062-A/cycle) | 辛亥 | 未起运 | 2025-08-20 09:30:00 |
| [FPX-062-B · L124](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-062-B/cycle) | 辛亥 | 未起运 | 2025-08-15 09:30:00 |
| [FPX-103-A · L205](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-103-A/cycle) | 乙酉 | 甲申 | 2025-09-05 16:22:00 |
| [FPX-103-B · L206](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-103-B/cycle) | 乙酉 | 甲申 | 2025-09-04 10:37:00 |
| [FPX-127-A · L253](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-127-A/cycle) | 乙酉 | 甲申 | 2025-09-06 00:18:00 |
| [FPX-127-B · L254](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-127-B/cycle) | 乙酉 | 甲申 | 2025-09-06 00:18:00 |
| [FPX-151-A · L301](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-151-A/cycle) | 乙酉 | 甲申 | 2025-09-06 18:09:00 |
| [FPX-151-B · L302](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-151-B/cycle) | 乙酉 | 甲申 | 2025-09-06 18:09:00 |

L · endpoints.jsonl · 行号从 1 开始

## 来源与局限

168 对合成记录共有 336 个端点，对应 232 个不同的出生瞬间。只有 48 个端点附有时区，其余 288 个用记录中的偏移，不推测地点或时刻。

八字按固定查询时刻的民用时间标签比较，以 UTC+8 的立春分年。首运取引擎结果，之后按十周年递推。出生秒为 00 时，300 例已起运，32 例尚未起运，4 例无法计算。

出生秒表的 20,160 行中，19,920 行能算起运。同一分钟内四柱不变。其他三表把出生秒固定为 00。紫微五层共有 6,720 条四化，其中 26 个端点的大限按童限处理。

332 个完整分钟内有 19,588 组相邻秒。起运推后 1 秒的有 18,942 组，提前 3,599 秒的有 574 组，推后 3,601 秒的有 72 组。最后一种可查 FPX-001-A 第 06 秒和 07 秒，对应 birth_seconds.jsonl 第 7、8 行。

紫微按所给日期计算，使用 OpenFate Zi Wei 0.3.0 的中州盘和 iztro 2.5.8。此处采用闰月分半法，十六日起按下一个月取位。本层干支中的地支可能与本层命宫所在的本命宫支不同。

西占表只取一个瞬间，共 40,320 行。其中 5,062 行入相，4,980 行出相，另 30,278 行超出容许度。浏览器在本机还原公开字段，不独立编算星历，不能据此识别个人或证明预测效果。

压缩包包含 UTF-8 JSON Lines 与 Parquet，另附 FIELDS.md、provenance.json 和验证程序。引用时写明版本、文件名、行号（从 1 起）与端点编号。分享单行时请附表内键、署名和改动说明。

- [完整数据集 · FatePal-Timing.zip · 43.8 MB](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip)
- [数据版本 · timing-data-v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/timing-data-v1.0.0)
- [合成输入](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/data/pairs.jsonl)
- [出生秒计算](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/src/bazi-second.mjs)
- [起运计算](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/src/luck-cycle.mjs)
- [紫微时间层](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/src/ziwei-timing.mjs)
- [行运计算](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/src/transit-aspects.mjs)
- [计算署名](https://github.com/PRCrecluse/fatepal/blob/471acf272f24635fc4481adc9452a7587da2d3a6/NOTICE.md)
- [自选日期对照](https://prcrecluse.github.io/fatepal/zh-cn/date-study/)
- [Chart Lab 首页](https://prcrecluse.github.io/fatepal/)

SHA-256 · FatePal-Timing.zip

f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684

timing-v1.0.0 · 471acf272f24635fc4481adc9452a7587da2d3a6

数据与说明经整理用于本浏览器 · FatePal contributors, OpenFate Engineering, OpenFate, SylarLong & iztro contributors, 6tail, Donald Cross. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 代码 MIT
