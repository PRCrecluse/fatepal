# Seven ways to compare two natal charts

All examples use the [version 1.0.0 fixtures](../data/pairs.jsonl). Run `node src/cli.mjs case FPX-001` from the installed repository, substituting any ID below. Each record specifies both complete inputs. Longitude is east-positive, latitude north-positive, UTC offsets are hours east of UTC and all reported zodiac longitudes are decimal degrees from 0° Aries.

## FPX-001

**Why can the day pillar change while the hour pillar stays the same?**

At 23:55 on 2024-02-29, UTC+08:00, the midnight convention keeps 癸亥 for the day. Moving the boundary to 23:00 gives 甲子. The pinned BaZi implementation gives 甲子 for the hour under both settings. Compare `left.day` and `right.day` before interpreting the repeated hour. Another tradition may also change how the hour stem is derived.

For Zi Wei, the local clock is identical but the date used to place stars advances from February 29 to March 1. In the Western chart, both inputs still identify 15:55 UTC on February 29. The Ascendant remains 237.9188°.

[Check the 22:59, 23:00, 23:59 and midnight controls](https://fatepal.ai/en/learn/calendar/zi-hour-rollover).

## FPX-025

**How can a 01:04 record fall in the Zi hour?**

The civil reading is 01:04 on 2024-02-29, at 115° E with UTC+08:00. The zone meridian is 120° E. At four minutes per degree, longitude contributes −20 minutes. With the engine's equation of time, the apparent clock shows 00:31:26 and the hour pillar moves from 癸丑 to 壬子. Toggle `solar` only once. Do not feed the corrected clock back into the solar calculation.

This switch changed the hour pillar in 14 of the 24 test pairs. In the other ten the correction did not cross an hour-branch boundary.

[Work through the two components of solar correction](https://fatepal.ai/en/learn/calendar/mean-apparent-solar-time).

## FPX-049

**How do I handle a repeated birth time?**

The IANA zone `America/New_York` gives two UTC candidates for 2021-11-07 at 01:30. At UTC−04:00 the time is 05:30 UTC. At UTC−05:00 it is 06:30 UTC. For the fixed coordinates, the Ascendant moves from 152.4349° to 164.2864°. The BaZi hour is 乙丑 on both civil clocks.

```sh
node src/cli.mjs time 2021-11-07T01:30 America/New_York
node src/cli.mjs time 2021-03-14T02:30 America/New_York
```

The second command returns a gap and no candidates. Keep the uncertainty in the source record rather than silently advancing it. [Follow the UTC conversion steps](https://fatepal.ai/en/learn/calendar/birth-time-zone-conversion).

## FPX-065

**Must a rollback be exactly an hour?**

On 2021-04-04 at 01:45 in `Australia/Lord_Howe`, the offsets are +11:00 and +10:30. The two UTC values on April 3 are 14:45 and 15:15. Code that simply subtracts one hour would invent a third instant. This is a second control for the repeated-time experiment.

### A second check for FPX-049 and FPX-053

On 7 November 2021 both instants in each city fall after the November solar term. The chart clock and the term table use different time scales. See the [worked month comparison](../verification/README.md) before citing a month or luck-cycle estimate.

## FPX-073

**When does a one-minute difference move the hour pillar?**

Moving from 00:59 to 01:00 on the leap-day fixture crosses from 子 to 丑. The same day now has 壬子 and 癸丑 for its two hour observations. Use the [hour-pillar table](https://fatepal.ai/en/learn/bazi-basics/hour-pillar) to check the branch first and the stem second.

## FPX-099

**Can fifteen minutes change the rising sign?**

At 120° E and 30.25° N, the 2004-02-29 fixture shifts from 02:22 to 02:37 at UTC+08:00. The Ascendant moves from 268.8755° to 272.3361°, crossing 270° from Sagittarius into Capricorn. In FPX-097 the degree also changes but the sign stays fixed. Compare the sign field and numerical longitude separately.

[See how a sign crossing affects whole-sign houses](https://fatepal.ai/en/learn/ascendant-birth-time).

## FPX-121

**Does a new latitude move the Midheaven?**

In this geocentric model the same instant and longitude give the same Midheaven, 161.0221°. Moving from 10° N to 45° N changes the horizon. The Ascendant changes from 250.0475° to 234.7556°. The Sun and Moon keep their geocentric longitudes. This check does not validate every high-latitude house system.

## FPX-145

**How does longitude affect the Midheaven?**

With local civil time, latitude and offset fixed, the longitude changes from 111° E to 126° E. The Midheaven changes from 149.1038° to 165.0474°. A 15° change in geographic longitude need not give a 15° change in ecliptic longitude. [Follow the conversion from local sidereal angle](https://fatepal.ai/en/learn/midheaven-longitude).

## Reuse

[Cite the case, release and original engines](../NOTICE.md). For an audit, retain `version`, `a`, `b`, `zone` and the fields under discussion. Fields outside the summary can differ even when the summary is stable. See [the field definitions](../data/README.md) before comparing a different implementation.
