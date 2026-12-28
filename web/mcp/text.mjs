import { words } from '../window/words.mjs'

// Keep protocol fields and identifiers in their original spelling.
const lines = `
title|八字与紫微斗数 MCP 工具|八字與紫微斗數 MCP 工具|BaZi and Zi Wei Dou Shu MCP
desc|用 FatePal 本地 MCP 服务器核对八字、紫微斗数与西洋占星。查一查纽约的两个 01:30，比较两张盘，再下载请求到本机复算。|用 FatePal 本機 MCP 伺服器核對八字、紫微斗數與西洋占星。查詢紐約的兩個 01:30，比對兩張命盤，再下載請求到本機重算。|Use the local FatePal MCP server to check BaZi, Zi Wei Dou Shu and Western astrology. Try the same 01:30 twice, inspect both charts and run the request locally.
eyebrow|本地服务器|本機伺服器|Local server
quick|运行说明|執行說明|Run locally
jump|17 个案例|17 個範例|17 examples
select|公开案例|公開範例|Published example
minute|当地时间|當地時間|Local minute
day|当地日期|當地日期|Local date
hint|只读预览。拖动时间轴或用左右键逐分钟查阅。|唯讀預覽。拖曳時間軸，也可以用左右鍵逐分鐘查看。|Read-only preview. Drag or use the arrow keys to move by one minute.
prior|前一分钟|前一分鐘|Previous minute
later|后一分钟|後一分鐘|Next minute
foldTitle|同一分钟出现了两次|同一分鐘出現兩次|One minute, two instants
uniqueTitle|这一分钟只出现一次|這一分鐘只出現一次|One matching instant
gapTitle|当地时钟跳过了这一分钟|當地時鐘跳過了這一分鐘|This minute was skipped
gapBody|这个时间在该地没有对应的 UTC 时刻。保留空结果，不要擅自挪到前一分钟或后一分钟。|這個時間在當地沒有對應的 UTC 時刻。請保留空白，不要自行往前或往後挪一分鐘。|No UTC instant corresponds to this clock label. Keep the result empty. Moving the time would change the input.
offsetLabel|时差|時差|Offset
rowLabel|记录编号|紀錄編號|Number
hColumn|时柱|時柱|Hour pillar
lifeColumn|命宫|命宮|Life palace
mcColumn|天顶|天頂|Midheaven
data|案例原始数据|範例原始資料|Case JSON
full|看整段变化|看完整時段|Compare the interval
caveat|两套取时跨过了日界或时辰，请分别查看。|兩套取時跨過了日界或時辰，請分開核對。|The clocks cross a day or two-hour boundary. Check them separately.
monthNote|月柱按排盘钟为戊戌，按实际时刻查节气为己亥。这里不提供精确起运时间。|按排盤時間計算為戊戌月，按實際時刻查節氣為己亥月。此處不提供精確起運時間。|The chart clock gives 戊戌. Comparing the instant to the solar term gives 己亥. An exact cycle start is unavailable.
one|用 MCP 查询这一分钟|讓 MCP 查這一分鐘|Ask MCP about this minute
two|逐项复算|逐項重算|Reproduce the answer
codeNote|下面显示单次工具调用。下载的 JSONL 另含初始化与就绪通知，可直接交给本机服务器。|下方是單次工具呼叫。下載的 JSONL 另含初始化與就緒通知，可直接交給本機伺服器。|This is a single tool call. The JSONL download includes initialization and the ready notification for a local stdio server.
copy|复制调用|複製呼叫內容|Copy call
copied|已复制|已複製|Copied
selectCopy|已选中文字，请用系统复制命令。|已選取文字，請使用系統的複製指令。|Text selected. Copy it with your system shortcut.
download|下载请求|下載請求|Download request
shell|直接查询|直接查詢|Direct lookup
pipe|运行下载文件|執行下載的檔案|Run the download
install|先下载开源项目，在项目目录安装依赖。源码需要 Node.js 20 或更新版本。下方命令用的是当前案例。|請先下載開源專案，在專案目錄安裝相依套件。原始碼需要 Node.js 20 或更新版本。下方指令會查詢目前的範例。|Download the source and install dependencies in the project directory. Use Node.js 20 or later. These commands follow the selected example.
sourceLink|连接说明与下载|連線說明與下載|Setup and download
offlineTitle|这个页面连到了哪里？|這個頁面連到哪裡？|What runs on this page?
offline|页面直接查阅内置的公开记录，在浏览器里生成请求。服务器在本机通过标准输入输出运行，不需要 API 密钥。扩展包未签名，部分客户端会限制安装。第三方助手可能把对话交给模型服务商，请只用公开案例。|網頁使用內建的公開紀錄，在瀏覽器中產生請求。伺服器透過本機標準輸入與輸出執行，不需 API 金鑰。擴充套件尚未簽署，部分用戶端會限制安裝。第三方助理可能把對話送到模型服務商，請只用公開範例。|This page reads embedded public records and prepares a request in your browser. The server runs locally over stdio without an API key. The extension is unsigned. Your client may restrict unsigned files or forward conversations to its model provider. Use only the public examples.
lesson|怎样核对助手给出的答案？|怎麼核對助理給的答案？|How do I check an assistant’s answer?
caseIntro|按当地钟表逐分钟数，17 组时段一共有 3,320 分钟。其中 1,551 分钟被跳过，72 分钟出现两次，共得到 1,841 条观测，涉及 1,716 个不同的 UTC 时刻。|按當地鐘錶時間逐分鐘計算，17 組時段共有 3,320 分鐘。其中有 1,551 分鐘遭跳過，72 分鐘各出現兩次。合計 1,841 筆觀測，對應 1,716 個不同的 UTC 時刻。|The 17 ranges contain 3,320 local minute labels. Of these, 1,551 were skipped and 72 occurred twice. The resulting 1,841 observations cover 1,716 distinct UTC instants.
test|试查|試查|Try
obs|记录数|筆數|Rows
inputs|资料和计算方法|資料與計算方式|Data and methods
catalog|案例与 SHA-256 清单|範例及 SHA-256 清單|Case index with SHA-256
independent|独立星历复核|獨立星曆核對|Independent ephemeris check
dev|开发者示例|開發者範例|Developer examples
policy|这些是合成案例，只用于复核时间、计算与解读依据。无法据此确定真实出生时间或证明预测效果。FatePal 编写界面与对照工具，排盘引擎与部分解读来自 OpenFate。代码为 MIT，案例及改编解读按 CC BY 4.0 授权。|這些都是合成範例，僅供核對時間、計算與解讀依據。無法由此確定真實出生時間，也無法證明預測效果。FatePal 編寫介面與比對工具，排盤引擎及部分解讀來自 OpenFate。程式碼採 MIT，範例及改編解讀採 CC BY 4.0 授權。|These synthetic examples test time conventions, calculations and reading evidence. They cannot identify a person's actual birth time or establish predictive accuracy. FatePal built the tools. Charts and adapted readings use OpenFate. Code is MIT. Examples and adapted readings use CC BY 4.0.
`
  .trim()
  .split('\n')
  .map((x) => x.split('|'))
