// MIT · preserve native characters and machine-readable field names in the evidence.
import { palaceName, starName, bureauName } from '../../src/notes.mjs'
import simple from '../../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/zh-CN/star.js'

export const languages = ['en', 'zh-CN', 'zh-TW']
export const labels = ['English', '简体中文', '繁體中文']
export const prefixes = ['', 'zh-cn/', 'zh-tw/']
export const esc = (value) => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const simpleNames = { 命宮:'命宫', 財帛:'财帛', 遷移:'迁移', 僕役:'仆役', 官祿:'官禄' }
const names = { 祿:['Lu','禄'], 權:['Quan','权'], 科:['Ke','科'], 忌:['Ji','忌'] }
export const pair = (v) => v.index === null ? '—' : v.stem + v.branch

export function words(language) {
  const locale = languages.indexOf(language)
  if (locale < 0) throw RangeError('Choose a supported language.')
  const t = (...values) => values[locale]
  const type = (v) => v ? t(...names[v],v) : t('No mark','无四化','無四化')
  const layer = {
    natal:t('Natal','本命','本命'), decadal:t('Decade','大限','大限'), age:t('Small limit','小限','小限'),
    yearly:t('Year','流年','流年'), monthly:t('Month','流月','流月'), childhood:t('Childhood','童限','童限'),
  }
  const kind = {
    'new-year':t('Lunar New Year','农历新年','農曆新年'),
    'month-start':t('Month begins','初一','初一'),
    'leap-start':t('Leap month begins','闰月初一','閏月初一'),
    'leap-second-half':t('Leap month, day 16','闰月十六','閏月十六'),
    other:t('Layer change','换层','換層'),
  }
  const example = {
    leap:t('Leap month · 15 to 16','闰月十五至十六','閏月十五至十六'), month:t('Two month starts','两次初一','兩次初一'),
    year:t('Lunar New Year','过年换岁','農曆新年'), child:t('First decade','童限转大限','童限轉大限'),
    limit:t('Age 120 to 121','虚岁 120 至 121','虛歲 120 至 121'),
  }
  const lunar = (v) => t('Lunar ', '农历', '農曆') + v.year + t(' / ', '年', '年') +
    (v.isLeap ? t('leap ', '闰', '閏') : '') + v.month + t(' / ', '月', '月') + v.day + t('', '日', '日')
  const count = (n) => t(n === 1 ? '1 day' : n + ' days', n + ' 天', n + ' 天')
  const age = (n) => t('Nominal age ', '虚岁 ', '虛歲 ') + n
  const star = (r) => t(starName(r.star), simple.default[r.starKey], r.star)
  const palace = (name) => t(palaceName(name), simpleNames[name] ?? name, name)
  const bureau = (name) => t(bureauName(name), name, name)
  const layerLabel = (v, key) => layer[v.state === 'childhood' ? 'childhood' : key]
  const status = {
    available:t('In range','表内','表內'), childhood:layer.childhood,
    'outside-table':t('Outside table','超出表格','超出表格'),
  }
  const errors = {
    date:t('Enter a valid date from 1900-01-31 to 2099-12-31.', '请输入 1900-01-31 至 2099-12-31 的有效日期。', '請輸入 1900-01-31 至 2099-12-31 的有效日期。'),
    time:t('Enter a time between 00:00 and 23:59.', '时间范围为 00:00 至 23:59。', '時間範圍為 00:00 至 23:59。'),
    offset:t('Use a signed UTC offset such as +08:00 or −04:00, within ±14:00. Use +00:00 for UTC.',
      '时差需带正负号，例如 +08:00 或 −04:00，范围为 ±14:00。零时差请填 +00:00。',
      '時差須包含正負號，例如 +08:00 或 −04:00，範圍為 ±14:00。零時差請填 +00:00。'),
    longitude:t('Enter a longitude from −180 to 180. Use a minus sign for west.', '请输入 −180 到 180 的经度，西经为负。', '請輸入 −180 到 180 的經度，西經為負。'),
    order:t('The end must be on or after the start.', '结束日期不能早于开始日期。', '結束日期不可早於開始日期。'),
    length:t('Choose at most 366 dates, counting both endpoints.', '起止日都计入，最多 366 天。', '起訖日都計入，最多 366 天。'),
    early:t('Start on or after the effective birth date. Check the birth clock and rollover.', '目标日期不能早于排盘日。请检查出生时钟和换日选择。', '目標日期不可早於排盤日。請檢查出生時鐘與換日設定。'),
    placement:t('The adjusted birth date must be within the supported calendar.', '换日后的出生日期须在支持范围内。', '換日後的出生日期須在支援範圍內。'),
    other:t('Check all fields and calculate again.', '请检查所有字段后重新计算。', '請檢查所有欄位後重新計算。'),
  }
  return {
    language,t,type,layer,kind,example,lunar,count,age,star,palace,bureau,layerLabel,status,errors,
    title:t('Zi Wei through time','紫微时间层对照','紫微時間層對照'),
    pageTitle:t('Zi Wei Dou Shu calculator for decades, years and months','紫微斗数大限、小限、流年与流月计算器','紫微斗數大限、小限、流年與流月計算器'),
    intro:t('Follow one star through the decade, small limit, year and month. See when the Life palace changes and why the same star can have two palace names.',
      '从同一颗星出发，对照大限、小限、流年与流月。逐日查看命宫何时变化，弄清同一颗星为何会对应不同宫名。',
      '從同一顆星出發，對照大限、小限、流年與流月。逐日查看命宮何時改變，了解同一顆星為何會對應不同的宮名。'),
    private:t('Calculated on this device','仅在本机计算','只在裝置上計算'),
    privacy:t('No details are sent, saved by this page or added to links. Changing language opens a fresh example.',
      '本页不发送、不保存输入，也不把输入写入链接。切换语言会重新载入示例。',
      '本頁不會傳送或儲存輸入的資料，也不會把資料寫入連結。切換語言後會重新載入範例。'),
    scope:t('Use this tool to check a traditional calendar calculation. It cannot predict events. Dates and positions may identify a chart. Share with care.',
      '本工具用于核对传统排盘规则，不能预测事件。日期和宫位可能让人辨认出命盘，分享前请留意隐私。',
      '本工具用於核對傳統排盤規則，無法預測事件。日期與宮位可能讓人辨認出命盤，分享前請留意隱私。'),
    sample:t('Synthetic example','合成示例','模擬範例'),
    custom:t('Your calculation','自定义盘面','自訂命盤'),
    chart:t('Birth chart','出生盘','出生命盤'),
    dates:t('Dates to compare','对照日期','比較日期'),
    clock:t('Birth clock','出生时钟','出生時鐘'),
    life:t('Life index','命宫下标','命宮索引'),
    natalStar:t('Natal star','原盘星曜','原盤星曜'),
    noChange:t('No change','未变','未變'),
    one:t('One date','单日','單日'),
    pending:t('Settings changed. Calculate to refresh the chart.', '条件已改动，请重新排盘。', '設定已變更，請重新排盤。'),
    offset:t('UTC offset at birth','出生时的 UTC 时差','出生時的 UTC 時差'),
    civil:t('Civil time','民用时间','民用時間'),
    solar:t('Apparent solar time','真太阳时','真太陽時'),
    female:t('Female','女','女'), male:t('Male','男','男'),
    midnight:t('Midnight','零点','午夜'),
    method:t('How to check this calculation','如何复核','如何核對'),
    articles:t('Five checks you can repeat','五个可以复算的问题','五個可以重算的問題'),
    run:t('Load example','载入示例','載入範例'),
  }
}
