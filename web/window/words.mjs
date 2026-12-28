// Each entry is edited separately for mainland Chinese, Taiwan Chinese and English.
const lines = `
title|出生时间范围对照|出生時段比對|Birth time range calculator
description|出生时间只记得大概？逐分钟比较八字、紫微斗数和西洋占星，查看哪些字段和解读发生变化。|只記得大概的出生時段？逐分鐘比對八字、紫微斗數與西洋占星，查看哪些欄位和解讀出現變化。|Unsure of a birth time? Compare BaZi, Zi Wei Dou Shu and Western astrology minute by minute. Find the chart fields and readings that change.
lab|三盘对照|三盤比對|Chart Lab
source|查看源码|檢視原始碼|Source
clock|当地钟表|當地鐘錶|Local clock
settings|出生记录|出生紀錄|Birth record
date|当地日期|當地日期|Local date
from|最早时间|最早時間|Earliest time
to|最晚时间|最晚時間|Latest time
endHelp|含两端。结束时间更早时，按次日计算。|含起訖兩端。若結束時間較早，視為隔天。|Both endpoints count. An earlier end falls on the next day.
zoneType|时区依据|時區依據|Time basis
named|地区时区|地區時區|Time zone
fixed|固定时差|固定時差|Fixed offset
zone|时区名称|時區名稱|IANA time zone
offset|UTC 时差（小时）|UTC 時差（小時）|UTC offset in hours
east|经度 · 东经为正|經度 · 東經為正|Longitude · east +
north|纬度 · 北纬为正|緯度 · 北緯為正|Latitude · north +
gender|大运排法|大運排法|Cycle convention
female|女命|女命|Female
male|男命|男命|Male
boundary|换日时间|換日時間|Day starts at
late|23:00 子初|23:00 子初|23:00
zero|00:00 午夜|00:00 午夜|00:00
solar|八字和紫微使用真太阳时|八字與紫微採真太陽時|Use apparent solar time for BaZi and Zi Wei
start|比较这个时段|比對這段時間|Compare times
stop|取消计算|取消計算|Cancel scan
stopped|计算已停止。|已停止計算。|Scan canceled.
privacy|只在当前页面计算。不会上传或保存你的输入。|只在目前頁面計算。你的輸入不會上傳或儲存。|Calculations stay in this page. Inputs are not uploaded or stored.
custom|自填记录|自行輸入|Your own range
cases|试用示例|試用範例|Try an example
choose|选择时段|選擇時段|Choose a window
pending|输入已更改。请重新比较。|輸入已變更，請重新比對。|The inputs changed. Run the comparison again.
planning|正在核对当地时间|正在核對當地時間|Checking local clock labels
running|正在逐分钟排盘|正在逐分鐘排盤|Calculating charts
ready|结果已更新|結果已更新|Comparison ready
review|时段结果|時段結果|Range summary
fixedCount|个字段全程相同|個欄位全程相同|fields stay the same
fields|字段|欄位|Fields
record|钟表分钟|鐘面分鐘|Clock minutes
observations|可排盘时刻|可排盤時刻|Chart instants
repeats|重复分钟|重複分鐘|Repeated
gaps|跳过分钟|跳過分鐘|Skipped
empty|没有可计算的时刻|沒有可計算的時刻|No calculable instant
emptyHelp|这段当地时间没有对应的 UTC 时刻。请核对记录和时区，程序不会自动移到其他时间。|這段當地時間沒有對應的 UTC 時刻。請核對紀錄與時區，程式不會自動挪到其他時間。|This range has no corresponding UTC instant. Check the record and zone. No substitute time was used.
one|只有一个时刻可计算|僅一個時刻可計算|One calculable instant
oneHelp|单一时刻可以查看排盘，无法判断一段时间内的变化。|可查看單一時刻的命盤，無法判斷一段時間內的變化。|You can inspect this chart. A comparison needs at least two instants.
partial|部分历史时差精确到秒或超出排盘范围，未四舍五入。以下仅比较能计算的时刻。|部分歷史時差精確到秒或超出排盤範圍，未經四捨五入。以下僅比對能計算的時刻。|Some historical offsets include seconds or fall outside the chart range. These were excluded without rounding. Results cover calculable instants only.
fold|同一钟表时间出现多次，按 UTC 先后分别保留。|同一鐘面時間重複出現，依 UTC 先後分別保留。|Repeated local times appear separately in UTC order.
gap|这部分当地时间不存在，已跳过。|這段當地時間不存在，已略過。|Skipped clock labels have no UTC instant.
timeline|按实际时刻查看|按實際時刻檢視|Follow the timeline
timelineHint|拖动滑块，或点选色带查看该段的第一个时刻。横向宽度按可计算时刻数绘制。|拖曳滑桿，或選取色帶查看該段的第一個時刻。寬度依可計算的時刻數繪製。|Drag the slider or pick a band to see its first instant. Width counts observed instants.
prev|上一个样本|上一個分鐘樣本|Previous observation
next|下一个样本|下一個分鐘樣本|Next observation
initial|首个时刻|第一個時刻|First instant
selected|当前时刻|目前時刻|Selected instant
changed|出现变化|有變化|Changed
stable|全程相同|全程相同|Unchanged
repeated|出现次序|出現順序|Occurrence
compare|对比起点和当前时刻|比對起點與目前時刻|First and selected instants
label|排盘字段|命盤欄位|Chart field
values|不同值数量|不同值個數|Distinct values
firstChange|首次变化|第一次變化|First change
noChange|相同|相同|Same
hour|时柱|時柱|Hour pillar
day|日柱|日柱|Day pillar
year|年柱|年柱|Year pillar
month|月柱|月柱|Month pillar
lifeBranch|命宫地支|命宮地支|Life branch
bodyBranch|身宫地支|身宮地支|Body branch
lifeStars|命宫主星|命宮主星|Life palace stars
noStars|无主星|無主星|No major star
ziweiDate|安星日期|安星日期|Placement date
ascendantSign|上升星座|上升星座|Rising sign
mcSign|天顶星座|天頂星座|Midheaven sign
sunSign|太阳星座|太陽星座|Sun sign
moonSign|月亮星座|月亮星座|Moon sign
baziClock|八字取时|八字取時|BaZi clock
ziweiClock|紫微取时|紫微取時|Zi Wei clock
ascendant|上升点黄经|上升點黃經|Ascendant longitude
angles|角度会随时间变化。12 个字段只比较星座、干支、日期与星曜，未把精确角度算作相同。|角度會隨時間變化。12 個欄位只比對星座、干支、日期與星曜，不含精確角度。|Angles can move within a sign. The 12 labels compare pillars, branches, dates, stars and signs. Exact degrees are separate.
allBands|查看所有分段|檢視所有區段|Inspect all intervals
interval|当地起止时间|當地起訖時間|Local interval
delta|与上一段相比|與前段相比|Change from previous
split|时钟分段|時鐘分段|Clock boundary
clockWarnings|个时刻的八字与紫微取时不同。建议核对临界点两边的结果。|個時刻的八字與紫微取時不同，建議核對分界前後的結果。|observations with different BaZi and Zi Wei clocks. Check surrounding minutes.
dateBoundary|日界|日期分界|Day boundary
periodBoundary|时辰分界|時辰分界|Two-hour boundary
boundaryWarnings|个时刻的两套取时落在不同的日期或时辰。逐分钟查看取时和安星日期。|個時刻的兩種取時分屬不同的日期或時辰。請逐一查看取時和安星日期。|observations across a day or two-hour boundary. Inspect both clocks and the placement date.
jump|查看第一处|檢視第一處|Show first
more|进一步比较|進一步比對|Beyond the labels
bodyAges|身宫所在大限 · 虚岁|身宮所在大限 · 虛歲|Body palace · nominal ages
cycle|八字首步大运|八字第一步大運|First BaZi cycle
termMismatch|节气口径不一致，暂不列起运时间|節氣算法不同，暫不列起運時間|Cycle start unavailable because the solar-term checks disagree
onsetWarnings|个时刻无法确定起运时间。已将起运和首步大运留空。|個時刻無法確定起運時間，起運與第一步大運已留白。|observations without a cycle start. The start date and first cycle remain blank.
cycleStart|起运时间|起運時間|Cycle start
forward|顺排|順排|Forward
reverse|逆排|逆排|Reverse
unavailable|未算出|無法計算|Unavailable
relation|日支与时支|日支與時支|Day and hour branches
relationshipNote|对照选中时刻的日时关系和例题。大运、虚岁和关系不计入上方 12 项。|比對目前時刻的日時關係與練習題。大運、虛歲和關係另列，不計入上方 12 項。|Explore the day–hour rule and a reflection prompt at the selected instant. Cycle dates, nominal ages and interactions are outside the 12 labels.
ruleCount|状态发生过变化的规则数|狀態曾改變的規則數|Rules that changed status
stableRules|全程符合的规则数|全程符合的規則數|Rules matched throughout
rules|三套规则|三套規則|Three rule sets
origins|查看规则的出处和原始字段|檢視規則出處與原始欄位|Inspect sources and raw fields
rise|上升|上升|Rising
summaryTitle|结果速读|結果摘要|At a glance
reset|恢复示例|還原範例|Restore example
previous|前一段|上一段|Previous interval
following|下一段|下一段|Next interval
unknown|无法比较|無法比對|No comparison
chartTime|取时|取時|Chart clocks
total|总数|總數|Total
sample|示例|範例|Example
open|查看|檢視|Open
early|第一分钟|第一分鐘|First minute
lateMinute|最后一分钟|最後一分鐘|Last minute
sensitive|请优先核对|建議優先核對|Check first
allEqual|各项在可计算时刻内都相同。|各欄位在可計算的時刻內都相同。|Every label is the same across calculable instants.
local|当地|當地|Local
differentNow|当前时刻的文字与起点不同。|目前時刻的文字與起點不同。|The selected wording differs from the first instant.
termWarnings|个时刻的年柱或月柱与按 UTC 时刻复核的节气表有差异。表格保留原引擎结果。|個時刻的年柱或月柱與依 UTC 時刻核對的節氣表不同。表格保留原引擎結果。|observations with a year or month discrepancy in the UTC solar-term check. The table keeps the engine result.
term|按实际时刻查节气|依實際時刻查節氣|Solar-term cross-check
chapter|解读对照|解讀比對|Reading comparison
chapterLead|只有文字和引用字段都相同，才表示本次比较未见差异。|須同時核對文字與引用欄位，才能確認本次比對是否有差異。|Check the text and its supporting fields separately. One can change without the other.
system|体系|系統|System
topic|章节|章節|Chapter
bazi|八字|八字|BaZi
ziwei|紫微斗数|紫微斗數|Zi Wei Dou Shu
western|西洋占星|西洋占星|Western astrology
text|解读文字|解讀文字|Text in this edition
evidence|本章引用字段|本章引用欄位|Cited fields in this edition
unchangedCount|全程相同的章节数|全程相同的章節數|Chapters unchanged across the range
checkFields|回看时间轴|回到時間軸|Timeline
sameChapters|章全程相同|章全程相同|chapters unchanged
viewTable|查看 39 章变化|檢視 39 章的變化|Explore all 39 chapters
readAt|查看首次不同的时刻|檢視第一次不同的時刻|Jump to first difference
original|查看本章依据|檢視本章依據|Chapter evidence
sameNow|当前时刻的文字与起点相同。|目前時刻的文字與起點相同。|The wording at the selected instant matches the first one.
evidenceDiff|引用的字段发生了变化。|引用的欄位有變化。|The cited fields differ.
evidenceSame|引用的字段也相同。|引用的欄位也相同。|The cited fields also match.
patterns|紫微规则回查|紫微規則回查|Zi Wei rule inspector
patternLabel|选择规则|選擇規則|Choose a rule
patternLead|查看当前时刻的判断和原盘字段。条件不足时，保留未判定状态。|檢視目前時刻的判定與原盤欄位。條件不足時，保留未判定狀態。|Inspect the selected instant against the natal chart. An unresolved condition stays open. Original rule names and check labels are in Chinese.
matched|符合|符合|Matched
miss|不符合|不符合|Not matched
needs-input|需要额外资料|需要其他資料|Needs context
sourceField|原盘字段|原盤欄位|Natal field
originalValue|原始值|原始值|Raw value
raw|查看原始判断过程|檢視原始判斷過程|Inspect raw checks
ruleSource|查阅出处|查閱出處|Source passage
noRule|这条规则需要额外条件。程序没有假设你的人生经历。|這條規則需要其他條件。程式不會推定你的人生經歷。|This rule needs information beyond the chart. The tool assumes no life events.
downloads|下载本次对照|下載這次比對|Download this comparison
report|解读报告|解讀報告|Reading report
data|逐分钟数据|每分鐘資料|Minute data
audit|完整核验数据|完整核對資料|Full audit
fileHelp|Markdown 与 JSON 含输入时间和坐标，CSV 含逐分钟时间和计算结果。请妥善保管。文件从 0 开始编号，页面从 1 开始。报告附当前章节、紫微规则和变化清单。|Markdown 與 JSON 含輸入時間與座標，CSV 含每分鐘的時間和計算結果。請妥善保管。檔案編號從 0 開始，畫面從 1 開始。報告附目前章節、紫微規則及變化清單。|Markdown and JSON include times and coordinates. CSV lists times and chart results. Keep these files private. Row numbers start at 0 in files and 1 on screen. The report includes the selected chapter, rule and change index.
dataLink|原始数据|原始資料|Source data
exampleTitle|换一个条件，结果会怎样？|改變一個條件，結果如何？|What changes when you alter one setting?
note|计算说明|計算說明|How it works
sampleIndex|17 个可复算示例|17 個可重算範例|17 reproducible examples
summary|示例汇总|範例摘要|Summary
notes|参考与授权|參考與授權|Sources and licenses
evidenceNote|按每章原文与引用值分别比较。简繁共用原始中文，显示时转换字形。英文导读单独比较其文字和引用字段。|分別比對各章原文與引用值。簡繁共用中文原稿，顯示時轉換字形。英文導讀另行比對文字與引用欄位。|Wording and evidence are compared independently. Chinese uses the original text before script conversion. English uses its own notes and the fields cited in those notes.
limit|只比较选定范围内的整分钟，每个样本取该分钟第 0 秒。结果依赖时区库和排盘口径，不推断真实出生时间，也不表示事件概率。仅供传统文化学习，命理解读没有经过验证的预测效力。|只比對所選時段內每個整分鐘的第 0 秒。結果依時區資料庫與排盤方式而定，無法推知真正出生時間或事件機率。僅供傳統文化學習，命理解讀未經證實具有預測效力。|Each sample uses second zero of one local minute. Results depend on the time-zone database and chart settings. They cannot establish a birth time or an event probability. Interpretations are for cultural study and have no established predictive validity.
dayLesson|为什么子时的日柱不同，时柱却相同？|為什麼子時的日柱不同，時柱卻相同？|Why can two charts share the Zi hour but differ on the day?
solarLesson|怎样从钟表时间换算平太阳时与真太阳时？|如何將鐘錶時間換算成平太陽時與真太陽時？|How do I convert a recorded time to mean and apparent solar time?
sourceCode|复算方法与限制|重算方式與限制|Method and limitations
edition|数据版本|資料版本|Study version
offline|离线保存此页|離線儲存此頁|Save offline copy
nojs|互动计算需要 JavaScript。下方示例和方法可直接阅读。|互動計算需要 JavaScript。下方可直接閱讀範例與方法。|JavaScript enables the calculator. Examples and methods are readable without it.
error|请检查输入，计算未完成。|請檢查輸入，計算未完成。|Check the inputs. No calculation was saved.
DATE|日期需在 1901 至 2098 年之间。|日期須介於 1901 與 2098 年之間。|Use a valid date between 1901 and 2098.
TIME|请填入两端的当地时间。|請填入起訖的當地時間。|Enter both local times.
ZONE|请填写有效的地区时区，例如 Asia/Shanghai。|請填寫有效的地區時區，例如 Asia/Taipei。|Enter a recognized zone such as Asia/Taipei.
OFFSET|请输入 −12 到 +14 之间的 UTC 时差，精确到整分钟。|請輸入 −12 到 +14 之間的 UTC 時差，精確到整分鐘。|Use a UTC offset between −12 and +14 hours in whole minutes.
COORD|经度需在 −180 到 180 之间，纬度需大于 −90 且小于 90。|經度須介於 −180 與 180，緯度須大於 −90 且小於 90。|Longitude must be within ±180°. Latitude must fall strictly between −90° and 90°.
`
const idx = { 'zh-CN': 0, 'zh-TW': 1, en: 2 }
const labels = [
  ['子初换日', '子初換日', 'Day change at 23:00'],
  ['午夜换日', '午夜換日', 'Day change at midnight'],
  ['纽约回拨 · 钟表时间', '紐約回撥 · 鐘錶時間', 'New York · clock rollback'],
  ['纽约回拨 · 真太阳时', '紐約回撥 · 真太陽時', 'New York · solar correction'],
  ['纽约跳时', '紐約跳時', 'New York · spring gap'],
  ['完全落在跳时内', '完全落在跳時內', 'Entirely inside the gap'],
  ['豪勋爵岛 · 回拨半小时', '豪勳爵島 · 回撥半小時', 'Lord Howe · 30 min back'],
  ['豪勋爵岛 · 跳过半小时', '豪勳爵島 · 跳過半小時', 'Lord Howe · 30 min forward'],
  ['加德满都 · 真太阳时', '加德滿都 · 真太陽時', 'Kathmandu · solar correction'],
  ['立春前后', '立春前後', 'Start of Spring'],
  ['台北跨午夜', '臺北跨午夜', 'Taipei · across midnight'],
  ['阿皮亚跳过一天', '阿皮亞略過一天', 'Apia · a skipped date'],
  ['尼泊尔时差调整', '尼泊爾時差調整', 'Nepal · offset change'],
  ['只知道出生日期', '只知道出生日期', 'Birth date only'],
  ['阿皮亚 · 太阳日选择', '阿皮亞 · 太陽日選擇', 'Apia · choice of solar date'],
  ['一秒跨过子初', '一秒跨過子初', 'One second at 23:00'],
  ['一秒跨过午夜', '一秒跨過午夜', 'One second at midnight'],
]
export function words(lang) {
  const i = idx[lang]
  const list = lines
    .trim()
    .split('\n')
    .map((r) => r.split('|'))
  if (
    list.some((a) => a.length !== 4) ||
    new Set(list.map((a) => a[0])).size !== list.length ||
    i == null
  )
    throw Error('Check window translations')
  const z = Object.fromEntries(list.map(([k, ...a]) => [k, a[i]]))
  z.names = labels.map((r) => r[i])
  z.lang = lang
  z.TIME_ZONE = z.ZONE
  return z
}
