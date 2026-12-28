# 八字与紫微斗数 MCP 工具

用 FatePal 本地 MCP 服务器核对八字、紫微斗数与西洋占星。查一查纽约的两个 01:30，比较两张盘，再下载请求到本机复算。

FatePal Chart Lab MCP 1.5.0 · [公开案例](https://prcrecluse.github.io/fatepal/zh-cn/mcp/)

[English](https://prcrecluse.github.io/fatepal/mcp/index.md) · [简体](https://prcrecluse.github.io/fatepal/zh-cn/mcp/index.md) · [繁體](https://prcrecluse.github.io/fatepal/zh-tw/mcp/index.md)

[需要输入自己的时刻时，请另用本机 MCP 服务。只在可信客户端中明确启用。](https://prcrecluse.github.io/fatepal/zh-cn/local-mcp/index.md)

## 怎样核对助手给出的答案？

### 为什么纽约会有两个 01:30？

2021 年 11 月 7 日，纽约时钟回拨。FPW-003 的两个 01:30 分别是 05:30 和 06:30 UTC。按钟表时间排，两次时柱都是乙丑，命宫都在戌。西占天顶从金牛座变为双子座。

[FPW-003](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-003)

### 哪一行能证明这个结果？

打开 FPW-003 的 JSON，查 /rows/10 与 /rows/31。数组从 0 开始。MCP 对读章节时用从 1 开始的 number，所以应传 11 和 32。核对 case、utc 和 offset，再看 hour、lifeBranch 与 mcSign。

[FPW-003](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-003.json)

### 改用真太阳时，两次排盘还相同吗？

FPW-004 使用相同的两个实际时刻。八字取时变为 00:50:20 和 01:50:20，时柱为甲子和乙丑。紫微取时分别晚一秒，命宫为亥和戌。西占仍按各自的 UTC 时刻计算。

[FPW-004](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-004)

### 返回空数组说明什么？

FPW-005 的 02:30 在纽约春季跳时中被跳过。它在查询范围内，返回 gap 和空数组。04:00 在范围外，会返回工具错误。两者都不能补成一张盘。

[FPW-005](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-005)

### 怎样看整段时间内的解读变化？

用 compare_birth_window 查看每章第一次变化的行号。再用 compare_window_chapter 对照两次取时的文字与引用字段。FPW-014 首尾的命宫都在寅，期间却走遍十二地支，不能只看两个端点。

[FPW-014](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-014)

### 只差一秒也需要单独说明吗？

FPW-016 在 23:00 得到八字取时 22:59:59 和紫微取时 23:00:00。用 clock-difference 找两套取时有差异的案例，用 clock-split 筛出跨日界或时辰的案例。

[FPW-016](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-016)

## 用 MCP 查询这一分钟

下面显示单次工具调用。下载的 JSONL 另含初始化与就绪通知，可直接交给本机服务器。

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "inspect_birth_minute",
    "arguments": {
      "id": "FPW-003",
      "time": "01:30"
    }
  }
}
```

先下载开源项目，在项目目录安装依赖。源码需要 Node.js 20 或更新版本。下方命令用的是当前案例。

```sh
npm ci --ignore-scripts
node src/cli.mjs birth-minute FPW-003 01:30
node src/cli.mjs window-chapter FPW-003 11 32 western 1 zh
```

## 这个页面连到了哪里？

页面直接查阅内置的公开记录，在浏览器里生成请求。服务器在本机通过标准输入输出运行，不需要 API 密钥。扩展包未签名，部分客户端会限制安装。第三方助手可能把对话交给模型服务商，请只用公开案例。

## 17 个案例

按当地钟表逐分钟数，17 组时段一共有 3,320 分钟。其中 1,551 分钟被跳过，72 分钟出现两次，共得到 1,841 条观测，涉及 1,716 个不同的 UTC 时刻。

| ID | 公开案例 | 当地时间 | 记录数 | 试查 | JSON |
| --- | --- | --- | --- | --- | --- |
| [FPW-001](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-001) | 子初换日 | 22:45–23:15 | 31 | [23:00](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-001) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-001.json) |
| [FPW-002](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-002) | 午夜换日 | 22:45–23:15 | 31 | [23:00](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-002) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-002.json) |
| [FPW-003](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-003) | 纽约回拨 · 钟表时间 | 01:20–01:40 | 42 | [01:30](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-003) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-003.json) |
| [FPW-004](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-004) | 纽约回拨 · 真太阳时 | 01:20–01:40 | 42 | [01:30](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-004) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-004.json) |
| [FPW-005](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-005) | 纽约跳时 | 01:55–03:05 | 11 | [02:30](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-005) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-005.json) |
| [FPW-006](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-006) | 完全落在跳时内 | 02:15–02:20 | 0 | [02:15](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-006) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-006.json) |
| [FPW-007](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-007) | 豪勋爵岛 · 回拨半小时 | 01:15–02:15 | 91 | [01:45](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-007) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-007.json) |
| [FPW-008](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-008) | 豪勋爵岛 · 跳过半小时 | 01:45–02:45 | 31 | [02:15](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-008) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-008.json) |
| [FPW-009](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-009) | 加德满都 · 真太阳时 | 06:45–07:15 | 31 | [07:00](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-009) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-009.json) |
| [FPW-010](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-010) | 立春前后 | 16:10–16:45 | 36 | [16:28](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-010) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-010.json) |
| [FPW-011](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-011) | 台北跨午夜 | 23:45–00:15 | 31 | [00:00](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-011) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-011.json) |
| [FPW-012](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-012) | 阿皮亚跳过一天 | 00:00–23:59 | 0 | [12:00](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-012) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-012.json) |
| [FPW-013](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-013) | 尼泊尔时差调整 | 00:00–00:29 | 15 | [00:10](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-013) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-013.json) |
| [FPW-014](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-014) | 只知道出生日期 | 00:00–23:59 | 1440 | [12:00](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-014) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-014.json) |
| [FPW-015](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-015) | 阿皮亚 · 太阳日选择 | 11:59–12:01 | 3 | [12:00](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-015) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-015.json) |
| [FPW-016](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-016) | 一秒跨过子初 | 22:59–23:01 | 3 | [23:00](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-016) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-016.json) |
| [FPW-017](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/#FPW-017) | 一秒跨过午夜 | 23:59–00:01 | 3 | [00:00](https://prcrecluse.github.io/fatepal/zh-cn/mcp/#FPW-017) | [JSON](https://prcrecluse.github.io/fatepal/birth-time/cases/FPW-017.json) |

## 资料和计算方法

这些是合成案例，只用于复核时间、计算与解读依据。无法据此确定真实出生时间或证明预测效果。FatePal 编写界面与对照工具，排盘引擎与部分解读来自 OpenFate。代码为 MIT，案例及改编解读按 CC BY 4.0 授权。

- [连接说明与下载](https://github.com/PRCrecluse/fatepal/blob/main/docs/agents.md)
- [案例与 SHA-256 清单](https://prcrecluse.github.io/fatepal/birth-time/cases/index.json)
- [独立星历复核](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/reference/README.md)
- [CSV · 1,841](https://prcrecluse.github.io/fatepal/birth-time/observations.csv)
- [看整段变化](https://prcrecluse.github.io/fatepal/zh-cn/birth-time/)
- [查看源码 · 1.5.0](https://github.com/PRCrecluse/fatepal/blob/main/src/birth-windows.mjs)
- [开发者示例](https://fatepal.ai/developers/examples)
- [FatePal · OpenFate](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/NOTICE.md)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [MCP · tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
