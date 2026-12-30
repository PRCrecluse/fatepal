# 只知道生日，八字个人报告还能看什么？

[在本机试算](https://prcrecluse.github.io/fatepal/zh-cn/birth-time-report/) · [繁體中文](README.zh-TW.md) · [English](README.md) · [核对方法和字段](METHOD.md)

先看哪些内容在所有候选时刻都一样，再看哪些结论需要查出生记录。只知道日期时，FatePal 会检查当地当天的每个整分。知道一个大概时段时，可以同时填写开始和结束时间。没有可靠记录，就保留不同的可能。

## 为什么只填日期，连月柱和日柱也要核对？

以 2024 年 4 月 4 日为例。地点取东经 120°、北纬 30.25°，固定时区 UTC+08:00，23:00 换日，时刻都取第 0 秒。

- 按民用时排盘，钟表指到 15:03 时，月柱从丁卯变成戊辰。到 23:00，日柱又从戊戌变成己亥。
- [换成真太阳时看这十分钟](https://prcrecluse.github.io/fatepal/zh-cn/birth-time-report/#qingming)，15:03 先换时柱，15:06 才换月柱。按实际 UTC 时刻查节气表，15:03 就已经换月。报告会同时标出两种取法。
- 如果记录只写了“下午三点左右”，先确认能否区分 15:06 前后。不能靠哪一种说法更像自己来选时辰。

[把范围缩到 15:03 至 15:05](https://prcrecluse.github.io/fatepal/zh-cn/birth-time-report/#three)，三个时刻都是甲辰 丁卯 戊戌 庚申。工作主题的五条提示都没换说法，但只有四条的依据也完全相同。最后一条仍在问别人怎么评价这份工作，相关段落引用的天顶黄经却依次是 60.9813°、61.2214° 和 61.4613°。可以保留问题，引用角度时仍需核对具体时分。

## 当五条提示都变了，还有能用的内容吗？

[纽约回拨示例](https://prcrecluse.github.io/fatepal/zh-cn/birth-time-report/#FPW-004) 取 2021 年 11 月 7 日 01:20 至 01:40。当地时钟回拨，21 个分钟读数各出现了两次。两次 01:30 分别对应 05:30 UTC 和 06:30 UTC。

按真太阳时、零点换日，约定主题的五条提示在这 42 个时刻中都有变化。第一处变化在第 20 行，即第一次 01:40。独立练习只看水星所在星座，全程都在天蝎座。可以回想一次谈话，分别找出对方说过的话和自己推测的意思。练习不使用宫位，也不计入原报告的五条提示。

[切换到民用时示例](https://prcrecluse.github.io/fatepal/zh-cn/birth-time-report/#FPW-003)，这五条提示和对应依据全都保持不变。两种计时方法都能复算，应按记录采用的口径核对。

## 怎样读验证结果？

[17 个模拟时段](../window/README.md)里，两个全部落在当地不存在的时间内，保留空结果。其余 15 个时段各有三个主题，每个主题五条提示。简中、繁中和英文逐项核对后只计一次。

| 结果 | 项数 | 适合怎么用 |
| --- | ---: | --- |
| 文字与依据都相同 | 84 | 在这段范围和这些设置下可以一起保留 |
| 文字相同，依据有变 | 26 | 可以保留问题，先别引用具体数值 |
| 文字随时间变化 | 115 | 分时段阅读，找到更精确的记录后再缩小范围 |

共 [225 项对照](decisions.csv)。样本特意选了边界附近的时刻，这些比例不能用来估计某人的出生概率。八字、紫微斗数和西洋占星在这里都是文化体验和自我回顾的材料。

### 怎样和 OpenFate 核对？

给 OpenFate MCP 0.8.0 的 `read_bazi_relationship` 传入三个模拟日期，省略时辰时都返回 `unknown-hour`，时柱为空。分别补入当天每个整分，再核对 FatePal 的结果。民用时、东八区、东经 120°、23 点换日和女性排盘选项保持一致。4,320 组的四柱、关系规则和 10,560 处引用均吻合。双方共用同一版八字引擎，结果只用于验证程序一致性。[查看原始记录](pair.json) · [复算两端](pair.mjs)

## 自己复算

在仓库根目录安装锁定依赖后运行。Node.js 需为 20 或更高版本。默认示例是模拟数据。

```sh
npm ci --ignore-scripts --no-audit --no-fund
node experiments/time-report/cli.mjs --markdown < examples/birth-time-report.json
node experiments/time-report/evaluate.mjs --check
```

复制[输入示例](../../examples/birth-time-report.json)后，同时去掉 `from` 和 `to` 即可查一整天。选用 `zone` 时填写地区时区名称，例如 `Asia/Shanghai`。固定偏移才用 `offset`，两者只填一项。城市按钮只提供参考坐标。若有更准确的地点，请核对经纬度。选择命盘规则时，`solar` 决定是否用真太阳时，`midnight` 为 `true` 表示零点换日，为 `false` 表示 23 点换日。

浏览器在本机计算。导出的 JSON、Markdown 和 CSV 可能含有可识别个人的时间或排盘内容。使用[本地 MCP](README.md#use-an-opt-in-local-mcp-client) 时先确认客户端如何保存输入，默认返回结果省略具体日期和钟面时间。

[核对两份 Hugging Face 本地数据](hub.py) · [来源与许可](NOTICE.md) · [如何引用](CITATION.cff)
