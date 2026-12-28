# Whole sign vs equal houses

Compare twelve house cusps and ten placements on one Western chart. Enter a UTC instant and coordinates, or omit the location for geocentric longitudes. Runs in your browser.

[Whole sign vs equal house calculator · FatePal](https://prcrecluse.github.io/fatepal/houses/) · [English](https://prcrecluse.github.io/fatepal/houses/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/houses/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/houses/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/houses/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/houses/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/houses/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/houses/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/houses/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/houses/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/houses/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/houses/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/houses/index.md)

Use UTC, including the correct date after conversion. Check repeated local times first. Calculated locally. This page never saves entries or puts them in the URL.

## Taipei · Why does Venus move one house?

At 02:00 on 9 April 2024 in Taipei (UTC+08:00), the UTC date is still 8 April. Use 18:00:00 UTC at 25.033° N, 121.5654° E. The Ascendant is 307.73473863°, or 7.73473863° into Aquarius. Whole-sign houses start at 300°. Equal houses start at the Ascendant.

Venus stays at 4.42743609°. Whole-sign house 3 begins at 0°. Equal house 2 starts at 337.73473863°, crosses 0° and runs up to 7.73473863°. Venus falls in that interval. Pluto goes from 1 to 12. The other eight bodies keep their houses.

| Body | Longitude | Sign | Whole sign | Equal |
| --- | --- | --- | --- | --- |
| Sun | 19.386169234202555° | Aries | 3 | 3 |
| Moon | 19.183407417781382° | Aries | 3 | 3 |
| Mercury | 24.804845298367695° | Aries | 3 | 3 |
| Venus | 4.427436087322974° | Aries | 3 | 2 |
| Mars | 343.0402106413709° | Pisces | 2 | 2 |
| Jupiter | 49.04157185247101° | Taurus | 4 | 4 |
| Saturn | 344.45219616504414° | Pisces | 2 | 2 |
| Uranus | 51.170277139901884° | Taurus | 4 | 4 |
| Neptune | 358.1927736424227° | Pisces | 2 | 2 |
| Pluto | 301.9671437120037° | Aquarius | 1 | 12 |

Ascendant 307.7347386321086° · Midheaven 231.47417551575214°

### All twelve cusps

Degrees from 0° Aries. The first boundary is included, the next one excluded.

| House | Whole sign | Equal |
| --- | --- | --- |
| 1 | 300° | 307.7347386321086° |
| 2 | 330° | 337.7347386321086° |
| 3 | 0° | 7.734738632108588° |
| 4 | 30° | 37.73473863210859° |
| 5 | 60° | 67.73473863210859° |
| 6 | 90° | 97.73473863210859° |
| 7 | 120° | 127.73473863210859° |
| 8 | 150° | 157.7347386321086° |
| 9 | 180° | 187.7347386321086° |
| 10 | 210° | 217.7347386321086° |
| 11 | 240° | 247.7347386321086° |
| 12 | 270° | 277.7347386321086° |

### Venus · Source fields

The trace paths start at the root of this JSON. Aspect references within chart start at chart.

```
{
  "body": "Venus",
  "longitude": 4.427436087322974,
  "longitudeRef": "/chart/positions/3/longitude",
  "ascendant": 307.7347386321086,
  "ascendantRef": "/chart/angles/ascendant",
  "wholeSign": {
    "house": 3,
    "houseRef": "/comparison/positions/3/wholeSignHouse",
    "firstCusp": 300,
    "firstCuspRef": "/comparison/wholeSignCusps/0/longitude",
    "intervalHouse": 3,
    "formulaHouse": 3,
    "arcDegrees": 64.42743608732297,
    "nearestCuspDegrees": 4.427436087322974,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 0,
      "endExclusive": 30,
      "startRef": "/comparison/wholeSignCusps/2/longitude",
      "endRef": "/comparison/wholeSignCusps/3/longitude"
    }
  },
  "equal": {
    "house": 2,
    "houseRef": "/comparison/positions/3/equalHouse",
    "firstCusp": 307.7347386321086,
    "firstCuspRef": "/comparison/equalCusps/0/longitude",
    "intervalHouse": 2,
    "formulaHouse": 2,
    "arcDegrees": 56.692697455214386,
    "nearestCuspDegrees": 3.307302544785614,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 337.7347386321086,
      "endExclusive": 7.734738632108588,
      "startRef": "/comparison/equalCusps/1/longitude",
      "endRef": "/comparison/equalCusps/2/longitude"
    }
  },
  "changed": true
}
```

## How the houses are calculated

Compare how far each point is into its own sign. When a body is fewer degrees into its sign than the Ascendant is into the rising sign, it goes to the preceding equal house. The house before 1 is 12. Use full precision near a boundary.

A is the Ascendant, L is the body’s longitude and h runs from 1 to 12. All angles are in degrees. The eastern intersection of the horizon and the ecliptic sets A. The Midheaven is computed separately and can differ from cusp 10.

```
wrap(x) = ((x % 360) + 360) % 360
Whole sign · B = 30 × floor(A / 30)
Equal · B = A
cusp(h) = wrap(B + 30 × (h − 1))
house(L) = 1 + floor(wrap(L − cusp(1)) / 30)
```

## I only know the UTC instant

Turn off location. All ten geocentric longitudes, motions and aspects stay available. The Ascendant, Midheaven and houses are unavailable. Entering two zeros specifies a point on the equator at the prime meridian.

The form accepts Gregorian UTC dates from 1900 through 2099. Use decimal degrees with north and east positive. Latitude must lie strictly between −90° and +90°. Longitude includes both −180° and +180°. An indeterminate eastern intersection stops a located calculation.

### Date line

At latitude 5° N, 1 January 2024 at 00:25 UTC+14:00 and 31 December 2023 at 00:25 UTC−10:00 both give 31 December at 10:25 UTC. Try +180° and −180° at that instant. Both represent one meridian and give the same placements. Four bodies change houses between systems.

## When four decimal places hide a crossing

Keep the Taipei example’s UTC instant and set latitude to 0°. At 166.5794380492573° E and 166.5794400492573° E the reader displays 4.4274° for both Ascendants. Venus falls in equal house 1 at the first point and 12 at the second. These two constructed points test arithmetic.

A point on a cusp belongs to the house starting there. At 360° start again at 0°. The table truncates longitudes to four decimals. The calculation retains the engine values and checks the intervals separately. At floating-point limits these checks can disagree. A 0.0001° proximity warning measures display precision only.

## Try one of 336 public charts

The 168 synthetic pairs include 232 UTC instants. Some pairs change only a Chinese calendar setting. Keeping both sides gives 336 rows. Grouping by instant, latitude and longitude gives 288 distinct charts. Each contributes ten placements.

| Inputs | Charts | Placements | Changed | Same house |
| --- | --- | --- | --- | --- |
| All rows | 336 | 3360 | 1659 | 1701 |
| Distinct | 288 | 2880 | 1375 | 1505 |

Of the 336 rows, 42 keep every placement, including FPX-007-A. Another 37 change all ten, including FPX-001-A. These counts describe this collection only.

Using stored Skyfield and DE421 reference values for the Ascendant, Sun and Moon gives the same houses in all 1,344 checks across both systems. The other eight bodies have engine and interval checks only. This tests placement arithmetic. It does not establish predictive accuracy.

## Sources and offline use

Calculations use the tropical zodiac and the geocentric true ecliptic of date. The five major aspect types use a 6° orb. The original reader keeps whole-sign houses. Equal houses here provide an additional comparison. No reading or pattern is recalculated for equal houses.

Save this page as HTML only before entering personal details. Open that file in a modern browser with JavaScript enabled. Calculations need no connection. Switching language opens another page and starts with the Taipei example.

Run from the source directory with Node.js 20+ and the locked dependencies installed.

```
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
node experiments/house-comparison/run.mjs < experiments/house-comparison/instant.json
node experiments/house-comparison/verify.mjs
```

FatePal contributors adapted the synthetic times and coordinates from Chart Pairs 1.0.0 into these house comparisons. Data and explanations credit FatePal contributors, OpenFate Engineering, OpenFate and Donald Cross under CC BY 4.0. Software uses the MIT license.

[Source code](https://github.com/PRCrecluse/fatepal/tree/main/experiments/house-comparison) · [JSON](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/observations.json) · [CSV](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/placements.csv) · [Chart Pairs 1.0.0](https://prcrecluse.github.io/fatepal/data/) · [Position checks](https://prcrecluse.github.io/fatepal/verification/) · [Check a local time](https://prcrecluse.github.io/fatepal/birth-time/) · [OpenFate 0.3.0](https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6) · [Astronomy Engine 2.1.19](https://github.com/cosinekitty/astronomy) · [NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

