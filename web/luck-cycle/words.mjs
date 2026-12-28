import { languages, samples, stamp } from './model.mjs'

export function words(lang) {
  const i = languages.indexOf(lang)
  if (i < 0) throw RangeError('Unknown language')
  const t = (...v) => v[i] ?? v[1]
  const sampleNames = [
    t('09:37 or 13:37?', '09:37 还是 13:37？', '09:37 還是 13:37？'),
    t('Two changes in 2012', '2012 年的两处分界', '2012 年的兩處分界'),
    t('Two branches called 未', '流年与大运同为未', '流年與大運同為未'),
    t('Same pillars, different onset', '四柱相同，起运不同', '四柱相同，起運不同'),
    t('Civil or solar time?', '钟表时与真太阳时', '鐘錶時間與真太陽時'),
    t('Two 02:30s in Auckland', '奥克兰的两个 02:30', '奧克蘭的兩個 02:30'),
    t('Seven seconds to Li Chun', '离立春还有 7 秒', '距立春還有 7 秒'),
    t('23:00 or midnight?', '23 点还是零点换日？', '23 點或午夜換日？'),
    t('Why is onset unavailable?', '为什么无法确定起运？', '為何無法確定起運？'),
    t('A 29 February onset', '2 月 29 日起运', '2 月 29 日起運'),
  ]
  return {
    t, i, lang,
    title: t('Da Yun & annual pillars', '起运与交运对照', '起運與交運對照'),
    description: t(
      'Calculate the first BaZi luck cycle in your browser. Compare two birth times, inspect the nine Da Yun rows and see where Li Chun and a projected anniversary split a year.',
      '在浏览器本地计算八字起运时间、起运年龄和九步大运。比较两个出生时刻，按公历年、日期或分秒查看立春流年与推算的交运界点。',
      '在瀏覽器本機計算八字起運時間、起運年齡與九步大運。比較兩個出生時間，依西曆年、日期或分秒查看立春流年與推算的交運分界。',
    ),
    intro: t(
      'When does the first ten-year cycle begin? Compare birth times and check which cycle and annual pillar apply on a date.',
      '第一步大运从哪天开始？对照两个出生时刻，查清指定日期的大运和流年。',
      '第一步大運從哪一天開始？比較兩個出生時間，查詢指定日期的大運和流年。',
    ),
    sample: t('Synthetic example', '合成示例', '模擬範例'),
    custom: t('Your settings', '自填资料', '自填資料'),
    sampleName: (id) => sampleNames[samples.indexOf(id)] + (id.startsWith('FP') ? ' · ' + id : ''),
    compare: t('Compare two inputs', '增加一组对照', '增加一組對照'),
    input: t('Birth details', '出生资料', '出生資料'),
    fresh: t('Use my details', '填写我的资料', '填寫我的資料'),
    run: t('Calculate', '开始计算', '開始計算'),
    apply: t('Update', '查询', '查詢'),
    scope: t('Check a period', '查询时段', '查詢時段'),
    forward: t('Forward', '顺行', '順行'),
    reverse: t('Reverse', '逆行'),
    first: t('First cycle', '首运', '首運'),
    firstTime: t('Nominal onset', '名义起运时点', '名義起運時間'),
    direction: t('Direction', '行运方向', '行運方向'),
    years: t('Engine year row', '引擎年份栏', '引擎年份欄'),
    age: t('Year difference', '年份差', '年份差'),
    completed: t('Full years', '已满周年', '已滿週年'),
    time: t('Chart clock', '排盘钟', '排盤時鐘'),
    birth: t('Birth record', '出生记录', '出生紀錄'),
    f: t('Female', '女'), m: t('Male', '男'),
    civil: t('Civil time', '钟表时', '鐘錶時間'),
    solar: t('Apparent solar', '真太阳时', '真太陽時'),
    units: t(['Year', 'Day', 'Minute', 'Second'], ['年', '日', '分', '秒']),
    annual: t('Annual', '流年'),
    luck: t('Da Yun', '大运', '大運'),
    terms: t('Li Chun', '立春'),
    unavailable: t('Unavailable', '无法确定', '無法確定'),
    phases: {
      BEFORE_BIRTH: t('Before birth', '出生前'),
      BEFORE_ONSET: t('Before onset', '未起运', '未起運'),
      BEYOND_NINE: t('After cycle 9', '超出九运', '超出九運'),
    },
    relations: t('Branch occurrences', '地支关系', '地支關係'),
    roles: {
      year: t('Year', '年支'), month: t('Month', '月支'), day: t('Day', '日支'), hour: t('Hour', '时支', '時支'),
      dayun: t('Da Yun', '运支', '運支'), annual: t('Annual', '流年支'),
    },
    groups: {
      natal: t('Natal only', '仅原局', '僅原局'), dayun: t('Cycle only', '含运支', '含運支'),
      annual: t('Annual only', '含流年支'), joint: t('Both roles', '运年同现', '運年同現'),
    },
    types: {
      CLASH: t('Clash', '相冲', '相沖'), COMBINATION_2: t('Six-combination', '六合'),
      COMBINATION_HALF: t('Half trine', '半合'), TRINE: t('Trine', '三合'),
      DIRECTIONAL: t('Directional', '三会', '三會'), PUNISHMENT: t('Punishment', '刑'),
      DESTRUCTION: t('Destruction', '相破'), HARM: t('Harm', '相害'),
    },
    termClock: t('Li Chun UTC offset', '立春显示时差', '立春顯示時差'),
    raw: t('Original fields', '原始字段', '原始欄位'),
    timeBasis: t(
      'Only Li Chun moves to this fixed offset. Cycle dates stay on the nominal birth calendar. No daylight saving is inferred for the query.',
      '这里只把立春换到指定的固定时差。起运和交运沿用出生地名义日历，查询时不推断夏令时。',
      '只有立春換算至指定的固定時差。起運和交運沿用出生地名義日曆，查詢時不推定日光節約時間。',
    ),
    ages: t(
      'Onset uses the nominal local clock. Subtract the birth year from the onset year for the year difference. Full years count birthdays.',
      '首运沿用出生地名义钟表时间。起运年份减出生年份得到年份差，已满周年另按生日计算。',
      '首次起運沿用出生地名義鐘錶時間。起運年份減去出生年份即為年份差，已滿週年另按生日計算。',
    ),
    conversion: t(
      'Measure from birth to the next monthly boundary (jie) for a forward cycle, or from the previous jie to birth for a reverse cycle. Convert each 3 days to 1 year, 6 hours to 1 month, 12 minutes to 1 day and 30 seconds to 1 hour. Keep leftover seconds separate.',
      '顺行从出生算到下一个节，逆行从上一个节算到出生。依次按 3 天折 1 年、6 小时折 1 月、12 分钟折 1 日、30 秒折 1 小时，余秒单列。',
      '順行從出生算到下一個節，逆行由上一個節算到出生。依序按 3 天折 1 年、6 小時折 1 月、12 分鐘折 1 日、30 秒折 1 小時，餘秒另列。',
    ),
    dates: t(
      'Each engine row spans ten calendar years, including the first and last. Use the timeline for dates within a year. Li Chun changes the annual pillar. The onset and its projected anniversaries change the cycle.',
      '引擎按公历年列运，首尾两年都算在内。查某一天要看下方分段。立春切换流年，起运和推算的交运时点切换大运。',
      '引擎按西曆年列出大運，包含起迄兩年。查某一天時請看下方分段。立春換流年，起運與推算的交運時間則是大運的分界。',
    ),
    source: t(
      'Timing and cycle rows come from @openfate/bazi-engine 2.2.0 (DAYUN_SECOND_V2). The Li Chun table comes from lunar-javascript 1.7.7 at UTC+08. Named zones use the time zone data available to this browser.',
      '时点与运序来自 @openfate/bazi-engine 2.2.0（DAYUN_SECOND_V2），立春取自 lunar-javascript 1.7.7 的 UTC+08 节气表。时区名由当前浏览器的时区数据核对。',
      '起運時間及運序來自 @openfate/bazi-engine 2.2.0（DAYUN_SECOND_V2）。立春採用 lunar-javascript 1.7.7 的 UTC+08 節氣表。時區名稱以目前瀏覽器的時區資料核對。',
    ),
    calendar: t(
      'The engine dates the first onset. For later transitions, this comparison adds 10, 20 … 90 calendar years to that original label. A leap day moves to 28 February when needed. The last boundary marks the end of the nine cycles shown here.',
      '引擎给出首运时点。此处从该时点分别加 10、20…90 个公历年推算后续分界。遇到非闰年，2 月 29 日取 2 月 28 日。最后一个分界只表示停止取值。',
      '引擎提供首次起運時間。此處由該時間分別加 10、20…90 個西曆年推算後續分界。平年將 2 月 29 日改為 2 月 28 日。最後一個分界只標示計算範圍的終點。',
    ),
    privacy: t(
      'Calculations stay in this page. The tool sends no inputs and keeps no history. Saved results and birth minutes can identify you.',
      '资料只在本页计算。不上传，不保存历史。出生时间和自行保存的文件可能透露个人信息。',
      '資料只在本頁計算。不會上傳或儲存紀錄。出生時間及自行儲存的檔案可能透露個人資訊。',
    ),
    limit: t(
      'These are calendar calculations under one BaZi convention. They cannot predict events or establish which birth time is correct.',
      '本工具核对一套八字历法口径。结果不能用来预测事件或反推出真实出生时间。',
      '本工具核對一套八字曆法的計算方式。結果無法預測事件，也無法反推出確切的出生時間。',
    ),
    saved: t('Save JSON', '保存 JSON', '儲存 JSON'),
    methods: t('Sources and checks', '来源与复算', '來源與驗算'),
    timeline: t('Cycle timeline', '交运时间线', '交運時間軸'),
    sequence: t('Nine cycles in order', '九步大运', '九步大運'),
    proof: t('Rebuild the onset', '起运怎么算', '起運怎麼算'),
    note: t('Birth times use second 00.', '出生时分按第 00 秒计算。', '出生時間按第 00 秒計算。'),
    warn: t(
      'The birth minute contains a monthly solar term. A record without seconds cannot determine the side of the boundary.',
      '出生这一分钟内交节。如果原记录没有秒数，无法确认实际落在哪一侧。',
      '出生這一分鐘內交節。如果原紀錄沒有秒數，無法確認實際落在哪一側。',
    ),
    same: t('Same', '相同'), changed: t('Different', '不同'),
    fallback: t('Check the fields and try again.', '请检查输入后再试。', '請檢查輸入後再試。'),
  }
}

