# Find a chart that tests a rule

Search by English or Chinese name, alias, rule ID, chart system or outcome. Every row identifies the calculation to inspect. The [JSON index](../data/rule-index.json) includes the exact command and source document for each observed status, plus a starting field when the engine cites one. The [name catalog](rules.md) retains the original groupings.

The original 168 [pairs](../data/pairs.jsonl) supply matches for 106 rules. The 81 [additional times](../experiments/pattern-coverage/minutes.csv) add matches for 33 more. All 139 have a definite negative. Six Zi Wei rules have only negative examples. Two require personal observations that the examples omit. These counts describe the selected inputs and cannot estimate frequency or predictive accuracy.

**简体中文**　按名称、别名、规则 ID 或状态查找可复算的样本。FPX 编号与 a、b 侧可用于 MCP。带日期的补充时刻仅供本地复算。待核或缺少经历时，不计入明确不符。

**繁體中文**　按名稱、別名、規則 ID 或狀態查找可複算的樣本。FPX 編號與 a、b 側可用於 MCP。帶日期的補充時刻僅供本機複算。待核或缺少經歷時，不計入明確不符。

## Search and replay

Use Node 20 or later in a source checkout with the locked dependencies installed. Search and replay run offline. These commands need files from this checkout, including the experiment. A standalone MCP bundle does not supply the source commands.

```sh
node scripts/rule-index.mjs find 三奇嘉会
node scripts/rule-index.mjs find system=ziwei coverage=miss-only
node scripts/rule-index.mjs find source=minute status=review
node scripts/rule-index.mjs --csv system=western status=matched
node src/cli.mjs case-rule FPX-001 a ziwei lights-together
node src/cli.mjs case-rule FPX-001 a ziwei lights-together --root
node src/cli.mjs case-rule FPX-021 a ziwei sun-beam-at-mao --root
node src/cli.mjs case-rule FPX-018 a ziwei seven-kill-north --root
node src/cli.mjs case-rule FPX-009 b ziwei ke-power --root
node scripts/rule-index.mjs minute dominant-metal third lu
node experiments/pattern-coverage/run.mjs transform-fire
node scripts/rule-index.mjs --check
```

Each search or CSV row represents one observed status. Filters apply together to that same row. Use `coverage=minute` for rules first matched in the supplement and `source=minute` for specific examples drawn from it. Combine free text with `system`, `id`, `capability`, `coverage`, `status`, `source`, `case`, `side` or `basis` using key=value. Omit filters to export all 314 rule and status combinations. The CSV represents field values as JSON so an empty array stays visible.

- **FPX.** Use the pair ID, lowercase side, system and rule with `case-rule` or MCP `explain_pattern`. Append `--root` only to the FPX command to inspect the complete document. See [evidence and checks](pattern-evidence.md).
- **Supplement.** A date identifies a synthetic civil time at UTC+08:00. Use the printed row ID and side with the local minute command. If the row ID differs from the rule you want, also supply the target BaZi review ID. For instance, the third time on `dominant-metal` yields a review for `lu`. These times have no FPX ID. They cannot be passed to MCP or `case-rule`.
- **Comparison.** Examples for two different statuses may come from different charts. For a same-day comparison use the JSON `contrast` command on any of the 33 added matches. In `transform-fire`, 12:59 passes all checks, 13:00 fails one and 16:30 fails two. The middle result is a review.

## Reading the tables

Each source field is only a starting point. Resolve `pointer` against the document named by `roots[system]`. Resolve `failedCheck` against the command output itself to find a failed condition. A Western closest group covers that candidate only. BaZi cites one input string for all checks. The English text identifies what to inspect. The full rule in the replay supplies the conditions. Identical Simplified and Traditional names appear once. The final column holds BaZi reviews or the reason a Zi Wei match is absent. A dash means the index has no sample for that status. Cases needing input have neither a positive nor a negative.

## BaZi · 28

The atlas evaluates the four pillars as one input. Its individual checks have labels and pass flags. Visible stems here are those of the year, month and hour. The seven positions add the primary stem of each branch. In 從殺格, Direct Officer alone can fill the Authority group. A separate [test](../test/rule-index.test.mjs) checks that distinction without adding an indexed case.

