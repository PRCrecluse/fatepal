import { esc as e, presets, topicIds } from './model.mjs'
const paths = {
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  lock: 'M7 10V7a5 5 0 0 1 10 0v3M4 10h16v11H4zM12 14v3',
  edit: 'm4 16 13-13 4 4-13 13H4zM15 5l4 4',
  save: 'M12 2v13M7 10l5 5 5-5M3 16v5h18v-5',
  copy: 'M9 9h12v12H9ZM15 6V3H3v12h3',
  print: 'M7 7V2h10v5M7 17H3V8h18v9h-4M7 14h10v8H7zM16 11h1',
  work: 'M3 7h18v13H3zM8 7V4h8v3M3 11c6 3 12 3 18 0M12 12v3',
  connection: 'M8 5h-5v12l5-3h8v-9zM15 9h6v12l-5-3h-5v-4',
  rhythm: 'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Zm-4-12v6m-3-3h6',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l4 2',
  reset: 'M3 3v6h6M3 9a9 9 0 1 1 0 6',
}
export const icon = (id) =>
  `<svg width="19" height="19" class="icon" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`
export function editor(w, req, sample) {
  const { t } = w
  const fields = (side) => {
    const v = side === 'A' ? req.left : req.right || req.left
    const ident = (k) => side + '-' + k
    const wrap = (key, child, wide = false) =>
      `<label class="field ${wide ? 'wide' : ''}" for="${ident(key)}">${e(w.fields[key])}${child}</label>`
    const attrs = (k) => `id="${ident(k)}" data-key="${k}" autocomplete="off"`
    const input = (k, type, extra = '', wide = false) =>
      wrap(k, `<input type="${type}" ${attrs(k)} value="${e(v[k] ?? '')}" ${extra}>`, wide)
    const choices = (k, items, wide = false) =>
      wrap(
        k,
        `<select ${attrs(k)}>${items.map(([val, label]) => `<option value="${val}" ${v[k] === val ? 'selected' : ''}>${label}</option>`).join('')}</select>`,
        wide,
      )
    return `<div class="fields">
  ${input('date', 'date', 'min="1901-01-01" max="2098-12-31" required')}
  ${input('time', 'time', 'required step="60"')}
  ${input('longitude', 'number', 'min="-180" max="180" step="any" required inputmode="text" placeholder="120"')}
  ${input('latitude', 'number', 'min="-90" max="90" step="any" required inputmode="text" placeholder="30.25"')}
  ${input('offset', 'number', 'min="-12" max="14" step="any" required inputmode="text" placeholder="8"')}
  ${choices('gender', [
    ['', t('Select', '请选择', '請選擇')],
    ['female', t('Female', '女')],
    ['male', t('Male', '男')],
  ])}
  ${choices('solar', [
    [false, w.civil],
    [true, w.solar],
  ])}
  ${choices('midnight', [
    [true, '00:00'],
    [false, '23:00'],
  ])}
  ${input('timeZone', 'text', 'maxlength="96" autocapitalize="none" spellcheck="false" placeholder="Asia/Taipei" list="zones"', true)}
 </div>`
  }
  return `<form id="settings" data-sample="${e(sample)}" hidden novalidate autocomplete="off">
 <div class="leadrow"><h2>${w.inputs}</h2><button class="textlink" type="button" id="mine">${icon('edit')}${w.own}</button></div>
 <label class="field" for="examples">${w.sample}
 <select id="examples">${presets.map(({ id }, i) => `<option value="${id}" ${sample === id ? 'selected' : ''}>${w.labels[i]} · ${id}</option>`).join('')}<option value="" disabled>${w.custom}</option></select></label>
 <datalist id="zones">${['Asia/Taipei', 'Asia/Shanghai', 'Asia/Hong_Kong', 'Asia/Singapore', 'Asia/Tokyo', 'Asia/Kathmandu', 'Asia/Kolkata', 'America/New_York', 'America/Los_Angeles', 'Europe/London', 'Australia/Sydney', 'UTC'].map((z) => `<option value="${z}"></option>`).join('')}</datalist>
 <button id="reveal" type="button" aria-expanded="false" aria-controls="editBlock"></button>
 <div id="editBlock">
 <details id="editA" open><summary>${w.side} A <span id="clipA"></span></summary>${fields('A')}</details>
 <label class="switch"><input id="paired" type="checkbox" ${req.right ? 'checked' : ''}> ${w.paired}</label>
 <details id="editB" ${req.right ? '' : 'hidden'}><summary>${w.side} B <span id="clipB"></span></summary>
 <button class="textlink" type="button" id="clone">${icon('copy')}${t('Copy A into B', '用 A 覆盖 B', '以 A 覆蓋 B')}</button>${fields('B')}</details>
 <details class="compact"><summary>${t('Coordinates and UTC offset', '怎么填经纬度和时差', '經緯度和時差怎麼填')}</summary>
 <p>${t('Use the local date and minute on the birth record, in 1901–2098. East and north are positive. Write west and south with a minus sign. Taipei is about 121.56, 25.04.', '使用出生记录上的当地日期和时分，限 1901 至 2098 年。东经、北纬为正，西经、南纬要加负号。台北可填 121.56、25.04。', '請填出生紀錄上的當地日期和時間，限 1901 至 2098 年。東經、北緯為正，西經、南緯請加負號。以臺北為例，可填 121.56、25.04。')}</p>
 <p>${t('Enter the UTC offset in effect then, including daylight saving. For UTC+05:30 enter 5.5. Add a time zone to detect skipped or repeated minutes. An unknown time cannot be inferred.', '时差须包含当时适用的夏令时。UTC+05:30 填 5.5。填写时区名才能检查跳时或回拨。出生时间不详时，请勿猜填。', '時差須計入當時適用的日光節約時間。UTC+05:30 請填 5.5。填入時區名稱後，才能檢查跳時或回撥。若不知道出生時間，請勿猜填。')}</p>
 <p>${t('Solar time adjusts the BaZi and Zi Wei clocks. Western calculations use the UTC instant. Use B for a second setting for the same person.', '真太阳时校正八字和紫微的时钟。西占使用 UTC 时刻。B 用来比较同一人的另一组条件。', '真太陽時會校正八字和紫微的時鐘。西洋占星以 UTC 時刻計算。B 用來比較同一個人的另一組條件。')}</p>
 </details>
 <p id="problem" role="alert" hidden></p>
 <button type="submit" class="primary">${w.run} ${icon('arrow')}</button>
 <p class="private">${icon('lock')}${w.locked}</p></div></form>`
}
export const themes = (w, active) =>
  `<div id="topics" hidden role="group" aria-label="${w.t('Choose one question', '选择主题', '選擇主題')}">${topicIds.map((id, i) => `<button type="button" data-topic="${id}" aria-pressed="${active === id}">${icon(id)}${w.topics[i]}</button>`).join('')}</div>`
