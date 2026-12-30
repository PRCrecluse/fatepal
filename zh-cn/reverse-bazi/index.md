# 八字四柱反查

同一组四柱，可能对应哪些时刻？在已知的时间范围内逐分钟查找，再用首尾两刻重新排盘。

[打开反查工具](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/) · [English](https://prcrecluse.github.io/fatepal/reverse-bazi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/reverse-bazi/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/reverse-bazi/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/reverse-bazi/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/reverse-bazi/index.md)

FatePal Pillar Index · [八字反查出生日期与时段，1900–2099 年四柱对照 · 东经 120° · UTC+08:00 · 不计夏令时](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/)

## 反查条件

请按年、月、日、时顺序填写四组干支。经度范围为 −180° 至 180°，西经为负。时区可选固定时差（如 +08:00，含当时的夏令时调整）或地区时区（如 America/New_York）。

首尾都计入。限 1901 至 2098 年，每次最多 366 天。 如需另查一分钟，请选范围内的时刻。

范围和指定时刻一律填写当地民用时。四柱按所选排盘时钟计算，换日也以这只时钟的 00:00 或 23:00 为准。一个时辰内遇到节气交接，年柱或月柱仍可能改变。

按 UTC 先后列出各段。时差、出现次序或候选总数变化时另起一段。每段首尾和可用的指定时刻都交给 chart() 正向复算，核对 UTC、排盘时钟及四柱。接口所需的性别和纬度使用固定测试值，两项都不参与这里的四柱计算。

回拨时，同一分钟只计一次，却可能对应两个 UTC 时刻。跳过的分钟没有对应时刻。

## 示例结果

1995 年 6 月 15 日，东经 120°、UTC+08:00，民用时 09:37 对应真太阳时 09:36:44。两行都按 23:00 换日，查找乙亥、壬午、丁丑、乙巳。

```json
{
  "pillars": "乙亥 壬午 丁丑 乙巳",
  "from": "1995-06-15T08:30",
  "to": "1995-06-15T11:30",
  "longitude": 120,
  "solar": false,
  "midnight": false,
  "offset": 8,
  "probe": "1995-06-15T09:37"
}
```

### 复算首尾两刻

| 当地分钟 | UTC | 排盘时间 | 四柱 |
| --- | --- | --- | --- |
| 1995-06-15 09:00 | 1995-06-15 01:00:00Z | 1995-06-15 09:00:00 | 乙亥 壬午 丁丑 乙巳 |
| 1995-06-15 10:59 | 1995-06-15 02:59:00Z | 1995-06-15 10:59:00 | 乙亥 壬午 丁丑 乙巳 |

## 哪些条件会改变结果？

### 十几秒的修正，为什么会移动一分钟？

| 排盘时钟 | 相符的当地时间 | 09:37 的排盘时间 |
| --- | --- | --- |
| 民用时 | 09:00–10:59 | 09:37:00 |
| 真太阳时 | 09:01–11:00 | 09:36:44 |

每分钟只验第 0 秒。按民用时查 1995 全年，符合四柱的整点只有 09:00 和 10:00，但相符的整分钟共有 120 个。示例选了 09:37，四柱本身无法把它与其余分钟区分开。

### 为什么会有两个 01:30？

2024 年 11 月 3 日，纽约两次出现 01:30。按民用时排盘，两次都是甲辰、甲戌、辛未、己丑。改用西经 74.006° 的真太阳时，第一次的时柱就变了。

| UTC 时差 | UTC | 真太阳时 | 时柱 |
| --- | --- | --- | --- |
| UTC−04:00 | 05:30 | 00:50:27 | 戊子 |
| UTC−05:00 | 06:30 | 01:50:27 | 己丑 |

在 00:30 至 03:15 之间，按民用时查到 120 个相符的当地分钟，对应 180 个 UTC 时刻。改用真太阳时，分别为 100 和 120。同年 3 月 10 日当地跳过了 02:30。固定时差无法识别回拨或跳时。

## 时区数据与精度

浏览器使用自身的历史时区数据，此页无法读取版本号。不同设备可能给出不同结果。需要锁定版本时，可用命令行的 requiredTzdb。解析时以 30 分钟为间隔，在目标时刻前后各 36 小时内采样，可能漏掉持续很短的历史时差。

可排盘的时差限 UTC−12 至 UTC+14，精确到整分钟。带秒的历史时差不取整，也不排盘。经度与时区由你指定，工具不会查询或核对地点。第 0 秒相符，不能推定整分钟内每一秒都相符。

## 本机使用与隐私

填写资料前，保存这份 HTML 原文件即可离线使用。计算在浏览器的后台线程中进行。共用屏幕时，用完请清空。切换语言或打开 Markdown 和源码链接会前往其他页面，不会携带你的输入。

示例均为合成数据。单凭历法相符无法确定出生分钟，也无法确认个人身份。工具仅供历法与文化研究。

## 复算全年示例

在已安装锁定依赖的 FatePal 项目目录内，用 Node.js 20 或更新版本执行以下命令。

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
node experiments/pillar-reverse/verify.mjs
```

## 来源与开源署名

FatePal contributors 将 OpenFate 的整点示例扩展为逐分钟搜索，并用正向排盘复核首尾。代码采用 MIT 许可。示例、说明和改编的排盘字段采用 CC BY 4.0 许可。

FatePal Chart Lab 1.5.0 · OpenFate Engineering / OpenFate · BaZi Engine 2.2.0 · True Solar Time 4.0.2 · 6tail / lunar-javascript 1.7.7

- [源码 · reversePillars](https://github.com/PRCrecluse/fatepal/tree/main/experiments/pillar-reverse)
- [示例计算记录](https://github.com/PRCrecluse/fatepal/blob/main/experiments/pillar-reverse/observations.json)
- [OpenFate MCP 0.8.0](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L138-L184)
- [FatePal · NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [比较出生时段](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/)
