import { esc as e, offsetText, samples, units, unitOf } from './model.mjs'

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
  const field = (k, name, attrs = '', options) => {
    const key = id + '-' + k
    const value = k === 'offset' && Number.isFinite(x[k]) ? offsetText(x[k]) : x[k]
    const common = `id="${key}" data-key="${k}" autocomplete="off" ${attrs}`
    const tag = options
      ? `<select ${common}>${options.map(([v, text]) => `<option value="${v}"${v === value ? ' selected' : ''}>${text}</option>`).join('')}</select>`
      : `<input ${common} value="${e(value ?? '')}">`
    return `<label for="${key}">${name}${tag}</label>`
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
${field('gender', t('Chart setting', '排盘性别', '排盤性別'), 'required', [['', t('Choose', '请选择', '請選擇')], ['female', w.f], ['male', w.m]])}
${field('solar', w.time, '', [[false, w.civil], [true, w.solar]])}
${field('midnight', t('Day starts', '换日', '換日'), '', [[true, '00:00'], [false, '23:00']])}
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
<p>${t('Use the original clock record even when applying solar correction. The gender setting selects the direction convention. B lets you compare an alternative for the same record.',
'即使启用真太阳时，也填原始钟表时间。排盘性别用于判断行运方向。B 可尝试同一记录的另一组条件。',
'即使啟用真太陽時，也請填原始鐘錶時間。排盤性別用來判斷行運方向。B 可試算同一筆紀錄的其他條件。')}</p>
</details><p role="alert" class="problem" id="birth-error" hidden></p>
<button type="submit" class="primary" id="calculate">${w.run}${icon('arrow')}</button>
<div class="pair-actions"><button id="clear" class="link" type="button">${t('Clear inputs', '清空资料', '清除資料')}</button><button type="button" class="link" id="restore-case">${icon('reset')}${t('Reset example', '恢复示例', '還原範例')}</button></div>
<p class="private">${icon('lock')}${w.privacy}</p></div></aside>`
}

export function periodEditor(w, q) {
  const { t } = w
  return `<section id="period" aria-label="${w.scope}" class="panel" hidden>
<div class="pick"><div id="modes" role="group" aria-label="${w.scope}">${units.map((unit, i) => `<button type="button" data-unit="${unit}" aria-pressed="${unit === unitOf(q)}">${w.units[i]}</button>`).join('')}</div>
<div class="when"><button type="button" data-step="-1" aria-label="${t('Previous interval', '上一时段', '上一時段')}">${icon('back')}</button>
<input id="q-year" aria-label="${t('Gregorian year', '公历年', '西曆年')}" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="YYYY" autocomplete="off" value="${e(q.year ?? '')}">
<input id="q-date" aria-label="${t('Calendar date', '查询日期', '查詢日期')}" type="date" min="1901-01-01" max="2199-12-31" autocomplete="off" hidden>
<input id="q-time" aria-label="${t('Query time', '查询时间', '查詢時間')}" type="text" maxlength="8" placeholder="HH:mm" autocomplete="off" hidden>
<button type="button" data-step="1" aria-label="${t('Next interval', '下一时段', '下一時段')}">${icon('next')}</button></div>
<button id="apply" type="submit" class="primary">${w.apply}${icon('arrow')}</button></div>
<details id="term-settings" class="guide"><summary>${w.termClock} <b id="term-label"></b></summary>
<label for="q-termOffset">${w.termClock}<input id="q-termOffset" autocomplete="off" type="text" maxlength="20" placeholder="+08:00" value="${e(offsetText(q.termOffset))}"></label>
<p>${w.timeBasis}</p></details><p role="alert" class="problem" id="period-error" hidden></p>
</section>`
}