const questions = [
  [
    [
      '为什么纽约会有两个 01:30？',
      '2021 年 11 月 7 日，纽约时钟回拨。FPW-003 的两个 01:30 分别是 05:30 和 06:30 UTC。按钟表时间排，两次时柱都是乙丑，命宫都在戌。西占天顶从金牛座变为双子座。',
    ],
    [
      '紐約為什麼有兩個 01:30？',
      '2021 年 11 月 7 日，紐約時鐘往回撥。FPW-003 的兩個 01:30 分別對應 05:30 和 06:30 UTC。按鐘錶時間排盤，兩次時柱都是乙丑，命宮都在戌。西占天頂則從金牛座換到雙子座。',
    ],
    [
      'Why does 01:30 occur twice in New York?',
      'On 7 November 2021 the clock moved back. In FPW-003, 01:30 corresponds to 05:30 and 06:30 UTC. Both use the hour pillar 乙丑 and place the Zi Wei Life palace at 戌. The Western Midheaven moves from Taurus to Gemini.',
    ],
  ],
  [
    [
      '哪一行能证明这个结果？',
      '打开 FPW-003 的 JSON，查 /rows/10 与 /rows/31。数组从 0 开始。MCP 对读章节时用从 1 开始的 number，所以应传 11 和 32。核对 case、utc 和 offset，再看 hour、lifeBranch 与 mcSign。',
    ],
    [
      '要查哪兩筆資料？',
      '開啟 FPW-003 的 JSON，找到 /rows/10 與 /rows/31。陣列從 0 起算。MCP 比對章節時使用從 1 起算的 number，因此要填 11 和 32。先核對 case、utc 和 offset，再看 hour、lifeBranch 與 mcSign。',
    ],
    [
      'Which exact records support this answer?',
      'Read /rows/10 and /rows/31 in the FPW-003 JSON. The array starts at zero. The chapter tool takes observation numbers starting at one, so use 11 and 32. Match case, utc and offset before checking hour, lifeBranch and mcSign.',
    ],
  ],
  [
    [
      '改用真太阳时，两次排盘还相同吗？',
      'FPW-004 使用相同的两个实际时刻。八字取时变为 00:50:20 和 01:50:20，时柱为甲子和乙丑。紫微取时分别晚一秒，命宫为亥和戌。西占仍按各自的 UTC 时刻计算。',
    ],
    [
      '改用真太陽時，兩次排盤還會相同嗎？',
      'FPW-004 沿用相同的兩個實際時刻。八字取時改成 00:50:20 和 01:50:20，時柱為甲子、乙丑。紫微各晚一秒，命宮在亥、戌。西占仍依各自的 UTC 時刻計算。',
    ],
    [
      'What changes with apparent solar time?',
      'FPW-004 uses the same two instants. BaZi now reads 00:50:20 and 01:50:20, with hour pillars 甲子 and 乙丑. The Zi Wei clocks are one second later and the Life palaces are at 亥 and 戌. Western positions still use the original UTC instants.',
    ],
  ],
  [
    [
      '返回空数组说明什么？',
      'FPW-005 的 02:30 在纽约春季跳时中被跳过。它在查询范围内，返回 gap 和空数组。04:00 在范围外，会返回工具错误。两者都不能补成一张盘。',
    ],
    [
      '回傳空陣列代表什麼？',
      'FPW-005 的 02:30 在紐約春季調快時鐘時遭跳過。它在查詢範圍內，會回傳 gap 和空陣列。04:00 超出範圍，會回傳工具錯誤。兩者都不能自行補出命盤。',
    ],
    [
      'Does an empty result mean the request failed?',
      'In FPW-005 the clock skipped 02:30 during the New York spring transition. This minute is inside the requested range, so the result is gap with an empty array. A request for 04:00 is outside the range and returns a tool error. Neither gives a chart.',
    ],
  ],
  [
    [
      '怎样看整段时间内的解读变化？',
      '用 compare_birth_window 查看每章第一次变化的行号。再用 compare_window_chapter 对照两次取时的文字与引用字段。FPW-014 首尾的命宫都在寅，期间却走遍十二地支，不能只看两个端点。',
    ],
    [
      '怎麼看整段時間的解讀變化？',
      '用 compare_birth_window 查詢每章第一次變化的列號，再用 compare_window_chapter 對照兩次取時的文字與引用欄位。FPW-014 的起點與終點命宮都在寅，期間卻走遍十二地支，不能只比較頭尾。',
    ],
    [
      'Can I check a full interval from two endpoints?',
      'Use compare_birth_window for each chapter’s first change. Then use compare_window_chapter to compare the words and cited fields at two instants. In FPW-014 the Life palace starts and ends at 寅 yet passes through all twelve branches.',
    ],
  ],
  [
    [
      '只差一秒也需要单独说明吗？',
      'FPW-016 在 23:00 得到八字取时 22:59:59 和紫微取时 23:00:00。用 clock-difference 找两套取时有差异的案例，用 clock-split 筛出跨日界或时辰的案例。',
    ],
    [
      '只差一秒也需要分開說明嗎？',
      'FPW-016 在 23:00 得到八字取時 22:59:59 和紫微取時 23:00:00。用 clock-difference 找兩套取時有差異的範例，再用 clock-split 篩出跨日界或時辰的範例。',
    ],
    [
      'Can one second matter?',
      'FPW-016 at 23:00 gives 22:59:59 for BaZi and 23:00:00 for Zi Wei. Use clock-difference to find all disagreements and clock-split to isolate those crossing a day or two-hour boundary.',
    ],
  ],
]
export function copy(lang) {
  const index = ['zh-CN', 'zh-TW', 'en'].indexOf(lang)
  if (index < 0 || lines.some((x) => x.length !== 4)) throw Error('Incomplete translation')
  const { names, source, lab, prev, next, bazi, ziwei } = words(lang)
  return {
    lang,
    names,
    source,
    lab,
    prev,
    next,
    bazi,
    ziwei,
    ...Object.fromEntries(lines.map((line) => [line[0], line[index + 1]])),
    answers: questions.map((q) => q[index]),
  }
}
