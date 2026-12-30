// SPDX-License-Identifier: MIT
// Only public test cases can be represented. No names or user-entered values.
export const pad = n => String(n).padStart(2, '0')
export const fullTime = time => time.replace(':', '')
export const codeOf = (id, time, profile, chapter = null) =>
  '#repeat=' + id + '-' + fullTime(time) + '-' + profile + (chapter == null ? '' : '-' + pad(chapter + 1))
export const offsetText = off =>
  'UTC' + (off < 0 ? '−' : '+') + pad(Math.floor(Math.abs(off))) + ':' + pad(Math.round(Math.abs(off % 1) * 60))

export function locate(db, hash, initialLanguage) {
  const match = /^#repeat=(FPX-\d{3})-(\d\d)(\d\d)-(solar_00|civil_00)(?:-(0[1-9]|[12]\d|3\d))?(?:~(en|zh))?$/.exec(hash)
  if (!match || match[0] !== hash) return null
  const [,id,h,m,clock,index,notes] = match
  const e = db.events.findIndex(v => v.id === id)
  if (e < 0) return null
  const slot = db.events[e].rows.findIndex(v => v[0] === h + ':' + m)
  if (slot < 0) return null
  return {
    e, slot, profile: db.clocks.indexOf(clock),
    chapter: index ? Number(index) - 1 : null,
    language: notes ? Number(notes === 'zh') : initialLanguage,
  }
}

export function study(db, state) {
  const { e, slot, profile, chapter, language } = state
  const event = db.events[e]
  const [time, sky, [civil,solar]] = event.rows[slot]
  const [values, code] = profile === 0 ? civil : solar
  const charts = values.map(([bazi,ziwei,k,ref],i) => {
    const [pillars,life,body] = db.charts[k].split('|')
    const [utc,ascendant,sign,midheaven] = sky[i]
    return {utc,bazi,ziwei,pillars,life,body,ascendant,sign,midheaven,ref}
  })
  const flags = db.flags[code[language]]
  const focus = chapter ?? [flags.indexOf('E'),flags.search(/[^.]/),0].find(i => i !== -1)
  const count = [...flags].reduce(([w,c,o],v) =>
    [w + Number(v === 'B' || v === 'T'), c + Number(v === 'B' || v === 'E'), o + Number(v === 'E')],
    [0,0,0])
  const clock = db.clocks[profile]
  const raw = codeOf(event.id,time,clock)
  const link = codeOf(event.id,time,clock,chapter)
  const fragment = defaultLanguage => link + (language === defaultLanguage ? '' : language ? '~zh' : '~en')
  return {event, time, charts, code, flags, focus, count, raw, link, fragment, clock}
}

export function strip(db, event, profile) {
  const hours = [], signs = []
  for (const [,sky,versions] of event.rows) {
    const [a,b] = versions[profile][0].map(v => db.charts[v[2]].split('|')[0].split(' ')[3])
    hours.push(a !== b)
    signs.push(sky[0][2] !== sky[1][2])
  }
  return [hours,signs]
}

export function segments(event, values) {
  const results = []
  let start = 0
  for (let i = 0; i < values.length; i++) {
    if (i > 0 && !values[i-1]) start = i
    if (values[i] && !values[i+1]) {
      const a = event.rows[start][0]
      results.push({ start, end:i, text:i === start ? a : a + '–' + event.rows[i][0] })
    }
  }
  return results
}

export function record(db, state, url) {
  const {event,time,clock,charts,code} = study(db,state)
  const { rows, ...window } = event
  const [a,b] = [event.earlier_offset,event.later_offset]
  return {
    version:db.version, url, id:event.id, time, profile:clock, sample:time === event.sample, window,
    sides: charts.map((c,i) => ({
      side:'AB'[i], offset:[a,b][i], utc:c.utc, bazi_clock:event.date + 'T' + c.bazi,
      ziwei_clock:event.date + 'T' + c.ziwei, placement_date:event.date, pillars:c.pillars,
      life:c.life, body:c.body, ascendant:c.ascendant, rising:db.signs[c.sign], midheaven:c.midheaven,
      instant_based_month_pillar:c.ref || c.pillars.split(' ')[1],
    })),
    selected_chapter: state.chapter == null ? null : db.chapters[state.chapter],
    selected_reading: state.language === 0 ? 'en' : 'zh',
    legend: {'.':'unchanged', B:'text and citations', E:'citations only', T:'text only'},
    chapters: db.chapters.map((id,i) => ({id, en:db.flags[code[0]][i], zh:db.flags[code[1]][i]})),
    source:db.source,
  }
}
