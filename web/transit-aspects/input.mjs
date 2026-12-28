import { esc as e, offsetText, samples } from './model.mjs'

const drawings = {
  arrow:'M3 12h17m-7-7 7 7-7 7', edit:'m4 16 13-13 4 4-13 13H4zM15 5l4 4',
  back:'M15 5l-7 7 7 7', next:'M9 5l7 7-7 7', down:'M5 9l7 7 7-7',
  lock:'M7 10V7a5 5 0 0 1 10 0v3M4 10h16v11H4zM12 14v3',
  save:'M12 2v13M7 10l5 5 5-5M3 16v5h18v-5', reset:'M3 3v6h6M3 9a9 9 0 1 1 0 6',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l4 2',
  branch:'M4 6h7M4 18h7M11 6v12M11 12h9M2 6a1 1 0 1 1 2 0 1 1 0 1 1-2 0M2 18a1 1 0 1 1 2 0 1 1 0 1 1-2 0M20 12a1 1 0 1 1 2 0 1 1 0 1 1-2 0',
  book:'M12 6C9 3 5 3 2 4v15q6-2 10 1 4-3 10-1V4c-3-1-7-1-10 2Zm0 0v14',
  check:'M4 13l5 5L21 6', print:'M7 7V2h10v5M7 17H3V8h18v9h-4M7 14h10v8H7zM16 11h1',
}
export const icon = (id) => `<svg width="18" height="18" class="icon" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${drawings[id]}"/></svg>`

function sideEditor(w, id, x) {
  const { t } = w
  const field = (k, name, attrs) => {
    const key = id + '-' + k
    const value = k === 'offset' && Number.isFinite(x[k]) ? offsetText(x[k]) : x[k]
    return `<label for="${key}">${name}<input id="${key}" data-key="${k}" autocomplete="off" ${attrs} value="${e(value ?? '')}"></label>`
  }
  return `<details id="settings-${id}" class="side"${id === 'a' ? ' open' : ''}>
<summary><span class="letter">${id.toUpperCase()}</span><span id="short-${id}"></span>${icon('down')}</summary>
${id === 'b' ? `<button type="button" class="link" id="clone">${t('Copy A to B', '用 A 覆盖 B', '以 A 覆蓋 B')}</button>` : ''}
<div class="field-grid">
${field('date', t('Birth date', '出生日期'), 'type="date" required min="1901-01-01" max="2098-12-31"')}
${field('time', t('Local time', '当地时间', '當地時間'), 'type="time" required step="60"')}
${field('longitude', t('Longitude', '经度', '經度'), 'type="text" required maxlength="24" placeholder="120"')}
${field('latitude', t('Latitude', '纬度', '緯度'), 'type="text" required maxlength="24" placeholder="30"')}
${field('offset', t('Birth UTC offset', '出生时 UTC 时差', '出生時 UTC 時差'), 'type="text" maxlength="20" required placeholder="+08:00"')}
</div>
<div class="zone-line">${field('timeZone', t('IANA zone, optional', 'IANA 时区名（可选）', 'IANA 時區名稱（選填）'), 'type="text" maxlength="96" list="zones" spellcheck="false" autocapitalize="none" placeholder="Asia/Taipei"')}
<button type="button" data-check="${id}">${t('Check', '核对', '核對')}</button></div>
<div class="slots" id="slots-${id}" aria-live="polite" hidden></div></details>`
}

