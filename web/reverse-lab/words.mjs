// MIT · FatePal contributors. Each edition uses the same fields and the same calendar.
import { readers } from './locales/index.mjs'
export const languages = [
  {lang:'en',chartLanguage:'en',folder:'',label:'English',og:'en_US',home:''},
  {lang:'zh-CN',chartLanguage:'zh-CN',folder:'zh-cn/',label:'简体中文',og:'zh_CN',home:'zh-cn/'},
  {lang:'zh-TW',chartLanguage:'zh-TW',folder:'zh-tw/',label:'繁體中文',og:'zh_TW',home:'zh-tw/'},
  ...readers,
]
export const editions = languages.map(({lang,folder,label}) => [lang,folder,label])

const labels = {
  title: ['BaZi reverse lookup by minute | Four Pillars · FatePal', '八字四柱反查，按分钟核对日期与时辰 | FatePal', '八字四柱反查，逐分鐘核對日期與時辰 | FatePal'],
  description: [
    'Enter four BaZi pillars and a local date range. Find matching minutes and UTC instants in this offline tool. Compare civil and apparent solar time, repeated hours and day boundaries.',
    '输入年、月、日、时四柱和已知日期范围，在本机查找对应的整分钟和 UTC 时刻。比较民用时与真太阳时，查看回拨、跳时及不同换日口径的影响。',
    '輸入年、月、日、時四柱和已知的日期範圍，在本機找出符合的整分鐘與 UTC 時刻。比較民用時和真太陽時，查看時鐘撥回、跳時及換日方式的影響。',
  ],
  skip: ['Skip to the calculator', '跳到反查工具', '跳至反查工具'],
  languages: ['Language', '语言', '語言'],
  source: ['Source', '源码', '原始碼'],
  kicker: ['Chart Lab  /  BaZi', '历法实验  /  八字', '曆法實驗  /  八字'],
  heading: ['Four Pillars reverse lookup', '八字四柱反查', '八字四柱反查'],
  lead: ['Which minutes give the same year, month, day and hour pillars? Search a known time span and check both ends of each match.', '同一组四柱，可能对应哪些时刻？在已知的时间范围内逐分钟查找，再用首尾两刻重新排盘。', '同一組四柱，會對應哪些時刻？在已知的時間範圍內逐分鐘比對，再用每段的起訖時刻重新排盤。'],
  examples: ['Try an example', '试算示例', '試算範例'],
  civil: ['1995 · Civil', '1995 民用时', '1995 民用時'],
  apparent: ['1995 · Solar', '1995 真太阳时', '1995 真太陽時'],
  fold: ['New York · Repeated hour', '纽约回拨', '紐約撥回一小時'],
  gap: ['Skipped hour', '跳过一小时', '跳過一小時'],
  more: ['More examples', '更多示例', '更多範例'],
  apparentFold: ['New York · Solar time during the repeat', '纽约回拨时的真太阳时', '紐約撥回時的真太陽時'],
  year: ['1995 · Full calendar year', '1995 全年', '1995 全年'],
  term: ['Start of Spring · 16:27 to 16:28', '立春前后 · 16:27 至 16:28', '立春前後 · 16:27 至 16:28'],
  midnight: ['Leap day · Start at 00:00', '闰日 · 00:00 换日', '閏日 · 00:00 換日'],
  ziHour: ['Leap day · Start at 23:00', '闰日 · 23:00 换日', '閏日 · 23:00 換日'],
  mixedOffsets: ['Paris 1911 · A partial result', '巴黎 1911 · 只能核对一部分', '巴黎 1911 · 僅能核對部分時刻'],
  historical: ['Paris 1901 · Offset in seconds', '巴黎 1901 · 秒级时差', '巴黎 1901 · 精確到秒的時差'],
  settings: ['Search settings', '反查条件', '反查條件'],
  clear: ['Clear', '清空', '清除'],
  pillars: ['Year · Month · Day · Hour', '年柱 · 月柱 · 日柱 · 时柱', '年柱 · 月柱 · 日柱 · 時柱'],
  inputTip: ['Enter the eight Chinese characters in this order. Spaces are optional.', '依次填入八个汉字，可用空格隔开。', '依序填入八個漢字，可用空格隔開。'],
  from: ['From', '起始', '起點'],
  to: ['Through', '截止', '終點'],
  range: ['Local date and time', '当地日期与时间', '當地日期與時間'],
  bounds: ['Include both endpoints. Up to 366 days in 1901–2098.', '首尾都计入。限 1901 至 2098 年，每次最多 366 天。', '起訖都算在內。限 1901 至 2098 年，每次最多 366 天。'],
  probe: ['Check one minute', '另查一分钟', '另查一分鐘'],
  optional: ['Optional', '可选', '選填'],
  probeHint: ['The optional minute check must fall inside the range.', '如需另查一分钟，请选范围内的时刻。', '如要另查一分鐘，請選範圍內的時刻。'],
  zoneType: ['Time zone', '时区', '時區'],
  named: ['Named zone', '地区时区', '地區時區'],
  fixed: ['Fixed offset', '固定时差', '固定時差'],
  timeZone: ['IANA zone', 'IANA 时区名', 'IANA 時區名稱'],
  offset: ['UTC offset', 'UTC 时差', 'UTC 時差'],
  longitude: ['Longitude (°)', '经度（°）', '經度（°）'],
  fixedHint: ['Use +08:00 or −05:00. Include any daylight adjustment. West longitudes are negative.', '时差可填 +08:00 或 −05:00，须包含当时的夏令时调整。西经填负数。', '時差可填 +08:00 或 −05:00，請計入當時的日光節約時間。西經填負數。'],
  namedHint: ['Use a zone such as America/New_York. The browser applies its historical offsets. West longitudes are negative.', '例如 America/New_York。按浏览器自带的历史时区数据计算。西经填负数。', '例如 America/New_York。以瀏覽器內建的歷史時區資料計算。西經填負數。'],
  east: ['{degrees}° E','东经 {degrees}°','東經 {degrees}°'],
  west: ['{degrees}° W','西经 {degrees}°','西經 {degrees}°'],
  clock: ['BaZi clock', '排盘时钟', '排盤時鐘'],
  standard: ['Civil time', '民用时', '民用時'],
  solar: ['Apparent solar time', '真太阳时', '真太陽時'],
  boundary: ['Day starts at', '换日时刻', '換日時刻'],
  run: ['Find matching minutes', '查找相符时段', '找出符合的時段'],
  cancel: ['Stop', '停止', '停止'],
  private: ['Runs on this device. This page never sends or saves your entries.', '计算只在本机进行，页面不会发送或保存输入。', '只在本機計算，網頁不會傳送或儲存輸入內容。'],
  live: ['Search result', '反查结果', '反查結果'],
  sample: ['Worked example', '示例结果', '範例結果'],
  matched: ['Match found', '有相符时段', '有符合的時段'],
  none: ['No match', '没有相符时段', '沒有符合的時段'],
  'no-instants': ['Skipped range', '整段时间被跳过', '整段時間都跳過了'],
  incomplete: ['Partial result', '结果不完整', '結果不完整'],
  noneText: ['Every supported instant was checked. No instant in this range produced all four pairs. Review the range, clock and order of the pillars.', '已核对范围内所有可计算的时刻，没有一刻四柱都相符。请复核范围、排盘时钟和四柱顺序。', '已核對範圍內所有可計算的時刻，沒有一刻四柱都符合。請確認範圍、排盤時鐘和四柱順序。'],
  skipText: ['These local clock readings did not occur in the selected zone. Try a wider range to see the minutes on either side.', '所选时区跳过了整段时间。扩大范围可以查看跳时前后的分钟。', '所選時區跳過了整段時間。擴大範圍即可查看跳時前後的分鐘。'],
  partialText: ['Some instants have offsets the chart engine cannot represent. They remain untested. Any matches below cover only the supported instants.', '部分时刻的时差无法用于排盘，仍待核对。以下结果只涵盖能精确计算的时刻。', '部分時刻的時差無法用於排盤，仍待核對。下方結果僅涵蓋能精確計算的時刻。'],
  matchingMinutes: ['Matching local minutes', '相符的当地分钟数', '符合的當地分鐘數'],
  matchingInstants: ['Matching UTC instants', '相符的 UTC 时刻数', '符合的 UTC 時刻數'],
  wallMinutes: ['Local minutes searched', '范围内的当地分钟数', '範圍內的當地分鐘數'],
  checked: ['Instants checked', '已核对的时刻数', '已核對的時刻數'],
  unsupported: ['Untested instants', '未能核对的时刻数', '未能核對的時刻數'],
  gapMinutes: ['Skipped minutes', '跳过的分钟数', '跳過的分鐘數'],
  foldMinutes: ['Repeated minutes', '回拨重复的分钟数', '撥回重複的分鐘數'],
  instants: ['UTC instants in range', '范围内的 UTC 时刻数', '範圍內的 UTC 時刻數'],
  tally: ['How the minutes add up', '分钟和时刻如何计数', '分鐘與時刻怎麼計算'],
  tallyTip: ['A repeated minute counts once on the clock and can point to two UTC instants. A skipped minute has no instant.', '回拨时，同一分钟只计一次，却可能对应两个 UTC 时刻。跳过的分钟没有对应时刻。', '時鐘撥回時，同一分鐘只計一次，卻可能對應兩個 UTC 時刻。跳過的分鐘沒有對應時刻。'],
  periods: ['Matching intervals', '相符时段', '符合的時段'],
  plotNote: ['Local time · both ends included', '当地时间 · 首尾均计入', '當地時間 · 起訖都算在內'],
  zoom: ['Detail around matches', '仅显示相符时段附近', '僅顯示符合時段的前後'],
  minutes: ['min', '分钟', '分鐘'],
  endpoints: ['Check the first and last minute', '复算首尾两刻', '重算起訖兩刻'],
  first: ['First', '起点', '起點'],
  last: ['Last', '终点', '終點'],
  local: ['Local minute', '当地分钟', '當地分鐘'],
  chart: ['BaZi time', '排盘时间', '排盤時間'],
  four: ['Four Pillars', '四柱', '四柱'],
  occurrence: ['Occurrence', '出现次序', '出現順序'],
  probeTitle: ['Minute check', '指定时刻复算', '指定時刻重算'],
  probePin: ['Selected minute', '指定分钟', '指定分鐘'],
  fits: ['Matches', '相符', '符合'],
  miss: ['Different', '不相符', '不符合'],
  untested: ['Not computed', '未排盘', '未排盤'],
  gapNote: ['The clock skipped this minute. There is no UTC instant to check.', '时钟跳过了这一分钟，没有可复算的 UTC 时刻。', '時鐘跳過了這一分鐘，沒有可重算的 UTC 時刻。'],
  changes: ['Clock changes and limits', '时钟变化与计算限制', '時鐘變化與計算限制'],
  repeat: ['Repeated', '回拨重复', '撥回重複'],
  skipped: ['Skipped', '跳时', '跳時'],
  irregular: ['Unsupported offset', '不支持的时差', '不支援的時差'],
  'second-offset': ['A historical offset includes seconds. It cannot be rounded for this search.', '历史时差带有秒数，不能取整后代入。', '歷史時差包含秒數，不能取整後代入。'],
  'offset-range': ['This offset lies outside the supported range of UTC−12 to UTC+14.', '时差超出 UTC−12 至 UTC+14 的排盘范围。', '時差超出 UTC−12 至 UTC+14 的排盤範圍。'],
  current: ['Browser time-zone data · version unavailable', '浏览器时区数据 · 版本不可见', '瀏覽器時區資料 · 無法得知版本'],
  runAgain: ['Run the search to check these settings.', '请按当前条件重新查询。', '請依目前條件重新查詢。'],
  dirty: ['Settings changed', '条件已更改', '條件已變更'],
  empty: ['Start with all four pairs', '请先填写完整四柱', '請先填妥四柱'],
  stopped: ['Search stopped. No partial matches were kept.', '已停止查询，没有保留中途结果。', '已停止查詢，未保留中途結果。'],
  busy: ['Checking local minutes', '正在逐分钟核对', '正在逐分鐘核對'],
  wait: ['Long ranges take more time. You can stop at any point.', '范围较大时需要多等一会儿，可随时停止。', '範圍較大時需要多等一下，可隨時停止。'],
  review: ['Check the settings', '请检查反查条件', '請檢查反查條件'],
  revise: ['Edit settings', '修改条件', '修改條件'],
  noScript: ['The example and its endpoint checks are available below. Enable JavaScript to run a new search locally.', '下方示例和首尾复算可以直接阅读。请启用 JavaScript 在本机重新查询。', '可直接閱讀下方範例與起訖時刻的重算結果。請啟用 JavaScript 在本機重新查詢。'],
}