export function errorText(w, code) {
  const { t } = w
  return ({
    birthDate: t('Use a valid Gregorian birth date in 1901–2098.', '请输入 1901–2098 年的有效公历生日。', '請填 1901–2098 年的有效西曆生日。'),
    birthTime: t('A known birth minute is required. Do not guess it.', '须有确切的出生时分，请勿猜填。', '需要確切的出生時間，請勿猜填。'),
    longitude: t('Longitude must be between −180 and 180.', '经度须在 −180 到 180 之间。', '經度須在 −180 與 180 之間。'),
    latitude: t('Latitude must be strictly between −90 and 90.', '纬度须大于 −90 且小于 90。', '緯度須大於 −90 且小於 90。'),
    gender: t('Select the chart setting used for cycle direction.', '请选择排盘性别，用于确定行运方向。', '請選擇排盤性別以判定順逆。'),
    offset: t('Supply the UTC offset at birth, including daylight saving, from −12 to +14 in whole minutes. Try +05:45 or 5.75.',
      '填写出生时的 UTC 时差，含夏令时，范围 −12 至 +14，须为整分钟。例如 +05:45 或 5.75。', '填入出生時的 UTC 時差，含日光節約時間，範圍 −12 至 +14，須為整分鐘。例如 +05:45 或 5.75。'),
    zone: t('Enter a recognized IANA time zone or UTC.', '请填可识别的 IANA 时区名或 UTC。', '請填可辨識的 IANA 時區名稱或 UTC。'),
    gap: t('This local minute did not occur. Check the original record.', '该时区跳过了这个分钟，请回查原始记录。', '這個時區跳過此分鐘，請查核原始紀錄。'),
    seconds: t('The historical offset cannot be represented here. Do not round it.', '这里无法使用该历史时差，请勿取整。', '這裡無法使用該歷史時差，請勿四捨五入。'),
    mismatch: t('The entered offset does not match this zone and minute.', '所填偏移与时区及分钟不符。', '所填偏移與時區及時間不符。'),
    fold: t('The minute repeats. Select an occurrence only if a record supports it.', '该分钟出现多次。请根据独立记录选择。', '這個時間重複出現。請依其他紀錄選擇。'),
    choose: t('Confirm the offset for this minute.', '请确认这个时刻的偏移。', '請確認該時刻的偏移。'),
    termOffset: t('Use a whole-minute offset from −12 to +14 for Li Chun.', '立春显示时差须在 −12 到 +14 之间，精度为整分钟。', '立春顯示時差須介於 −12 和 +14 之間，精度為整分鐘。'),
    year: t('Use a Gregorian year from 1901 to 2199.', '请选择 1901–2199 年。', '請選擇 1901–2199 年。'),
    queryDate: t('Use an existing date in 1901–2199.', '请输入 1901–2199 年内的有效日期。', '請填 1901–2199 年內的有效日期。'),
    minute: t('Enter a minute in HH:mm, such as 16:27.', '用 HH:mm 输入分钟，如 16:27。', '用 HH:mm 輸入分鐘，例如 16:27。'),
    second: t('Enter a second in HH:mm:ss, such as 16:27:07.', '用 HH:mm:ss 输入秒数，如 16:27:07。', '用 HH:mm:ss 輸入秒數，例如 16:27:07。'),
    edge: t('The adjacent interval is outside 1901–2199.', '相邻时段超出 1901–2199 年范围。', '相鄰時段超出 1901–2199 年範圍。'),
    PILLAR_TERM_BOUNDARY_MISMATCH: t(
      'The chart clock and the birth instant give different year or month pillars. V2 withholds onset. No legacy date is used.',
      '排盘钟与实际瞬时查得的年柱或月柱不一致。V2 无法确定起运，未采用旧版日期。',
      '排盤時鐘與出生瞬時查得的年柱或月柱不一致。V2 無法確定起運，未採用舊版日期。',
    ),
    TERM_LOOKUP_UNAVAILABLE: t('The engine could not verify the solar term interval.', '引擎未能确认节令间隔。', '引擎無法確認節令間隔。'),
    INVALID_TIMEZONE: t('This time zone or offset is unsupported.', '不支持此时区或时差。', '不支援此時區或時差。'),
  })[code] ?? w.fallback
}

