# Are two identical Earthly Branch characters interchangeable?

[简体中文](#简体中文) · [繁體中文](#繁體中文) · [Recompute](audit.mjs) · [Results](observations.json) · [Local MCP inputs](../../examples/local-timing.jsonl)

**No.** In the [two-clock example](../../docs/date-study.md), chart B has natal branches 亥, 午, 丑, 未. The decade also supplies 未. The annual branch is 午. The day branch 丑 clashes with both the hour and the decade. Only one of those matches disappears when the decade is removed.

| Calculation | All matches | Lost relative to the full input |
| --- | ---: | ---: |
| Four natal roles, decade and annual | 9 | 0 |
| Without the decade | 6 | 3 |
| Without the annual branch | 5 | 4 |
| Natal roles only | 3 | 6 |

The decade–annual 午未 combination disappears in both single removals. Adding 3 and 4 would count it twice. The [role trace](../../src/branch-interactions.mjs) retains the original ID and role order, then replays the lookup after dropping each supplied context role. It records which rows require both roles. These counts are membership checks. They carry no weighting, strength or prediction.

## How many inputs were checked?

Each of year, month and day has 12 choices. Hour, decade and annual each have 13 choices because they may also be absent. The [full audit](audit.mjs) checks `12³ × 13³ = 3,796,416` assignments and 7,008,768 single-role removals against the pinned OpenFate BaZi 2.2.0 role lookup. No dates, identities or probability distribution are assumed. This enumeration includes assignments that cannot occur together on a real calendar.

- 16,712 assignments returned no relation under the implemented rules.
- 24 was the largest match count in the enumeration. The recorded example uses 寅, 寅, 巳, 巳, 申, 申 in role order.
- A self-consistency check cannot verify completeness of a traditional rule set. The [separate stdio comparison](../timing-comparison/README.md) also checks chart B with two running clients.

From the repository root with locked dependencies, compare the saved aggregate or repeat the public example.

```sh
node experiments/branch-roles/audit.mjs --check
node src/local-mcp.mjs --allow-local-inputs --allow-timing < examples/local-timing.jsonl
```

## 简体中文

在[同日对照](../../docs/date-study.zh-CN.md)的 B 盘，日支丑分别与时支未、大运支未相冲。去掉大运，日时之间的冲还在。六个位置共有九条关系，只去大运少三条，只去流年少四条。两次各少了一条大运与流年的午未合，合计时要扣除重叠的一条。时支未知时可留空，不补造时辰。

穷举包含可选位置缺席的情形，共 3,796,416 组。这里只检查每条关系能否追溯到正确位置，未要求每组都能在真实历法中出现。查到关系不代表发生合化，条数也不是吉凶分数。

## 繁體中文

在[同日比對](../../docs/date-study.zh-TW.md)的 B 盤，日支丑分別與時支未、大運支未相沖。移除大運後，日支和時支仍相沖。六個位置共有九筆關係，單獨移除大運少三筆，單獨移除流年少四筆。兩次都會少掉大運與流年的午未合，加總時要扣除重複的一筆。時支不明可以省略。

窮舉涵蓋選填位置留空的情形，共 3,796,416 組。這裡只檢查關係能否回溯到正確位置，沒有要求每組都能在實際曆法中出現。查到關係無法證明合化成立，筆數也無法換算成吉凶分數。

FatePal contributors · [OpenFate BaZi](https://github.com/openfate-ai/bazi-engine) · [Software and data credits](../../NOTICE.md)
