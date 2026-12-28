# How to read the tables · 字段说明 · 欄位說明

[Build guide](README.md) · [Pinned source hashes](inputs.json) · [Credit](attribution.txt) · [Card template](card.md.in)

The three Parquet files have typed nested columns. JSONL uses UTF-8, one object per line. Null marks unavailable or inapplicable data. An empty list is a known list with no entries. Each file pair contains a single copy of the same test table.

三组 Parquet 保留嵌套字段，JSONL 每行一个对象。`null` 表示未知或不适用，`[]` 表示已知该列表为空。两种格式内容相同。

三組 Parquet 保留巢狀欄位，JSONL 每行一個物件。`null` 表示未知或不適用，`[]` 表示確定清單為空。兩種格式的內容相同。

## `pillar_reverse`

The primary key is `query_json`, compact JSON with sorted keys. This string preserves invalid types, unknown keys and requests such as `null`. Pipe it unchanged to `experiments/pillar-reverse/run.mjs`. Use `id` as a short lookup key. `source` is a path plus an example pointer or source lines at the pinned commit.

| Source | Requests | Selection |
| --- | ---: | --- |
| `experiments/pillar-reverse/observations.json` | 10 | Every named fixture rerun and compared with its saved report. |
| `experiments/window/summary.json` and `observations.csv` | 38 | 36 distinct targets within their own windows, plus a control for each of 2 fully skipped windows. |
| `test/pillar-reverse.test.mjs` | 4 | One-minute match, ordinary miss, solar date rollover and a fractional fixed offset. |
| Same test file | 21 | Invalid requests with a JSON representation, including a deliberately mismatched time-zone database. JavaScript `NaN` is excluded. |

- For `window_id` rows, `FPW-003.1` means the first distinct four-pair line in FPW-003 in UTC order. Take the CSV columns `year`, `month`, `day`, `hour` in that order. The two skipped windows use the example target as a control. Group by `window_id` before summing wall-clock counts. Across 17 windows there are 3,320 local minute labels, 1,551 skipped and 72 repeated, giving 1,841 occurrences. Sum `matching_instants` across targets to recover that last count. A single repeated label can match different targets, so do not sum `matching_minutes` as distinct labels.
- `target` is the four pairs. `solar` selects apparent solar time when true, civil time otherwise. `midnight` selects a 00:00 day boundary when true and 23:00 otherwise. Search both endpoints at second zero of each local minute. Each occurrence uses its own offset. Valid bounds are 1901–2098, at most 527,040 labels. `offset` in the request is hours east of UTC. `timeZone` uses the runtime database recorded in `provenance.json`. Historical resolution samples offsets at 30-minute steps and could miss a short-lived offset.
- `wall_minutes`, `gap_minutes` and `fold_minutes` count local labels. `instants` counts UTC occurrences. `checked` + `unsupported` = `instants`. `matching_minutes` counts labels with at least one hit. `matching_instants` counts all hits.
- Each `segments` entry gives matching `minutes`, `offset_seconds` east of UTC, 1-based `occurrence` in UTC order and `candidates` for that label. Inclusive `first_` and `last_` fields preserve `local`, `utc` and the derived BaZi `clock`. Local labels omit seconds. UTC uses Z. Clock values are Gregorian timestamps on the chosen chart clock.
- `anomalies` lists inclusive runs with `status`, `offsets_seconds` and `unsupported_seconds`. `probe_status` is `unique`, `fold` or `gap` when a probe was requested. `probe_candidates` includes each UTC occurrence, offset, derived clock, `pillars` and `match`, including a miss. Unsupported historical second offsets retain `utc`, `reason` and a null match.
- `status` is `matched`, `none` for a completed search with no hits, `no-instants` for an entirely skipped span, or `incomplete` if any occurrence is unsupported. All four return a report, with `cli_exit` 0 except 3 for incomplete. `rejected` is the dataset label for an invalid request. Its CLI exits 2 and emits `error_code` as `error` on stderr. No search counts are assigned.

**简中**　按完整输入去重，`query_json` 可直接送给反查命令。`matching_minutes` 按本地钟面分钟计数，`matching_instants` 按 UTC 实际时刻计数。17 个时段共有 3,320 个本地分钟，其中跳过 1,551 个、重复 72 个，共 1,841 个时刻。同一时段的多个目标共用搜索范围，合计时只取一次。`none` 表示查完未命中，`no-instants` 表示整个时段被跳过。`incomplete` 可能仍有已核实的命中，`rejected` 表示输入无效。

**繁中**　依完整輸入去除重複資料，`query_json` 可直接交給反查指令。`matching_minutes` 計算本地鐘面上的分鐘數，`matching_instants` 計算實際的 UTC 時刻。17 個時段共有 3,320 個本地分鐘，其中跳過 1,551 個、重複 72 個，共 1,841 個時刻。同一時段若有多組目標，共用的搜尋範圍只計一次。`none` 表示查完沒有符合結果，`no-instants` 表示整個時段被跳過。`incomplete` 仍可能有已核實的結果，`rejected` 表示輸入無效。

## Joining the FPX tables · 关联端点 · 對照端點

`chart_id` is the first public endpoint in `aliases`. Each list is in source order and includes the representative. A label such as `FPX-018-B` selects pair `FPX-018`, side `b` in `data/pairs.jsonl`. Find an endpoint by membership in `aliases`. The two tables collapse different equivalence classes. For example, `FPX-018-A` and `FPX-018-B` share one Western input and have different Zi Wei evidence. For an endpoint join, expand each table separately to one copy per alias and select the desired palace or body before joining.

