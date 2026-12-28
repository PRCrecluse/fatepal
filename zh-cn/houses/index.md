# 整宫制与等宫制

输入 UTC 时刻和经纬度，在浏览器内对照同一张西洋星盘的整宫制与等宫制。查看十二宫宫头、十个天体的落宫和原始黄经。地点未知时可只算地心黄经。

[整宫制与等宫制星盘对照计算器 · FatePal](https://prcrecluse.github.io/fatepal/zh-cn/houses/) · [English](https://prcrecluse.github.io/fatepal/houses/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/houses/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/houses/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/houses/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/houses/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/houses/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/houses/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/houses/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/houses/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/houses/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/houses/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/houses/index.md)

请先换算为 UTC，并确认换算后的日期。当地时间如果重复出现，先确认是哪一次。 在本页计算，不保存输入，也不写入网址。

## 台北 · 金星为什么提前了一宫？

台北当地时间 2024 年 4 月 9 日 02:00（UTC+08:00），换算后是 4 月 8 日 18:00:00 UTC。取北纬 25.033°、东经 121.5654°，上升点黄经为 307.73473863°，即水瓶座内 7.73473863°。整宫制从水瓶座起点 300° 开始排宫，等宫制从上升点开始。

金星黄经一直是 4.42743609°。整宫制第三宫从 0° 起算。等宫制第二宫从 337.73473863° 开始，经过 0°，到 7.73473863° 前为止，金星正落在这段区间内。冥王星从第一宫移到第十二宫，其余八个天体不换宫。

| 天体 | 黄经 | 星座 | 整宫制 | 等宫制 |
| --- | --- | --- | --- | --- |
| 太阳 | 19.386169234202555° | 白羊座 | 3 | 3 |
| 月亮 | 19.183407417781382° | 白羊座 | 3 | 3 |
| 水星 | 24.804845298367695° | 白羊座 | 3 | 3 |
| 金星 | 4.427436087322974° | 白羊座 | 3 | 2 |
| 火星 | 343.0402106413709° | 双鱼座 | 2 | 2 |
| 木星 | 49.04157185247101° | 金牛座 | 4 | 4 |
| 土星 | 344.45219616504414° | 双鱼座 | 2 | 2 |
| 天王星 | 51.170277139901884° | 金牛座 | 4 | 4 |
| 海王星 | 358.1927736424227° | 双鱼座 | 2 | 2 |
| 冥王星 | 301.9671437120037° | 水瓶座 | 1 | 12 |

上升点 307.7347386321086° · 天顶 231.47417551575214°

### 十二宫宫头

黄经从白羊座 0° 起算。每个宫位包含本宫宫头，不含下一宫宫头。

| 宫位 | 整宫制 | 等宫制 |
| --- | --- | --- |
| 1 | 300° | 307.7347386321086° |
| 2 | 330° | 337.7347386321086° |
| 3 | 0° | 7.734738632108588° |
| 4 | 30° | 37.73473863210859° |
| 5 | 60° | 67.73473863210859° |
| 6 | 90° | 97.73473863210859° |
| 7 | 120° | 127.73473863210859° |
| 8 | 150° | 157.7347386321086° |
| 9 | 180° | 187.7347386321086° |
| 10 | 210° | 217.7347386321086° |
| 11 | 240° | 247.7347386321086° |
| 12 | 270° | 277.7347386321086° |

### 金星 · 来源字段

trace 中的路径从整份 JSON 根节点开始，chart 中的相位引用则从 chart 开始。

```
{
  "body": "Venus",
  "longitude": 4.427436087322974,
  "longitudeRef": "/chart/positions/3/longitude",
  "ascendant": 307.7347386321086,
  "ascendantRef": "/chart/angles/ascendant",
  "wholeSign": {
    "house": 3,
    "houseRef": "/comparison/positions/3/wholeSignHouse",
    "firstCusp": 300,
    "firstCuspRef": "/comparison/wholeSignCusps/0/longitude",
    "intervalHouse": 3,
    "formulaHouse": 3,
    "arcDegrees": 64.42743608732297,
    "nearestCuspDegrees": 4.427436087322974,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 0,
      "endExclusive": 30,
      "startRef": "/comparison/wholeSignCusps/2/longitude",
      "endRef": "/comparison/wholeSignCusps/3/longitude"
    }
  },
  "equal": {
    "house": 2,
    "houseRef": "/comparison/positions/3/equalHouse",
    "firstCusp": 307.7347386321086,
    "firstCuspRef": "/comparison/equalCusps/0/longitude",
    "intervalHouse": 2,
    "formulaHouse": 2,
    "arcDegrees": 56.692697455214386,
    "nearestCuspDegrees": 3.307302544785614,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 337.7347386321086,
      "endExclusive": 7.734738632108588,
      "startRef": "/comparison/equalCusps/1/longitude",
      "endRef": "/comparison/equalCusps/2/longitude"
    }
  },
  "changed": true
}
```

## 宫位怎么算

可以先比较天体与上升点各自在本星座内的度数。天体的度数较小时，它在等宫制里会落入前一宫。第一宫的前一宫是第十二宫。靠近宫头时，请用未经截取的数值核对。

A 表示上升点黄经，L 表示天体黄经，h 为 1 至 12 的宫位编号，角度单位均为度。上升点取地平圈与黄道在东方的交点。天顶单独计算，未必和第十宫宫头重合。

```
wrap(x) = ((x % 360) + 360) % 360
整宫制 · B = 30 × floor(A / 30)
等宫制 · B = A
cusp(h) = wrap(B + 30 × (h − 1))
house(L) = 1 + floor(wrap(L − cusp(1)) / 30)
```

## 只知道 UTC 时刻怎么办？

关闭地点选项后，仍可查看十个天体的地心黄经、运动和相位。上升点、天顶及宫位无法确定。如果经纬度都填零，计算采用的是赤道和本初子午线的交点。

输入公历 1900 至 2099 年的 UTC 日期和时间。经纬度用十进制度数，北纬和东经为正。纬度须大于 −90° 且小于 +90°，经度可取 −180° 和 +180°。如果无法确定东方交点，含地点的计算会停止。

### 换日线

在北纬 5°，2024 年 1 月 1 日 00:25（UTC+14:00）和 2023 年 12 月 31 日 00:25（UTC−10:00）都是 2023 年 12 月 31 日 10:25 UTC。此时分别填入 +180° 与 −180°，两者代表同一条经线，落宫相同。切换宫制时有四个天体换宫。

## 四位小数为什么看不出换宫？

沿用台北示例的 UTC 时刻，将纬度改为 0°。取东经 166.5794380492573° 和 166.5794400492573°，阅读器中两次上升点都显示为 4.4274°，金星在等宫制下却分别落入第一宫和第十二宫。这两个地点专为测试数值边界而构造。

恰在宫头的点归入从这里开始的宫，360° 回到 0°。表内黄经截取到小数点后四位。计算保留引擎原值，并直接核对区间。在浮点数精度极限附近，两种算法可能不同。距宫头不足 0.0001° 的提醒仅反映显示精度。

## 复算 336 个公开样本

168 组合成样本共有 232 个 UTC 时刻。有些组只改变了中式历法设置。保留每组两侧共有 336 条记录，按时刻、纬度和经度去重后有 288 张不同的星盘。每张盘比较十个天体的落宫。

| 输入 | 星盘 | 落宫数 | 换宫 | 宫位不变 |
| --- | --- | --- | --- | --- |
| 全部 | 336 | 3360 | 1659 | 1701 |
| 去重后 | 288 | 2880 | 1375 | 1505 |

336 条记录中有 42 条没有天体换宫，如 FPX-007-A。有 37 条的十个天体全部换宫，如 FPX-001-A。统计只反映这组合成样本。

用已保存的 Skyfield 与 DE421 上升点、太阳和月亮参考值核对两种宫制，1,344 项落宫结果一致。其余八个天体只核对了引擎结果与区间算法。这项复核仅检验落宫计算，无法说明预测是否准确。

## 来源与离线复算

采用回归黄道和当日地心真黄道坐标，五种主要相位的容许度为 6°。原阅读器保留整宫制。这里额外对照等宫制，不会按等宫制重新生成解读或判断格局。

输入个人资料前，可将此页另存为“仅 HTML”。用启用 JavaScript 的现代浏览器打开文件，断网也能计算。切换语言会打开另一页，从台北示例开始。

在源码根目录使用 Node.js 20 或以上版本，先安装锁定的依赖，再运行以下命令。

```
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
node experiments/house-comparison/run.mjs < experiments/house-comparison/instant.json
node experiments/house-comparison/verify.mjs
```

FatePal 贡献者用 Chart Pairs 1.0.0 的合成时刻和经纬度生成本页宫位对照。数据与说明按 CC BY 4.0 许可使用，署名 FatePal contributors、OpenFate Engineering、OpenFate 和 Donald Cross。软件采用 MIT 许可。

[源代码](https://github.com/PRCrecluse/fatepal/tree/main/experiments/house-comparison) · [JSON](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/observations.json) · [CSV](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/placements.csv) · [Chart Pairs 1.0.0](https://prcrecluse.github.io/fatepal/data/) · [位置复核](https://prcrecluse.github.io/fatepal/zh-cn/verification/) · [核对当地时间](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/) · [OpenFate 0.3.0](https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6) · [Astronomy Engine 2.1.19](https://github.com/cosinekitty/astronomy) · [NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

