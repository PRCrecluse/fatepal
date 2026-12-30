import { editions } from './words.mjs'
import { esc, reportHtml, offset } from './report.mjs'

const go = (url, text, attr='') => `<a href="${esc(url)}"${attr}>${esc(text)}</a>`
const mdLink = (url, text) => `[${text}](${url})`
const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>'
const lock = '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/></svg>'
const logo = '<svg aria-hidden="true" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18" stroke="#a8cfc0"/><circle cx="20" cy="20" r="12" stroke="#79ab97"/><path d="M20 2v36M2 20h36M20 9l4 7 7 4-7 4-4 7-4-7-7-4 7-4Z" stroke="#ffdfa6" stroke-width="1.25"/><circle cx="20" cy="20" r="3.1" fill="#ffdfa6"/></svg>'

// A decorative double-hour dial. It contains no user data.
function dial() {
  const marks = Array.from({length:120}, (_,i) =>
    `<path d="M0 -143V-${i%10 ? i%5 ? 139 : 135 : 128}" transform="rotate(${i*3})" stroke="${i%10 ? '#78ad9d' : '#f5cb84'}"/>`).join('')
  const names = Array.from('子丑寅卯辰巳午未申酉戌亥', (v,i) =>
    `<text transform="rotate(${30*i}) translate(0 -111) rotate(${-30*i})" y="5">${v}</text>`).join('')
  return `<svg class="dial" aria-hidden="true" viewBox="0 0 460 225" fill="none">
    <g transform="translate(254 146)">
      <g stroke="#7ab1a1" opacity=".55"><circle r="176" stroke-dasharray="2 6"/><circle r="148"/><circle r="96"/><circle r="65" stroke-dasharray="2 4"/><path d="M-208 0h418M0 -175v350M-119 -119l238 238M-119 119l238 -238"/></g>
      ${marks}
      <g text-anchor="middle" font-family="serif" font-size="16" fill="#c9dfce">${names}</g>
      <g transform="rotate(-31)" stroke="#c5d9bd"><ellipse rx="243" ry="52" opacity=".6"/><ellipse rx="206" ry="49" opacity=".22"/></g>
      <g stroke="#f6d492" stroke-width="1.25"><circle r="79"/><path d="M0 -64 9 -9 64 0 9 9 0 64 -9 9 -64 0 -9 -9Z"/><path d="M-31 -31 31 31M31 -31 -31 31"/></g>
      <path d="M0 -48 5 -5 48 0 5 5 0 48 -5 5 -48 0 -5 -5Z" fill="#ffdf9b"/><circle r="9" fill="#12483c" stroke="#ffe7b8" stroke-width="2"/>
      <path d="M0 0 165 -94" stroke="#efc47f"/><circle cx="165" cy="-94" r="7" fill="#ffe6a5"/>
      <circle cx="-122" cy="18" r="5" fill="#eac489"/><circle cx="108" cy="-63" r="3.5" fill="#f6d492"/>
    </g></svg>`
}
function form(t) {
  const radio = (name, values, selected) => `<div class="toggle">${values.map(([id,label]) =>
    `<label><input type="radio" name="${name}" value="${id}"${id===selected?' checked':''}><span>${esc(label)}</span></label>`).join('')}</div>`
  const input = (key, label, attr='', desc='') =>
    `<label class="control" for="${key}"><span>${label}</span><input id="${key}" name="${key}" autocomplete="off" spellcheck="false" autocapitalize="off"${desc?' aria-describedby="'+desc+'"':''} ${attr} aria-errormessage="issue"></label>`
  const stamp = 'type="datetime-local" min="1901-01-01T00:00" max="2098-12-31T23:59" step="60"'
  return `<form id="conditions" class="sheet" autocomplete="off" novalidate hidden data-js>
  <div class="row title"><h2>${t.settings}</h2><button type="button" id="clear">${t.clear}</button></div>
  <p role="alert" id="issue" tabindex="-1" hidden></p>
  ${input('pillars',t.pillars,'type="text" required maxlength="32" placeholder="乙亥 壬午 丁丑 乙巳" lang="zh-Hans"','inputTip')}
  <p id="inputTip" class="micro">${t.inputTip}</p>
  <fieldset class="dates"><legend>${t.range}</legend>
    ${input('from',t.from,stamp+' required','rangeHint')}
    ${input('to',t.to,stamp+' required','rangeHint')}
    <p id="rangeHint" class="micro">${t.bounds}</p>
    ${input('probe',t.probe + ' <small>· '+t.optional+'</small>',stamp,'probeHint')}
    <p id="probeHint" class="sr">${t.probeHint}</p>
  </fieldset>
  <fieldset><legend>${t.zoneType}</legend>
    ${radio('mode',[['fixed',t.fixed],['named',t.named]],'fixed')}
    <div class="zone">
      ${input('offset',t.offset,'type="text" placeholder="+08:00" maxlength="24" required','zoneHint')}
      ${input('timeZone',t.timeZone,'type="text" placeholder="Asia/Shanghai" maxlength="96" required','zoneHint')}
      ${input('longitude',t.longitude,'type="text" inputmode="text" placeholder="120" maxlength="24" required','zoneHint')}
    </div>
    <p class="micro" id="zoneHint">${t.fixedHint}</p>
  </fieldset>
  <fieldset><legend>${t.clock}</legend>${radio('solar',[['false',t.standard],['true',t.solar]],'false')}</fieldset>
  <fieldset><legend>${t.boundary}</legend>${radio('midnight',[['false','23:00'],['true','00:00']],'false')}</fieldset>
  <button type="submit" class="action" id="search">${t.run} ${arrow}</button>
  <button type="button" class="action stop" id="cancel" hidden>${t.cancel}</button>
  <p class="micro privacy">${lock}<span>${t.private}</span></p>
  </form>`
}
function presets(t) {
  const quick = ['civil','apparent','fold','gap']
  const more = ['apparentFold','year','term','ziHour','midnight','mixedOffsets','historical']
  return `<div class="choices" data-js hidden><h2>${t.examples}</h2>
    <div class="presets">${quick.map(key => `<button type="button" data-case="${key}" aria-pressed="false">${t[key]}</button>`).join('')}</div>
    <label class="others"><span class="sr">${t.more}</span><select id="other-examples">
    <option value="">${t.more}</option>${more.map(key => `<option value="${key}">${t[key]}</option>`).join('')}</select></label>
  </div>`
}

