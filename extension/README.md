# FatePal Chart Lab for MCP

This local server exposes twelve read-only tools, six static JSON resources and three templates for synthetic records. Server 1.5.0 includes three version 1.0.0 datasets. It uses Node.js 20 or later. No API key, login or personal birth input is required.

## Try a question

- **Can one clock minute give two charts?** Call `inspect_birth_minute` with `FPW-003` and `01:30`. Keep the 05:30 and 06:30 UTC instants. Both have hour pillar 乙丑, yet their Midheavens are in different signs. [Check both records](https://prcrecluse.github.io/fatepal/mcp/) and [compare a whole range](https://prcrecluse.github.io/fatepal/birth-time/).
- **解读文字没变，依据也没变吗？** 对读 `FPW-002` 的第 1 和第 31 条记录，选 `bazi`、第 4 章、`en`。英文内容相同，时干十神从比肩变为伤官。请同时报告文字与依据的变化。
- **哪些時間無法排盤？** 查詢 `FPW-005` 在 `02:30` 的結果。紐約當天跳過了這一分鐘，請保留空白。

- **Why is the Life palace empty in FPX-001 A?** Use `english_chapter` with system `ziwei`, side `a` and chapter `1`. The star list is empty in Life. The opposite palace, Travel, contains Tian Ji and Tai Yin. The tool returns both locations plus the two trines. Use `chapter_evidence` for the Chinese text on this topic.

- **Why are there two month pillars in FPX-049?** Use `verify_case`. Both New York instants occur after the November solar term. The original chart-clock month is 戊戌. The instant-based lookup gives 己亥. Keep the reported values and comparison separate. [Reproduce the check](https://prcrecluse.github.io/fatepal/verification/).

- **When does a 15-minute change move the Ascendant into another sign?** Use `summarize_changes` with `topic` set to `minutes` and `field` set to `ascendantSign`. Five of the 24 selected pairs cross a sign boundary. Ask for `compare_case` with `FPX-099` to see the actual degrees.
- **四柱单独看都合法，为什么仍会报错？** 用 `input_check_case` 读取 `FP-031`。甲年寅月应为丙寅，原样例写的是戊寅。核对原始记录后再判断哪一栏需要改。
- **紐約的凌晨一點半怎麼會出現兩次？** 用 `compare_case` 讀取 `FPX-049`。當地時鐘往回撥，同一個鐘點會對應兩個 UTC 時間。請保留兩個可能的時間點。

## Scope and privacy

Calculations and fixture lookup run locally. The server opens only its bundled data. The supplied URIs are fixed identifiers. It does not retrieve external pages, accept user file paths, modify files, or send analytics. The client you choose may send your prompt and tool responses to a model provider. Use only the published test IDs. The results describe software conventions and cultural readings. They cannot determine a real birth time or substantiate predictions.

## Credit

Birth Time Windows adds 17 synthetic examples, 1,841 observations and exact JSON pointers. The [case index](https://prcrecluse.github.io/fatepal/birth-time/cases/index.json) contains SHA-256 digests. See the [study credits](https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/NOTICE.md) for the CC BY 4.0 data and adapted readings.

[Source and manual setup](https://github.com/PRCrecluse/fatepal/blob/main/docs/agents.md) · [Chart Pairs](https://prcrecluse.github.io/fatepal/data/) · [Four Pillars Checks](https://prcrecluse.github.io/fatepal/data/four-pillars/)

FatePal software and the input checks use MIT. Chart Pairs, the adapted OpenFate readings and the rule list carry CC BY 4.0 attribution. Keep the included credit, source and license documents. The calculation engines are OpenFate BaZi 2.2.0, Zi Wei 0.3.0 and Western 0.3.0. See [notices](../NOTICE.md), [data credits](../data/attribution.txt) and [the third-party license list](../scripts/extension.mjs).