| Rule and names | What to check | Match | Definite negative | Review or missing match |
| --- | --- | --- | --- | --- |
| `officer` Direct Officer · 正官格 | For this month pattern to match, at least one of the year, month and hour stems must give Wealth or Resource. None of those stems may give Hurting Officer or Seven Killings. A failed stem check leaves the result under review. | `FPX-003 b` | `FPX-001 a` | `FPX-059 a` |
| `killings` Seven Killings · 七杀格 · 七殺格 | For this month pattern to match, at least one of the year, month and hour stems must give Eating God or Resource. None of those stems may give Direct Officer. A failed stem check leaves the result under review. | `FPX-003 a` | `FPX-001 a` | `FPX-005 b` |
| `wealth` Direct Wealth · 正财格 · 正財格 | For this month pattern to match, at least one of the year, month and hour stems must give Output or Authority. None of those stems may give a peer role. A failed stem check leaves the result under review. | `FPX-010 b` | `FPX-001 a` | `FPX-012 b` |
| `indirect-wealth` Indirect Wealth · 偏财格 · 偏財格 | For this month pattern to match, at least one of the year, month and hour stems must give Output or Authority. None of those stems may give a peer role. A failed stem check leaves the result under review. | `FPX-010 a` | `FPX-001 a` | `FPX-009 a` |
| `seal` Direct Resource · 正印格 | For this month pattern to match, at least one of the year, month and hour stems must give Authority. None of those stems may give Wealth. A failed stem check leaves the result under review. | `FPX-008 b` | `FPX-001 a` | `FPX-005 a` |
| `indirect-seal` Indirect Resource · 偏印格 | For this month pattern to match, at least one of the year, month and hour stems must give Authority. None of those stems may give Wealth or Eating God. A failed stem check leaves the result under review. | `FPX-019 b` | `FPX-001 a` | `FPX-014 a` |
| `food` Eating God · 食神格 | For this month pattern to match, at least one of the year, month and hour stems must give Wealth or Seven Killings. None of those stems may give Indirect Resource. A failed stem check leaves the result under review. | `FPX-020 b` | `FPX-001 a` | `FPX-007 a` |
| `hurting` Hurting Officer · 伤官格 · 傷官格 | For this month pattern to match, at least one of the year, month and hour stems must give Resource or Wealth. None of those stems may give Direct Officer. A failed stem check leaves the result under review. | `FPX-001 a` | `FPX-001 b` | `FPX-002 a` |
| `peer` Peer in the month branch · 比肩月令 | For this month pattern to match, at least one of the year, month and hour stems must give Authority, Output or Wealth. A failed stem check leaves the result under review. | `FPX-002 b` | `FPX-001 a` | `follow-dominant earlier` 1990-01-24 10:59 |
| `rob` Rob Wealth in the month branch · 月劫格 | For this month pattern to match, at least one of the year, month and hour stems must give Authority, Output or Wealth. A failed stem check leaves the result under review. | `FPX-016 b` | `FPX-001 a` | `FPX-007 b` |
| `lu` Established Lu · 建禄格 · 建祿格 | For this month pattern to match, at least one of the year, month and hour stems must give Authority, Output or Wealth. A failed stem check leaves the result under review. | `FPX-001 b` | `FPX-001 a` | `dominant-metal third` 1988-08-23 04:30 |
| `blade` Month Blade · 月刃格 | For this month pattern to match, at least one of the year, month and hour stems must give Authority. A failed stem check leaves the result under review. | `FPX-006 b` | `FPX-001 a` | `FPX-022 a` |
| `transform-wood` Transformation to Wood · 化木格 | The day stem pairs with the month or hour stem to form 丁壬. Each must occur exactly once among the four stems. Wood must lead the month branch. No hidden stem may share the day stem’s element. Apart from the partner, no year, month or hour stem may control Wood. | `transform-wood earlier` 1989-02-11 14:59 | `FPX-001 a` | `transform-wood third` 1989-02-11 04:30 |
| `transform-fire` Transformation to Fire · 化火格 | The day stem pairs with the month or hour stem to form 戊癸. Each must occur exactly once among the four stems. Fire must lead the month branch. No hidden stem may share the day stem’s element. Apart from the partner, no year, month or hour stem may control Fire. | `transform-fire earlier` 1990-05-18 12:59 | `FPX-001 a` | `transform-fire later` 1990-05-18 13:00 |
| `transform-earth` Transformation to Earth · 化土格 | The day stem pairs with the month or hour stem to form 甲己. Each must occur exactly once among the four stems. Earth must lead the month branch. No hidden stem may share the day stem’s element. Apart from the partner, no year, month or hour stem may control Earth. | `FPX-106 a` | `FPX-001 a` | `FPX-010 a` |
| `transform-metal` Transformation to Metal · 化金格 | The day stem pairs with the month or hour stem to form 乙庚. Each must occur exactly once among the four stems. Metal must lead the month branch. No hidden stem may share the day stem’s element. Apart from the partner, no year, month or hour stem may control Metal. | `transform-metal later` 1978-08-11 09:00 | `FPX-001 a` | `transform-metal third` 1978-08-11 00:30 |
| `transform-water` Transformation to Water · 化水格 | The day stem pairs with the month or hour stem to form 丙辛. Each must occur exactly once among the four stems. Water must lead the month branch. No hidden stem may share the day stem’s element. Apart from the partner, no year, month or hour stem may control Water. | `transform-water earlier` 1987-11-23 18:59 | `FPX-001 a` | `transform-water third` 1987-11-23 00:30 |
| `follow-wealth` Following Wealth · 从财格 · 從財格 | Count the year, month and hour stems and the main hidden stem of each branch. Wealth must lead the month branch and occupy at least four of the seven positions. Exclude Resource and peers from the three visible stems and all hidden stems. | `follow-wealth earlier` 1987-06-22 14:59 | `FPX-001 a` | `FPX-042 a` |
| `follow-power` Following Authority · 从杀格 · 從殺格 | Count the year, month and hour stems and the main hidden stem of each branch. Authority must lead the month branch and occupy at least four positions. Direct Officer and Seven Killings both count. No position may give Output. Exclude Resource and peers from the three visible stems and all hidden stems. | `follow-power later` 1967-07-18 11:00 | `FPX-001 a` | `FPX-057 a` |
| `follow-output` Following Output · 从儿格 · 從兒格 | Count the year, month and hour stems and the main hidden stem of each branch. Output must lead the month branch and occupy at least four positions. At least one position must give Wealth. Exclude Resource and peers from the three visible stems and all hidden stems. | `follow-output later` 1990-05-29 09:00 | `FPX-001 a` | `FPX-020 a` |
| `follow-mixed` Following the prevailing flow · 从势格 · 從勢格 | Count the year, month and hour stems and the main hidden stem of each branch. All seven positions must fall into Output, Wealth or Authority. Each group occurs one to three times. No hidden stem may give Resource or a peer role. | `follow-mixed later` 1990-05-20 19:00 | `FPX-001 a` | `follow-mixed third` 1990-05-20 02:30 |
| `follow-strength` Following strength · 从强格 · 從強格 | Count the year, month and hour stems and the main hidden stem of each branch. Resource must lead the month branch and account for at least four positions. All seven must be Resource or peer roles. No hidden stem may give Direct Officer or Seven Killings. | `follow-strength earlier` 1983-11-22 00:59 | `FPX-001 a` | `FPX-068 a` |
| `follow-dominant` Following the dominant phase · 从旺格 · 從旺格 | Count the year, month and hour stems and the main hidden stem of each branch. A peer role must lead the month branch and account for at least four positions. All seven must be Resource or peer roles. No hidden stem may give Direct Officer or Seven Killings. | `follow-dominant earlier` 1990-01-24 10:59 | `FPX-001 a` | `follow-dominant third` 1990-01-24 02:30 |
| `dominant-wood` Dominant Wood · 曲直格 | The day stem and the main element of the month branch must both be Wood. Check for 亥卯未 or 寅卯辰 and no controlling stems. | `dominant-wood earlier` 1988-02-10 06:59 | `FPX-001 a` | `FPX-001 b` |
| `dominant-fire` Dominant Fire · 炎上格 | The day stem and the main element of the month branch must both be Fire. Check for 寅午戌 or 巳午未 and no controlling stems. | `dominant-fire later` 1979-05-19 11:00 | `FPX-001 a` | `FPX-030 a` |
| `dominant-earth` Dominant Earth · 稼穑格 · 稼穡格 | The day stem and the main element of the month branch must both be Earth. Check for 辰戌丑未 and no controlling stems. | `dominant-earth later` 1980-01-26 07:00 | `FPX-001 a` | `FPX-013 a` |
| `dominant-metal` Dominant Metal · 从革格 · 從革格 | The day stem and the main element of the month branch must both be Metal. Check for 巳酉丑 or 申酉戌 and no controlling stems. | `dominant-metal earlier` 1988-08-23 18:59 | `FPX-001 a` | `FPX-022 a` |
| `dominant-water` Dominant Water · 润下格 · 潤下格 | The day stem and the main element of the month branch must both be Water. Check for 申子辰 or 亥子丑 and no controlling stems. | `dominant-water later` 1976-12-17 15:00 | `FPX-001 a` | `FPX-011 b` |

