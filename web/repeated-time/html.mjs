// SPDX-License-Identifier: MIT
import { pad, offsetText, segments } from './model.mjs'
// Shared initial and interactive rendering. All text comes from a checked locale
// or from a member of the frozen public dataset.
export const escapeText = x => String(x)
  .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const symbols = { '.':'=', B:'◆', E:'◈', T:'△' }
export const types = ['.','B','E','T']
export const stateLabel = (t,v) => t.status[types.indexOf(v)]
export const cityOf = (t, e) => t.cities[Math.floor(e/4)]
export const cjk = code => /^(?:zh|ja|ko)/.test(code)
export const itemNames = t => [...t.chapterA, ...t.chapterB, ...t.chapterC]

export function caption(t, state, view) {
  const {event,time} = view
  return [cityOf(t,state.e),event.date,time,t.inputs[4 + state.profile]].join(' · ')
}

export function times(t, view) {
  const {event, charts, time} = view
  const offsets = [event.earlier_offset,event.later_offset]
  const gap = Math.round((offsets[0]-offsets[1])*60)
  const divider = `<span class="gap"><strong>${gap}</strong> ${escapeText(t.labels[2])}</span>`
  return charts.map((c,i) => `<div class="moment">
    <div class="seq"><b>${'AB'[i]}</b> ${escapeText(t.labels[i])}</div>
    <div class="wall">${time}</div>
    <div class="zone" title="${escapeText(t.labels[3])}">${offsetText(offsets[i])}</div>
    <div class="utc"><span>${c.utc.slice(0,10)}</span> <b>${c.utc.slice(11,16)} UTC</b></div>
  </div>`).join(divider)
}

export function fieldRows(t, view) {
  const {charts,event} = view
  const formatters = [
    c => c.bazi, c => c.ziwei, c => c.pillars, c => c.life, c => c.body,
    c => c.ascendant.toFixed(4) + '°', c => t.signs[c.sign],
    c => c.midheaven.toFixed(4) + '°', () => event.date,
  ]
  return formatters.map((format,i) => {
    const values = charts.map(format)
    const different = values[0] !== values[1]
    const cls = [different ? 'different' : 'equal', i === 2 ? 'pillars' : '', i === 6 ? 'word' : ''].join(' ').trim()
    const pieces = values.map((value,side) => {
      if (i !== 2) return escapeText(value)
      const opposite = values[1-side].split(' ')
      return value.split(' ').map((pair,k) => {
        const tag = pair !== opposite[k] ? 'mark' : 'span'
        return `<${tag} lang="zh">${escapeText(pair)}</${tag}>`
      }).join(' ')
    })
    return `<tr class="${cls}"><th scope="row"><span class="symbol" aria-hidden="true">${different?'≠':'='}</span><span class="sr">${escapeText(t.labels[different?6:5])} · </span>${escapeText(t.fields[i+1])}</th>${pieces.map(piece=>`<td>${piece}</td>`).join('')}</tr>`
  }).join('\n')
}

export function rowsOfStrip(t, view, bands, slot) {
  const {event} = view
  return bands.map((bits,i) => {
    const total = bits.filter(Boolean).length
    const label = t.matrix[i+1]
    const spans = segments(event,bits)
    const range = spans.length ? spans.map(r=>r.text).join(' · ') : t.labels[5]
    const rects = bits.map((value,k) =>
      `<rect x="${k*10+0.4}" y="4" width="9.2" height="11" rx="1" class="${value?'on':'off'}"/>`).join('')
    const x = slot*10
    return `<div class="band">
      <div class="bandlabel"><b>${escapeText(label)}</b><span>${escapeText(range)}</span><strong>${total} / ${bits.length}</strong></div>
      <svg aria-hidden="true" viewBox="0 0 ${bits.length*10} 19" preserveAspectRatio="none">${rects}<rect x="${x+0.5}" y="1" width="9" height="17" rx="2" class="pointer"/></svg>
    </div>`
  }).join('')
}

export function editionLinks(t, state, view) {
  const key = state.language
  const report = t.reports[key]
  const n = view.focus
  return {
    name: itemNames(t)[n], label: stateLabel(t,view.flags[n]),
    report, chapter: report.url + view.raw + '-' + pad(n+1),
    reports: report.url + view.raw, section:t.systems[Math.floor(n/13)],
  }
}
