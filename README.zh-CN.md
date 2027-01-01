# FatePal 排盘实验室

[**在线试算**](https://prcrecluse.github.io/fatepal/#lang=zh-CN) · [开发者指南](https://fatepal.ai/developers) · [下载离线版](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Chart-Lab.html)

[English](README.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md)

FatePal 排盘实验室是一套开源的八字、紫微斗数和西洋占星对照工具。固定出生时间、时差和坐标，每次只改一个条件，就能看到哪些字段变化。比较结果可以下载成 JSON，三套中文解读各有 13 章，每章都能展开核对依据。

[**八字流月日历与个人报告**](https://prcrecluse.github.io/fatepal/zh-cn/solar-months/) · [对照两个月](https://prcrecluse.github.io/fatepal/zh-cn/solar-months/#compare) · [比较两种规则](https://prcrecluse.github.io/fatepal/zh-cn/solar-months/#leap) · [下载 ZIP](https://github.com/PRCrecluse/fatepal/releases/download/solar-months-v1.0.0/FatePal-Solar-Months-1.0.0.zip)

[为什么两本日历都写 15:40，月柱却不同？](https://prcrecluse.github.io/fatepal/zh-cn/solar-months/#liqiu) 2017 年 8 月 7 日香港立秋，历表算出 15:40:01，独立复算得到 15:39:59.85。两者取最接近的整分钟都是 15:40。在 15:40:00，前者仍为丁未月，后者已是戊申月。从第 01 秒到第 59 秒，两者都是戊申月。 [重做模型对照](experiments/solar-months/README.md)

[**八字、紫微斗数与西洋占星的本机 MCP 工具**](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/) · [下载离线包](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [输入规范](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

[北京立春前后，哪两柱变了？](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#region) 按北京时间排盘，16:26 到 16:30 之间，年柱从癸卯换成甲辰，月柱从乙丑换成丙寅。两次的日柱都是戊戌，时柱都是庚申，命宫也都在巳。 `node check.mjs --city beijing` · [验证全部 18 例](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#start)

[**生成个人命盘报告**](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/) · [输入时间和地点排三盘](https://prcrecluse.github.io/fatepal/#view=reader&lang=zh-CN) · [从源码复算](docs/personal-report.md)

选一次工作交接、一份约定或一天里的空闲时间。报告会从三张盘分别提问，给出另一种可能，并列出引用字段。可以只填一种时间，也可保留两套条件做对照。资料在本机计算，还可以[用本机 MCP 读取报告](docs/local-personal-report.md)。

**不知道出生时辰，八字还能看什么？** [按全天或大致时段生成报告](https://prcrecluse.github.io/fatepal/zh-cn/birth-time-report/)。在 15 组模拟时段的 225 项对照里，有 110 项提问的文字没变，其中 26 项引用的命盘数据变了。[试算相邻 3 分钟](https://prcrecluse.github.io/fatepal/zh-cn/birth-time-report/#three) · [逐项核对依据](experiments/time-report/README.zh-CN.md)

**同一组八字，为什么一次只符合 3 分钟，另一次却有 2 小时？** 查「甲辰 丁卯 戊戌 庚申」，固定东经 120°、UTC+08:00，按真太阳时 23 点换日。符合的钟表时间是 2024 年 4 月 4 日 15:03–15:05 和 2084 年 3 月 20 日 15:08–17:07，首尾都计入。 [四柱反查 1900–2099](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/#qingming) · [下载 Parquet 数据](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)

**北京 16:25 和 16:29，为什么月柱有时相同、有时不同？** 2024 年 2 月 4 日立春，两次真太阳时都还没到 16:27。按出生瞬间查表，第二次已经换到甲辰年、丙寅月。[查看两种取法对工作解读的影响](https://prcrecluse.github.io/fatepal/zh-cn/personal-report/#lichun) · [按秒复算](docs/start-of-spring.md)

**两张年表都写 2002 年，哪张盘已经起运？**

12 月 1 日查同一个时刻，A 尚未起运，B 已行癸未运。两盘的流月四化星相同，流月命宫不同。行运太阳与两盘本命木星合相，一张正在接近，一张已经远离。 [完整复算过程](docs/date-study.zh-CN.md)

[同日查两张盘](https://prcrecluse.github.io/fatepal/zh-cn/date-study/) · [八字起运与大运](https://prcrecluse.github.io/fatepal/zh-cn/luck-cycle/) · [出生秒核查](https://prcrecluse.github.io/fatepal/zh-cn/birth-seconds/) · [紫微流月与四化](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-timing/) · [西占行运相位](https://prcrecluse.github.io/fatepal/zh-cn/transit-aspects/)

[本机 MCP 的六项时间与地支查询](docs/local-timing.md) · [下载离线 MCP 包](https://github.com/PRCrecluse/fatepal/releases/download/timing-v1.0.0/FatePal-Timing-MCP-1.0.0.zip) · [打开三表计算笔记本](notebooks/chart-studies/FatePal-Chart-Studies.ipynb) · [用 Hugging Face Datasets 复算](notebooks/chart-studies/README.md)

[逐项筛选三盘对照数据](https://prcrecluse.github.io/fatepal/zh-cn/data/) · [48 条四柱录入校验](https://prcrecluse.github.io/fatepal/zh-cn/data/four-pillars/) · [复算步骤](docs/data-pages.md)

[查十神、藏干与纳音](https://prcrecluse.github.io/fatepal/zh-cn/pillars/) · [35 个紫微斗数实例](experiments/ziwei/README.md)

[**零点出生，日柱还在前一天？**](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/) 这组八字排盘里，零点换成真太阳时是前一天的 23:59:59。17 个时间段里有 93 条时柱提示，按 UTC 去重后只有 61 个瞬间和一组四柱。[用六套数据复算](experiments/late-zi/README.md)。

[**按问题查数据集**](https://prcrecluse.github.io/fatepal/zh-cn/datasets/) · [查看起运、流月和行运原始记录](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/) · [运行双语笔记本](notebooks/timing/README.md)

[**怎样从一张命盘查回十张原表？**](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/#FPX-025-B) FPX-025-B 在紫微宫位表对应 `FPX-001-A`，在西洋宫位表对应 `FPX-025-A`。可下载十张表的行号，用 [Python 和 SQLite 独立复核](huggingface/case-rows/README.md)。

[**什么时候可以用八字时柱排除紫微命盘的候选？**](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#mcp_checks) 命宫在丑、身宫在卯，用壬子时核对。分界未确认（[FPH-646](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#FPH-646)）或不同（[FPH-074](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#FPH-074)），两组都保留。假设分界相同（[FPH-360](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#FPH-360)），两组都不符。 [从一次工具调用查回原盘](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#trace=FPX-025-A-2-swap-shared) · [核对 858 条工具请求](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [下载全部十套数据](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

[**出生时间遇到时钟回拨，命盘会变吗？**](https://prcrecluse.github.io/fatepal/zh-cn/repeated-time/#repeat=FPX-050-0130-solar_00) 24 次回拨共有 1,320 个重复分钟。按钟表时间，两次排出的时柱都相同。改用真太阳时，有 624 个分钟的两次时柱不同。可选择具体时刻，逐章对读。 [方法与数据](experiments/repeated-time/README.md) · [离线包](https://github.com/PRCrecluse/fatepal/releases/download/repeated-time-v1.0.0/FatePal-Repeated-Time-1.0.0.zip)

出生时间晚一秒，为什么起运时间反而提前将近一小时？[对照 FPX-002-A 的第 10 秒和第 11 秒](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#birth_seconds)，再用 Hugging Face Datasets 核对原表。指南收录十套数据集的 31 张测试表，每张都附了可运行的 Python 示例。

**[两种计时各查到 123 分钟，有多少分钟重合？](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#intervals)** 反查甲辰 丁卯 戊戌 庚申，按钟表时间和真太阳时各找到 123 分钟。其中有 112 分钟重合，合并去重后共有 134 分钟。 1900–2099 年 · 东经 120° · UTC+08:00 · 23 点换日 · 不计夏令时。

## 如何反查四柱、核对紫微单宫和比较宫制？

- [八字四柱反查](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/)　东经 120°、UTC+08:00，用钟表时间排盘，1995 年 6 月 15 日有 120 个分钟符合「乙亥 壬午 丁丑 乙巳」。09:00 和 09:37 都符合，单凭四柱无法确定唯一的出生分钟。
- [紫微斗数单宫查询](https://prcrecluse.github.io/fatepal/zh-cn/palaces/)　为什么空宫还有四化？FPX-018 的 B 盘官禄宫没有主星，仍有文昌化科。借来的天机、天梁在对面的夫妻宫，天机化权也留在那里。
- [整宫制与等宫制对照](https://prcrecluse.github.io/fatepal/zh-cn/houses/)　台北示例中，金星的黄经保持 4.42743609°。把第一宫宫头从上升星座起点改到上升点，金星便从第 3 宫变到第 2 宫。

用[复算说明](docs/chart-studies.zh-CN.md)核对三个合成案例。

## 为什么按整点反查四柱会查不到？

2024 年 2 月 4 日，在东经 120°、UTC+08:00、钟表时间、子初换日的条件下，历表给出的立春时刻为 16:27:07。每分钟取第 0 秒，甲辰 丙寅 戊戌 庚申在 **16:28 至 16:59** 命中 32 次，整点取样会全部错过。[复核区间和两侧的分钟](experiments/clock-resolution/README.zh-CN.md)，或用[两种取时、两种换日](experiments/clock-settings/README.md)查出日柱改变的原因。

[三组 Hugging Face 测试数据](huggingface/studies/README.md)分别收录 73 个反查请求、1,500 条紫微宫位记录和 2,880 项行星落宫对照。

[本机 MCP 三项工具](docs/local-chart-studies.md)可以直接反查四柱、核对紫微十二宫和对照宫制。源码可分别启用三项工具和个人报告，两组都选时共有 11 项。已发布的本机包保留 7 项，公开示例服务保留 12 项。

## 如何用 MCP 在本机排八字、查紫微命盘？

[本机版的 7 项工具](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/)可以核对自定义时刻、八字起运、紫微宫位和西占相位。下载[独立压缩包](https://github.com/PRCrecluse/fatepal/releases/download/local-mcp-v1.5.0/FatePal-Local-MCP-1.5.0.zip)，解压后在该目录用 Node.js 20 或更高版本运行 15 个合成示例。

```sh
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
```

- [纽约的 01:30](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#fold) 在 2021 年 11 月 7 日出现两次，分别对应 UTC 05:30 和 06:30。记录不够时应保留两种可能。传入时区和时差可以拦截跳时或时差不符的输入。
- [英文八字笔记第 4 章](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#comparison)从 09:37 改到 13:37 后文字没变，引用的时干十神却从偏印变成比肩。
- [紫微命宫](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#life)在丑，太阳和太阴同坐。[日月同临](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#lights)的两条检查可以分别查到主星原值。西占的 [T 三角](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/#square)可以逐边核对与目标角度的差距。

原有 [12 项公开样例工具](docs/agents.md)独立保留。使用自定义输入时请只连可信客户端，客户端可能保存或转发输入和结果。[参数说明](docs/local-mcp.md#本机排盘工具) · [与 OpenFate MCP 的同题复算](experiments/stdio-comparison/README.md#中文摘要)

## 出生时间调几分钟，哪些解读会变？

[在本机对照两份报告](https://prcrecluse.github.io/fatepal/zh-cn/compare/)，逐章查看 **39 章解读**的文字和依据，再展开 **147 条格局规则**，核对每条判定和未通过的条件。下载页面后可离线计算。导出的报告含两组输入，请妥善保管。

| 想核对的问题 | 可以复算的例子 |
| --- | --- |
| 两次解读写得一样，依据也一样吗？ | [03:02 的真太阳时样本](docs/reading-comparison.md)校正到 02:55:27，时干十神从正官变为偏财，英文关系短评仍然相同。 |
| 差一个条件就一定不成格吗？ | [化火格](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#bazi-transform-fire)在 1990 年 5 月 18 日 12:59 命中，13:00 差一项，判为待核。第三个时刻 16:30 才明确不符。 |
| 换日和调整时间会影响多少条规则？ | [FPX-001](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-001)改为 23:00 换日后，9 条判定改变。[FPX-099](https://prcrecluse.github.io/fatepal/zh-cn/patterns/#FPX-099)把时钟调后 15 分钟，上升点度数改变，147 条判定均未变。 |

[格局查询](https://prcrecluse.github.io/fatepal/zh-cn/patterns/)支持按简繁中文、英文和别名查找。原有 168 组模拟盘为 106 条规则提供命中例。加入[另选的 81 个时刻](experiments/pattern-coverage/README.md)后，139 条可同时核对命中和明确不符的样本。另有 6 条只有不符例，2 条需要本人经历。这是样本覆盖情况，不能据此判断预测准确率。

[个人输入的本地核对方法](docs/local-rule-evidence.md) · [公开样本的 MCP 复算](docs/pattern-evidence.md) · [中英数据教程](notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb) · [下载 49,392 条原始判定](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip)

### 为什么有六个紫微格局始终找不到命中例？

[金舆扶驾的一分钟对照](https://prcrecluse.github.io/fatepal/zh-cn/ziwei-rules/#lights-emperor)里，2004 年 6 月 15 日 18:59 紫微坐命，19:00 太阳和太阴夹命时，紫微已经移开。两项条件必须在同一张盘同时成立。[逐条检查六个格局](experiments/ziwei-six/README.zh-CN.md)用到 103,680 组逻辑取值，其中包括实际历法不会出现的组合。结论限于本版安星规则，不能当成命中率。

## 出生时间只记得大概，哪些结果还可以参考？

[逐分钟比较出生时间](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/)。输入一个时段，查看八字、紫微斗数和西洋占星哪些字段发生变化，逐章对照原文与依据。也可以核对身宫所在大限、起运时间和日时关系。下载 HTML 后可离线使用。

以 2024 年 2 月 29 日 22:45 至 23:15 为例，[子初换日](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-001)有 6 个字段全程相同，[午夜换日](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-002)有 9 个。另有[只差一秒就跨过子初的例子](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-016)。这些结果适合核对排盘口径，不能据此反推真实出生时间。

[17 组复算方法](experiments/window/README.md) · [1,841 条观测](experiments/window/observations.csv) · [独立星历核验](experiments/window/reference/README.md) · [紫微规则原盘字段](src/ziwei-evidence.mjs) · [用 Hugging Face Datasets 读取两张表](huggingface/windows/README.md)

## 同一个生日，为什么两张盘的日柱不同？

样例 **FPX-001** 固定在 2024 年 2 月 29 日 23:55，东八区，东经 120°、北纬 30.25°，关闭真太阳时。把换日设定从午夜改成子初，日柱从癸亥变为甲子，两边时柱都是甲子。紫微的安星日期从 2 月 29 日移到 3 月 1 日，西占上升点仍是 237.9188°。

先核对[子初换日与午夜换日](https://fatepal.ai/learn/calendar/zi-hour-rollover)，再检查两张盘采用的钟点。不同流派对晚子时的处理可能不同。

![同一时刻的两种排盘结果](docs/assets/comparison-zh.png)

## 真太阳时和换日规则分别改变哪一柱？

每组实验只改一项设置。在 24 组换日对照中，24 组日柱都变了，时柱都没变。另 24 组切换真太阳时的实验中，14 组时柱改变，日柱都没变。这些样例特意选在时间边界附近，比例只适用于这套测试。

| 改动 | 八字 | 紫微斗数 | 西洋占星 |
| --- | --- | --- | --- |
| [午夜改为 23 点换日](https://prcrecluse.github.io/fatepal/zh-cn/data/#FPX-001-note) | 24 组日柱改变 | 24 组安星日期改变 | 上升星座均不变 |
| [启用真太阳时](https://prcrecluse.github.io/fatepal/zh-cn/data/#FPX-025-note) | 14 组时柱改变 | 14 组命宫地支改变 | 上升星座均不变 |
| [回拨时改用另一个时差](https://prcrecluse.github.io/fatepal/zh-cn/data/#FPX-049-note) | 时柱均不变 | 安星日期均不变 | 7 组上升星座改变 |

[打开可运行的 Notebook](examples/chart_comparisons.ipynb) · [查看七组实验的统计图](docs/assets/field-changes.png) · [用 Python 核对 216 条数据](docs/huggingface.md)

## 出生时区回拨，四柱和紫微斗数会一起变吗？

以纽约的两个 01:30 为例，按钟表时间排盘，两次都是乙丑时，命宫都在戌。两边都改用真太阳时后，八字取时为 00:50:20 和 01:50:20，时柱分别是甲子、乙丑，紫微命宫分别在亥、戌。两次的上升点分别为 152.4349° 和 164.2864°，校正前后各自保持不变。

24 组回拨样例中，按钟表时间排盘，时柱都相同。两边都改用真太阳时，12 组的时柱和命宫地支出现差异。这个比例只适用于实验样例。

[逐项比较四次排盘](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/#case=FPX-049) · [144 组实验索引](https://prcrecluse.github.io/fatepal/zh-cn/solar-time/index.md) · [下载 576 行计算数据](https://prcrecluse.github.io/fatepal/solar-time/clocks.csv) · [复算程序](experiments/solar/README.md)

## 纽约时钟回拨，月柱会变吗？

2021 年 11 月 7 日，纽约有两个 01:30，分别对应 05:30 和 06:30 UTC。两次都在立冬之后。原报告直接用排盘时间查节气表，两次都是戊戌月。换算到同一时区再比较，两次都是己亥月。差异来自时间基准的选择。报告保留原月柱，并提示秒级起运时间不可用。

[打开纽约案例](https://prcrecluse.github.io/fatepal/#case=FPX-049&lang=zh-CN) · [查看 336 条输入的复核结果](https://prcrecluse.github.io/fatepal/zh-cn/verification/) · [独立复算脚本](verification/check.py) · [逐条差异表](verification/rows.csv)

用 Skyfield、JPL DE421 星历和时区数据独立复算，336 条里有 4 条月柱不同。年柱、日柱、时柱、UTC 时刻、上升星座和紫微安星日期全部吻合。可运行 `node src/cli.mjs verify FPX-049`，也可用 MCP 1.5.0 的 `verify_case`。复核只覆盖这些计算项目，无法证明解读有预测效力。

## 月支藏干没变，为什么十神变了？

[FPX-001 A 盘](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=zh-CN&side=A&system=bazi&chapter=temperament)按午夜换日，日干为癸。寅月的本气甲木相对癸水是伤官。[B 盘](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=zh-CN&side=B&system=bazi&chapter=temperament)改为 23 点换日，日干变成甲。同一藏干与日干相同，十神就变成比肩。展开第一章依据可以核对两盘的日干和月支藏干。

再看[紫微命宫](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=zh-CN&side=A&system=ziwei&chapter=life)。命宫没有主星，天机和太阴在对面的迁移宫。[西占相位](https://prcrecluse.github.io/fatepal/#case=FPX-001&lang=zh-CN&side=A&system=western&chapter=aspect)中，水星与木星相距 59.5664°，与精确六分相相差 0.4336°。

切换到 English 可读 FatePal 为相同主题撰写的 [39 章英文讲解](docs/english.md)，也可展开中文原文。每章区分计算结果、传统读法和自我观察问题。只有公开示例提供章节链接。个人报告下载后包含出生资料，请妥善保管。

## 时柱一样，时干十神也会变吗？

会。FPX-001 两边都是甲子时。[癸日的甲](https://prcrecluse.github.io/fatepal/zh-cn/pillars/#FPB-GUI-01)是伤官，[甲日的甲](https://prcrecluse.github.io/fatepal/zh-cn/pillars/#FPB-JIA-01)是比肩。子中所藏的癸，也从比肩变为正印。这批 24 组换日对照，时柱全部相同，时干十神全部改变。

[输入四柱](https://prcrecluse.github.io/fatepal/zh-cn/pillars/#four)可以逐项查十神、藏干、十二长生和纳音。十个日干和六十个年柱组合成 [600 组带日期的样例](experiments/pillars/README.md)，每一组都能复算。

## 紫微主星没换地支，为什么宫名变了？

在 1995 年 6 月 15 日的例盘里，09:30 改成 11:30，十四主星都留在原地支，所在宫名却都变了。天机仍在卯，从福德宫变成田宅宫。固定 09:30 改到次日，十四主星才全部更换地支。[35 个紫微斗数实例](experiments/ziwei/README.md)还记录了两个 iztro 版本对酉位太阳亮度的不同标注。

## 怎样复算？

下载 [FatePal-Chart-Lab.html](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Chart-Lab.html) 后在浏览器打开，选择简体中文。点选实验，切换样例编号，勾选「仅看变化」。点「查看 A 盘」或「查看 B 盘」可以继续查盘面、判定条件和章节依据。

开发者使用 Node.js 20 或更高版本和 npm。

[v1.2.0](https://github.com/PRCrecluse/fatepal/releases/tag/v1.2.0) 包括英文报告、8 个 MCP 工具、九个当地时间案例和数据读取示例。[v1.1.0](https://github.com/PRCrecluse/fatepal/releases/tag/v1.1.0) 包含交节复核和 7 个工具。要复现旧版，可选含 6 个工具的 [mcp-v1.1.0](https://github.com/PRCrecluse/fatepal/releases/tag/mcp-v1.1.0)，或含初版 4 个工具与计算器的 [v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/v1.0.0)。

```sh
git clone --depth 1 https://github.com/PRCrecluse/fatepal.git
cd fatepal
npm ci --ignore-scripts
node src/cli.mjs case FPX-001
node src/cli.mjs time 2021-11-07T01:30 America/New_York
```

纽约在这一天回拨时钟，01:30 对应 05:30 UTC 和 06:30 UTC。两者都能成立，需查原始记录。[海外出生时间换算](https://fatepal.ai/learn/calendar/birth-time-zone-conversion)提供跨日和回拨示例。

## 从问题找到样例

| 想核对的问题 | 样例 | 观察结果 |
| --- | --- | --- |
| [真太阳时会改变时辰吗？](https://fatepal.ai/learn/calendar/mean-apparent-solar-time) | FPX-025 | 东经 115° 的 01:04 校正后为 00:31:26，时柱从癸丑变为壬子 |
| [跨过整点时要看哪一柱？](https://fatepal.ai/learn/bazi-basics/hour-pillar) | FPX-073 | 00:59 到 01:00，日柱相同，时柱变化 |
| [出生时间差 15 分钟，上升星座会变吗？](https://fatepal.ai/learn/ascendant-birth-time) | FPX-099 | 上升点从 268.8755° 移到 272.3361°，跨过射手和摩羯的分界 |
| [经度如何影响天顶？](https://fatepal.ai/learn/midheaven-longitude) | FPX-145 | 只把东经 111° 改为 126°，太阳和月亮的地心黄经保持相同 |

[168 组对照索引](docs/cases.md) · [147 条规则](docs/rules.md) · [数据说明](data/README.md) · [JSONL](data/pairs.jsonl) · [MCP 接入](docs/agents.md) · [四柱录入校验](https://github.com/PRCrecluse/fatepal-devkit)

运行 `npm test` 验证字段、章节依据与 MCP，再运行 `npm run verify` 对账。`npm run build` 会生成独立的 `dist/index.html`。

## 给 AI 客户端接入本地排盘工具

[下载 MCP 1.5.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/fatepal-chart-lab-1.5.0.mcpb) · [校验文件](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS) · [在线生成请求](https://prcrecluse.github.io/fatepal/zh-cn/mcp/) · [复算示例](examples/birth-windows.jsonl)

[旧版 MCP 1.4.0](https://github.com/PRCrecluse/fatepal/releases/download/mcp-v1.4.0/fatepal-chart-lab-1.4.0.mcpb) · [校验文件](https://github.com/PRCrecluse/fatepal/releases/download/mcp-v1.4.0/SHA256SUMS) · [在线生成请求](https://prcrecluse.github.io/fatepal/zh-cn/mcp/) · [复算示例](examples/birth-windows.jsonl)

### 解读文字没变，依据也没变吗？

不一定。[FPW-002](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-002) 中，22:45 和 23:15 的八字英文第 4 章文字相同，但时干十神从比肩变成了伤官。用 `compare_window_chapter` 对读，`changed.reading` 为 `false`，`changed.evidence` 为 `true`。两次取值都能在 `/pillars/hour/stemTenGod` 核对。

```sh
node src/cli.mjs window-chapter FPW-002 1 31 bazi 4 en
node src/cli.mjs birth-minute FPW-003 01:30
```

第二个例子返回纽约回拨时的两个 01:30。时柱都是乙丑，天顶从金牛座变成双子座。查[案例原始数据](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-003.json)时看 `/rows/10` 和 `/rows/31`，按从 1 开始的记录编号对读章节时填 11 和 32。

[历史版本 MCP 扩展包 1.3.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.2.0/fatepal-chart-lab-1.3.0.mcpb) · [校验值](https://github.com/PRCrecluse/fatepal/releases/download/v1.2.0/SHA256SUMS) · [配置与示例](docs/agents.md)

支持未签名 Node 扩展的客户端可以导入 .mcpb 文件。装好源码依赖后，也可以通过 `node src/mcp.mjs` 启动。可用 `english_chapter` 查看同一示例的英文解说、字段依据和章节链接。新版 12 个只读工具只接受公开案例中的编号、选项、分钟和规则标识，无须提供个人出生资料。

试着问「真太阳时校正后，24 组里有几组时柱变了？请列编号，再解释 FPX-025。」先用 `summarize_changes` 查询 `solar` 和 `hour`，结果应为 14 组。再用 `compare_case` 可查到 01:04 校正为 00:31:26，时柱从癸丑变为壬子。[回查这一组](https://prcrecluse.github.io/fatepal/zh-cn/data/#FPX-025-note)

## 九个城市，九个当地时间问题

[东京](docs/places/ja.md)改换日时间，[首尔](docs/places/ko.md)和[巴黎](docs/places/fr.md)校正真太阳时，[胡志明市](docs/places/vi.md)与[罗马](docs/places/it.md)调整记录分钟，[圣保罗](docs/places/pt-br.md)和[马德里](docs/places/es.md)对照回拨时刻，[柏林](docs/places/de.md)和[雅加达](docs/places/id.md)分别改变纬度和经度。

[九语案例索引](docs/places/README.md)列出复算命令。案例不计入 168 组配对，界面仍提供英语、简中和繁中。[Hugging Face Datasets 示例](docs/huggingface.md)可从本地或公开地址读取两套数据。

**按当地时间切换交互案例**　[札幌](https://prcrecluse.github.io/fatepal/ja/guides/) · [부산](https://prcrecluse.github.io/fatepal/ko/guides/) · [TP.HCM](https://prcrecluse.github.io/fatepal/vi/guides/) · [Cuiabá](https://prcrecluse.github.io/fatepal/pt-br/guides/) · [Las Palmas](https://prcrecluse.github.io/fatepal/es/guides/) · [Brest](https://prcrecluse.github.io/fatepal/fr/guides/) · [Berlin](https://prcrecluse.github.io/fatepal/de/guides/) · [Napoli](https://prcrecluse.github.io/fatepal/it/guides/) · [Jakarta](https://prcrecluse.github.io/fatepal/id/guides/)

**为什么排盘器给出的子时，四柱校验器会提示复核？** 法国布雷斯特的例子中，真太阳时是前一天 23:43:08。按午夜换日，排盘器显示乙丑日、戊子时。只用日干乙推子时，校验器会得到丙子。先核对[子时换日约定](https://fatepal.ai/learn/calendar/zi-hour-rollover)，再看[两次复算的步骤](docs/places/city-pillars.md)和[九座城市的 29 组设置](examples/city-pillars.jsonl)。

## 同一地支出现两次，解读取哪一个？

示例四柱为乙亥、辛巳、丙寅、己亥。年支和时支都是亥。日时六合取的是日支寅和时支亥，月时相冲取的是月支巳和时支亥。只搜第一个「亥」会误用年支。[查看完整条件与证据位置](docs/relationship-reading.md) · [在本地运行关系解读](examples/relationship-reading.mjs)。只有日期时，程序保留时辰未知的状态。

用 `node src/cli.mjs relationship -` 从标准输入读取[本地排盘参数](docs/api.md#reproduce-a-chart)。结果自带 `basis`，可按路径回查每条依据。 公开样例中有 [20 组](docs/relationship-reading.md#does-this-happen-in-the-public-examples)英文短评相同，日时关系的判断却变了。

## 用 Python 核对两个 01:30

在项目根目录按 [Hugging Face Datasets 说明](docs/python-birth-windows.md)安装依赖，运行 `python3 examples/load_birth_windows.py FPW-003 01:30`。纽约的这两个时刻分别是 05:30 和 06:30 UTC。程序默认读取本地文件，附加 `--public` 才会读取公开副本。结果可与[中文分钟查询](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-003@0130)逐行比对。

## 数据与许可

从主分支运行 [Hugging Face 打包示例](huggingface/README.md)，可在本机生成两套数据和一个静态 Space。校验程序会比对全部 20 个文件，并核对 216 条记录的每个字段。打包过程无需账号，也不会上传资料。

样例为合成数据，每组只改变一项输入。数据用于核对实现，不能据此推算现实中的发生比例。解读仅供文化研究和自我观察。请勿在公开问题中提交真实出生资料。

FatePal 制作对照实验、时区检查、浏览器界面与开发工具。计算及中文解读规则来自 [OpenFate](https://github.com/openfate-ai)。[软件](LICENSE)和[四柱录入校验样例](data/checks/LICENSE)均采用 MIT 许可。三盘对照数据与改编解读按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 署名。请保留[版本与改编说明](NOTICE.md)，引用时标明[软件版本](CITATION.cff)和样例编号。
