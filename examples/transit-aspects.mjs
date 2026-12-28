// node examples/transit-aspects.mjs en [same|edge|fold|passes|station|axes|all]
import { transitAspects, compareTransitAspects } from '../src/transit-aspects.mjs'
import { bracketTransitCrossings } from '../experiments/transit-aspects/crossings.mjs'
import { morning, afternoon, sharedTime, sunJupiter, edge, foldTargets, phaseTargets, plutoUranus,
  station, spring } from '../experiments/transit-aspects/cases.mjs'

const [lang = 'en', section = 'all'] = process.argv.slice(2)
const ix = ['en','zh-cn','zh-tw'].indexOf(lang)
const t = (...v) => v[ix] ?? v[1]
const line = (...v) => console.log(v.join(' · '))
const deg = (x) => x.toFixed(9) + '°'
const utc = (x) => x.replace('.000Z','Z')
const label = (s) => ({
  applying:t('applying','入相'), separating:t('separating','出相'),
  exact:t('exact model equality','模型数值相等','模型數值相等'),
  stationary:t('stationary','留'), retrograde:t('retrograde','逆行'),
  direct:t('direct','顺行','順行'), null:t('outside orb','容许度外','容許度外'),
})[s]
const get = (doc,path) => path.slice(1).split('/').reduce((o,k) => o[k], doc)
const ex = {
  same() {
    line('2002-12-01 13:00 UTC+08', t('Is the Sun moving toward or away from natal Jupiter?',
      '太阳正在接近还是离开本命木星？','太陽正在接近還是離開本命木星？'))
    const { left,right,comparison:c } = compareTransitAspects(morning,afternoon,sharedTime)
    line(t('In orb A / B / shared','命中 A / B / 共同','命中 A / B / 共同'),
      [left.counts.inOrb,right.counts.inOrb,c.shared.length].join(' / '),
      t('Shared contacts with different phases','入出相不同的共同相位'),c.phaseChanges.length)
    for (const [birth,doc] of [[morning,left],[afternoon,right]]) {
      const row = doc.rows.find((d) => d.id === 'Sun:conjunction:Jupiter')
      const [a,b] = row.refs.map((p) => get(doc,p))
      line(birth.time, row.id, deg(a), deg(b), 'Δ ' + deg(row.deviationDeg), label(row.phase))
      const { left:l,right:r } = bracketTransitCrossings(birth,sunJupiter).brackets[0]
      line(t('Model crossing in UTC','模型过点的 UTC 区间','模型通過的 UTC 區間'),l.utc,r.utc)
    }
    line(t('Only the birth time changes. Each natal Jupiter is held fixed.',
      '这里只改变出生时分。每侧的本命木星固定在出生时的黄经。','這裡只改出生時間。兩側各自固定本命木星出生時的黃經。'))
  },
  edge() {
    line(t('Which side of 6° is the Sun on?', '太阳与本命土星相距超过 6° 了吗？','太陽與本命土星相距超過 6° 了嗎？'))
    const show = (x) => Math.floor(x * 10000) / 10000
    for (const s of [50,51]) {
      const d = transitAspects(morning,edge(s)), r = d.rows[0]
      const [a,b] = r.refs.map((p) => get(d,p))
      line(utc(d.transit.instant), 'Sun ' + deg(a), 'Saturn ' + deg(b),
        t('short arc','短弧'), deg(r.separationDeg), label(r.phase))
      line(t('Using the four displayed decimals','若只用画面上的四位小数','若只用畫面上的四位小數'),
        show(a).toFixed(4),show(b).toFixed(4),deg(360 - show(b) + show(a)))
    }
    line(t('The full-precision longitudes cross the orb limit. Keep the extra digits for the calculation.',
      '入选时使用未截位的黄经。两秒的显示值相同，实际只有前一秒在容许度内。',
      '判定時使用未截位的黃經。兩秒的顯示值相同，實際只有前一秒在容許度內。'))
  },
  fold() {
    for (const [id,options] of [['FPX-049',foldTargets],['FPX-071',phaseTargets]]) {
      const { date,time,timeZone } = options[0]
      line(id,t('Repeated target time','重复的目标时刻','重複的查詢時間'),timeZone,date,time)
      for (const q of options) {
        const d = transitAspects(morning,q), r = d.rows[0]
        line('UTC' + (q.offset > 0 ? '+' : '') + q.offset,utc(d.transit.instant),r.id,
          'Δ ' + deg(r.deviationDeg),label(r.phase))
      }
    }
    line(t('Only the target clocks come from these pairs. Choose an occurrence using a separate record.',
      '只借用这两对的时间作查询。实际取哪一次，要另查记录。',
      '只借用這兩對的時間來查詢。要選哪一次，須另查紀錄。'))
  },
  passes() {
    const s = bracketTransitCrossings(morning,plutoUranus)
    line(t('How often did Pluto pass natal Uranus on this grid?',
      '日采样找到几次冥王星经过本命天王星？','按日取樣找到幾次冥王星通過本命天王星？'),
      s.from,s.until,s.brackets.length)
    for (const {left:l,right:r} of s.brackets)
      line(l.utc,r.utc,label(l.motion),label(l.phase) + ' → ' + label(r.phase))
    line(t('These UTC seconds bracket model crossings. The grid can miss a touch or a reversal.',
      '相邻 UTC 秒夹住模型过点。网格可能漏掉相切或短时间折返。',
      '相鄰的 UTC 秒夾住模型通過的位置。取樣可能漏掉相切或短時間折返。'))
  },
  station() {
    const d = transitAspects(morning,station), row = d.rows[0]
    line(utc(d.transit.instant),row.id,label(row.phase))
    line(t('Longitude speed','黄经速度','黃經速度'),row.speedDegPerDay.toFixed(12) + '°/d',
      t('Below the engine threshold of 0.00001°/d. Direction is withheld.',
        '低于引擎 0.00001°/日的阈值，暂不判入相或出相。','低於引擎 0.00001°/日的門檻，暫不判入相或出相。'))
  },
  axes() {
    const d = transitAspects(morning,spring)
    line(utc(d.transit.instant),t('Which natal angles does Uranus contact?',
      '天王星与本命上升、天顶各成什么相位？','天王星與本命上升、天頂各形成什麼相位？'))
    for (const r of d.rows.filter((v) => v.transit === 'Uranus' &&
      ['Ascendant','Midheaven'].includes(v.natal)))
      line(r.id,deg(r.separationDeg),'Δ ' + deg(r.deviationDeg),label(r.phase),r.refs[1])
    line(t('Coordinates locate the natal angles. A geocentric transit requires a target instant only.',
      '经纬度用来确定出生时的两轴。地心行运只需要确定目标瞬时。',
      '經緯度用來確定出生時的兩軸。地心行運只需要確定查詢瞬時。'))
  },
}
if (ix < 0 || process.argv.length > 4 || (section !== 'all' && !Object.hasOwn(ex,section)))
  throw TypeError('Use en, zh-cn or zh-tw and one of same, edge, fold, passes, station, axes or all.')
line(t('Synthetic birth','合成出生记录','模擬出生紀錄'),
  '1995-06-15 09:37 UTC+08','120°E 30°N',t('Orb 6°','容许度 6°','容許度 6°'))
for (const [key,run] of Object.entries(ex)) {
  if (section === key || section === 'all') { console.log(); run() }
}
console.log()
line(t('For checking chart geometry. No event forecasts.','仅核对盘面几何关系，不能预测事件。','僅核對盤面幾何關係，無法預測事件。'),
  'FatePal contributors · OpenFate · Astronomy Engine')
