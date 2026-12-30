// MIT · FatePal contributors. No personal values in URL fragments or preset links.
import { cases } from '../../src/cases.mjs'
import { reportTopics } from '../../src/personal-report.mjs'
import { reportWithTerms, springCase } from '../../src/report-terms.mjs'

export const languages = ['en', 'zh-CN', 'zh-TW']
export const prefixes = ['', 'zh-cn/', 'zh-tw/']
export const titles = ['English', '简体中文', '繁體中文']
export const presets = [
  { id: 'FPX-018', topic: 'work', anchor: 'midnight' },
  { id: 'FPX-049', topic: 'connection', anchor: 'fold' },
  { id: 'FPX-025', topic: 'rhythm', anchor: 'solar' },
  { id: springCase.id, topic: 'work', anchor: 'lichun' },
]
export const presetRequest = (id, language) => {
  const preset = presets.find((x) => x.id === id)
  const entry = id === springCase.id ? springCase : cases.find((x) => x.id === id)
  if (!entry || !preset || !languages.includes(language)) throw new RangeError('Unknown example')
  const input = (k) => ({ ...entry[k], ...(entry.zone && { timeZone: entry.zone }) })
  return { language, topic: preset.topic, left: input('a'), right: input('b') }
}

export const getReport = reportWithTerms
export const topicIds = reportTopics('en').map((x) => x.id)
export const choose = (language) => {
  const index = languages.indexOf(language)
  if (index < 0) throw new RangeError('Unsupported language')
  return (...words) => words[index] ?? words[1]
}
export const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
export const fmtOffset = (value) => {
  const mins = Math.round(Math.abs(value) * 60)
  return (
    'UTC' +
    (value < 0 ? '−' : '+') +
    String(Math.trunc(mins / 60)).padStart(2, '0') +
    ':' +
    String(mins % 60).padStart(2, '0')
  )
}
export function words(language) {
  const t = choose(language)
  return {
    t,
    language,
    title: t('Personal chart report', '个人命盘报告', '個人命盤報告'),
    intro: t(
      'Explore one question through BaZi, Zi Wei Dou Shu and Western astrology. Check each reading against a memory or a written record.',
      '从八字、紫微斗数和西洋占星看同一个问题，再用亲身经历核对。',
      '從八字、紫微斗數和西洋占星看同一個問題，再用親身經歷核對。',
    ),
    description: t(
      'Generate a personal BaZi, Zi Wei Dou Shu and Western astrology report in your browser. Compare two birth times or day boundaries, inspect the evidence and save a Markdown copy offline.',
      '在本机生成八字、紫微斗数和西洋占星个人报告。选择工作、约定或生活节奏，对照两种出生时间或换日规则，逐项查看依据，导出 Markdown。',
      '在裝置上產生八字、紫微斗數與西洋占星個人報告。從工作、約定或生活步調選一題，比較兩個出生時間或換日規則，逐項查看依據，匯出 Markdown。',
    ),
    topics: t(
      ['Work', 'Agreements', 'Daily rhythm'],
      ['工作交接', '相处约定', '生活节奏'],
      ['工作交接', '相處約定', '生活步調'],
    ),
    labels: t(
      ['23:00 or midnight', 'Two 01:30s in New York', 'Civil or apparent solar time', 'Across the Start of Spring'],
      ['23 点还是零点换日', '纽约的两个 01:30', '钟表时与真太阳时', '立春前后四分钟'],
      ['23 點或午夜換日', '紐約的兩個 01:30', '鐘錶時間與真太陽時', '立春前後四分鐘'],
    ),
    fields: {
      date: t('Birth date', '出生日期'),
      time: t('Local time', '当地时间', '當地時間'),
      gender: t('Chart setting', '排盘性别', '排盤性別'),
      solar: t('Chart clock', '取时', '取時'),
      midnight: t('Day begins', '换日', '換日'),
      longitude: t('Longitude', '经度', '經度'),
      latitude: t('Latitude', '纬度', '緯度'),
      offset: t('UTC offset (h)', 'UTC 时差（小时）', 'UTC 時差（小時）'),
      timeZone: t('Time zone, optional', '时区名（可选）', '時區名稱（選填）'),
    },
    solar: t('Apparent solar', '真太阳时', '真太陽時'),
    civil: t('Civil time', '钟表时', '鐘錶時間'),
    here: t('Local only', '仅本机计算', '僅在裝置上計算'),
    locked: t(
      'The calculator sends no inputs and saves no history. Exported files can identify you.',
      '计算时不上传资料，不保存历史。导出的文件可能包含可识别信息。',
      '計算時不會上傳資料，也不儲存紀錄。匯出的檔案可能含有可辨識身分的資訊。',
    ),
    side: t('Input', '方案'),
    paired: t('Compare a second setting', '增加一组对照', '增加一組對照'),
    run: t('Generate report', '生成报告', '產生報告'),
    own: t('Enter my details', '填写我的资料', '填寫我的資料'),
    sample: t('Example', '合成示例', '模擬範例'),
    custom: t('My settings', '自填资料', '自填資料'),
    inputs: t('Birth details', '排盘资料', '排盤資料'),
    pending: t(
      'Your settings have changed. Generate the report to see the new results.',
      '资料已修改。请重新生成报告以查看结果。',
      '資料已修改。請重新產生報告以查看結果。',
    ),
    download: t('Save report', '保存报告', '儲存報告'),
    missing: t('None', '无', '無'),
    fallback: t('Check both inputs and try again.', '请检查输入后再试。', '請檢查輸入後再試。'),
    original: t('Original chapters', '原文章节', '原文章節'),
    system: {
      bazi: t('BaZi', '八字'),
      ziwei: t('Zi Wei', '紫微'),
      western: t('Western', '西洋占星'),
    },
    limit: t(
      'Traditional readings support reflection. They cannot predict an outcome or identify the correct birth time.',
      '传统解读仅供回顾经历，不能用来预测结果或推断出生时间。',
      '傳統解讀僅供回顧經歷，無法預測結果或推斷出生時間。',
    ),
    printable: t('Print', '打印', '列印'),
    scope: t('How to read this report', '如何理解这份报告', '如何閱讀這份報告'),
  }
}