function localButtons(local) {
  if (!local) return ''
  return `<div class="local-actions" data-js hidden>
    ${go('#local-example',local.title)}
    <div class="presets">${local.rows.map(({key,button})=>`<button type="button" data-case="${key}" aria-pressed="false">${esc(button)}</button>`).join('')}</div>
  </div>`
}
function localArticle(local,t) {
  if (!local) return ''
  return `<article id="local-example"><h3>${esc(local.title)}</h3>
    ${p(local.lead)}${grid(local.table,local.title)}${p(local.end)}
    <details><summary>${esc(local.commands)}</summary>${p(t.installed)}
    <pre tabindex="0"><code>${esc(local.shell)}</code></pre></details>
    <a href="#lab" data-js hidden>↑ ${esc(t.revise)}</a></article>`
}
export const instructions = [
  'node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json',
  'node experiments/pillar-reverse/verify.mjs',
].join('\n')
export function blocks(t, reference) {
  const clock = p => p.baziClock.slice(11)
  const columns = [t.clock, t.referenceWall, t.atProbe]
  const examples = [reference.civil, reference.apparent].map((e,i) =>
    [i ? t.solar : t.standard, e.matches[0].first.local.slice(11) + '–' + e.matches[0].last.local.slice(11),
      clock(e.probe.candidates[0])])
  const repeated = reference.apparentFold.probe.candidates.map(c =>
    ['UTC' + offset(c.offsetSeconds), c.utc.slice(11,16), clock(c), c.pillars.split(' ').at(-1)])
  return [
    [t.referenceTitle, t.referenceLead, [columns, ...examples], t.referenceEnd],
    [t.repeatTitle, t.repeatLead, [[t.offset,'UTC',t.solar,t.hourPillar], ...repeated], t.repeatEnd],
  ]
}
const grid = ([head,...rows], title) =>
  `<div class="grid" role="region" tabindex="0" aria-label="${esc(title)}"><table>
   <thead><tr>${head.map(v=>'<th scope="col">'+esc(v)+'</th>').join('')}</tr></thead>
   <tbody>${rows.map(([a,...rest]) => '<tr><th scope="row">'+esc(a)+'</th>'+rest.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')}</tbody>
  </table></div>`