## Zi Wei Dou Shu · 83

Check palace names, branches, stars and decade spans in the full natal chart. The [placement study](../experiments/pattern-coverage/README.md) explains the six missing matches under this profile. No personal history is assumed.

| Rule and names | What to check | Match | Definite negative | Review or missing match |
| --- | --- | --- | --- | --- |
| `wealth-shade-seal` Wealth and Shelter flanking the Seal · 财荫夹印 · 財蔭夾印 | Wu Qu and Tian Liang must flank Tian Xiang in Life or Property. | — | `FPX-001 a` | With Tian Liang on one side of Tian Xiang, Wu Qu never reaches the required other side in the 12 tested placements. |
| `lights-flank-wealth` Sun and Moon flanking Wealth · 日月夹财 · 日月夾財 | Tai Yang and Tai Yin must flank Wu Qu in Life or Wealth. | `FPX-044 a` | `FPX-001 a` | — |
| `wealth-lu-horse` Wealth and Lu flanking the Horse · 财禄夹马 · 財祿夾馬 | With Tian Ma in Life, Wu Qu and Lu Cun must occupy its two neighbors. | `wealth-lu-horse earlier` 1987-05-11 00:59 | `FPX-001 a` | — |
| `shade-seal-body` Shelter and Seal supporting Body · 荫印拱身 · 蔭印拱身 | Body must fall in Property. Tian Liang and Tian Xiang must both be in its two trines or opposite. The Body palace must have none of the five void stars (地空, 地劫, 天空, 截空, 旬空). | — | `FPX-001 a` | Body falls an even number of steps from Life. Property is three steps away. |
| `lights-at-home` Sun and Moon at Home · 日月照璧 | Find both Tai Yang and Tai Yin in Property. | `FPX-016 b` | `FPX-001 a` | — |
| `sun-at-noon` Sun at Wu · 金灿光辉 · 金燦光輝 | At Wu (午), Tai Yang must be the only major star in Life. | `sun-at-noon earlier` 1984-06-15 00:59 | `FPX-001 a` | — |
| `lights-flank-life` Sun and Moon flanking Life · 日月夹命 · 日月夾命 | Tai Yang and Tai Yin flank Life. Life must hold at least one supporting star or Lu Cun, and none of 地空, 地劫, 天空, 截空 or 旬空. | `FPX-013 b` | `FPX-001 a` | — |
| `sun-at-mao` Sun at Mao · 日出扶桑 | Tai Yang must be at Mao (卯) in either Life or Career. | `FPX-033 a` | `FPX-001 a` | — |
| `moon-at-hai` Moon at Hai · 月落亥宫 · 月落亥宮 | Life must be at Hai (亥) and contain Tai Yin. Hai refers to the palace branch. | `FPX-033 a` | `FPX-001 a` | — |
| `moon-at-zi-property` Moon at Zi in Home · 月生沧海 · 月生滄海 | Property must be at Zi (子) and contain Tai Yin. Tai Yin at Zi in Life does not pass this check. | `FPX-021 b` | `FPX-001 a` | — |
| `assistants-emperor` Assistants supporting Zi Wei · 辅弼拱主 · 輔弼拱主 | Zi Wei occupies Life. Zuo Fu and You Bi flank Life or occupy its two trines. | `assistants-emperor earlier` 1984-03-03 04:59 | `FPX-001 a` | — |
| `court-assembly` Gathering of the court · 君臣庆会 · 君臣慶會 | Zi Wei, Zuo Fu and You Bi must all occupy Life. Flanking Life does not satisfy this check. | `court-assembly earlier` 1984-05-06 20:59 | `FPX-001 a` | — |
| `wealth-seal-lu` Wealth and Seal flanking Lu · 财印夹禄 · 財印夾祿 | Lu Cun must be in Life or Wealth, with Tian Liang and Tian Xiang in the two adjacent palaces, one on each side. | — | `FPX-001 a` | Tian Xiang and Tian Liang are neighbors. Two stars flanking Lu Cun would sit two steps apart. |
| `lu-horse-seal` Lu, Horse and Seal · 禄马佩印 · 祿馬佩印 | Tian Ma and Tian Xiang share a palace. Lu Cun occupies the next branch. | `FPX-045 a` | `FPX-001 a` | — |
| `nobles-opposite` Noble stars in opposition · 坐贵向贵 · 坐貴向貴 | Tian Kui and Tian Yue occupy Life and its opposite, in either order. | `FPX-013 a` | `FPX-001 a` | — |
| `horse-and-blade` Horse and Blade · 马头带剑 · 馬頭帶劍 | Tian Ma and Qing Yang must both be in Life. The separate Arrow at Wu rule checks Qing Yang at 午 without requiring Tian Ma. | — | `FPX-001 a` | The placement helper kept Tian Ma and Qing Yang apart for all 60 year stem and branch pairs. |
| `seven-kill-north` Qi Sha in Life at Yin, Shen, Zi or Wu · 七杀朝斗 · 七殺朝斗 | Qi Sha must occupy Life at Yin, Shen, Zi or Wu. In FPX-018 A, Life is at Wu (午). No compass direction enters the test. | `FPX-018 a` | `FPX-001 a` | — |
| `lights-both-bright` Both lights bright · 日月并明 · 日月並明 | Tai Yang must be at 巳 and Tai Yin at 酉, with Life at either branch. The rule tests these positions directly. | `FPX-006 b` | `FPX-001 a` | — |
| `pearl-at-sea` Pearl at sea · 明珠出海 | Life at Wei (未) has no major star. Tai Yang must be at 卯 and Tai Yin at 亥. Minor stars may still occupy Life. | `pearl-at-sea earlier` 1984-06-29 00:59 | `FPX-001 a` | — |
| `lights-together` Sun and Moon together · 日月同临 · 日月同臨 | Both Tai Yang and Tai Yin must be in Life. | `FPX-042 b` | `FPX-001 a` | — |
| `punishment-prison` Punishment and Prison · 刑囚夹印 · 刑囚夾印 | Lian Zhen and Tian Xing must be together in Life or together in Body. The rule does not test two flanking palaces. | `FPX-043 a` | `FPX-001 a` | — |
| `three-transformations` Three transformations · 科权禄拱 · 科權祿拱 | Find all three birth-year markers Ke, Quan and Lu in Life, its trines or its opposite. | `FPX-033 b` | `FPX-001 a` | — |
| `fire-greedy` Fire meeting Tan Lang · 贪火相逢 · 貪火相逢 | Tan Lang and Huo Xing must both be in Life and each must be rated 廟 or 旺. The separate Fire and Tan Lang together rule omits this brightness test. | `fire-greedy earlier` 1984-10-01 08:59 | `FPX-001 a` | — |
| `martial-at-mao` Wu Qu at Mao · 武曲守垣 | Wu Qu occupies Life at Mao (卯). A different branch produces a miss even if Wu Qu remains in Life. | `martial-at-mao earlier` 1984-03-10 00:59 | `FPX-001 a` | — |
| `treasury-minister` Tian Fu and Tian Xiang · 府相朝垣 | Tian Fu and Tian Xiang occupy Wealth and Career, in either order. | `FPX-005 a` | `FPX-001 a` | — |
| `emperor-treasury-court` Zi Wei and Tian Fu in attendance · 紫府朝垣 | Zi Wei and Tian Fu must each be in Wealth, Career or Travel. Life itself is outside this test. | `FPX-002 a` | `FPX-001 a` | — |
| `hidden-literary` Hidden literary stars · 文星暗拱 | Wen Chang and Wen Qu occupy the two palaces next to Life. | `FPX-045 b` | `FPX-001 a` | — |
| `power-lu-in-life` Quan and Lu in Life · 权禄生逢 · 權祿生逢 | The birth-year Quan and Lu stars share Life and both are rated 廟 or 旺. | `power-lu-in-life earlier` 1987-12-24 00:59 | `FPX-001 a` | — |
| `blade-temple` Blade in a strong position · 羊刃入庙 · 羊刃入廟 | Life must contain Qing Yang at 辰, 戌, 丑 or 未. Life, its trines and its opposite must include a supporting star or Lu Cun. | `FPX-019 a` | `FPX-001 a` | — |
| `gate-machine-mao` Ju Men and Tian Ji at Mao · 巨机居卯 · 巨機居卯 | Ju Men and Tian Ji must both be in Life at Mao (卯). | `FPX-015 b` | `FPX-001 a` | — |
| `visible-hidden-lu` Visible and hidden Lu · 明禄暗禄 · 明祿暗祿 | Lu Cun and the birth-year Lu star divide between Life and its paired branch (六合). | `FPX-014 a` | `FPX-001 a` | — |
| `visible-ke-hidden-lu` Visible Ke and hidden Lu · 科明暗禄 · 科明暗祿 | The birth-year Ke star occupies Life. The palace paired with Life by branch (六合) must hold Lu Cun or the birth-year Lu star. | `visible-ke-hidden-lu earlier` 1984-11-04 00:59 | `FPX-001 a` | — |
| `lights-emperor` The lights and Zi Wei · 金舆扶驾 · 金輿扶駕 | Zi Wei must occupy Life. Tai Yang and Tai Yin must be in the two neighboring palaces, one on each side. | — | `FPX-001 a` | Tai Yang sits three palaces from Zi Wei. This test requires a neighbor. |
| `lianzhen-void` Lian Zhen and Void · 生不逢时 · 生不逢時 | Lian Zhen shares Life with a listed void star. | `FPX-021 b` | `FPX-001 a` | — |
| `lu-two-malefics` Lu with two challenging stars · 禄逢两杀 · 祿逢兩殺 | Life must hold Lu Cun and a listed void star. At least two of the six challenging stars must appear across Life, its trines and its opposite. Di Kong or Di Jie in Life can count toward both conditions. | `FPX-001 a` | `FPX-002 a` | — |
| `horse-void` Horse and Void · 马落空亡 · 馬落空亡 | Locate a listed void star in the same palace as Tian Ma. | `FPX-001 a` | `FPX-002 a` | — |
| `lights-obscured` Obscured Sun and Moon · 日月藏辉 · 日月藏輝 | The natal chart must rate both Tai Yang and Tai Yin as 陷. Ju Men must be in Life, its trines or its opposite. | `FPX-004 a` | `FPX-001 a` | — |
| `wealth-prison` Wealth and Prison · 财与囚仇 · 財與囚仇 | Wu Qu and Lian Zhen must share Life or share Body. | — | `FPX-001 a` | Wu Qu and Lian Zhen sit four steps apart. The rule requires one palace. |
| `broken-army-fallen` Po Jun in a weak position · 一生孤贫 · 一生孤貧 | Po Jun must occupy Life with brightness 陷. The result cannot establish a person’s financial or social circumstances. | `FPX-021 b` | `FPX-001 a` | — |
| `four-malefics` Four challenging stars · 君子在野 | Use Life or Body as the starting palace. It must have a major star rated 陷. That palace, its two trines and its opposite together must contain Qing Yang, Tuo Luo, Huo Xing and Ling Xing. | `four-malefics earlier` 1984-06-12 02:59 | `FPX-001 a` | — |
| `two-lu-void` Two Lu and Void · 两重华盖 · 兩重華蓋 | Life must hold Lu Cun, the birth-year Lu star and at least one of Di Kong or Di Jie. The historical name does not add a Hua Gai test. | `two-lu-void earlier` 1984-05-07 06:59 | `FPX-001 a` | — |
| `wind-cloud` Wind and cloud · 风云际会 · 風雲際會 | Life and Body must both be weak. A decade and a year within it must each include Tian Ma and either Lu Cun or the birth-year Lu star across the relevant palace, its trines and opposite. A weak palace has no major star, or it has a major star rated 陷 and none rated 廟 or 旺. | `FPX-001 a` | `FPX-001 b` | — |
| `brocade` Brocade · 锦上添花 · 錦上添花 | A strong decade palace must itself hold at least one of Qing Yang, Tuo Luo, Huo Xing, Ling Xing, Di Kong or Di Jie. A strong palace has a major star rated 廟 or 旺 and a supporting star in the palace, its trines or opposite. | `FPX-001 a` | `FPX-011 a` | — |
| `horse-weary` The weary horse · 禄衰马困 · 祿衰馬困 | Check Qi Sha in the decade, trines or opposite, plus void stars at both Lu Cun and Tian Ma. | `FPX-001 a` | `FPX-002 a` | — |
| `return-in-glory` Homecoming · 衣锦还乡 · 衣錦還鄉 | A decade in 辰, 戌, 丑 or 未 must end after nominal age 40. A match also requires a reported setback in youth. The public examples supply no such observation. | — | — | **Needs input** `FPX-001 a`. An eligible decade does not establish whether a setback occurred in youth. The examples contain no such observation. |
| `successive-limits` Successive periods · 步数无依 · 步數無依 | The palaces of two consecutive decades must both be weak. A weak palace has no major star, or it has a major star rated 陷 and none rated 廟 or 旺. | `FPX-002 b` | `FPX-001 a` | — |
| `water-stars` Stars on water · 水上驾星 · 水上駕星 | Look for alternating favorable and difficult reports at three consecutive nominal ages. Without a complete three-year sequence, the rule needs more observations. | — | — | **Needs input** `FPX-001 a`. No assessments at three consecutive nominal ages were supplied. This rule cites no natal field. |
| `mixed-limits` Mixed periods · 吉凶相伴 | Life must contain a major star. Two consecutive decades must move from a strong palace to a weak one. A strong palace has a major star rated 廟 or 旺 and a supporting star in the palace, its trines or opposite. A weak palace has no major star, or it has a major star rated 陷 and none rated 廟 or 旺. | `FPX-001 b` | `FPX-001 a` | — |
| `spring-after-winter` Spring after winter · 枯木逢春 | Life must be weak. At least one decade after the first must have a strong palace. A weak palace has no major star, or it has a major star rated 陷 and none rated 廟 or 旺. A strong palace has a major star rated 廟 or 旺 and a supporting star in the palace, its trines or opposite. | `FPX-001 a` | `FPX-001 b` | — |
| `emperor-treasury` Zi Wei and Tian Fu together · 紫府同宫 · 紫府同宮 | Zi Wei and Tian Fu share Life. | `FPX-001 b` | `FPX-001 a` | — |
| `war-wolf` Qi Sha, Po Jun and Tan Lang · 杀破狼 · 殺破狼 | Look across Life, Wealth and Career for Qi Sha, Po Jun and Tan Lang. | `FPX-008 a` | `FPX-001 a` | — |
| `machine-moon` Tian Ji, Tai Yin, Tian Tong and Tian Liang · 机月同梁 · 機月同梁 | Find Tian Ji, Tai Yin, Tian Tong and Tian Liang in Life, its trines or its opposite. | `FPX-002 b` | `FPX-001 a` | — |
| `sun-beam-literary-lu` Sun, Tian Liang, literary star and Lu · 阳梁昌禄 · 陽梁昌祿 | Find Tai Yang, Tian Liang, Wen Chang and Lu Cun in Life, its trines or its opposite. | `FPX-002 b` | `FPX-001 a` | — |
| `sun-gate` Sun and Ju Men together · 巨日同宫 · 巨日同宮 | Tai Yang and Ju Men share Life. | `FPX-014 b` | `FPX-001 a` | — |
| `jade-in-stone` Jade in stone · 石中隐玉 · 石中隱玉 | Ju Men is the only major star in Life at 子 or 午. Check Lu, Quan or Ke in Life, its trines or its opposite. | `FPX-012 a` | `FPX-001 a` | — |
| `martial-greedy` Wu Qu and Tan Lang · 武贪同行 · 武貪同行 | Wu Qu and Tan Lang share Life. | `FPX-077 a` | `FPX-001 a` | — |
| `martial-seven-kill` Wu Qu and Qi Sha · 武杀同宫 · 武殺同宮 | Wu Qu and Qi Sha share Life. | `FPX-113 a` | `FPX-001 a` | — |
| `lian-minister` Lian Zhen and Tian Xiang · 廉相同宫 · 廉相同宮 | Lian Zhen and Tian Xiang share Life. | `FPX-024 a` | `FPX-001 a` | — |
| `companion-beam` Tian Tong and Tian Liang · 同梁同宫 · 同梁同宮 | Tian Tong and Tian Liang share Life. | `FPX-014 a` | `FPX-001 a` | — |
| `fire-greedy-seated` Fire and Tan Lang together · 火贪同宫 · 火貪同宮 | Huo Xing and Tan Lang share Life. A brightness rating below 廟 or 旺 does not disqualify this version. | `FPX-015 a` | `FPX-001 a` | — |
| `bell-greedy` Bell and Tan Lang · 铃贪同宫 · 鈴貪同宮 | Ling Xing and Tan Lang share Life. | `FPX-010 b` | `FPX-001 a` | — |
| `flanking-assistants` Assistants flanking Life · 左右夹命 · 左右夾命 | Zuo Fu and You Bi flank Life. | `FPX-034 b` | `FPX-001 a` | — |
| `flanking-nobles` Noble stars flanking Life · 魁钺夹命 · 魁鉞夾命 | Tian Kui and Tian Yue flank Life. | `FPX-115 a` | `FPX-001 a` | — |
| `flanking-fire-bell` Fire and Bell flanking Life · 火铃夹命 · 火鈴夾命 | Huo Xing and Ling Xing flank Life. | `FPX-036 b` | `FPX-001 a` | — |
| `flanking-void` Void and Robbery flanking Life · 空劫夹命 · 空劫夾命 | Di Kong and Di Jie flank Life. | `FPX-035 a` | `FPX-001 a` | — |
| `blade-flanks-ji` Blades flanking Ji · 羊陀夹忌 · 羊陀夾忌 | The Ji star occupies Life. Qing Yang and Tuo Luo flank it. | `FPX-027 b` | `FPX-001 a` | — |
| `double-lu` Two Lu in attendance · 双禄朝垣 · 雙祿朝垣 | Find Lu Cun and the birth-year Lu star in Life, its trines or its opposite. | `FPX-001 b` | `FPX-001 a` | — |
| `lu-horse` Lu and Horse · 禄马交驰 · 祿馬交馳 | Tian Ma and either Lu Cun or the Lu star share Life or split between Life and Travel. | `FPX-001 a` | `FPX-003 a` | — |
| `blade-at-noon` Arrow at Wu · 马头带箭（午宫式） · 馬頭帶箭（午宮式） | Life must be at Wu (午) and contain Qing Yang. This version does not require Tian Ma. | `FPX-018 a` | `FPX-001 a` | — |
| `lian-kill-blade` Lian Zhen, Qi Sha and Blade · 廉杀羊 · 廉殺羊 | Lian Zhen, Qi Sha and Qing Yang must all occupy Life. | `FPX-019 b` | `FPX-001 a` | — |
| `gate-fire-blade` Ju Men, Fire and Blade · 巨火羊 | Ju Men, Huo Xing and Qing Yang must all occupy Life. | `gate-fire-blade earlier` 1984-04-04 02:59 | `FPX-001 a` | — |
| `bell-chang-tuo-wu` Ling, Chang, Tuo and Wu · 铃昌陀武 · 鈴昌陀武 | Find Ling Xing, Wen Chang, Tuo Luo and Wu Qu in Life, its trines or its opposite. | `FPX-010 b` | `FPX-001 a` | — |
| `literary-pair` Literary pair · 文桂文华 · 文桂文華 | Wen Chang and Wen Qu share Life. | `FPX-034 b` | `FPX-001 a` | — |
| `assisting-pair` Both assistants together · 左右同宫 · 左右同宮 | Zuo Fu and You Bi share Life. | `FPX-095 a` | `FPX-001 a` | — |
| `sun-beam-at-mao` Tai Yang and Tian Liang in Life · 日梁同宫 · 日梁同宮 | Tai Yang and Tian Liang must share Life. The ID mentions Mao. The check has no branch restriction, and FPX-021 A matches at You (酉). | `FPX-021 a` | `FPX-001 a` | — |
| `emperor-noon` Zi Wei at Wu · 极向离明 · 極向離明 | Zi Wei is the only major star in Life at Wu (午). | `emperor-noon earlier` 1984-05-31 00:59 | `FPX-001 a` | — |
| `emperor-life` Zi Wei in Life · 紫微入命 | Look for Zi Wei among the major stars in Life. | `FPX-001 b` | `FPX-001 a` | — |
| `born-lu-wealth` Hua Lu in Wealth · 化禄入财 · 化祿入財 | Find the star carrying the birth-year Lu marker in Wealth. | `FPX-011 a` | `FPX-001 a` | — |
| `born-power-career` Hua Quan in Career · 化权入官 · 化權入官 | Find the star carrying the birth-year Quan marker in Career. | `FPX-009 b` | `FPX-001 a` | — |
| `machine-moon-three` Three of the Ji Yue Tong Liang group · 机月同梁三星会 · 機月同梁三星會 | Exactly three of Tian Ji, Tai Yin, Tian Tong and Tian Liang occur in Life, its trines or its opposite. | `FPX-003 b` | `FPX-001 a` | — |
| `assistants-meet` Meeting of the assistants · 辅弼同会 · 輔弼同會 | Find both Zuo Fu and You Bi in Life, its trines or its opposite. | `FPX-030 a` | `FPX-001 a` | — |
| `nobles-meet` Meeting of noble stars · 魁钺同会 · 魁鉞同會 | Find both Tian Kui and Tian Yue in Life, its trines or its opposite. | `FPX-013 a` | `FPX-001 a` | — |
| `ke-power` Ke and Quan around Life · 科权双会 · 科權雙會 | Both birth-year markers Ke and Quan must be in Life, its trines or its opposite. In FPX-009 B, Ke is in Wealth and Quan in Career. | `FPX-009 b` | `FPX-001 a` | — |

