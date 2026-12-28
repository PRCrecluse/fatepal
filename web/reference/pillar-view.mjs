import {
  stems,
  branches,
  stemIds,
  branchIds,
  cycle,
  tenGod,
  describe,
  gods,
  godNames,
  stages,
  phases,
  inspect,
} from '../../experiments/pillars/rules.mjs'
export const esc = (x) =>
  String(x).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const tr = {
  财: '財',
  伤: '傷',
  杀: '殺',
  长: '長',
  带: '帶',
  临: '臨',
  绝: '絕',
  养: '養',
  炉: '爐',
  剑: '劍',
  锋: '鋒',
  头: '頭',
  涧: '澗',
  蜡: '蠟',
  杨: '楊',
  灯: '燈',
  驿: '驛',
  钗: '釵',
  钏: '釧',
  沥: '瀝',
  榴: '榴',
}
const stageNames = [
  'Chang Sheng',
  'Mu Yu',
  'Guan Dai',
  'Lin Guan',
  'Di Wang',
  'Shuai',
  'Bing',
  'Si',
  'Mu',
  'Jue',
  'Tai',
  'Yang',
]
export const local = (t, c) => (t.i === 2 ? [...c].map((s) => tr[s] || s).join('') : c)
export const stage = (t, c) => (t.i ? local(t, c) : stageNames[stages.indexOf(c)] + ' · ' + c)
const sounds = [
  'Hai Zhong Jin',
  'Lu Zhong Huo',
  'Da Lin Mu',
  'Lu Pang Tu',
  'Jian Feng Jin',
  'Shan Tou Huo',
  'Jian Xia Shui',
  'Cheng Tou Tu',
  'Bai La Jin',
  'Yang Liu Mu',
  'Quan Zhong Shui',
  'Wu Shang Tu',
  'Pi Li Huo',
  'Song Bai Mu',
  'Chang Liu Shui',
  'Sha Zhong Jin',
  'Shan Xia Huo',
  'Ping Di Mu',
  'Bi Shang Tu',
  'Jin Bo Jin',
  'Fu Deng Huo',
  'Tian He Shui',
  'Da Yi Tu',
  'Chai Chuan Jin',
  'Sang Zhe Mu',
  'Da Xi Shui',
  'Sha Zhong Tu',
  'Tian Shang Huo',
  'Shi Liu Mu',
  'Da Hai Shui',
]
export const sound = (t, r) =>
  t.i ? local(t, r.naYin) : sounds[Math.floor((r.position - 1) / 2)] + ' · ' + r.naYin
const cap = (s) => s[0].toUpperCase() + s.slice(1)
export function glyph(t, c) {
  if (t.i) return c
  return [...c]
    .map((g) => cap(stems.includes(g) ? stemIds[stems.indexOf(g)] : branchIds[branches.indexOf(g)]) + ' ' + g)
    .join(' ')
}
export function god(t, c) {
  if (c === '日主') return t.master
  return t.i ? local(t, c) : godNames[gods.indexOf(c)] + ' · ' + c
}
function quality(t, c) {
  const a = describe(c)
  return t.raw[a.polarity === 'yang' ? 0 : 1] + (t.i ? '' : ' ') + t.order[phases.indexOf(a.element)]
}
export const phaseIndex = (c) => phases.indexOf(describe(c).element)
export function parseId(value) {
  const match = /^#?(?:FPB-)(JIA|YI|BING|DING|WU|JI|GENG|XIN|REN|GUI)-(0[1-9]|[1-5]\d|60)$/.exec(value)
  return match ? inspect(stems[stemIds.indexOf(match[1].toLowerCase())], cycle[Number(match[2]) - 1]) : null
}

