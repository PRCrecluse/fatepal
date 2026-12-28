// MIT. Run in a fresh Node process. iztro keeps a process-wide school and locale.
import assert from 'node:assert/strict'

export const inputs = {
  A: { date: '1995-06-15', clock: '09:30', hourIndex: 5 },
  B: { date: '1995-06-15', clock: '11:30', hourIndex: 6 },
  C: { date: '1995-06-16', clock: '09:30', hourIndex: 5 },
}
const dates = ['2026-06-15', '2027-06-15']
const major = {
  紫微: 'Zi Wei',
  天机: 'Tian Ji',
  太阳: 'Tai Yang',
  武曲: 'Wu Qu',
  天同: 'Tian Tong',
  廉贞: 'Lian Zhen',
  天府: 'Tian Fu',
  太阴: 'Tai Yin',
  贪狼: 'Tan Lang',
  巨门: 'Ju Men',
  天相: 'Tian Xiang',
  天梁: 'Tian Liang',
  七杀: 'Qi Sha',
  破军: 'Po Jun',
}
const minor = {
  文昌: 'Wen Chang',
  文曲: 'Wen Qu',
  左辅: 'Zuo Fu',
  右弼: 'You Bi',
  天魁: 'Tian Kui',
  天钺: 'Tian Yue',
  禄存: 'Lu Cun',
  天马: 'Tian Ma',
  火星: 'Huo Xing',
  铃星: 'Ling Xing',
  擎羊: 'Qing Yang',
  陀罗: 'Tuo Luo',
  地空: 'Di Kong',
  地劫: 'Di Jie',
}
const palaces = {
  命宫: 'Life',
  兄弟: 'Siblings',
  夫妻: 'Spouse',
  子女: 'Children',
  财帛: 'Wealth',
  疾厄: 'Health',
  迁移: 'Travel',
  仆役: 'Friends',
  官禄: 'Career',
  田宅: 'Property',
  福德: 'Wellbeing',
  父母: 'Parents',
}
const marks = { 禄: 'Lu', 权: 'Quan', 科: 'Ke', 忌: 'Ji' }
const stems = {
  甲: 'Jia',
  乙: 'Yi',
  丙: 'Bing',
  丁: 'Ding',
  戊: 'Wu',
  己: 'Ji',
  庚: 'Geng',
  辛: 'Xin',
  壬: 'Ren',
  癸: 'Gui',
}
const branches = {
  子: 'Zi',
  丑: 'Chou',
  寅: 'Yin',
  卯: 'Mao',
  辰: 'Chen',
  巳: 'Si',
  午: 'Wu',
  未: 'Wei',
  申: 'Shen',
  酉: 'You',
  戌: 'Xu',
  亥: 'Hai',
}
const stars = { ...major, ...minor }
const slug = (name) => name.toLowerCase().replaceAll(' ', '')
const map = (obj, fn) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, fn(v, k)]))
const spot = (p) => ({ branch: p.earthlyBranch, palace: palaces[p.name] })
const field = (p) => ({ ...spot(p), major: p.majorStars.map((s) => major[s.name]) })
const detail = (p) => ({
  ...field(p),
  stem: p.heavenlyStem,
  minor: p.minorStars.map((s) => minor[s.name]),
})
const shift = (chart, p, steps) => chart.palaces[(p.index + steps) % 12]
function record(kind, id, data) {
  const path = '/learn/ziwei-' + id
  return {
    id,
    kind,
    ...data,
    sources: {
      zhHans: 'https://fatepal.ai' + path,
      zhHant: 'https://fatepal.ai/zh-tw' + path,
    },
  }
}