`chart_id` 是 `aliases` 中首个公开端点。两表的合并条件不同，跨表查询请先按端点编号在 `aliases` 中查找，再分别选宫位和星体。`FPW` 与 `FPX` 无逐行对应关系。

`chart_id` 是 `aliases` 內第一個公開端點。兩表採用不同的合併條件，跨表查詢時請先在 `aliases` 找到端點編號，再分別選取宮位及星體。`FPW` 與 `FPX` 沒有逐筆對應關係。

## `ziwei_borrowing`

Every distinct set of 12 palace rows is retained. For `chart_sha256`, order the rows by `palace_index` and remove `chart_id`, `chart_sha256` and `aliases` from each. Hash the resulting JSON array with SHA-256, sorting all object keys and using UTF-8 with no ASCII escaping, spaces or final newline. This key identifies the exported evidence. The underlying dates, clock settings or decade ages may differ.

- `palace_index` runs from 0 to 11 in the native `openfate-ziwei-natal/1` root. `palace` and `native_name` are its English label and original name. `stem` and `branch` preserve the palace signs. `is_life` and `is_body` mark Life and Body. `opposite` is the index plus 6 modulo 12. `trines` adds 4 and 8 in that order, modulo 12.
- `major_stars`, `minor_stars` and `auxiliary_stars` preserve local `name`, `brightness` and `transformation`. `empty` is true when `major_stars` is empty. `local_change_refs` points only to local stars in native field order for transformations. Read these pointers against the same endpoint's `reader.root()`. The native groups use `majorStars`, `minorStars` and `auxiliaryStars`.
- `chapter` is 1-based in `ziwei-readings/1`. `chapter_id` and `rule` retain the Chinese chapter identifiers. `mode` is `seat` for local principal stars and `borrow` for the opposite palace. Join on `chart_sha256` with `palace_index = source_index`. Its principal names must equal `source_names` in order. `source_pointer` names the corresponding array in the native root. A `.change` suffix depends on a local transformation.
- The pinned Zhongzhou placement profile uses iztro 2.5.8, its default transformation table and split leap months. Other conventions can yield different evidence.

| Count · 计数 · 計數 | Palaces · 宫 · 宮 | Empty · 空宫 · 空宮 | Empty with other stars · 空宫有星 · 空宮有星 | Empty with a local transformation · 空宫有本宫四化 · 空宮有本宮四化 |
| --- | ---: | ---: | ---: | ---: |
| 125 distinct projections · 去重后 · 去重後 | 1,500 | 256 | 255 | 6 |
| 336 endpoints · 按原端点 · 依原端點 | 4,032 | 670 | 669 | 15 |

**简中**　按整套十二宫证据去重。空宫只表示主星列表为空。`source_index` 指向章节所用主星的原宫。借星只借名称，亮度和四化仍在原宫。`local_change_refs` 只指向本宫。

**繁中**　依整組十二宮證據去除重複資料。空宮只表示主星清單為空。`source_index` 指向章節採用的主星所在宮位。借星只借名稱，亮度與四化仍在原宮。`local_change_refs` 僅指向本宮。

## `house_placements`

Each distinct `utc` instant, `latitude` north and `longitude` east in degrees has ten rows. The same instant at another location is a distinct input. `body_index` follows the original order from Sun through Pluto, starting at zero. In the report returned by `compareHouses`, `asc_deg` comes from `/chart/angles/ascendant` and `body_deg` from `/chart/positions/{body_index}/longitude`. Both are ecliptic degrees. The body's longitude is geocentric.

`whole_house` and `equal_house` are the original `wholeSignHouse` and `equalHouse` values under `/comparison/positions/{body_index}`. `changed` marks unequal assignments. The first cusp is `30 * floor(asc_deg / 30)` for whole sign or the Ascendant for equal houses. Count 30° arcs in increasing longitude. Each cusp starts its own house and the next cusp is excluded. The following Python works for these recorded positions.

```python
from math import floor

def locate(body_deg, first_cusp):
    arc = (body_deg - first_cusp) % 360
    return 1 + floor(arc / 30), min(arc % 30, 30 - arc % 30)
```

`whole_margin_deg` and `equal_margin_deg` measure the shorter distance to a bounding cusp. At a constructed exact cusp, subtraction and rounding can put the floor formula in the wrong house. Use the original interval test for such probes. Every position here is more than 0.0001° from either model's nearest cusp. `reference_asc_deg` and `reference_body_deg` come from `verification/rows.jsonl`. The body reference is available for Sun and Moon only. The reference values were computed with Skyfield and DE421 and are stored at the precision of the source. No ephemeris download is required.

| Count · 计数 · 計數 | Placements · 落宫 · 落宮 | Changed · 不同 | Same · 相同 | Sun and Moon checks, both systems · 日月双宫制核对 · 日月雙宮制核對 |
| --- | ---: | ---: | ---: | ---: |
| 288 distinct inputs · 去重后 · 去重後 | 2,880 | 1,375 | 1,505 | 1,152 |
| 336 endpoints · 按原端点 · 依原端點 | 3,360 | 1,659 | 1,701 | 1,344 |

**简中**　按 UTC 时刻、经纬度和星体去重。整宫从上升点所在星座的起点算起，等宫从上升点算起。每宫 30°，含起点、不含终点。正落在宫头时须核对原始区间，不能只看四舍五入后的度数。参考黄经只覆盖太阳、月亮与上升点。

**繁中**　依 UTC 時刻、經緯度與星體去除重複資料。整宮從上升點所在星座的起點算起，等宮從上升點算起。每宮 30°，包含起點，排除終點。恰好落在宮頭時應核對原始區間，不能只看四捨五入後的度數。參考黃經僅涵蓋太陽、月亮與上升點。
