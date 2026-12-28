# What does this rule cite? · 如何核对一条规则？

[Download the three tables and source files](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) or [rebuild them from source](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface/rule-evidence). Paths below refer to the extracted dataset.

Use `(id, side)` to join an evaluation to one input and `(system, rule)` to join it to a definition. The four keys together select one evaluation. Each of the three Parquet files has an equivalent JSONL stream. Only the evaluations and root documents use gzip. The files contain UTF-8 text with LF line endings.

用 `(id, side)` 找到输入，用 `(system, rule)` 找到规则，两组键合并后唯一定位一条判定。Parquet 和 JSONL 一一对应。大表及根文档的 JSONL 使用 gzip 压缩。

## Which document does a pointer address? · 指针从哪里开始？

For `FPX-001 a`, the pair resource is `fatepal://pairs/FPX-001`. Its `/fixture/a` pointer selects the eight input settings from the MCP resource. In the archived pairs JSONL `raw/pairs.jsonl`, the same object is the matching line's `a` property. The rule pointers instead start at the full document selected by `root_sha256`.

以 `FPX-001 a` 为例，`/fixture/a` 用于 MCP 案例资源，在原始 JSONL 中直接取 `a`。排盘字段的指针则相对于 `root_sha256` 指定的原始文档。两种指针的起点不同。

| System | `root_document` | What the values show · 值的含义 |
| --- | --- | --- |
| `bazi` | `systems.bazi.chart` | `/fourPillars` is the atlas input in year, month, day, hour order. Individual checks carry labels and booleans. 八字用年、月、日、时四柱字符串查格局，各条件没有独立的字段引文。 |
| `ziwei` | `openfate-ziwei-natal/1` | References address the natal palaces, stars and periods. Use the check's own `refs` and any period `ref`. 紫微用完整本命盘，保留宫位、星曜和大限的原始路径。 |
| `western` | `openfate-western-natal/1` | References can appear on checks, matching instances and a closest failure. Use full-precision positions. 西占按计算精度记录经度，避免以摘要中的四位小数倒算偏差。 |

Run `python3 -IB verify.py --row FPX-001 a ziwei lights-together` inside the dataset. The status is `miss`. The Life palace is `命宮` at `/palaces/0/name`. The cited names 太陽 and 太陰 occur at `/palaces/4/majorStars/0/name` and `/palaces/6/majorStars/1/name`. The rule requires both stars in the Life palace. A reference to a star elsewhere can accompany a negative check.

同样查 `lights-together`（日月同臨）时，命宫位于 `palaces[0]`，两颗星分别出现在 `palaces[4]` 和 `palaces[6]`。两颗星都有可核对的引用，仍不符合“同在命宫”这一条件。

## Evaluations · 判定表

`evaluations.parquet` · `evaluations.jsonl.gz`

| Fields | Type | Use |
| --- | --- | --- |
| `id`, `side`, `system`, `rule`, `name` | string | Pair ID, lowercase `a` or `b`, engine, original rule ID and display name. 案例、侧别、体系、规则和名称。 |
| `status`, `outcome` | string | Native status and one of `positive`, `negative`, `unresolved`. See the [exact mapping](README.md). 原状态与三类归并值。 |
| `other_status`, `status_changed` | string, bool | Native status for the opposite side, and whether the two native strings differ. Filter one side to count once. 只取一侧可避免重复计算同一变化。 |
| `basis`, `field_count` | string, int32 | `input` for the BaZi input, `references` for explicit chart pointers, `none` for no cited field. Count is per evaluation after pointer deduplication. 引用数量不代表条件是否满足。 |
| `fields` | list of structs | Each item contains three strings. `pointer` is a JSON Pointer, `value_type` is `number`, `string` or `array`. Parse `value_json` once with `json.loads` to restore the original type. 数组可能含星曜对象或年龄范围。空数组也有明确含义。 |
| `is_witness` | bool | First observed row for `(system, rule, status)` in pair ID and side order. 仅表示首例。 |
| `topic`, `date`, `time`, `instant` | string | Convenience copies from the input for filtering. `date` and `time` are local. `instant` is the complete UTC timestamp. 本地日期、时间与完整的 UTC 时刻。 |
| `offset`, `solar`, `midnight` | float64, bool, bool | Numeric UTC offset in hours including any summer time, solar correction, day change at midnight. 三个常用设置，完整坐标等见输入表。 |
| `timing_warning` | bool | Four sides with month-boundary and cycle-onset caveats, repeated on all their rules. It flags 588 rows spanning three systems. 该标记属于输入，不说明每条规则都受到影响。 |
| `instance_count`, `has_closest` | nullable int32, bool | Western matching group count and presence of a closest failure. Both are null for the other systems. 其他体系留空。 |
| `scope` | string | Plain-language limit on what the listed values establish. 说明证据适用范围。 |
| `root_document`, `root_sha256` | string | Document profile and exact UTF-8 digest. 原始文档类型与哈希。 |
| `replay` | string | CLI lookup in a checkout with `case-rule` support. The optional `--root` suffix prints the document. Consult `provenance.json` for the replay source. 仅适用于含此子命令的代码版本。 |
| `result_json` | string | Parse once to get the complete engine result with the original condition tree, order, statuses and any instances, periods or closest checks. 内含原始条件树、顺序、逐项判定和任何候选组合。 |

