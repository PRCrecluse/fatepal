# 查一张命盘，用到了哪些数据？ · FatePal

任选一组模拟案例的 A 或 B，沿着同一份输入，查看八字、紫微斗数和西洋占星各自用了哪些记录。引用时可以直接注明 Parquet 文件和行号。

[原始行号](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/) · [数据集指南](https://prcrecluse.github.io/fatepal/zh-cn/datasets/) · [JSON](https://prcrecluse.github.io/fatepal/case-rows/index.json) · [CSV](https://prcrecluse.github.io/fatepal/case-rows/rows.csv)

## 十张原始数据表 · FPX-025-B

每张表单独查找。输入表用对照组编号和 A、B 侧别，时间表用带侧别的完整编号，两个宫位表各查自己的 aliases。用 system 和 rule 关联规则定义与判定结果。

范围含首尾。Python 的偏移量从 0 算起，数据集指南里的行号从 1 算起。

[FPX-025-B](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/#FPX-025-B) · [打开命盘 (zh-CN)](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=zh-CN&side=B) · [查看时间细节 (zh-CN)](https://prcrecluse.github.io/fatepal/zh-cn/timing-data/#FPX-025-B/cycle)

当地时间 · 2024-02-29 01:04 UTC+08:00 · 2024-02-28T17:04:00Z

八字排盘钟 · 2024-02-29T00:31:26 · 甲辰 丙寅 癸亥 壬子

| Parquet | 定位字段 | 从 0 起算的偏移量 | 从 1 起算的行号 |
|---|---|---|---|
| [pairs](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#pairs) | FPX-025 | 24 | 25 |
| [inputs](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#inputs) | FPX-025 · b | 49 | 50 |
| [rules](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#rules) | system + rule | 0–146 | 1–147 |
| [evaluations](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#evaluations) | FPX-025 · b | 7203–7349 | 7204–7350 |
| [endpoints](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#endpoints) | FPX-025-B | 49 | 50 |
| [birth_seconds](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#birth_seconds) | FPX-025-B | 2940–2999 | 2941–3000 |
| [ziwei_layers](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#ziwei_layers) | FPX-025-B | 980–999 | 981–1000 |
| [transit_aspects](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#transit_aspects) | FPX-025-B | 5880–5999 | 5881–6000 |
| [ziwei_borrowing](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#ziwei_borrowing) | FPX-001-A | 0–11 | 1–12 |
| [house_placements](https://prcrecluse.github.io/fatepal/zh-cn/datasets/#house_placements) | FPX-025-A | 240–249 | 241–250 |

## 四个容易看错的地方

### 为什么一次输入会查到两个命盘编号？

分别在两张表的 aliases 中查 FPX-025-B。紫微宫位表用 FPX-001-A，偏移量为 0–11。西洋宫位表用 FPX-025-A，偏移量为 240–249。336 个输入中，只有 88 个能在两表直接匹配 chart_id。分别展开别名后，336 个都能查到。

[FPX-025-B](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/#FPX-025-B)

### 紫微摘要相同，星曜分布也相同吗？

FPX-022 把换日时间从午夜改为 23 点，紫微排盘日期从 2020 年 10 月 4 日变成 5 日。两份时间表摘要里的主星相同，宫位原表却有四颗杂曜换宫，涉及七个宫位。比如恩光从偏移量 504 的僕役宫移到 517 的遷移宫。只看摘要能区分 124 张盘，查看宫位原表能区分 125 张。

[FPX-022-B](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/#FPX-022-B)

### 哪一只钟快了一秒？

FPX-026-B 记录的出生时间是 03:04。查 inputs 偏移量 51，八字用 02:57:15，紫微用 02:57:16。clock_delta_seconds 的值 1 指紫微排盘钟比八字排盘钟快一秒。共有 11 个输入存在这项差异。

[FPX-026-B](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/#FPX-026-B)

### 起运时间留空能按零算吗？

2021 年 11 月 7 日，纽约的 01:30 出现了两次。FPX-049 两侧分别对应 UTC 05:30 和 06:30，两次都遇到月柱戊戌与己亥不一致，应保留空值。FPX-049 和 FPX-053 共四个输入，涉及 240 条无法精算起运时间的逐秒记录。

[FPX-049-B](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/#FPX-049-B)

## 在本机复核

解压离线包并安装 PyArrow。将四个原始 ZIP 放入 archives 目录，在离线包根目录执行以下命令。也可以用 --data 指向各数据集解压目录的上一级。

[离线工具包](https://github.com/PRCrecluse/fatepal/releases/download/case-rows-v1.0.0/FatePal-Case-Rows-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/case-rows-v1.0.0/huggingface/case-rows)

```sh
python case_rows.py --archives archives --endpoint FPX-025-B
python case_rows.py --archives archives --endpoint FPX-025-B --table ziwei_borrowing --row 0
python audit_rows.py --archives archives index.json
```

- [FatePal Chart Pairs](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · v1.5.0 · SHA-256 79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669
- [FatePal Rule Evidence](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · v1.5.0 · SHA-256 9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640
- [FatePal Timing](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · timing-data-v1.0.0 · SHA-256 f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684
- [FatePal Chart Studies](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · reports-v1.0.0 · SHA-256 fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b

运行脚本前，请先用 SHA256SUMS 校验压缩包，并查看第三方材料的使用说明。

## 来源与使用方法

168 组案例会共用规则定义和命盘。十张表共有 121,959 行原始记录，计入重复使用后共引用 174,384 次。模拟数据用于核对算法，无法据此判断预测准确率。

FatePal 贡献者根据所列来源整理对照资料。程序采用 MIT 许可，衍生数据表采用 CC BY 4.0 许可。

FatePal · OpenFate Engineering · OpenFate · SylarLong & iztro contributors · 6tail · Donald Cross

[NOTICE](https://github.com/PRCrecluse/fatepal/blob/case-rows-v1.0.0/huggingface/case-rows/NOTICE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [GitHub](https://github.com/PRCrecluse/fatepal)

- [English · Source rows](https://prcrecluse.github.io/fatepal/case-rows/index.md)
- [简体中文 · 原始行号](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/index.md)
- [繁體中文 · 原始列號](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/index.md)
- [日本語 · 元データの行](https://prcrecluse.github.io/fatepal/ja/case-rows/index.md)
- [한국어 · 원본 행 찾기](https://prcrecluse.github.io/fatepal/ko/case-rows/index.md)
- [Tiếng Việt · Dòng dữ liệu gốc](https://prcrecluse.github.io/fatepal/vi/case-rows/index.md)
- [Bahasa Indonesia · Baris sumber](https://prcrecluse.github.io/fatepal/id/case-rows/index.md)
- [Deutsch · Quellzeilen](https://prcrecluse.github.io/fatepal/de/case-rows/index.md)
- [Português (Brasil) · Linhas de origem](https://prcrecluse.github.io/fatepal/pt-br/case-rows/index.md)
- [Español · Filas de origen](https://prcrecluse.github.io/fatepal/es/case-rows/index.md)
- [Français · Lignes sources](https://prcrecluse.github.io/fatepal/fr/case-rows/index.md)
- [Italiano · Righe di origine](https://prcrecluse.github.io/fatepal/it/case-rows/index.md)
