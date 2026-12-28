// MIT. Live controls have no successful form names or network action.
import { cases, firstDate, lastDate } from './model.mjs'
import { icon } from './art.mjs'

export function editor(w) {
  const { t } = w
  const input = cases[0].data
  const date = (id,title) => `<label>${title}<input id="${id}" type="date" required min="${firstDate}" max="${lastDate}" value="${input[id]}" autocomplete="off"></label>`
  const select = (id,title,options) => `<label>${title}<select id="${id}" autocomplete="off">${options.map(([key,word])=>
    `<option value="${key}"${key === input[id] ? ' selected' : ''}>${word}</option>`).join('')}</select></label>`
  return `<form id="settings" hidden method="post" autocomplete="off" novalidate aria-label="${w.chart}">
    <div class="form-head"><h2>${t('Chart settings','排盘设置','排盤設定')}</h2>
      <button type="button" id="reset" class="reset">${icon('reset')}${t('Reset','重置','重設')}</button></div>
    ${select('example', t('Start with an example','选择示例','選擇範例'), [
      ...cases.map(({id})=>[id,w.example[id]]),['custom',w.custom],
    ])}
    <button type="button" id="edit-toggle" class="edit-toggle" aria-expanded="false" aria-controls="edit-body"></button>
    <div id="edit-body">
    <details id="birth-editor" open><summary>${w.chart}<small id="birth-summary"></small></summary>
      <div class="fields">
        <div class="split time">
         ${date('birth',t('Birth date','出生日期','出生日期'))}
         <label>${t('Local time','当地时间','當地時間')}<input id="time" type="time" value="${input.time}" required autocomplete="off"></label>
        </div>
        <div class="split"><label>${w.offset}<input id="offset" value="${input.offset}" type="text" required maxlength="6" spellcheck="false" autocomplete="off" aria-describedby="zone-hint"></label>
         ${select('gender', t('Cycle direction','排限性别','排限性別'), [['female',w.female], ['male',w.male]])}</div>
        <p class="hint" id="zone-hint">${t('Use the offset on the birth date, including daylight saving. Local clock gaps and repeats are not checked.',
          '填写出生当天的时差，计入夏令时。本页不校验当地时钟的跳时或回拨。',
          '請輸入出生當天的時差，包含日光節約時間。本頁不檢查當地時鐘的跳時或回撥。')}</p>
        ${select('clock',w.clock,[['civil',w.civil], ['apparent-solar',w.solar]])}
        <label id="longitude-field" hidden>${t('Birth longitude (°), west negative','出生地经度（°），西经为负','出生地經度（°），西經為負')}
          <input type="text" id="longitude" inputmode="text" disabled required maxlength="16" placeholder="120.0" autocomplete="off" spellcheck="false"></label>
        ${select('boundary',t('Start the Zi Wei day at','紫微换日时间','紫微換日時間'),[['midnight',w.midnight+' · 00:00'],['zi-23','23:00 · '+t('start of Zi','子初','子初')]])}
      </div>
    </details>
    <fieldset><legend>${w.dates}</legend>
      <div class="split dates">${date('from',t('From','开始','開始'))}${date('to',t('Through','结束','結束'))}</div>
      <div class="shortcuts">${[w.one,t('Next day','到次日','到隔天'),t('30 days','30 天','30 天')].map((label,i)=>`<button type="button" data-span="${[1,2,30][i]}">${label}</button>`).join('')}</div>
      <p class="hint">${t('Use effective Gregorian dates after any rollover. Include both endpoints, up to 366 days.',
        '请用已换好日的公历日期，起止日都计入，最多 366 天。',
        '請用已換日的西曆日期，起訖日都計入，最多 366 天。')}</p>
    </fieldset>
    <p id="problem" role="alert" hidden></p>
    <button id="apply" class="primary">${t('Calculate chart','排盘并对照','排盤與比較')}${icon('arrow')}</button>
    </div>
    <p class="hint privacy">${icon('lock')}${w.privacy}</p>
  </form>`
}
