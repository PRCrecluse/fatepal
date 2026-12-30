// SPDX-License-Identifier: MIT
import { places } from './places.mjs'
import { icon, esc, presets } from './model.mjs'

export function samples(w) {
  return '<nav class="samples" aria-label="' + w.samples + '"><span>' + w.samples + '</span>' +
    presets.slice(0, 6).map(([id], i) => '<a href="#' + id + '" data-example="' + id + '"' +
      (!i ? ' aria-current="true"' : '') + '>' + w.preset[i] + '</a>').join('') + '</nav>'
}
function choices(id, title, values, start) {
  return '<fieldset><legend>' + title + '</legend><div class="seg">' + values.map(([v, label]) =>
    '<label><input type="radio" name="' + id + '" value="' + v + '"' + (v === start ? ' checked' : '') +
    '><span>' + label + '</span></label>').join('') + '</div></fieldset>'
}
const option = (v, name, selected = false) =>
  '<option value="' + esc(v) + '"' + (selected ? ' selected' : '') + '>' + name + '</option>'

export function editor(w) {
  const { t } = w
  const input = (id, type, title, value, extra = '') => '<label class="entry">' + title +
    '<input id="' + id + '" type="' + type + '" required value="' + esc(value) + '" ' + extra + '></label>'
  const select = (id, title, choices) => '<label class="entry">' + title + '<select id="' + id + '">' +
    choices.map(([v, name, chosen]) => option(v, name, chosen)).join('') + '</select></label>'
  return `<aside>
  <details id="edit" open>
   <summary>${icon('edit')}${w.edit}${icon('down')}</summary>
   <form id="record" autocomplete="off" method="dialog">
   ${choices('topic', w.topic, Object.entries(w.topics), 'work')}
   <div class="twocol basic">
   ${input('date', 'date', t('Date of birth', '公历生日', '國曆生日'), '2024-04-04', 'min="1901-01-01" max="2098-12-31"')}
   ${select('gender', t('Cycle setting', '排盘性别', '排盤性別'), [['female', t('Female', '女')], ['male', t('Male', '男')]])}
   </div>
   ${choices('range', t('How much do you know?', '记得时段吗？', '還記得時段嗎？'),
     [['day',t('Date only', '只知道日期', '只知道日期')],['part',t('Time range', '大概时段', '大致時段')]], 'part')}
   <div id="endpoints">
     <div class="twocol">
     ${input('from', 'time', t('From', '从', '從'), '15:00', 'step="60"')}
     ${input('to', 'time', t('Through', '到'), '15:09', 'step="60"')}
     </div><p class="help" id="time-hint">${t('An earlier end rolls into tomorrow. Equal times select a single clock label.',
       '结束早于开始表示跨日。相同则只查这个钟面时间。', '結束早於開始代表跨日。相同則只查這個鐘面時間。')}</p>
   </div>
   <div>
   ${select('place', t('Optional city shortcut','按城市填入时区和坐标','依城市填入時區與座標'),
     [['', t('Custom location','自行填写','自行填寫')], ...places.map((v,i) => [i, t(...v.slice(0,3))])])}
   <p class="help">${t('Uses a reference point. Check the actual coordinates if known.',
      '城市坐标只作参考。有准确地点时请改填实际经纬度。', '城市座標僅供參考。若有確切地點，請改填實際經緯度。')}</p>
   </div>
   ${choices('zoneMode', t('Time zone at birth', '出生时区', '出生時區'),
     [['named', t('By name', '地区时区', '地區時區')], ['fixed', t('Fixed offset', '固定偏移')]], 'fixed')}
   <div id="byName" hidden>${input('zone', 'text', t('IANA name', 'IANA 名称', 'IANA 名稱'), 'Asia/Shanghai',
     'list="zones" maxlength="96" spellcheck="false" autocapitalize="none" disabled')}
     <datalist id="zones">${['Asia/Shanghai','Asia/Taipei','Asia/Hong_Kong','Asia/Singapore','Asia/Tokyo','America/New_York',
       'America/Los_Angeles','Australia/Sydney','Europe/London','UTC'].map((z) => option(z, z)).join('')}</datalist>
     <p class="help">${t('Includes changes in the local clock. Check against the original record.',
       '按当地历史时区规则处理夏令时和回拨。', '依當地歷史時區規則處理日光節約時間和回撥。')}</p>
   </div>
   <div id="byOffset">${input('offset', 'number', t('Hours east of UTC', 'UTC 偏移（小时）', 'UTC 偏移（小時）'),
     '8', 'min="-12" max="14" step="any" inputmode="decimal"')}
     <p class="help">${t('Use only when constant. For example, 5.5 means UTC+05:30.',
       '仅适用于整段偏移固定的情况。5.5 表示 UTC+05:30。', '僅適用於整段偏移固定的情況。5.5 代表 UTC+05:30。')}</p>
   </div>
   <div>
   <div class="twocol">
   ${input('longitude','number',t('Longitude °','经度 °','經度 °'),'120','min="-180" max="180" step="any" inputmode="decimal"')}
   ${input('latitude','number',t('Latitude °','纬度 °','緯度 °'),'30.25','min="-90" max="90" step="any" inputmode="decimal"')}
   </div>
   <p class="help">${t('West and south are negative. Coordinates stay separate from the time zone.',
     '西经、南纬用负数。更换时区后请另填经纬度。', '西經、南緯用負數。變更時區後請另外填寫經緯度。')}</p>
   </div>
   <div class="twocol methods">
   ${select('solar',t('BaZi & Zi Wei clock','八字与紫微用时','八字與紫微用時'),
     [['solar',t('Apparent solar','真太阳时','真太陽時')],['civil',t('Civil','民用时','民用時')]])}
   ${select('midnight',t('Day starts','换日时间','換日時間'),[['zi','23:00'],['midnight','00:00']])}
   </div>
   <button class="primary" id="run" type="submit">${w.start} ${icon('go')}</button>
   <p class="error" role="alert" id="error" hidden></p>
   <p class="privacy">${icon('lock')}<span>${w.privacy}</span></p>
   </form>
  </details>
  <nav class="rail" hidden aria-label="${w.title}">
    <button id="back-edit" type="button">${icon('edit')}${w.again}</button>
    <a href="#questions">01　${w.prompts}</a>
    <a href="#fields">02　${w.chart}</a>
    <a href="#compare">03　${w.t('Inspect individual times', '细看每个时刻', '細看每個時刻')}</a>
    <a href="#save">${icon('save')}${w.save}</a>
  </nav>
 </aside>`
}
