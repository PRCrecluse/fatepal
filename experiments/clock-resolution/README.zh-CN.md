# 四柱反查没有整点命中，为什么 16:35 却能排出这组四柱？

[English](README.md) · 简体中文 · [繁體中文](README.zh-TW.md) · [四柱反查](../pillar-reverse/README.md#简体中文)

2024 年 2 月 4 日 16:35，正排得到 **甲辰 丙寅 戊戌 庚申**。拿这四柱反查 2024 年的每个整点，结果为空。把检查间隔缩短到一分钟，就能找到连续 32 个符合的时刻。

按本例的历法，立春交节落在 16:27 和 16:28 两次取样之间。年柱、月柱一起改变，日柱和时柱仍为戊戌、庚申。再到 17:00，时柱已换成辛酉。第二行的全部命中都落在两个整点之间。

| 年、月、日、时四柱 | 整点命中 | 2 月 4 日命中的钟表时间，含首尾 | 分钟数 | 16:35 是否符合 |
| --- | --- | --- | ---: | --- |
| [癸卯 乙丑 戊戌 庚申](before.json) | 15:00、16:00 | 15:00–16:27 | 88 | 否 |
| [甲辰 丙寅 戊戌 庚申](after.json) | 无 | 16:28–16:59 | 32 | 是 |

两行相加正好覆盖申时的 120 分钟。整点没有命中，只能排除查过的那些整点。不能据此否定相邻两次取样之间的记录，也无法由四柱确定唯一的出生时刻。

这里每分钟只取第 0 秒。[FPW-010 星历核对](../window/reference/README.md)显示，以 UTC+08:00 表示，太阳视黄经到达 315° 约在 16:27:07.59，历表给出 16:27:07。16:28:00 是第一个符合的整分钟采样点。若记录为 16:27 的其他秒数，须按实际秒数另核。

## 在本机复算

在已按[锁文件](../../package-lock.json)装好依赖的 FatePal 仓库根目录运行。第一条命令输出摘要，后两条分别给出两次完整的分钟查询。三条命令都可离线执行，只读取合成示例。

```sh
node experiments/clock-resolution/verify.mjs
node experiments/pillar-reverse/run.mjs < experiments/clock-resolution/before.json
node experiments/pillar-reverse/run.mjs < experiments/clock-resolution/after.json
```

两次都查 2024 年 1 月 1 日 00:00 至 12 月 31 日 23:59，采用民用时、UTC+08:00、东经 120°，不加夏令时或真太阳时修正，23:00 换日。OpenFate 的[反查参数](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L87-L93)包含四柱、起止年、换日规则与返回上限。反查只使用钟面时间，不接收经度或时区。这里起止年均为 2024，`dayBoundaryMode` 为 `ZI_HOUR_23`，`limit` 为 100。分钟查询和正排复核再按各自的接口传入经度和时差。正排所需的大运方向参数固定为 `female`，FatePal 完整排盘另固定纬度为 0°，两项都不参与本例的四柱取值。

[整点循环](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L136-L184)检查 8,784 个时刻，分、秒都取零。[分钟查询](../pillar-reverse/index.mjs)每次覆盖 527,040 个本地分钟，秒取零。若日柱或时柱已不符合，可提前排除相应小时，剩余分钟逐一核对四柱。脚本另对 14:59 至 17:00 连续正排 122 次，包含申时前后各一分钟。[原有短窗口](../pillar-reverse/verify.mjs)采用午夜换日，只查到 16:45，因此在后半段看到 18 个命中。两种换日规则在当天下午给出相同结果。

## 核对 OpenFate 原始回包

[实测记录](observations.json)保留两组反查和 16:35 [正排](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L249-L269)的完整请求与回包。另附从 16:27 到 17:00 的 34 次正排四柱和各自的 SHA-256。反查看 `result.structuredContent.data.matches`，正排看 `result.structuredContent.data.chart.pillars`。默认脚本读取这些记录并用本地引擎复算，不启动 MCP 服务。

如要重放真实的 stdio 请求，将 `OPENFATE_MCP` 设为本机可信、已构建的 [OpenFate MCP 0.8.0 源码目录](https://github.com/openfate-ai/openfate-mcp/tree/610e1ede20f245992b64cdfe11660e7d6a124d74)。以下管道在 Node 26.13.1、TypeScript 5.9.3 下复核过。只有中间一步启动上游程序。

```sh
node experiments/clock-resolution/verify.mjs --emit-requests |
  (cd "$OPENFATE_MCP" && node --permission --allow-fs-read="$PWD" dist/stdio.js) |
  node experiments/clock-resolution/verify.mjs --check-replies
```

重放共核对 2 次反查、34 次正排。`byteIdenticalReplies` 表示连同原始请求编号和末尾换行符 LF 在内，字节完全相同的回包数。字段顺序不同也会改变摘要。客户端可能保留记录，请只用随附的合成示例。

两种搜索共用 [OpenFate 八字引擎 2.2.0](https://github.com/openfate-ai/bazi-engine/blob/185d5177e1c4403110de3fc3e3b1d46e50220309/src/core/pillars.ts#L142-L182) 和 lunar-javascript 1.7.7。这里检验的是同一历法实现下取样间隔带来的差异。结果不提供交节的精确秒数，也不能替代独立历法基准。

FatePal 贡献者提供的代码采用 [MIT](../../LICENSE) 许可。示例、说明和实测记录按[项目署名](../../NOTICE.md)采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。引用时请保留 FatePal 贡献者、OpenFate Engineering、OpenFate 与 6tail 的署名。表格将计算结果整理为钟表时间区间，原始回包保留上游署名。
