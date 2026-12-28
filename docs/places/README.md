# How do time zones and location affect a chart?

A clock reading can be ambiguous, an apparent solar correction can cross midnight, and a change in latitude can move the Ascendant without moving the Midheaven. These nine synthetic examples isolate one input per comparison. The [script](../../examples/places.mjs) includes coordinates, offsets and both sets of chart options. The same engines run all nine cases.

| Local guide | Test | What to check |
| --- | --- | --- |
| [日本語 · 東京](ja.md) | 23:55 on a leap day | A 23:00 day boundary changes 癸亥 to 甲子. The hour stays 甲子. |
| [한국어 · 서울](ko.md) | Apparent solar time | 01:04 becomes 00:19:20. The hour changes and the day stays fixed. |
| [Tiếng Việt · TP.HCM](vi.md) | 15 minutes | The Ascendant moves from 239.3236° to 242.7774°, crossing into Sagittarius. |
| [Português · São Paulo](pt-br.md) | Clock rollback | 23:30 maps to 01:30 or 02:30 UTC the next day. Both Ascendants stay in Scorpio. |
| [Español · Madrid](es.md) | Clock rollback | The repeated local time yields two Ascendants on opposite sides of 150°. |
| [Français · Paris](fr.md) | Civil to apparent solar time | A civil date of 1 July becomes 30 June on the local chart clock. |
| [Deutsch · Berlin](de.md) | Latitude | The Midheaven remains 340.1496°. A separate gap example produces zero UTC candidates. |
| [Italiano · Roma](it.md) | 00:59 to 01:00 | The UTC date changes. The local day pillar remains 癸亥. |
| [Bahasa Indonesia · Jakarta](id.md) | Longitude | A 4.1544° geographic shift gives a 4.4691° change in the Midheaven. |

## Run

Use a current checkout of the main branch. The individual time-zone commands also work in the original calculator.

```sh
git clone --depth 1 https://github.com/PRCrecluse/fatepal.git
cd fatepal
npm ci --ignore-scripts
node examples/places.mjs --list
node examples/places.mjs es
node examples/places.mjs --all
```

The code passes the original recorded time to the zone resolver. Only the settings in `changedInputs` differ between the two inputs. For a repeated time, retain both UTC candidates unless the source record provides the offset. In the Berlin and Jakarta comparisons the second point is a controlled coordinate change with a fixed offset. No geocoding is performed.

Each example links to a local-language FatePal tool for reading a day stem. Use the script to reproduce the exact settings. Other tools can follow different clock and rollover conventions. These written guides add neither new calculator interface languages nor rows to the [168-pair test split](../../data/README.md).

## 简体中文

从[东京](ja.md)和[巴黎](fr.md)两组看换日原因。东京只切换日界，巴黎只打开真太阳时。两组日柱都改变，但原因不同。通过 `clockA.candidates` 核对时区，用 `left.baziClock` 和 `right.baziClock` 确认实际用于排盘的日期。

## 繁體中文

[聖保羅](pt-br.md)與[馬德里](es.md)都遇到時鐘往回撥。相同的當地時間可對應兩個 UTC 時間點。兩組的上升點度數都會變動，只有馬德里這組跨越星座交界。可先對照 `instant`，再分別查看 `ascendant` 和 `ascendantSign`。

See the [IANA time-zone database](https://www.iana.org/time-zones), [API conventions](../api.md) and [calculation credits](../../NOTICE.md). The synthetic comparisons use OpenFate engines and carry CC BY 4.0 attribution. The test design makes no claim about predictive accuracy or population frequencies.

## Compare the local examples in your browser

[札幌](https://prcrecluse.github.io/fatepal/ja/guides/) · [부산](https://prcrecluse.github.io/fatepal/ko/guides/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/guides/) · [Português](https://prcrecluse.github.io/fatepal/pt-br/guides/) · [Español](https://prcrecluse.github.io/fatepal/es/guides/) · [Français](https://prcrecluse.github.io/fatepal/fr/guides/) · [Deutsch](https://prcrecluse.github.io/fatepal/de/guides/) · [Italiano](https://prcrecluse.github.io/fatepal/it/guides/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/guides/)

Each interactive guide pairs a local question with its inputs and exact outputs. Select a second example or save the input JSON. For two custom times, open the [offline report comparison](https://prcrecluse.github.io/fatepal/compare/).