const help = {
  guide: [
    'Enter four pairs in year, month, day and hour order. Give a longitude from −180° to 180°, with west negative. Choose either a fixed offset such as +08:00, including any daylight adjustment, or a named zone such as America/New_York.',
    '请按年、月、日、时顺序填写四组干支。经度范围为 −180° 至 180°，西经为负。时区可选固定时差（如 +08:00，含当时的夏令时调整）或地区时区（如 America/New_York）。',
    '請依年、月、日、時順序填入四組干支。經度介於 −180° 與 180° 之間，西經為負。時區可選固定時差（如 +08:00，含當時的日光節約時間調整）或地區時區（如 America/New_York）。',
  ],
  purpose: [
    'A match cannot identify a person or single out a birth minute.',
    '历法相符无法确定身份或唯一的出生分钟。',
    '曆法相符無法確認身分或唯一的出生分鐘。',
  ],
  reading: ['What changes the answer?', '哪些条件会改变结果？', '哪些條件會改變結果？'],
  referenceTitle: ['One minute can cross an hour boundary', '十几秒的修正，为什么会移动一分钟？', '十幾秒的校正，為什麼會差一分鐘？'],
  referenceLead: [
    'At 120° E and UTC+08:00 on 15 June 1995, the civil clock reads 09:37 when the apparent solar clock reads 09:36:44. Search for 乙亥 壬午 丁丑 乙巳 with the day starting at 23:00.',
    '1995 年 6 月 15 日，东经 120°、UTC+08:00，民用时 09:37 对应真太阳时 09:36:44。两行都按 23:00 换日，查找乙亥、壬午、丁丑、乙巳。',
    '1995 年 6 月 15 日，在東經 120°、UTC+08:00，民用時 09:37 對應真太陽時 09:36:44。兩列都以 23:00 換日，查找乙亥、壬午、丁丑、乙巳。',
  ],
  referenceEnd: [
    'Each local minute is tested at second zero. In the full 1995 civil search, 09:00 and 10:00 are the only matches on the hour, yet 120 whole minutes fit. The test minute 09:37 has no special priority.',
    '每分钟只验第 0 秒。按民用时查 1995 全年，符合四柱的整点只有 09:00 和 10:00，但相符的整分钟共有 120 个。示例选了 09:37，四柱本身无法把它与其余分钟区分开。',
    '每分鐘只核對第 0 秒。以民用時查 1995 全年，符合四柱的整點只有 09:00 和 10:00，符合的整分鐘卻有 120 個。範例選了 09:37，單憑四柱無法把它與其他分鐘區分開。',
  ],
  referenceWall: ['Matching local time', '相符的当地时间', '符合的當地時間'],
  atProbe: ['Clock at 09:37', '09:37 的排盘时间', '09:37 的排盤時間'],
  repeatTitle: ['Why does 01:30 appear twice?', '为什么会有两个 01:30？', '為什麼會有兩個 01:30？'],
  repeatLead: [
    'On 3 November 2024 in New York, both occurrences of 01:30 give 甲辰 甲戌 辛未 己丑 on the civil clock. At longitude −74.006°, the solar clock gives a different hour pillar on the first occurrence.',
    '2024 年 11 月 3 日，纽约两次出现 01:30。按民用时排盘，两次都是甲辰、甲戌、辛未、己丑。改用西经 74.006° 的真太阳时，第一次的时柱就变了。',
    '2024 年 11 月 3 日，紐約出現兩次 01:30。依民用時排盤，兩次都是甲辰、甲戌、辛未、己丑。改用西經 74.006° 的真太陽時，第一次的時柱就變了。',
  ],
  repeatEnd: [
    'From 00:30 through 03:15, 120 matching local minutes give 180 matching instants on the civil clock. Solar time gives 100 minutes and 120 instants. On 10 March that year, 02:30 was skipped. A fixed offset cannot detect either change.',
    '在 00:30 至 03:15 之间，按民用时查到 120 个相符的当地分钟，对应 180 个 UTC 时刻。改用真太阳时，分别为 100 和 120。同年 3 月 10 日当地跳过了 02:30。固定时差无法识别回拨或跳时。',
    '在 00:30 至 03:15 之間，按民用時查到 120 個符合的當地分鐘，對應 180 個 UTC 時刻。改用真太陽時，分別為 100 和 120。同年 3 月 10 日當地跳過了 02:30。固定時差無法辨識撥回或跳時。',
  ],
  hourPillar: ['Hour pillar', '时柱', '時柱'],
  details: ['How to read a result', '怎样理解结果', '如何判讀結果'],
  how: [
    'The range and the optional minute check always use local civil time. The BaZi clock determines the pillars. Switch the start of the day between midnight and 23:00 on that clock. A solar term can also change the year or month inside an hour.',
    '范围和指定时刻一律填写当地民用时。四柱按所选排盘时钟计算，换日也以这只时钟的 00:00 或 23:00 为准。一个时辰内遇到节气交接，年柱或月柱仍可能改变。',
    '時間範圍和指定時刻都填當地民用時。四柱依所選的排盤時鐘計算，換日也以這個時鐘的 00:00 或 23:00 為準。若時辰內遇到節氣交接，年柱或月柱仍可能改變。',
  ],
  approach: [
    'Intervals are sorted by UTC and split when the offset, occurrence or number of candidates changes. The tool calls chart() again at each endpoint and each supported minute you select to verify the UTC instant, BaZi clock and four pillars. The adapter uses fixed test values for gender and latitude. Those values do not determine these pillars.',
    '按 UTC 先后列出各段。时差、出现次序或候选总数变化时另起一段。每段首尾和可用的指定时刻都交给 chart() 正向复算，核对 UTC、排盘时钟及四柱。接口所需的性别和纬度使用固定测试值，两项都不参与这里的四柱计算。',
    '按 UTC 先後列出各段。時差、出現順序或候選總數改變時另起一段。每段起訖及可用的指定時刻都交由 chart() 正向重算，核對 UTC、排盤時鐘與四柱。介面所需的性別和緯度採用固定測試值，兩項都不參與此處的四柱計算。',
  ],
  limits: ['Time-zone data and precision', '时区数据与精度', '時區資料與精度'],
  limitBody: [
    'The browser applies its own time-zone history and does not expose the database version here. Results can vary by device. To require the same version for a repeat calculation, use the command-line tool with requiredTzdb. The resolver samples every 30 minutes up to 36 hours on each side, so a short historical offset could be missed.',
    '浏览器使用自身的历史时区数据，此页无法读取版本号。不同设备可能给出不同结果。需要锁定版本时，可用命令行的 requiredTzdb。解析时以 30 分钟为间隔，在目标时刻前后各 36 小时内采样，可能漏掉持续很短的历史时差。',
    '瀏覽器使用內建的歷史時區資料，本頁無法取得版本號。不同裝置的結果可能不同。需要指定版本時，可用命令列的 requiredTzdb。系統每隔 30 分鐘，從目標時刻往前、往後各取樣 36 小時，可能漏掉維持時間很短的歷史時差。',
  ],
  precision: [
    'Offsets must be whole minutes from UTC−12 to UTC+14. A historical offset measured in seconds stays unrounded and untested. The longitude and zone are your assumptions. There is no location lookup. A match at second zero says nothing about later seconds in the minute.',
    '可排盘的时差限 UTC−12 至 UTC+14，精确到整分钟。带秒的历史时差不取整，也不排盘。经度与时区由你指定，工具不会查询或核对地点。第 0 秒相符，不能推定整分钟内每一秒都相符。',
    '能排盤的時差限 UTC−12 至 UTC+14，須為整分鐘。歷史時差若帶有秒數，會保留原值並略過排盤。經度與時區由你指定，工具不會查詢或核對地點。第 0 秒符合，不能推論整分鐘內每一秒都符合。',
  ],
  privacy: ['Local use and privacy', '本机使用与隐私', '本機使用與隱私'],
  privacyBody: [
    'Save the original HTML file before entering data to use it offline. The calculation runs in a browser worker. Clear the form when finished on a shared screen. Language, Markdown and source links open other pages and do not carry your entries.',
    '填写资料前，保存这份 HTML 原文件即可离线使用。计算在浏览器的后台线程中进行。共用屏幕时，用完请清空。切换语言或打开 Markdown 和源码链接会前往其他页面，不会携带你的输入。',
    '填寫資料前，儲存這份原始 HTML 檔即可離線使用。計算在瀏覽器的背景執行緒中進行。共用螢幕時，用完請清除。切換語言或開啟 Markdown、原始碼連結時會前往其他頁面，不會帶入你的輸入內容。',
  ],
  ethics: [
    'The examples are synthetic. A calendar match cannot establish an exact birth minute or identify a person. Use the comparison for cultural and calendar study only.',
    '示例均为合成数据。单凭历法相符无法确定出生分钟，也无法确认个人身份。工具仅供历法与文化研究。',
    '範例皆為模擬資料。僅憑曆法相符無法確定出生分鐘，也無法確認個人身分。工具僅供曆法與文化研究。',
  ],
  credits: ['Sources and open-source credits', '来源与开源署名', '資料來源與開源授權'],
  credited: [
    'FatePal contributors added a minute-by-minute search to OpenFate’s whole-hour example. The same calendar engine checks each endpoint. Code is licensed under MIT. Examples, explanations and adapted chart fields are available under CC BY 4.0.',
    'FatePal contributors 将 OpenFate 的整点示例扩展为逐分钟搜索，并用正向排盘复核首尾。代码采用 MIT 许可。示例、说明和改编的排盘字段采用 CC BY 4.0 许可。',
    'FatePal contributors 將 OpenFate 的整點範例延伸為逐分鐘搜尋，並以正向排盤核對起訖。程式碼採 MIT 授權。範例、說明與改編的排盤欄位採 CC BY 4.0 授權。',
  ],
  notices: ['Bundled software notices', '随附软件许可', '隨附軟體授權'],
  publicExamples: ['Reference calculations', '示例计算记录', '範例計算紀錄'],
  commands: ['Reproduce the annual example', '复算全年示例', '重算全年範例'],
  installed: ['From a FatePal checkout with the locked dependencies installed, run the following commands using Node.js 20 or later.', '在已安装锁定依赖的 FatePal 项目目录内，用 Node.js 20 或更新版本执行以下命令。', '在已安裝鎖定相依套件的 FatePal 專案目錄中，以 Node.js 20 或更新版本執行以下指令。'],
  window: ['Compare a birth-time window', '比较出生时段', '比較出生時段'],
  lab: ['Open the calculator', '打开反查工具', '開啟反查工具'],
}