// Build an index by actual star occupancy. An empty opposite palace stays empty.
function indexChart(chart) {
  const index = new Map()
  assert.equal(chart.palaces.length, 12)
  assert.equal(new Set(chart.palaces.map((p) => p.name)).size, 12)
  for (const [i, p] of chart.palaces.entries()) {
    assert.equal(p.index, i)
    assert(palaces[p.name] && stems[p.heavenlyStem])
    assert.equal(p.earthlyBranch, Object.keys(branches)[(i + 2) % 12])
    for (const [list, names] of [
      [p.majorStars, major],
      [p.minorStars, minor],
    ]) {
      for (const s of list) {
        assert(names[s.name] && !index.has(s.name), s.name)
        index.set(s.name, { palace: p, star: s })
      }
    }
  }
  assert.equal(index.size, Object.keys(stars).length)
  return index
}

function difference(series, id) {
  const counts = { branchOnly: 0, palaceOnly: 0, both: 0, neither: 0 }
  for (const row of series) {
    const b = row.A.branch !== row[id].branch
    const p = row.A.palace !== row[id].palace
    counts[b ? (p ? 'both' : 'branchOnly') : p ? 'palaceOnly' : 'neither']++
  }
  return counts
}

export function calculate(iztro) {
  const { astro, util } = iztro
  const options = astro.getConfig()
  assert.equal(options.algorithm, 'default', 'Use a fresh process with the default iztro profile')
  assert.deepEqual(options.mutagens, {})
  assert.deepEqual(options.brightness, {})
  assert.deepEqual(
    [options.yearDivide, options.ageDivide, options.horoscopeDivide, options.dayDivide],
    ['normal', 'normal', 'normal', 'forward'],
  )
  const charts = map(inputs, (x) => astro.bySolar(x.date, x.hourIndex, '女', true, 'zh-CN'))
  const index = map(charts, indexChart)
  const positions = (name) => map(index, (ix) => spot(ix.get(name).palace))
  const birthStem = charts.A.rawDates.chineseDate.yearly[0]
  const carriers = (stem) => util.getMutagensByHeavenlyStem(stem)
  function assignments(list) {
    assert.equal(new Set(list).size, 4)
    return Object.fromEntries(
      Object.values(marks).map((label, i) => {
        assert(stars[list[i]])
        return [label, stars[list[i]]]
      }),
    )
  }

  const birthMarks = Object.entries(assignments(carriers(birthStem)))
  for (const [key, chart] of Object.entries(charts)) {
    assert.equal(chart.rawDates.chineseDate.yearly[0], birthStem)
    for (const [name, { star }] of index[key]) {
      const actual = marks[star.mutagen] ?? null
      const expected = birthMarks.find(([, s]) => s === stars[name])?.[0] ?? null
      assert.equal(actual, expected, key + ' ' + name)
    }
  }
  const auxiliary = {
    天机: ['禄存'],
    天梁: ['文昌', '文曲'],
    太阴: ['文昌', '天马'],
    武曲: ['天魁'],
  }
  const starCases = Object.entries(major).map(([name, star]) => {
    const id = 'star-' + ({ 太阳: 'sun', 太阴: 'moon' }[name] || slug(star))
    const trace = map(charts, (chart, key) => {
      const { palace: p, star: item } = index[key].get(name)
      const opposite = shift(chart, p, 6)
      const point = {
        ...field(p),
        birthMark: marks[item.mutagen] ?? null,
        opposite: field(opposite),
      }
      if (name === '天相') point.neighbors = [11, 1].map((n) => field(shift(chart, p, n)))
      if (name === '贪狼') point.trines = [4, 8].map((n) => field(shift(chart, p, n)))
      return point
    })
    const follow = Object.fromEntries((auxiliary[name] || []).map((n) => [minor[n], positions(n)]))
    return record('star', id, { star, trace, ...(auxiliary[name] && { follow }) })
  })

  const stemCases = Object.entries(stems).map(([stem, label]) => {
    const names = carriers(stem)
    const targets = map(assignments(names), (star, mark) => {
      const name = names[Object.values(marks).indexOf(mark)]
      return { star, group: major[name] ? 'major' : 'minor', trace: positions(name) }
    })
    const origins = map(charts, (chart, key) => {
      const starts = chart.palaces.filter((p) => p.heavenlyStem === stem)
      assert(starts.length)
      for (const p of starts) {
        // Cross-check a search by carrier against the engine's origin-specific method.
        assert.deepEqual(
          chart.palace(p.index).mutagedPlaces().map(spot),
          Object.values(targets).map((x) => x.trace[key]),
        )
      }
      return starts.map(spot)
    })
    return record('stem', 'flying-' + slug(label), { stem, origins, targets })
  })

  const palaceCases = Object.entries(palaces)
    .filter(([, name]) => !['Life', 'Spouse', 'Wealth'].includes(name))
    .map(([name, palace]) => {
      const a = charts.A.palaces.find((p) => p.name === name)
      const sameName = charts.B.palaces.find((p) => p.name === name)
      return record('palace', slug(palace) + '-palace', {
        palace,
        A: {
          center: detail(a),
          trines: [4, 8].map((n) => detail(shift(charts.A, a, n))),
          opposite: detail(shift(charts.A, a, 6)),
        },
        B: { sameName: detail(sameName), sameBranch: detail(charts.B.palaces[a.index]) },
      })
    })

  const natal = charts.A
  const mao = natal.palaces.find((p) => p.earthlyBranch === '卯')
  const times = dates.map((day) => natal.horoscope(day, inputs.A.hourIndex))
  const layers = [
    {
      layer: 'birth',
      heavenlyStem: birthStem,
      mutagen: carriers(birthStem),
      palaceNames: natal.palaces.map((p) => p.name),
      index: natal.palaces.findIndex((p) => p.name === '命宫'),
    },
    { ...times[0].decadal, layer: 'decade' },
    ...times.map((t, i) => ({ ...t.yearly, layer: dates[i] })),
  ]
  for (const key of ['index', 'heavenlyStem', 'palaceNames', 'mutagen'])
    assert.deepEqual(times[0].decadal[key], times[1].decadal[key])
  const overlay = record('layer', 'decadal-overlay', {
    fixed: field(mao),
    trace: layers.map((l) => {
      assert.equal(l.palaceNames[l.index], '命宫')
      if (l.layer !== 'birth') assert.equal(l.earthlyBranch, natal.palaces[l.index].earthlyBranch)
      const life = natal.palaces[l.index]
      return {
        layer: l.layer,
        lifeBranch: life.earthlyBranch,
        natalMajorAtLife: field(life).major,
        palaceAtMao: palaces[l.palaceNames[mao.index]],
      }
    }),
  })
  const annual = record('layer', 'annual-mutagen-layers', {
    trace: layers.map(({ layer, heavenlyStem: stem, mutagen }) => {
      assert.deepEqual(mutagen, carriers(stem))
      return { layer, stem, carriers: assignments(mutagen) }
    }),
  })
  const cases = [...starCases, ...stemCases, ...palaceCases, overlay, annual]
  assert.equal(new Set(cases.map((c) => c.id)).size, 35)
  const targets = stemCases.flatMap((c) => Object.values(c.targets))
  const minorStarTrace = Object.fromEntries(
    Object.entries(minor).map(([name, label]) => [label, positions(name)]),
  )
  const contrasts = map({ hour: 'B', date: 'C' }, (to) => ({
    from: 'A',
    to,
    majorStars: difference(
      starCases.map((c) => c.trace),
      to,
    ),
    minorStars: difference(Object.values(minorStarTrace), to),
    stemMarkerPairs: difference(
      targets.map((x) => x.trace),
      to,
    ),
  }))
  const brightness = map(index, (ix) =>
    map(major, (_, name) => ix.get(name).star.brightness ?? null),
  )
  return { cases, contrasts, brightness, minorStarTrace }
}

export const summary = (result) => ({
  study: '1.0.0',
  engine: 'iztro 2.5.8',
  algorithm: 'default',
  table: 'default',
  clock: 'local civil',
  gender: 'female',
  inputs,
  annualDates: dates,
  annualHourIndex: inputs.A.hourIndex,
  cases: result.cases.length,
  contrasts: result.contrasts,
  minorStarTrace: result.minorStarTrace,
  glossary: { major, minor, palaces, branches, stems, marks },
})
