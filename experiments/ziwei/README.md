# What moves in a Zi Wei Dou Shu chart?

In the June 15, 1995 example, moving the birth time from 09:30 to 11:30 gives **all 14 major stars a different palace name**. Each keeps its Earthly Branch. Return to 09:30 and advance one day. Now **all 14 change both branch and palace**.

Try following Tian Ji (天机). At 09:30 on June 15 it occupies Mao (卯) in the Wellbeing palace. At 11:30, that same branch carries the Property label. At 09:30 the next day Tian Ji is at Hai (亥) in the Spouse palace. The birth-year Lu (禄) marker follows Tian Ji. The separate star Lu Cun (禄存) stays at Mao through all three charts. A text search for 禄 alone would blur that distinction.

**简体中文**　6 月 15 日从巳时改到午时，十四主星都留在原地支，所在宫的名称全部改变。固定巳时改到次日，十四主星的地支和宫名都改变。天机带生年禄从卯到亥，禄存仍在卯。下方简繁读物另有其他日期的例盘。复算时请按日期和时辰区分。

**繁體中文**　6 月 15 日從巳時改到午時，十四主星都留在原地支，所在宮的名稱全部改變。固定巳時改到次日，十四主星的地支和宮名都改變。天機帶生年祿從卯到亥，祿存仍在卯。下方簡繁讀物另有其他日期的例盤。複算時請按日期和時辰區分。

## Reproduce one case or the whole study

Use Node.js 20 or later from the repository root. After installation the default calculation, file checks and tests run offline.

```sh
npm ci --ignore-scripts
node experiments/ziwei/run.mjs star-tianji
node experiments/ziwei/run.mjs flying-xin
node experiments/ziwei/run.mjs decadal-overlay
node experiments/ziwei/run.mjs
node --test test/ziwei-study.test.mjs
```

A case ID prints one JSON object. The command without arguments recalculates the cases and verifies the files byte for byte. Use `--write` to regenerate [cases.jsonl](cases.jsonl), [summary.json](summary.json) and [SHA256SUMS](SHA256SUMS). The [calculation](study.mjs) uses the vendored iztro engine directly. Run the [CLI](run.mjs) in a fresh process because the engine shares configuration and locale across callers.

| Input | Gregorian date | Local clock | iztro hour index | Comparison with A |
| --- | --- | --- | ---: | --- |
| A | 1995-06-15 | 09:30 | 5 · Si (巳) | Reference |
| B | 1995-06-15 | 11:30 | 6 · Wu (午) | Change the hour |
| C | 1995-06-16 | 09:30 | 5 · Si (巳) | Change the date |

Each synthetic input uses `astro.bySolar(date, hourIndex, '女', true, 'zh-CN')`. The gender input is female. The leap-month flag is enabled. The clock labels document the hour indices, with no solar correction or time-zone conversion. Only A supplies the natal chart for `horoscope(date, 5)` on June 15 in 2026 and 2027. The two dates fall within one decade cycle and do not test the start of a year or a day boundary.

## Count changes by field

An Earthly Branch labels a fixed position on a twelve-place ring. A palace is the role assigned to a position. Compare both fields for the same star. For a transformation, hold the Heavenly Stem and marker fixed and compare the location of its carrier. Each item contributes to exactly one column.

| Inputs | Item | Branch only | Palace only | Both | Neither |
| --- | --- | ---: | ---: | ---: | ---: |
| A → B | 14 major stars | 0 | 14 | 0 | 0 |
| A → B | 14 minor stars | 2 | 8 | 4 | 0 |
| A → B | 40 stem and marker pairs | 2 | 36 | 2 | 0 |
| A → C | 14 major stars | 0 | 0 | 14 | 0 |
| A → C | 14 minor stars | 0 | 0 | 0 | 14 |
| A → C | 40 stem and marker pairs | 0 | 0 | 34 | 6 |

For each of ten stems, iztro gives four carriers in Lu, Quan, Ke, Ji order. A star may carry different markers under different stems. Wen Chang accounts for both branch-only changes in A → B. It carries Ke for Bing (丙) and Ji for Xin (辛), moving from Si (巳) to Chen (辰) while remaining in Career. Wen Qu accounts for the two changes to both fields. Under the Ji (己) stem it carries the Ji (忌) marker, and under Xin (辛) it carries Ke.

Twelve origin palaces use ten stems. Wu (戊) and Ji (己) each occur twice. Every origin is retained in `origins`. The program checks the four targets against `mutagedPlaces()` for each origin on each chart, giving 144 destination checks. Count each stem and marker once, even when the stem has two origins.