## Western astrology · 36

Angle counts summarize required links. The full figure specifies which bodies connect. Major aspects use 6° and minor aspects use 2°. A failed closest group remains a negative, even if several links pass.

| Rule and names | What to check | Match | Definite negative | Review or missing match |
| --- | --- | --- | --- | --- |
| `grand-trine` Grand Trine · 大三角 | All three pairs among three bodies must fall within 6° of 120°. | `FPX-040 a` | `FPX-001 a` | — |
| `t-square` T-Square · T 三角 | 3 bodies with 3 required links (2 × 90°, 180°). | `FPX-009 a` | `FPX-001 a` | — |
| `minor-grand-trine` Minor Grand Trine · 小三角 | 3 bodies with 3 required links (2 × 60°, 120°). | `FPX-002 a` | `FPX-001 a` | — |
| `wedge` Wedge · 调停三角 · 調停三角 | 3 bodies with 3 required links (60°, 120°, 180°). | `FPX-001 a` | `FPX-002 a` | — |
| `grand-cross` Grand Cross · 大十字 | 4 bodies with 6 required links (4 × 90°, 2 × 180°). | `FPX-016 a` | `FPX-001 a` | — |
| `kite` Kite · 风筝 · 風箏 | 4 bodies with 6 required links (2 × 60°, 3 × 120°, 180°). | `FPX-040 a` | `FPX-001 a` | — |
| `mystic-rectangle` Mystic Rectangle · 神秘矩形 · 神祕矩形 | 4 bodies with 6 required links (2 × 60°, 2 × 120°, 2 × 180°). | `FPX-051 a` | `FPX-001 a` | — |
| `cradle` Cradle · 摇篮 · 搖籃 | 4 bodies with 6 required links (3 × 60°, 2 × 120°, 180°). | `FPX-051 a` | `FPX-001 a` | — |
| `grand-sextile` Grand Sextile · 大六分相 | 6 bodies with 15 required links (6 × 60°, 6 × 120°, 3 × 180°). | `grand-sextile later` 2013-07-29 19:41 | `FPX-001 a` | — |
| `yod` Yod · 上帝之指 | 3 bodies with 3 required links (60°, 2 × 150°). | `FPX-006 a` | `FPX-001 a` | — |
| `boomerang` Boomerang Yod · 回力镖 · 迴力鏢 | A 60° pair forms two 150° links to the same apex. The fourth body opposes that apex at 180°. Only these four links enter the test. | `boomerang earlier` 1983-06-14 15:23 | `FPX-001 a` | — |
| `thors-hammer` Thor’s Hammer · 雷神之锤 · 雷神之鎚 | 3 bodies with 3 required links (90°, 2 × 135°). | `FPX-060 a` | `FPX-001 a` | — |
| `golden-yod` Golden Yod · 黄金指向 · 黃金指向 | 3 bodies with 3 required links (72°, 2 × 144°). | `FPX-020 a` | `FPX-001 a` | — |
| `eye` Eye · 眼形三角 | 3 bodies with 3 required links (2 × 30°, 60°). | `FPX-002 a` | `FPX-001 a` | — |
| `irritation-triangle` Irritation Triangle · 刺激三角 | 3 bodies with 3 required links (30°, 150°, 180°). | `FPX-006 a` | `FPX-001 a` | — |
| `small-learning` Small Learning Triangle · 小学习三角 · 小學習三角 | 3 bodies with 3 required links (30°, 60°, 90°). | `FPX-001 a` | `FPX-003 a` | — |
| `medium-learning` Medium Learning Triangle · 中学习三角（30° 式） · 中學習三角（30° 式） | Three bodies must form one 30°, one 90° and one 120° link. The 30° link has a 2° allowance. The other two have 6°. | `FPX-002 a` | `FPX-001 a` | — |
| `learning-60-90-150` 60–90–150 Learning Triangle · 学习三角（60° 式） · 學習三角（60° 式） | 3 bodies with 3 required links (60°, 90°, 150°). | `FPX-002 a` | `FPX-001 a` | — |
| `search-triangle` Search Triangle · 寻索三角 · 尋索三角 | 3 bodies with 3 required links (30°, 120°, 150°). | `FPX-002 a` | `FPX-001 a` | — |
| `trapeze` Trapeze · 梯形 | 4 bodies with 6 required links (60°, 2 × 90°, 120°, 2 × 150°). | `FPX-019 a` | `FPX-001 a` | — |
| `irritation-rectangle` Irritation Rectangle · 刺激矩形 | Four bodies form two oppositions at 180°. Their remaining links are two at 30° and two at 150°. | `irritation-rectangle earlier` 1962-10-21 20:52 | `FPX-001 a` | — |
| `striving` Striving Figure · 奋进形 · 奮進形 | Start with a 180° pair. The other two bodies must both be 30° from the same end and 150° from the other. Those two bodies are 60° apart. | `striving earlier` 1943-12-13 13:44 | `FPX-001 a` | — |
| `double-ambivalence` Double Ambivalence Figure · 双重调停形 · 雙重調停形 | One body forms 90° links to both ends of a 180° pair. A fourth body links to the pair at 60° and 120° and to the third body at 150°. | `FPX-040 a` | `FPX-001 a` | — |
| `large-learning` Large Learning Triangle · 大学习三角 · 大學習三角 | 3 bodies with 3 required links (90°, 120°, 150°). | `FPX-003 a` | `FPX-001 a` | — |
| `quintile-triangle` Quintile Triangle · 五分相三角 | 3 bodies with 3 required links (2 × 72°, 144°). | `FPX-003 a` | `FPX-001 a` | — |
| `pentagram` Grand Quintile · 五芒星 | 5 bodies with 10 required links (5 × 72°, 5 × 144°). | `pentagram later` 1909-04-08 18:23 | `FPX-001 a` | — |
| `sign-stellium` Sign Stellium · 同星座群星 | At least three bodies share a sign. | `FPX-001 a` | `FPX-005 a` | — |
| `house-stellium` House Stellium · 同宫群星 · 同宮群星 | At least three bodies must share a house. The examples use whole-sign houses calculated with the supplied coordinates. | `FPX-001 a` | `FPX-005 a` | — |
| `conjunction-cluster` Conjunction Cluster · 紧密合相群 · 緊密合相群 | At least three bodies must lie within 6° of one another, pair by pair. The engine returns every group that cannot include another body while keeping that limit. | `FPX-001 a` | `FPX-002 a` | — |
| `bundle` Bundle · 束状 · 束狀 | All ten bodies fit into an arc of at most 120°. | `FPX-028 a` | `FPX-001 a` | — |
| `bowl` Bowl · 碗状 · 碗狀 | The shortest enclosing arc spans 150° to 180°. Each of the other nine gaps is below 60°. | `FPX-012 a` | `FPX-001 a` | — |
| `bucket` Bucket · 桶状 · 桶狀 | One body has a gap of at least 60° on each side. The shortest arc covering the other nine must span 120° to 180°. | `FPX-015 a` | `FPX-001 a` | — |
| `locomotive` Locomotive · 火车头 · 火車頭 | The largest gap is 105° to 135°. Every other gap is below 60°. | `FPX-005 a` | `FPX-001 a` | — |
| `seesaw` Seesaw · 跷跷板 · 蹺蹺板 | Exactly two gaps of 60° or more split the bodies into two groups of at least two. At least one pair across the groups must be within 6° of 180°. | `FPX-006 a` | `FPX-001 a` | — |
| `splay` Splay · 三足形 | Exactly three gaps of 50° or more separate three groups of at least two bodies each. | `FPX-008 a` | `FPX-001 a` | — |
| `splash` Splash · 散点形 · 散點形 | The bodies span at least eight signs. No gap exceeds 60°. | `FPX-060 a` | `FPX-001 a` | — |

## Sources and reuse

FatePal contributors wrote the English checks, selected synthetic inputs and collected the pointers. English titles follow the [reader](../web/reader-en.mjs). Four labels clarify the Authority group, a branch, a compass direction and palace membership. Their earlier English labels remain searchable. The [catalog](../data/rules.json) supplies original Chinese titles and aliases. OpenCC supplies Simplified forms. See the [schema](../data/rule-index.schema.json), [generator](../scripts/rule-index.mjs) and [credit and source versions](../NOTICE.md). New software is [MIT](../LICENSE). The adapted data and explanatory text are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit OpenFate Engineering and OpenFate for the engines and original reading rules.
