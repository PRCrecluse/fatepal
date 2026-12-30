// SPDX-License-Identifier: MIT
import { choose, names } from '../../experiments/time-report/prose.mjs'
import { cases } from '../../experiments/time-report/cases.mjs'

export const languages = ['en', 'zh-CN', 'zh-TW']
export const folders = ['', 'zh-cn/', 'zh-tw/']
export const labels = ['English', '简体中文', '繁體中文']
export const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
export const presets = [
  ['qingming', 'work'], ['three', 'work'], ['summer', 'rhythm'], ['fold', 'connection'],
  ['FPW-017', 'work'], ['FPW-006', 'connection'],
  ['FPW-003', 'connection'], ['FPW-004', 'connection'],
]
export function example(id, language) {
  const item = presets.find(([x]) => x === id)
  if (!item || !languages.includes(language)) throw RangeError('Choose an example.')
  return { input: { ...cases.find((x) => x.id === item[0]).input }, topic: item[1], language }
}
export function words(language) {
  const t = choose(language)
  return { t, ...names(language), lang: language,
    headline: t('What can I read without a birth time?', '时辰不详，哪些解读还成立？', '時辰不詳，哪些解讀還成立？'),
    titleTag: t('Unknown birth time report for BaZi, Zi Wei and Western astrology', '出生时辰不详的个人报告｜八字、紫微斗数与西洋占星', '出生時辰不詳的個人報告｜八字、紫微斗數與西洋占星'),
    description: t('Compare each local minute of a date or a shorter interval. See which BaZi, Zi Wei Dou Shu and Western astrology prompts stay the same and where the evidence changes.',
      '只知道出生日期也能对照。逐分比较八字、紫微斗数和西洋占星的提示与依据，找出哪些内容相同，哪些要等查到出生记录才能判断。',
      '只知道出生日期也能比對。逐分比較八字、紫微斗數和西洋占星的提示與依據，找出哪些內容相同，哪些要查到出生紀錄才能判斷。'),
    intro: t('Check a whole date or just the minutes you remember. Compare the questions and the chart fields behind them, without guessing a birth hour.',
      '只记得日期就看一整天，记得大概时段就缩小范围。逐分对照提示和排盘依据，无须猜一个出生时辰。',
      '只記得日期就看一整天，記得大致時段就縮小範圍。逐分比對提示和排盤依據，不必猜出生時辰。'),
    local: t('Calculated on this device', '本机计算', '在裝置上計算'),
    privacy: t('No names needed. This page sends no entries to a server. Exports include your settings. Keep them private.',
      '无需姓名。填写的资料不会上传。导出文件包含你的设置，请妥善保管。',
      '不需姓名。填寫的資料不會上傳。匯出檔案含有你的設定，請妥善保管。'),
    samples: t('Try an example', '试算示例', '試算範例'),
    preset: [t('Qingming', '清明交节', '清明交節'), t('3 minutes', '缩到 3 分钟', '縮至 3 分鐘'),
      t('Date only', '只知日期', '只知日期'), t('01:30 twice', '两个 01:30', '兩個 01:30'),
      t('Midnight', '午夜前后', '午夜前後'), t('Clock gap', '跳过的时间', '跳過的時間'),
      t('FPW-003 · Civil time','FPW-003 · 民用时','FPW-003 · 民用時'),
      t('FPW-004 · Apparent solar time','FPW-004 · 真太阳时','FPW-004 · 真太陽時')],
    edit: t('Birth details', '输入出生资料', '輸入出生資料'),
    topic: t('What would you like to revisit?', '想回顾哪件事？', '想回顧哪件事？'),
    topics: { work: t('Work', '工作'), connection: t('A promise', '约定', '約定'), rhythm: t('A break', '休息') },
    start: t('Compare minutes', '逐分对照', '逐分比對'),
    cancel: t('Stop', '停止'),
    again: t('Review settings', '修改资料', '修改資料'),
    stale: t('Your settings changed. Compare again to read the new result.', '资料有变。请重新对照，查看这次的结果。', '資料已變更。請重新比對這次的結果。'),
    waiting: t('Checking local time', '正在核对当地时间', '正在核對當地時間'),
    working: t('Comparing charts', '正在逐分排盘', '正在逐分排盤'),
    record: t('Times to check', '回查记录', '回查紀錄'),
    left: t('Time A', '时刻 A', '時刻 A'), right: t('Time B', '时刻 B', '時刻 B'),
    pair: t('Compare two instants', '挑两个时刻细看', '挑兩個時刻細看'),
    single: t('See this instant', '查看这个时刻', '查看這個時刻'),
    evidence: t('See the cited fields', '查看字段依据', '查看欄位依據'),
    minutes: t('Reading at this time', '此时的报告', '此時的報告'),
    full: t('Open the full reading', '展开单独解读', '展開單一時刻的解讀'),
    diff: t('Changed evidence', '变化的依据', '改變的依據'),
    example: t('Synthetic example', '模拟案例', '模擬範例'),
    custom: t('Your comparison', '这次的对照', '這次的比對'),
    save: t('Save a copy', '保存一份', '儲存一份'),
    error: t('The calculation could not be verified. Check the settings and try again.',
      '未能核对完整结果。请检查资料后重新计算。', '無法核對完整結果。請檢查資料後重新計算。'),
    errors: {
      DATE: t('Use a valid date from 1901 through 2098, including any next day.', '请填写 1901 至 2098 年的有效日期，跨日也不能超出范围。', '請填寫 1901 至 2098 年的有效日期，跨日也不能超出範圍。'),
      TIME: t('Fill in both endpoints as HH:mm.', '请用时分填齐起止时间。', '請填妥開始與結束時間。'),
      ZONE: t('Check the IANA zone, such as Asia/Taipei.', '请核对时区名称，例如 Asia/Taipei。', '請核對時區名稱，例如 Asia/Taipei。'),
      OFFSET: t('Use hours from −12 to +14, in whole minutes.', '请输入 −12 至 +14 小时，精确到整分。', '請輸入 −12 至 +14 小時，精確到整分。'),
      COORD: t('Check both coordinates. Exclude the poles.', '请核对经纬度，不能使用两极。', '請核對經緯度，兩極除外。'),
      WORKER: t('This browser blocked the local calculator. Try a recent browser with Web Workers enabled.',
        '浏览器拦截了本地计算。请使用支持 Web Worker 的新版浏览器。', '瀏覽器阻擋了本機計算。請使用支援 Web Worker 的新版瀏覽器。'),
    },
  }
}
export const marks = {
  go: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  next: '<path d="m9 6 6 6-6 6"/>',
  prev: '<path d="m15 6-6 6 6 6"/>',
  edit: '<path d="m14 5 5 5M4 20l4-1L21 6l-3-3L5 16z"/>',
  save: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  print: '<path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zm11-3h1"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  brand: '<circle cx="12" cy="12" r="9"/><path d="M12 0v24M0 12h24M4 20 20 4"/><circle cx="12" cy="12" r="4" fill="currentColor"/>',
}
export const icon = (id) => '<svg width="20" height="20" aria-hidden="true" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" viewBox="0 0 24 24" fill="none">' + marks[id] + '</svg>'