## Inputs · 输入表

`inputs.parquet` · `inputs.jsonl`

Each `id` has two sides. The column `changed_input` records one changed setting. Each `topic` has 24 pairs. The civil record is stored before clock correction. Never feed a corrected time back into the chart while also enabling `solar`.

每个主题有 24 对。每对只改一个输入设置，由 `changed_input` 记录。`date` 和 `time` 是校正前的民用时间。切勿把已校正时间再次输入并启用真太阳时。

| Fields | Type | Use |
| --- | --- | --- |
| `id`, `side`, `topic`, `changed_input` | string | Identity and experimental setting. 案例与变更项。 |
| `date`, `time`, `gender` | string | Local Gregorian `YYYY-MM-DD`, `HH:MM`, and a synthetic value used by traditional calculation conventions. 公历、钟面时间和合成设置。 |
| `longitude`, `latitude`, `offset` | float64 | Degrees east and north are positive. Local time equals UTC plus offset in hours. 东经和北纬为正，偏移单位为小时。 |
| `zone`, `fold` | nullable string, int32 | Named zone and first (0) or second (1) occurrence for clock rollback pairs. All other inputs use an explicit offset with these fields null. 只对折回案例提供时区名和出现次序。 |
| `solar`, `midnight` | bool | True values enable apparent solar time and the midnight boundary respectively. False values use civil time and a 23:00 boundary respectively. 分别控制真太阳时和换日规则。 |
| `instant`, `bazi_clock`, `ziwei_clock`, `ziwei_date` | string | Full UTC timestamp, the two engine clocks and the Zi Wei placement date. 钟面时间与安星日期分开保留。 |
| `clock_delta_seconds` | int32 | Zi Wei clock minus BaZi clock. The two agree on 325 sides, with Zi Wei one second later on 11. 记录两种排盘时间的秒差。 |
| `four_pillars`, `instant_pillars` | string | Stored chart pillars and the separate UTC-based check. Only `four_pillars` drove the recorded rule results. 规则沿用原盘，另列 UTC 复核四柱。 |
| `term_differences` | list of strings | Empty or `["month"]` in the four affected inputs. 节气复核差异。 |
| `onset_status`, `onset_reason`, `onset_fallback` | string, two nullable strings | Onset status and any reason or fallback used by the original report. See the four affected rows `raw/verification.jsonl`. 起运状态、不可用原因和回退算法。 |
| `source_resource`, `input_pointer`, `case_url` | string | Local MCP resource, pointer within it and public pair link. 来源定位信息。 |

## Rules · 规则表

`rules.parquet` · `rules.jsonl` · Original catalog `raw/rules.json`

| Fields | Type | Use |
| --- | --- | --- |
| `system`, `rule`, `name`, `group`, `aliases` | four strings, list of strings | The catalog's identifiers, name, group and aliases. Use both keys when joining. 原始名称、分组和异名。 |
| `english`, `description`, `engine_source` | nullable string, string, nullable string | Engine-supplied English name if available, original rule description, and any original external citation. Null means the engine supplied no separate value. See [OpenFate credits](attribution.txt) for every system. 仅保留引擎原有的英文名、规则说明及出处。 |
| `positive_sides`, `negative_sides`, `unresolved_sides` | int32 | Add to 336 per rule. 每条规则的三类判定之和为 336。 |
| `changed_pairs` | int32 | Count of A/B status differences out of 168 pairs. 分母为 168 对。 |
| `observed_statuses` | list of strings | Sorted list of native statuses observed on at least one side. 仅列本组出现过的状态。 |

## Can I check the values without the engine? · 怎样离线验值？

`raw/roots.jsonl.gz` stores 888 distinct `{system, sha256, raw}` records shared by 1,008 side–system combinations. Decode each JSONL line, encode the `raw` string as UTF-8 and hash those bytes. The CLI indentation, key order and final LF matter. Parse `raw` as JSON only after checking its digest. Use the pointer on that document. Reformatting the document changes its bytes.

`verify.py` 能复核所有 263,661 个输入值及引用值，并核对原始正例集、对侧状态和 273 个代表例。根文档按原字节去重，888 份对应 1,008 个“侧别与体系”组合。验证根哈希时请保留缩进、键序和末尾换行。重新运行全部判断仍须使用对应版本的计算程序。请勿将数据字段中的命令直接传给 shell。

To check an externally supplied digest, add `--manifest-sha256 HEX` to `verify.py`. The local manifest alone checks internal consistency. The archived data and verifier do not independently validate the underlying traditions or the completeness of an engine's search.