export function editor(w, req) {
  const { t } = w
  return `<aside id="editor" class="panel" hidden>
<div class="topline"><h2>${w.input}</h2><button type="button" class="link" id="mine">${icon('edit')}${w.fresh}</button></div>
<label class="sample" for="samples">${w.sample}
<select id="samples">${samples.map((id) => `<option value="${id}"${id === req.id ? ' selected' : ''}>${w.sampleName(id)}</option>`).join('')}<option value="" disabled>${w.custom}</option></select></label>
<button id="toggle" type="button" aria-expanded="false" aria-controls="settings">${w.input}</button>
<div id="settings">
<datalist id="zones">${['Asia/Shanghai','Asia/Taipei','Asia/Hong_Kong','Asia/Singapore','Asia/Tokyo','Asia/Kolkata','Asia/Kathmandu','America/New_York','America/Los_Angeles','Europe/London','Europe/Paris','Pacific/Auckland','Australia/Lord_Howe','Pacific/Apia','UTC'].map((x) => `<option value="${x}"></option>`).join('')}</datalist>
${sideEditor(w, 'a', req.a)}
<label class="pair" for="pair"><input id="pair" type="checkbox" ${req.b ? 'checked' : ''}>${w.compare}</label>
${sideEditor(w, 'b', req.b || req.a)}
<details class="guide"><summary>${t('How to enter a birth record', '如何填写出生记录', '如何填寫出生紀錄')}</summary>
<p>${t('Use the recorded local minute in 1901–2098. East and north are positive. West and south need a minus sign. Do not guess an unknown time.',
'日期限 1901–2098 年。用记录上的当地时分，东经、北纬填正数，西经、南纬加负号。出生时辰不详请勿猜填。',
'日期限 1901–2098 年。填寫紀錄上的當地時間，東經、北緯填正數，西經、南緯加負號。不知道出生時間時請勿猜填。')}</p>
<p>${t('Include daylight saving in the birth offset. UTC+05:45 can be entered as +05:45 or 5.75. A zone such as Asia/Taipei checks gaps and repeated times. An offset alone cannot.',
'出生时差须含夏令时。UTC+05:45 可填 +05:45 或 5.75。只有填写 Asia/Taipei 这样的时区名才能核对跳时与回拨。',
'出生時差須含日光節約時間。UTC+05:45 可填 +05:45 或 5.75。須填入 Asia/Taipei 這類時區名稱，才能核對跳時與回撥。')}</p>
<p>${t('Use the record’s civil time. Birth coordinates locate the Ascendant and Midheaven. Gender and solar time corrections do not enter this Western calculation.',
'填记录上的当地钟表时间。出生经纬度用于确定上升和天顶。西占计算不使用性别和真太阳时修正。',
'填寫紀錄上的當地鐘錶時間。出生經緯度用來計算上升及天頂。西洋占星計算不使用性別或真太陽時校正。')}</p>
</details><p role="alert" class="problem" id="birth-error" hidden></p>
<button type="submit" class="primary" id="calculate">${w.run}${icon('arrow')}</button>
<div class="pair-actions"><button id="clear" class="link" type="button">${t('Clear inputs', '清空资料', '清除資料')}</button><button type="button" class="link" id="restore-case">${icon('reset')}${t('Reset example', '恢复示例', '還原範例')}</button></div>
<p class="private">${icon('lock')}${w.privacy}</p></div></aside>`
}

export function periodEditor(w, q) {
  const { t } = w
  return `<section id="period" aria-label="${w.target}" class="panel" hidden>
<div class="topline"><h2>${w.target}</h2><div class="stepper" role="group" aria-label="${t('Move the target time','移动查询时刻','調整查詢時間')}">
<button type="button" data-step="-1" aria-label="${t('Previous step','上一步','上一步')}">${icon('back')}</button>
<select id="step" aria-label="${t('Step size','步长','步距')}">
${[1,60,3600,86400].map((v,i) => `<option value="${v}">${t(['1 second','1 minute','1 hour','1 day'],['1 秒','1 分钟','1 小时','1 天'],['1 秒','1 分鐘','1 小時','1 天'])[i]}</option>`).join('')}
</select>
<button type="button" data-step="1" aria-label="${t('Next step','下一步')}">${icon('next')}</button></div></div>
<div class="pick">
<label for="q-date">${t('Local date','当地日期','當地日期')}<input id="q-date" data-key="date" type="date" min="1900-01-01" max="2099-12-31" autocomplete="off" required value="${e(q.date)}"></label>
<label for="q-time">${t('Time','当地时刻','當地時間')}<input id="q-time" data-key="time" type="text" maxlength="8" required autocomplete="off" value="${e(q.time)}" placeholder="HH:mm:ss"></label>
<label for="q-offset">${t('UTC offset','UTC 时差','UTC 時差')}<input id="q-offset" data-key="offset" type="text" maxlength="20" required autocomplete="off" value="${e(offsetText(q.offset))}" placeholder="+08:00"></label>
<label for="q-orb">${w.orb} °<input id="q-orb" data-key="orb" type="text" maxlength="20" inputmode="decimal" required autocomplete="off" value="${e(q.orb)}" placeholder="0–12"></label>
<button id="apply" type="submit" class="primary">${w.apply}${icon('arrow')}</button>
</div>
<details id="zone-settings" class="guide"><summary>${t('Time zone and precision','时区与时间精度','時區與時間精度')} <b id="query-zone"></b></summary>
<div class="zone-line"><label for="q-timeZone">${t('Target IANA zone, optional','查询时区名（可选）','查詢時區名稱（選填）')}<input autocomplete="off" id="q-timeZone" data-key="timeZone" maxlength="96" type="text" spellcheck="false" autocapitalize="none" list="zones" placeholder="America/New_York" value="${e(q.timeZone || '')}"></label>
<button type="button" data-check="q">${t('Check','核对','核對')}</button></div>
<div id="slots-q" class="slots" aria-live="polite" hidden></div>
<p>${t('Enter HH:mm or HH:mm:ss. The arrows move the wall clock while keeping the offset. A named zone checks the new time. An offset alone cannot detect a gap or a fold.',
'输入 HH:mm 或 HH:mm:ss。箭头按当地钟表时间移动，保留原时差。填了时区名才会核对新时刻的跳时和回拨。',
'輸入 HH:mm 或 HH:mm:ss。箭頭依當地鐘錶時間移動，保留原時差。填寫時區名稱後才能核對新時間的跳時與回撥。')}</p>
<p>${w.precision}</p></details>
<p role="alert" class="problem" id="period-error" hidden></p>
</section>`
}
