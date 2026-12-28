// The chart clock and a solar term instant answer different questions.
// Never substitute a month pillar into a report built from the original pillars.
import lunar from 'lunar-javascript'

export const appVersion = '1.2.0'
// The original 336 independent timing checks remain frozen at their own version.
export const verificationVersion = '1.1.0'
export const auditURL = 'https://prcrecluse.github.io/fatepal/verification/'

function asUTC(jie) {
  const wall = jie.getSolar().toYmdHms().replace(' ', 'T')
  return {
    name: jie.getName(),
    utc: new Date(wall + '+08:00').toISOString().replace('.000Z', 'Z'),
  }
}

/** Read the term table at the same instant expressed in the table's UTC+8 clock. */
export function timingAudit({ instant, pillars, baziClock, ziweiClock }, timing) {
  const [year, month] = pillars.split(' ')
  const base = {
    instant,
    chartTerms: { year, month },
    baziClock,
    ziweiClock,
    clockDeltaSeconds: (Date.parse(ziweiClock + 'Z') - Date.parse(baziClock + 'Z')) / 1000,
    ...(timing
      ? {
          onset: {
            status: timing.status,
            ...(timing.reason ? { reason: timing.reason } : {}),
            ...(timing.fallbackVersion ? { fallback: timing.fallbackVersion } : {}),
          },
        }
      : {}),
  }
  const epoch = Date.parse(instant)
  const c = new Date(epoch + 8 * 3600000)
  const calendar = lunar.Solar.fromYmdHms(
    c.getUTCFullYear(),
    c.getUTCMonth() + 1,
    c.getUTCDate(),
    c.getUTCHours(),
    c.getUTCMinutes(),
    c.getUTCSeconds(),
  ).getLunar()
  const atInstant = {
    year: calendar.getYearInGanZhiExact(),
    month: calendar.getMonthInGanZhiExact(),
  }
  const different = Object.keys(atInstant).filter((key) => atInstant[key] !== base.chartTerms[key])
  const result = { ...base, atInstant, different, table: 'lunar-javascript 1.7.7, UTC+08:00' }
  if (different.length) {
    const nearby = [asUTC(calendar.getPrevJie()), asUTC(calendar.getNextJie())]
    nearby.sort((a, b) => Math.abs(Date.parse(a.utc) - epoch) - Math.abs(Date.parse(b.utc) - epoch))
    result.nearestJie = nearby[0]
    result.scope =
      'This reading uses chartTerms. Treat the alternative year or month as a comparison only. Do not mix the two sets of derived values.'
  }
  return result
}

export function reportTiming([bazi, ziwei]) {
  const { clockDateTime: ziweiClock, instant } = ziwei.timing
  const { trueSolarDateTime, fourPillars: pillars, daYun } = bazi.chart
  const baziClock = trueSolarDateTime?.replace(' ', 'T') || ziweiClock
  return timingAudit({ instant, pillars, baziClock, ziweiClock }, daYun?.timing)
}
