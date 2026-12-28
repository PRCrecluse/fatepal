import { esc as e, offsetText, samples, block, wall } from './model.mjs'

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

export function choices(w, slots) {
  const { t } = w
  const choose = t('Use','选用','選用')
  const card = ({ from,through,status,candidates }) => {
    const text = status === 'gap' ? w.reason('NONEXISTENT_CIVIL_TIME') :
      status === 'fold' ? t('Repeated time. Use separate evidence to choose.',
        '当地时间重复出现。请凭独立记录选择。','當地時間重複出現。請依其他紀錄選擇。') :
        t('One UTC instant per second','每秒对应一个 UTC 瞬时','每秒對應一個 UTC 瞬時')
    return `<div><b>${block(from,through)} · ${text}</b>${candidates.map((c) =>
      `<div class="option"><span>${wall(c.utc)}${c.utc === c.end ? '' : ' → ' + wall(c.end)}</span>${c.supported ?
        `<button type="button" data-use="${c.offset}">${choose} UTC${c.offset}</button>` :
        `<strong>UTC${c.offset} · ${w.reason('UNSUPPORTED_ZONE_OFFSET')}</strong>`}</div>`).join('')}</div>`
  }
  return slots.map(card).join('')
}

export function editor(w, req) {
  const { t } = w, x = req.input
  const blank = t('Choose…','请选择…','請選擇…')
  const field = (k,title,attrs,cls = '') => {
    const value = k === 'offset' ? offsetText(x.offset) : x[k] ?? ''
    return `<label class="${cls}" for="${k}">${title}<input id="${k}" autocomplete="off" ${attrs} value="${e(value)}"></label>`
  }
  const select = (k,title,list,cls='') => `<label class="${cls}" for="${k}">${title}<select id="${k}" required>
<option value="">${blank}</option>${list.map(([key,text]) =>
    `<option value="${key}"${x[k] === key ? ' selected' : ''}>${text}</option>`).join('')}</select></label>`
  const zones = ['Asia/Shanghai','Asia/Taipei','Asia/Hong_Kong','Asia/Singapore','Asia/Tokyo','Asia/Kolkata',
    'Asia/Kathmandu','America/New_York','America/Los_Angeles','Europe/London','Europe/Paris','Pacific/Auckland',
    'Australia/Lord_Howe','Pacific/Apia','UTC']
  return `<aside id="editor" class="panel" hidden>
<div class="topline"><h2>${w.input}</h2><button type="button" class="link" id="mine">${icon('edit')}${w.own}</button></div>
<label class="sample" for="samples">${w.sample}
<select id="samples">${samples.map((id) => `<option value="${id}"${id===req.id?' selected':''}>${w.sampleName(id)}</option>`).join('')}<option value="" disabled>${w.custom}</option></select></label>
<button id="toggle" type="button" aria-expanded="false" aria-controls="settings">${w.edit}</button>
<div id="settings"><datalist id="zones">${zones.map((z) => `<option value="${z}"></option>`).join('')}</datalist>
<div class="field-grid">
${field('date',t('Birth date','出生日期'),'type="date" required min="1901-01-01" max="2098-12-31"')}
${field('time',t('Local time','当地时间','當地時間'),'type="text" required maxlength="14" placeholder="HH:mm:ss" aria-describedby="format" spellcheck="false"')}
<p class="wide quiet" id="format">${t('HH:mm checks all 60 seconds. Use HH:mm:ss only when recorded.','HH:mm 查看 60 秒。记录有秒才填 HH:mm:ss。','HH:mm 查看 60 秒。紀錄有秒才填 HH:mm:ss。')}</p>
${field('offset',t('UTC offset','UTC 总偏移','UTC 總時差'),'type="text" required maxlength="20" placeholder="+08:00"')}
${select('gender',t('Sex for direction','性别（定顺逆）','性別（定順逆）'),[['female',t('Female','女')],['male',t('Male','男')]])}
</div>
<div class="zone-line">${field('timeZone',t('IANA zone, optional','IANA 时区名（可选）','IANA 時區名稱（選填）'),
'type="text" maxlength="96" list="zones" spellcheck="false" autocapitalize="none" placeholder="Asia/Taipei"')}
<button type="button" id="check">${t('Check','核对','核對')}</button></div>
<div class="slots" id="slots" aria-live="polite" hidden></div>
<p class="quiet zone-help">${t('Include daylight saving. Add a zone to check skipped or repeated times.','总偏移含夏令时。填时区名可核对跳时和回拨。','總時差含日光節約時間。填寫時區名稱可核對跳時及回撥。')}</p>
<div class="field-grid">
${field('longitude',t('Longitude','经度','經度'),'type="text" required maxlength="24" placeholder="120"')}
${field('latitude',t('Latitude','纬度','緯度'),'type="text" required maxlength="24" placeholder="30"')}
${select('solar',t('Pillar clock','排柱时钟','排柱時間'),[[false,w.civil],[true,w.solar]])}
${select('midnight',t('Day starts','换日界线','換日界線'),[[true,w.midnight],[false,w.i ? w.late : '23:00']])}
</div>
<p class="quiet note" id="solar-help" hidden>${w.solarNote}</p>
<details class="guide"><summary>${t('How to enter a record','填写说明','填寫說明')}</summary>
<p>${t('Use a Gregorian date in 1901–2098 and the original 24-hour civil time. Do not adjust the clock yourself. Leave unknown seconds out. An unknown hour cannot be calculated.',
'限 1901–2098 年公历。用 24 小时制填原始民用时间，不要预先校正。未知秒数留空，时辰不明无法计算。',
'限 1901–2098 年公曆。以 24 小時制填寫原始民用時間，無須預先校正。秒數不明就省略，時辰不明無法計算。')}</p>
<p>${t('East and north are positive. West and south are negative. Longitude enters the solar correction. Latitude keeps the shared input format and does not change BaZi.',
'东经、北纬为正，西经、南纬为负。经度用于真太阳时校正。纬度沿用排盘输入格式，不改变八字。',
'東經、北緯為正，西經、南緯為負。經度用於真太陽時校正。緯度沿用排盤格式，不影響八字。')}</p>
<p>${t('Use +05:45 or 5.75 for UTC+05:45. A fixed offset gives an instant without checking zone history. Named zones use this device’s time zone rules. Do not select a repeated time without an independent record.',
'UTC+05:45 可填 +05:45 或 5.75。只填固定偏移不会核对历史时区。时区名按本机规则逐秒核对。回拨时须另有记录才能选择。',
'UTC+05:45 可填 +05:45 或 5.75。僅填固定時差不會核對歷史時區。填寫時區名稱後依裝置規則逐秒核對。回撥時須有其他紀錄才能選擇。')}</p>
</details>
<p role="alert" class="problem" id="problem" hidden></p>
<button type="submit" class="primary" id="calculate">${w.run}${icon('arrow')}</button>
<div class="pair-actions"><button id="clear" class="link" type="button">${t('Clear form','清空资料','清除資料')}</button><button type="button" class="link" id="restore">${icon('reset')}${t('Reset example','恢复示例','還原範例')}</button></div>
<p class="private">${icon('lock')}${w.privacy}</p></div></aside>`
}