export function draw(t, r, example) {
  const d = r.day,
    s = r.pillar[0],
    b = r.pillar[1]
  const rel = tenGod(d, s)
  const coin = (char, label) =>
    `<div class="coin"><small>${esc(label)}</small><b class="c${phaseIndex(char)}" lang="zh">${char}</b><span>${t.i ? '' : cap(stemIds[stems.indexOf(char)]) + ' · '}${quality(t, char)}</span></div>`
  const pair = (a, b) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`
  const left = `<div class="formula">
 <div class="label">${t.step}</div>
 <div class="coins">${coin(d, t.day)}<div class="connector"><span>${esc(t.relation[rel.distance])}</span><svg viewBox="0 0 120 12" aria-hidden="true"><path d="M1 6h116m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span>${rel.samePolarity ? t.same : t.different}</span></div>${coin(s, t.role)}</div>
 <div class="name">${god(t, r.visible)}</div>
 <ol class="wheel" aria-label="${esc(t.flow)}">${t.order
   .map((_, i) => {
     const n = (i + phaseIndex(d)) % 5
     return (
       '<li class="c' +
       n +
       (i === rel.distance ? ' lit' : '') +
       (i === 0 ? ' anchor' : '') +
       '"><span>' +
       i +
       '</span>' +
       esc(t.order[n]) +
       '</li>'
     )
   })
   .join('')}</ol>
 <div class="formula-foot">${esc(t.gap)} ${rel.distance} · ${esc(t.relation[rel.distance])} · ${rel.samePolarity ? t.same : t.different}</div></div>`
  const group = `<div class="inside"><div class="label">${t.hidden} · ${glyph(t, b)}</div>
 <ul class="layers">${r.hidden
   .map((a) => {
     const y = tenGod(d, a.stem)
     return `<li><b class="c${phaseIndex(a.stem)}" lang="zh">${a.stem}</b><div><strong>${esc(god(t, y.label))}</strong><span>${t.i ? '' : cap(stemIds[stems.indexOf(a.stem)]) + ' · '}${quality(t, a.stem)} · ${t.relation[y.distance]}</span></div><small>${a.main ? t.main : t.other}</small></li>`
   })
   .join('')}</ul>
 <dl class="basis">${pair(t.stage, stage(t, r.stage))}${pair(t.na, sound(t, r))}${pair(t.xun, r.xun)}${pair(t.void, r.voidBranches)}</dl>
 <p class="remark">${esc(t.stage)} · ${glyph(t, r.origin)} → ${glyph(t, b)} · ${t.direction[r.direction === 1 ? 0 : 1]}</p>
 </div>`
  return `<div class="panes">${left}${group}</div>
 <div class="dated"><div><span class="label">${esc(t.sample)}</span>
 <div class="date-content"><time datetime="${example.date}">${example.date}</time><strong lang="zh">${example.pillars}</strong></div>
 <p>${esc(t.noon)}</p></div>
 <div class="prooflink"><button type="button" class="quiet on" id="use">${esc(t.use)} <span aria-hidden="true">↓</span></button><a href="https://github.com/PRCrecluse/fatepal/blob/main/experiments/pillars/lookups.jsonl#L${stems.indexOf(r.day) * 60 + r.position}" id="source-row">${esc(t.evidence)} ↗</a></div></div>`
}
export function chartHTML(t, rows) {
  return rows
    .map(
      (r, i) => `<article>
 <div><small>${esc(t.slots[i])}</small><a href="#${r.id}" class="bring" data-lookup="${r.id}" aria-label="${esc(t.slots[i] + ' ' + glyph(t, r.pillar) + ' · ' + t.step)}"><b lang="zh">${r.pillar}</b><span aria-hidden="true">↗</span></a></div>
 <strong>${esc(god(t, r.displayRole))}</strong>
 <dl><dt>${esc(t.hidden)}</dt><dd>${r.hidden.map((h) => '<span>' + h.stem + ' · ' + esc(god(t, h.label)) + '</span>').join('')}</dd>
 <dt>${t.stage}</dt><dd>${esc(stage(t, r.stage))}</dd><dt>${t.na}</dt><dd>${esc(sound(t, r))}</dd></dl>
 </article>`,
    )
    .join('')
}

export function chartMarkdown(t, rows, root) {
  const text = ['# FatePal · ' + t.down, '', t.day + ' · ' + glyph(t, rows[2].day), '', t.self, '']
  for (const [i, r] of rows.entries()) {
    text.push(
      '## ' + t.slots[i] + ' · ' + r.pillar,
      '',
      '- ' + t.role + ' · ' + god(t, r.displayRole),
      '- ' +
        t.hidden +
        ' · ' +
        r.hidden.map((x) => x.stem + ' ' + god(t, x.label) + (x.main ? ' (' + t.main + ')' : '')).join(' / '),
      '- ' + t.stage + ' · ' + stage(t, r.stage),
      '- ' + t.na + ' · ' + sound(t, r),
      '- ' + t.xun + ' · ' + r.xun + ' · ' + t.void + ' · ' + r.voidBranches,
      '- [' + r.id + '](' + root + '#' + r.id + ')',
      '',
    )
  }
  text.push(
    t.privacy,
    '',
    t.notice,
    '',
    t.licence,
    '',
    '[FatePal · ' +
      t.source +
      '](https://github.com/PRCrecluse/fatepal/blob/main/experiments/pillars/README.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)',
    '',
  )
  return text.join('\n')
}