## Read the data

[Each JSON line](cases.jsonl) has a stable `id`, a `kind` and two related reading links in `sources`. The [summary](summary.json) includes the inputs, field counts, a trace of every minor star and a glossary for the Chinese characters and English labels. An empty `major` list means that no major star occupies that palace. Minor stars are a separate group.

| Kind | How to read one record |
| --- | --- |
| `star` | `trace` locates one major star and its opposite in A, B and C. `birthMark` belongs to that star. Optional fields include `follow` for minor stars, `neighbors` for adjacent positions and `trines` for positions four and eight steps away. |
| `stem` | Each target names its carrier, group and three locations. Origins and targets remain separate so a return to the starting palace can be checked. |
| `palace` | In A, count 4 and 8 positions from the center for the two trines and 6 for the opposite. In B, `sameName` follows the role and `sameBranch` follows the position. |
| `layer` | Compare the birth chart, shared decade and two dated annual layers. A single-year reading uses the corresponding annual row. |

## Find a case

Use the ID with `node experiments/ziwei/run.mjs`. The observations below come from this experiment. The links lead to related reading on FatePal Learn in Simplified and Traditional Chinese.

**Match the dates before comparing charts.** This study follows the opening examples for June 15–16, 1995. Some articles also label a different pair of charts A and B farther down the page. Those extra examples use other dates, as do some English articles on the same topics. The local check covers only the fields and inputs defined here.

### Major stars

