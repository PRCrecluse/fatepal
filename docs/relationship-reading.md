# When two pillars share a branch, which one does the reading use?

In this BaZi example the **year and hour both end in 亥**. The relationship rule refers to the hour. Searching the chart for the first occurrence of 亥 would point to the wrong pillar.

The synthetic input is June 4, 1995 at 21:37, UTC+08:00, 120° E and 30° N. It uses the recorded clock, the female setting of the underlying calculation and the 23:00 day boundary. The four pillars are 乙亥 辛巳 丙寅 己亥.

| What the rule uses | Pillar positions | Where to look in the BaZi chart |
| --- | --- | --- |
| Combination 寅亥六合 | Day 寅 and hour 亥 | `/interactions/3/id` |
| Clash 巳亥相冲 | Month 巳 and hour 亥 | `/interactions/1/id` |
| Additional relation 寅亥相破 | Day 寅 and hour 亥 | `/interactions/6/id` |

The engine selects `day-hour-combination-month-clash`. It preserves the third relation alongside that reading. These labels describe traditional rules. They cannot tell you what someone did or decide whether two people are compatible. An optional question in this example is “If a shift changed after you made plans, which part of the original plan could you still keep?”

## Try the local command

After installing the project dependencies, run these synthetic examples.

```sh
node examples/relationship-reading.mjs
printf '%s\n' '{"date":"1995-06-04","gender":"female"}' | node src/cli.mjs relationship -
```

For a personal calculation, keep the input on your own machine. Pass a local file with `node src/cli.mjs relationship input.json`, or pipe a [complete input](api.md) to `node src/cli.mjs relationship -`. The command without an input uses the existing Chart Lab sample. All rule references are relative to the `basis` object in the reply. The hour stays `null` if the input contains only a date and the gender setting. Do not substitute midnight when the recorded hour is missing.

## Check the reference and the missing-hour case

Install with `npm ci` from the repository root. Run this example in the same directory with Node.js 20 or later. It uses only local calculations and synthetic inputs.

```js
import { chart } from './src/index.mjs'
import { relationshipReading } from './src/relationship.mjs'

const input = {
  date: '1995-06-04', time: '21:37', gender: 'female',
  offset: 8, longitude: 120, latitude: 30,
  solar: false, midnight: false,
}
const reading = relationshipReading(input)
const root = chart(input).systems.bazi.chart
for (const item of [...reading.selected, ...reading.other]) {
  const i = Number(item.pointer.split('/')[2])
  if (root.interactions[i].id !== item.id) throw Error('Reference mismatch')
  console.log(item.pointer, item.id, item.roles)
}
console.log(reading.english.question)

const unknownHour = relationshipReading({ date: input.date, gender: input.gender })
console.log(unknownHour.status, unknownHour.selected.length) // unknown-hour 0
```

When the hour is unknown, pass only the date and the calculation's gender setting. The helper leaves the hour empty and omits the hour-based reading. A calendar date by itself cannot establish the local clock convention near midnight.

## Why can a short English chapter stay the same?

Keep the location, offset and conventions above and try June 15, 1995. The English `love` note can keep the same main wording across both times. That note compares the day and month. The separate relationship rule checks the day and hour and can also use the month.

| Local time | Day pillar | Selected relationship rule |
| --- | --- | --- |
| 09:37 | 丁丑 | `day-hour-no-link` |
| 13:37 | 丁丑 | `day-hour-clash` |

The helper returns the compact chapter and its cited fields under `compactEnglish`. Its `selectedOutsideCompactEvidence` list records exactly which selected IDs the compact chapter did not cite. Each ID includes the positions involved. Run `node --test test/relationship-reading.test.mjs` for [the assertions](../test/relationship-reading.test.mjs), including all nine time-known rules.

[JavaScript implementation](../src/relationship.mjs) · [Four local examples](../examples/relationship-reading.mjs) · [Compare the same fields across two charts](api.md) · [Trace two published observations with MCP](agents.md#compare-birth-time-windows)

## Does this happen in the public examples?

In **20 of the 168 synthetic pairs**, the compact English chapter has identical `parts` on both sides while the separate relationship rule selects a different ID. This count describes the fixed test cases. It cannot estimate how often the effect occurs in a population.

For [FPX-026](https://prcrecluse.github.io/fatepal/#case=FPX-026&lang=en), the only input switch is the true solar time correction. The BaZi clock moves from 03:04:00 to 02:57:15. The day stays 丁巳. The hour changes from 壬寅 to 辛丑, so the link between day 巳 and hour 寅 disappears. The month is 戊寅 on both sides. A search for 寅 alone would miss this difference.

Run the following module from the project root to list all affected pairs. It compares the words in the short note and the ID of the day and hour rule separately. Other evidence can change even if both agree.

```js
import { isDeepStrictEqual } from 'node:util'
import { cases } from './src/cases.mjs'
import { relationshipReading } from './src/relationship.mjs'

const affected = []
for (const pair of cases) {
  const [a, b] = [pair.a, pair.b].map(relationshipReading)
  const sameText = isDeepStrictEqual(a.compactEnglish.chapter.parts, b.compactEnglish.chapter.parts)
  if (sameText && a.rule.ruleId !== b.rule.ruleId) affected.push(pair.id)
}
console.log(affected.length, cases.length, affected.join(' '))
```

## Credits and privacy

The [OpenFate BaZi rule](https://github.com/openfate-ai/bazi-engine/blob/185d5177e1c4403110de3fc3e3b1d46e50220309/src/readings/relationship.ts) selects the interaction. FatePal supplies the position checks, English prompts and examples. See [software and reading credits](../NOTICE.md). The example runs locally. Use synthetic examples in issue reports and keep personal dates out of shared logs.