const method = t => [[t.details,t.how,t.approach],[t.limits,t.limitBody,t.precision],[t.privacy,t.privacyBody,t.ethics]]
const p = text => '<p>' + esc(text) + '</p>'
export function body(ctx) {
  const { t, i, urls, home, chartHome, homeLabel, source, reference, links, contributors, notices, local } = ctx
  return `<a class="skip" href="#lab">${t.skip}</a>
  <header><div class="wrap">
   <div class="top"><a class="brand" href="${esc(chartHome)}"${homeLabel?` aria-label="${esc(homeLabel)}"`:''}>${logo}FatePal</a>
    <nav aria-label="${t.languages}">${editions.map(([lang,,label],k)=>go(urls[k],label,` lang="${lang}" hreflang="${lang}"`+(k===i?' aria-current="page"':''))).join('')}</nav>
    ${go(source,t.source+' ↗',' class="source"')}</div>
   <div class="hero"><div><p class="kicker">${t.kicker}</p><h1>${t.heading}</h1><p class="lead">${t.lead}</p></div>${dial()}</div>
  </div></header>
  <main class="wrap" id="lab" tabindex="-1">
    ${presets(t)}${localButtons(local)}
    <noscript>${p(t.noScript)}</noscript>
    <p class="sr" id="announcer" role="status" aria-live="polite" aria-atomic="true"></p>
    <div class="workspace">
      ${form(t)}
      <section id="result" class="sheet" tabindex="-1" aria-label="${t.live}">${reportHtml(reference.civil,t,true)}</section>
    </div>
    <p data-index-link>FatePal Pillar Index · ${go(...ctx.indexLink)}</p>
    <section id="examples"><h2>${t.reading}</h2>${localArticle(local,t)}
      <div class="two">${blocks(t,reference).map(([head,lead,rows,end]) =>
        `<article><h3>${head}</h3>${p(lead)}${grid(rows,head)}${p(end)}</article>`).join('')}</div>
    </section>
    <section id="method">
      ${method(t).map(([head,...texts]) => `<details><summary>${head}</summary>${texts.map(p).join('')}</details>`).join('')}
      <details><summary>${t.commands}</summary>${p(t.installed)}<pre tabindex="0"><code>${esc(instructions)}</code></pre></details>
    </section>
    <section class="credits"><h2>${t.credits}</h2>${p(t.credited)}${p(contributors)}
      <ul>${links.map(([url,label]) => '<li>'+go(url,label)+'</li>').join('')}</ul>
      <details><summary>${t.notices}</summary><pre tabindex="0">${esc(notices)}</pre></details>
    </section>
  </main>
  <footer class="wrap"><a href="${esc(chartHome)}">${esc(homeLabel||'FatePal Chart Lab')}</a>${go(urls[i]+'index.md','Markdown')}
    ${go(home+'birth-time/',t.window)}</footer>`
}

export function markdown(ctx) {
  const {i, t, urls, home, reference, links, contributors, local} = ctx
  const table = ([headers,...rows]) => [headers, headers.map(()=> '---'), ...rows]
    .map(cells => '| ' + cells.join(' | ') + ' |').join('\n')
  const record = reference.civil.matches[0]
  return [
    '# ' + t.heading, t.lead,
    mdLink(urls[i],t.lab) + ' · ' + editions.map(([,,label],k)=>mdLink(urls[k]+'index.md',label)).join(' · '),
    'FatePal Pillar Index · ' + mdLink(...ctx.indexLink),
    '## ' + t.settings, t.guide, t.bounds + ' ' + t.probeHint,
    t.how, t.approach, t.tallyTip,
    ...(local ? ['## '+local.title,local.lead,table(local.table),local.end,
      '### '+local.commands,t.installed,'```bash\n'+local.shell+'\n```'] : []),
    '## ' + t.sample, t.referenceLead,
    '```json\n' + JSON.stringify(reference.civil.query,null,2) + '\n```',
    '### ' + t.endpoints,
    table([[t.local,'UTC',t.chart,t.four],...[record.first,record.last].map(p =>
      [p.local.replace('T',' '),p.utc.replace('T',' '),p.baziClock.replace('T',' '),p.pillars])]),
    '## ' + t.reading,
    ...blocks(t,reference).flatMap(([head,lead,rows,end],k)=>['### '+head,...(k ? [lead]:[]),table(rows),end]),
    '## ' + t.limits,t.limitBody,t.precision,'## ' + t.privacy,t.privacyBody,t.ethics,
    '## ' + t.commands,t.installed,'```sh\n'+instructions+'\n```',
    '## ' + t.credits,t.credited,contributors,
    [...links,[home+'birth-time/',t.window]].map(([url,label])=>'- '+mdLink(url,label)).join('\n'),
  ].join('\n\n') + '\n'
}