const errors = {
  PILLARS: ['Enter four valid stem–branch pairs in year, month, day, hour order.', '请按年、月、日、时顺序，填入四组有效的干支。', '請依年、月、日、時的順序輸入四組有效的干支。'],
  DATE: ['Enter a complete local date and time from 1901 through 2098.', '请填完整的当地日期和时间，年份限 1901 至 2098。', '請填妥當地日期與時間，年份限 1901 至 2098。'],
  RANGE: ['The end must follow or equal the start. Include up to 527,040 local minutes.', '结束时刻不能早于开始时刻，含首尾最多 527,040 个当地分钟。', '結束不能早於開始，含起訖最多 527,040 個當地分鐘。'],
  PROBE: ['Choose a complete minute inside the range, or clear this optional field.', '指定时刻须完整且在范围内，也可以清空此项。', '指定時刻須完整且在範圍內，也可以清除此欄。'],
  CLOCK: ['Enter a longitude between −180° and 180°. Use a negative value for west.', '经度须在 −180° 至 180° 之间，西经填负数。', '經度須介於 −180° 至 180°，西經填負數。'],
  OFFSET: ['Use a whole-minute offset between −12:00 and +14:00, such as +05:45.', '时差须在 −12:00 至 +14:00 之间，精确到整分钟，例如 +05:45。', '時差須介於 −12:00 至 +14:00，精確到整分鐘，例如 +05:45。'],
  ZONE: ['Enter UTC or a time zone this browser supports, such as America/New_York.', '请填写 UTC 或浏览器支持的时区名，例如 America/New_York。', '請填入 UTC 或瀏覽器支援的時區名稱，例如 America/New_York。'],
  ZONE_DATA: ['This browser cannot verify the offsets. Try a browser with full time-zone data.', '浏览器不能核对时差。请改用具备完整时区数据的浏览器。', '瀏覽器無法核對時差，請改用具備完整時區資料的瀏覽器。'],
  FORWARD: ['A replay disagreed with the search. No result was issued.', '正向复算与反查不一致，未显示结果。', '正向重算與反查不一致，未顯示結果。'],
  WORKER: ['This browser could not start a local worker. Open the HTML file in a modern browser with workers enabled.', '无法启动本机计算线程。请使用支持后台线程的现代浏览器打开 HTML 文件。', '無法啟動本機計算執行緒。請使用支援背景執行緒的現代瀏覽器開啟 HTML 檔案。'],
  CALCULATION: ['The calculation could not be verified. Review the dates and clock settings.', '本次计算未能核验，请复核日期与时钟设置。', '本次計算未能核對，請確認日期與時鐘設定。'],
}

function requireCopy(template, copy, lang) {
  const keys = Object.keys(template)
  if (!copy || Object.keys(copy).length !== keys.length) throw new Error(lang + ' · key count')
  for (const k of keys) {
    if (typeof template[k] === 'object') requireCopy(template[k], copy[k], lang)
    else if (typeof copy[k] !== 'string' || !copy[k].trim()) throw new Error(lang + ' · ' + k)
  }
}
export function words(index) {
  const { lang, copy, format } = languages[index]
  if (copy) {
    requireCopy(words(0), copy, lang)
    return format ? { ...copy, format } : copy
  }
  const pick = data => Object.fromEntries(Object.entries(data).map(([key, values]) => [key, values[index]]))
  return { ...pick(labels), ...pick(help), errors: pick(errors) }
}