| Case ID | Related reading | Local observation |
| --- | --- | --- |
| `star-ziwei` | [简](https://fatepal.ai/learn/ziwei-star-ziwei) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-star-ziwei) | Ke stays on Zi Wei in all three charts, even when its only companion leaves in C. |
| `star-tianji` | [简](https://fatepal.ai/learn/ziwei-star-tianji) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-star-tianji) | Lu and Lu Cun share a location in A and B. Only the marker follows Tian Ji to Hai (亥) in C. |
| `star-sun` | [简](https://fatepal.ai/learn/ziwei-star-sun) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-star-sun) | Tai Yang changes partners in C. Its own birth marker stays empty throughout. |
| `star-wuqu` | [简](https://fatepal.ai/learn/ziwei-star-wuqu) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-star-wuqu) | Wu Qu and Tian Fu stay together through the hour change. In C the partner is Tian Xiang. |
| `star-tiantong` | [简](https://fatepal.ai/learn/ziwei-star-tiantong) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-star-tiantong) | The number of major stars in this palace and the opposite one changes from 1 and 1 in A to 2 and 0 in C. |
| `star-lianzhen` | [简](https://fatepal.ai/learn/ziwei-star-lianzhen) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-star-lianzhen) | Follow the opposite star from A to C. Tan Lang gives way to Qi Sha as Lian Zhen gains a companion. |
| `star-tianfu` | [简](https://fatepal.ai/learn/ziwei-star-tianfu) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-star-tianfu) | Qi Sha remains opposite Tian Fu in every chart, even after both change branch. |
| `star-moon` | [简](https://fatepal.ai/learn/ziwei-star-moon) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-star-moon) | In C, Tai Yin is the sole major star at Si (巳). Two minor stars, Wen Chang and Tian Ma, also occupy Si. |
| `star-tanlang` | [简](https://fatepal.ai/learn/ziwei-star-tanlang) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-star-tanlang) | Following Tan Lang in steps of four gives the same three branches in A and C, in different order. |
| `star-jumen` | [简](https://fatepal.ai/learn/ziwei-star-jumen) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-star-jumen) | Every opposite palace lacks major stars. The opposite role changes from Wealth to Children to Life. |
| `star-tianxiang` | [简](https://fatepal.ai/learn/ziwei-star-tianxiang) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-star-tianxiang) | Ju Men and Tian Liang occupy the two neighboring positions in all three charts. Po Jun stays opposite. |
| `star-tianliang` | [简](https://fatepal.ai/learn/ziwei-star-tianliang) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-star-tianliang) | Wen Chang shares the branch of Tian Liang only in A. Wen Qu shares it in C. |
| `star-qisha` | [简](https://fatepal.ai/learn/ziwei-star-qisha) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-star-qisha) | The pair across from Qi Sha always includes Tian Fu. The other member changes in C. |
| `star-pojun` | [简](https://fatepal.ai/learn/ziwei-star-pojun) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-star-pojun) | At Xu (戌), Po Jun stays in place as Children becomes Spouse. In C, Children is back at Xu and Po Jun is at Yin (寅). |

### Heavenly Stems

| Case ID | Related reading | Local observation |
| --- | --- | --- |
| `flying-jia` | [简](https://fatepal.ai/learn/ziwei-flying-jia) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-flying-jia) | Ji follows Tai Yang. In A it meets the birth-year Ji on Tai Yin at Chou (丑). The two carriers separate in C. |
| `flying-yi` | [简](https://fatepal.ai/learn/ziwei-flying-yi) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-flying-yi) | The origin at You (酉) changes from Wealth to Children in B. The four carriers also match those of the birth year. |
| `flying-bing` | [简](https://fatepal.ai/learn/ziwei-flying-bing) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-flying-bing) | Ke reaches Career on all three inputs. The route to Wen Chang ends at Chen (辰) only in B. |
| `flying-ding` | [简](https://fatepal.ai/learn/ziwei-flying-ding) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-flying-ding) | In A and B, Quan returns to the starting branch Hai (亥). In C, Quan and Ji reach different stars at Wei (未). |
| `flying-wu` | [简](https://fatepal.ai/learn/ziwei-flying-wu) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-flying-wu) | In A, both origins send Lu to Yin (寅). Only the route starting at Yin ends where it began. |
| `flying-ji` | [简](https://fatepal.ai/learn/ziwei-flying-ji) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-flying-ji) | In B, both origins send Ji to Xu (戌), where Wen Qu shares the Spouse palace with Po Jun. |
| `flying-geng` | [简](https://fatepal.ai/learn/ziwei-flying-geng) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-flying-geng) | Lu and Ke have the same destination in A and B. In C one goes to Wealth and the other to Career. |
| `flying-xin` | [简](https://fatepal.ai/learn/ziwei-flying-xin) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-flying-xin) | Ke and Ji both reach minor stars. On the hour change, Wen Qu changes both fields and Wen Chang changes only branch. |
| `flying-ren` | [简](https://fatepal.ai/learn/ziwei-flying-ren) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-flying-ren) | Ke reaches Zuo Fu at Shen (申) every time. C places Wu Qu there too, so Ji and Ke meet. |
| `flying-gui` | [简](https://fatepal.ai/learn/ziwei-flying-gui) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-flying-gui) | In A the origin at Wei (未) has no major stars. All four routes still resolve to four different branches. |

### Palace comparisons

| Case ID | Related reading | Local observation |
| --- | --- | --- |
| `siblings-palace` | [简](https://fatepal.ai/learn/ziwei-siblings-palace) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-siblings-palace) | B assigns the old Siblings position to Life. Following the Siblings label takes you to Tian Tong. |
| `children-palace` | [简](https://fatepal.ai/learn/ziwei-children-palace) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-children-palace) | Children loses its only major star in B. The old position still holds Po Jun. |
| `health-palace` | [简](https://fatepal.ai/learn/ziwei-health-palace) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-health-palace) | Shen (申) keeps Lian Zhen, Zuo Fu and Tian Yue in B, where its new label is Wealth. |
| `travel-palace` | [简](https://fatepal.ai/learn/ziwei-travel-palace) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-travel-palace) | Travel goes from zero major stars in A to Qi Sha in B. Its former branch becomes Health. |
| `friends-palace` | [简](https://fatepal.ai/learn/ziwei-friends-palace) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-friends-palace) | Di Kong moves with the Friends label. Qi Sha stays at Wu (午), now labeled Travel. |
| `career-palace` | [简](https://fatepal.ai/learn/ziwei-career-palace) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-career-palace) | Career keeps Wen Chang as its branch changes. Tian Liang stays at the old branch with the Friends label. |
| `property-palace` | [简](https://fatepal.ai/learn/ziwei-property-palace) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-property-palace) | Property has two major stars in both A and B. Neither member of the first pair remains under that label. |
| `wellbeing-palace` | [简](https://fatepal.ai/learn/ziwei-wellbeing-palace) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-wellbeing-palace) | Lu Cun remains at Mao (卯) in B. Finding Wellbeing by name instead leads to Yin (寅) and Tan Lang. |
| `parents-palace` | [简](https://fatepal.ai/learn/ziwei-parents-palace) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-parents-palace) | The major star count in Parents rises from one to two, while the minor star count drops from two to zero. |

### Time layers

| Case ID | Related reading | Local observation |
| --- | --- | --- |
| `decadal-overlay` | [简](https://fatepal.ai/learn/ziwei-decadal-overlay) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-decadal-overlay) | Mao (卯) is Wellbeing at birth and Life in the decade. Its annual label changes from Children in 2026 to Wealth in 2027. |
| `annual-mutagen-layers` | [简](https://fatepal.ai/learn/ziwei-annual-mutagen-layers) · [繁](https://fatepal.ai/zh-tw/learn/ziwei-annual-mutagen-layers) | Tian Ji carries annual Quan in 2026 and annual Ke in 2027. At Mao (卯) in 2027, the Ji marker belongs to Ju Men. |

## Separate the engine version from the chart profile

The default run calls [SylarLong’s iztro](https://github.com/SylarLong/iztro) **2.5.8** from the [OpenFate distribution](../../vendor/openfate/ziwei-engine/NOTICE.md). It uses the default placement algorithm and transformation table. The lockfile supplies lunar-typescript 1.8.7.

The [Chart Lab adapter](../../vendor/openfate/ziwei-engine/src/chart.cjs) uses the same vendored engine with **Zhongzhou** placement and the default transformation table. The last [test](../../test/ziwei-study.test.mjs) isolates the two profiles in separate Node processes. It compares A at Chen (辰) in Traditional Chinese using civil time. The default list of auxiliary stars contains 紅鸞, 天官 and 月德. The adapter adds 大耗. This field is separate from the major and minor star groups counted above.

The June 1995 examples on **FatePal Learn** specify [iztro 2.7.1](https://www.npmjs.com/package/iztro/v/2.7.1) with the default settings. To repeat the comparison, install its pinned runtime packages in a temporary directory. The optional install requires access to npm. The comparison itself runs locally.

```sh
reference="$(mktemp -d)"
npm install --prefix "$reference" --ignore-scripts --no-save --no-package-lock \
  iztro@2.7.1 dayjs@1.11.23 i18next@26.7.2 lunar-lite@0.2.9 lunar-typescript@1.8.8
node experiments/ziwei/run.mjs --compare "$reference/node_modules/iztro"
```

Both default configurations produced the same **35 local case records**. Brightness is outside those records. The optional comparison checks brightness twice, once at the 42 actual placements in A, B and C, then across all 168 entries in the default tables for 14 major stars and 12 branches.

All three table differences occur at You (酉), palace index 7 in [iztro’s table](../../vendor/openfate/ziwei-engine/vendor/iztro/lib/data/stars.js). Of those three stars, only Tai Yang falls at You in any of the charts, so the 42 placements yield **one observed brightness difference**.

| Star at You | 2.5.8 | 2.7.1 | Input with this placement |
| --- | --- | --- | --- |
| Tai Yang (太阳) | 陷 · `xian` | 平 · `ping` | C, Wealth palace |
| Tai Yin (太阴) | 不 · `bu` | 旺 · `wang` | None |
| Qi Sha (七杀) | 庙 · `miao` | 旺 · `wang` | None |

This comparison covers the listed outputs and default major-star brightness tables. It cannot establish predictive accuracy.

简体中文　默认配置下两版的 35 条本地记录相同。另查 42 项实际主星亮度，只有 C 盘酉位太阳不同，2.5.8 为「陷」，2.7.1 为「平」。完整亮度表的 168 项中另有酉位太阴、七杀两项差异。Chart Lab 另用中州派安星。

繁體中文　預設配置下兩版的 35 筆本地紀錄相同。另查 42 項實際主星亮度，只有 C 盤酉位太陽不同，2.5.8 為「陷」，2.7.1 為「平」。完整亮度表的 168 項中另有酉位太陰、七殺兩項差異。Chart Lab 另用中州派安星。

## Cite a result

Credit **FatePal contributors, Zi Wei Dou Shu comparisons 1.0.0**, the [repository](https://github.com/PRCrecluse/fatepal), case ID, input letters, engine version and profile. The code uses [MIT](../../LICENSE). The generated data and original explanations use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Identify changes when reusing them.

Calculations use [iztro under MIT](../../vendor/openfate/ziwei-engine/vendor/iztro/LICENSE) distributed by [OpenFate Zi Wei Engine 0.3.0](https://github.com/openfate-ai/ziwei-engine/tree/94618605bd2cd21cc8cee7aaba0dfdf28e14fa42). Keep the [OpenFate license](../../vendor/openfate/ziwei-engine/LICENSE) and [source notices](../../NOTICE.md). Linked articles retain their own terms.
