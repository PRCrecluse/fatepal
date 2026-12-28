// MIT. No action, named URL parameters, local storage or request handler.
import { choices, preset } from './data.mjs'
const symbols = {
  privacy:
    '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  reset: '<path d="M4 4v6h6M4 10a8 8 0 1 1 1 6"/>',
  print: '<path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1"/>',
  moon: '<path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/><path d="M17 3v6m-3-3h6"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v5m10-5v5M3 11h18m-14 5h3m4 0h3"/>',
  orbit:
    '<circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-32 12 12)"/><path d="M12 11v2"/>',
}
export const icon = (name) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`
export function form(w) {
  const { t } = w,
    v = preset()
  const check = (id, label) =>
    `<label class="check"><input id="${id}" type="checkbox" ${v[id] ? 'checked' : ''}>${label}</label>`
  const select = (id, label, rows) =>
    `<label>${label}<select id="${id}">${rows.map(([value, text]) => `<option value="${value}"${v[id] === value ? ' selected' : ''}>${text}</option>`).join('')}</select></label>`
  const field = (id, label, placeholder = '', extra = '') =>
    `<label for="${id}">${label}<input id="${id}" type="text" inputmode="text" spellcheck="false" autocorrect="off" autocomplete="off" maxlength="${id === 'zone' || id === 'targetZone' ? 96 : 20}" value="${v[id]}" placeholder="${placeholder}" ${extra}></label>`
  const utc = t('UTC offset', 'UTC 偏移', 'UTC 時差')
  return `<form id="editor" hidden novalidate autocomplete="off" aria-labelledby="edit-heading">
 <div class="edit-head"><h2 id="edit-heading">${t('Settings', '排盘条件', '排盤條件')}</h2>
 <button type="button" id="edit" aria-expanded="false">${t('Change settings', '修改排盘条件', '修改排盤條件')}</button>
 <button type="button" id="reset">${icon('reset')} ${t('Reset', '重置', '重設')}</button></div>
 ${select('sample', t('Choose an example', '选择示例', '選擇範例'), [...w.samples.map((x, i) => [i, x]), ['custom', w.own]])}
 <fieldset><legend>${t('Date to check', '要查的日期', '要查的日期')}</legend>
 <div class="grid">${field('targetDate', w.target, 'YYYY-MM-DD')}${field('targetTime', w.time, 'HH:mm:ss')}
 ${field('offset', utc, '+08:00')}${field('targetZone', t('Zone, optional', '时区（选填）', '時區（選填）'), 'Asia/Taipei')}</div>
 <p class="hint">${t(
   'Enter the offset on this date. Add an IANA zone to check for gaps and repeated times.',
   '填写当天的 UTC 偏移。加填 IANA 时区名，可核对跳时和重复时间。',
   '請填當天的 UTC 時差。加填 IANA 時區名稱，可檢查跳時與重複時間。',
 )}</p></fieldset>
 <fieldset><legend>${t('Birth records', '出生记录', '出生紀錄')}</legend>
 <div class="grid">${field('date', w.birth, 'YYYY-MM-DD')}${select('gender', w.sex, [
   ['female', t('Female', '女', '女')],
   ['male', t('Male', '男', '男')],
 ])}
 ${field('a', t('Time A', '时间 A', '時間 A'), 'HH:mm')}${field('offsetA', utc + ' A', '+08:00')}</div>
 ${check('dual', t('Compare a second time', '对照第二个时间', '比對第二個時間'))}
 <div class="grid" id="rowB">${field('b', t('Time B', '时间 B', '時間 B'), 'HH:mm')}${field('offsetB', utc + ' B', '+08:00')}</div>
 <p class="hint">${t(
   'Use only a known minute. Both charts use the birth date, place and rules below.',
   '请用已知的出生分钟。两盘共用同一出生日期、地点和排盘口径。',
   '請填已知的出生分鐘。兩盤共用相同的出生日期、地點和排盤方式。',
 )}</p></fieldset>
 <details id="more" open><summary>${t('Place and clock', '地点与换日', '地點與換日')}</summary>
 <div class="grid">${field('longitude', t('Longitude (°E)', '经度（东为正）', '經度（東為正）'))}${field('latitude', t('Latitude (°N)', '纬度（北为正）', '緯度（北為正）'))}</div>
 ${field('zone', t('Birth zone, optional', '出生时区（选填）', '出生時區（選填）'), 'Asia/Taipei')}
 ${check('solar', t('Use apparent solar time', '采用真太阳时', '採用真太陽時'))}
 ${check('midnight', t('Start the day at midnight', '午夜换日', '午夜換日'))}
 <p class="hint">${t(
   'Unchecked means a 23:00 day boundary. Neither switch moves the western sky.',
   '取消午夜换日时，按 23 点换日。两个开关都不改变西占的星体位置。',
   '未勾選午夜換日時，按 23 點換日。兩項設定都不影響西占的星體位置。',
 )}</p></details>
 <details id="sky-inputs" open><summary>${t('Transit selection', '行运相位', '行運相位')}</summary>
 <div class="grid">${select(
   'transit',
   t('Moving body', '行运星', '行運星'),
   choices.transit.map((x) => [x, w.body(x)]),
 )}
 ${select(
   'natal',
   t('Natal point', '本命点', '本命點'),
   choices.natal.map((x) => [x, w.body(x)]),
 )}
 ${select('aspect', t('Aspect', '相位', '相位'), [['', t('Nearest', '最近相位', '最近相位')], ...choices.aspect.map((x) => [x, w.aspect(x)])])}
 ${field('orb', t('Orb (°)', '容许度（°）', '容許度（°）'), '0–12')}</div></details>
 <button class="primary" id="run" type="submit"><span>${w.submit}</span>${icon('arrow')}</button>
 <p id="issue" role="alert" hidden></p>
 <p class="hint">${icon('privacy')} ${t(
   'All calculations run on this device. Switching languages opens a fresh example.',
   '仅在本机计算。切换语言会重新打开示例。',
   '僅在本機計算。切換語言時會重新開啟範例。',
 )}</p>
 </form>`
}

export function actions(w) {
  const { t } = w
  return `<div id="controls" hidden><div class="steps">
 <label>${t('Move by', '步长', '間隔')}<select id="unit">
 ${[
   [1, t('1 second', '1 秒', '1 秒')],
   [60, t('1 minute', '1 分钟', '1 分鐘')],
   [86400, t('1 day', '1 天', '1 天')],
 ]
   .map(([v, k]) => `<option value="${v}">${k}</option>`)
   .join('')}</select></label>
 <button id="prior" type="button">← ${t('Back', '后退', '往前')}</button>
 <button id="next" type="button">${t('Forward', '前进', '往後')} →</button>
 <button id="repeat" type="button" hidden>${t('Switch occurrence', '切换重复时刻', '切換重複時刻')}</button>
 </div><p class="hint">${t(
   'Steps move the local clock and keep the offset. When a local day has a clock change, check the offset again.',
   '步进只改变当地钟面，保留 UTC 偏移。遇到拨钟请重新核对。',
   '移動時只改變當地鐘面，保留 UTC 時差。若當天有調整時鐘，請重新核對。',
 )}</p></div>`
}
export function saveControls(w) {
  const { t } = w
  return `<section class="save" id="save" hidden><h2>${t('Keep a copy', '保存结果', '儲存結果')}</h2><p>${t(
    'Exports contain chart details and exact clock readings. Keep them private. The displayed report is included in print.',
    '导出含盘面和精确时间，请妥善保管。打印会包含当前报告。',
    '匯出內容有命盤和精確時間，請妥善保管。列印時會包含目前的報告。',
  )}</p><div>
 <button type="button" id="markdown">${icon('download')} Markdown</button><button type="button" id="json">${icon('download')} JSON</button>
 <button type="button" id="print">${icon('print')} ${t('Print', '打印', '列印')}</button></div></section>`
}