export function duration(w, seconds) {
  const suffix = w.t(['d', 'h', 'm', 's'], ['天', '小时', '分', '秒'], ['天', '小時', '分', '秒'])
  const n = Math.abs(seconds)
  return [Math.floor(n / 86400), Math.floor(n / 3600) % 24, Math.floor(n / 60) % 60, n % 60]
    .map((x, i) => x ? x + (w.i ? '\u00a0' : '') + suffix[i] : '').filter(Boolean).join(' ') || '0' + suffix[3]
}
export function headline(w, doc) {
  const { t } = w, [a, b] = doc.sides.map((v) => v.r)
  if (!a.daYun || (b && !b.daYun)) return t('Check why onset is unavailable', '起运时点待核对', '起運時間待查核')
  if (!b) {
    const row = doc.rows[0].entries[0]
    if (doc.rows.length === 1) return row.cycleIndex
      ? t('Cycle ' + row.cycleIndex + ' · ', '第 ' + row.cycleIndex + ' 步大运 · ', '第 ' + row.cycleIndex + ' 步大運 · ') +
          a.daYun.cycles[row.cycleIndex - 1].ganZhi
      : w.phases[row.phase]
    return t('This period has ', '查询时段共 ', '查詢時段共 ') + doc.rows.length + t(' intervals', ' 个区间', ' 個區間')
  }
  const delta = (stamp(a.daYun.startDate) - stamp(b.daYun.startDate)) / 1000
  if (!delta) return t('Both start at the same time', '两组起运时点相同', '兩組起運時間相同')
  const key = delta > 0 ? 'B' : 'A'
  const other = key === 'A' ? 'B' : 'A'
  return key + t(' starts ', ' 比 ' + other + ' 早 ') + duration(w, delta) + t(' earlier', '起运', '起運')
}
