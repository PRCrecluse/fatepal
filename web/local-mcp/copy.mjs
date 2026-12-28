// Three editions of the same fifteen synthetic tool calls.
export const locales = ['en', 'zh-CN', 'zh-TW']
export const names = ['English', '简体中文', '繁體中文']
export const paths = ['', 'zh-cn/', 'zh-tw/']
const copy = {
  title: [
    'FatePal Local MCP for BaZi, Zi Wei Dou Shu and Western astrology',
    'FatePal 本机 MCP 工具，核对八字、紫微斗数与西洋占星',
    'FatePal 本機 MCP 工具，核對八字、紫微斗數與西洋占星',
  ],
  description: [
    'Replay 15 synthetic requests with seven optional Node.js tools. Check local time, chart rules and the evidence behind a reading, including a missing hour and a repeated minute.',
    '用 7 个本机工具复算 15 个合成案例。核对夏令时回拨、八字起运、紫微命宫和西占相位，细查解读引用的原始字段。',
    '用 7 項本機工具重算 15 個模擬案例。核對日光節約時間結束時的重複時刻、八字起運、紫微命宮和西洋占星相位，逐一查閱解讀所引用的欄位。',
  ],
  h1: [
    'Why can 01:30 give two charts?',
    '同一个 01:30，怎么会排出两张盘？',
    '同一個 01:30，怎麼會排出兩張命盤？',
  ],
  lead: [
    'Run a BaZi, Zi Wei Dou Shu or Western chart locally with seven MCP tools. Start with the two times New York clocks read 01:30. Then follow one result back to its inputs.',
    '先看纽约时钟上的两次 01:30，再用 7 个 MCP 工具在本机排盘。每个示例都能从结果查回输入和依据。',
    '先看看紐約時鐘上兩次出現的 01:30，再用 7 項 MCP 工具在本機排盤。每個範例都能從結果查回輸入和依據。',
  ],
  skip: ['Skip to the examples', '跳到示例', '跳至範例'],
  languages: ['Language', '切换语言', '切換語言'],
  kicker: ['Local MCP', '本机 MCP', '本機 MCP'],
  zip: ['Download for Node.js', '下载 Node.js 版', '下載 Node.js 版'],
  setup: ['How to run it', '如何运行', '如何執行'],
  browse: ['Explore 15 examples', '查看 15 个示例', '瀏覽 15 個範例'],
  select: ['Choose an example', '选择示例', '選擇範例'],
  noInput: [
    'All examples use synthetic data. No personal details needed.',
    '本页只用合成数据，无需填写出生信息。',
    '本頁只用模擬資料，無須填寫出生資訊。',
  ],
  request: ['Request', '请求', '請求'],
  reading: ['What the response shows', '如何读结果', '如何看結果'],
  expand: ['Inspect the evidence', '展开依据', '展開依據'],
  replay: ['Three lines to replay', '复跑这三行', '重跑這三行'],
  note: [
    'Includes the handshake and one tool call. Expect two replies. The initialization notification is silent.',
    '含初始化、就绪通知和一次调用。就绪通知不返回内容，共有两条响应。',
    '含初始化、就緒通知及一次工具呼叫。就緒通知不會回傳內容，共有兩筆回應。',
  ],
  save: ['Save request', '保存请求', '儲存請求'],
  copy: ['Copy JSONL', '复制 JSONL', '複製 JSONL'],
  copied: ['Copied three lines', '已复制三行', '已複製三行'],
  manual: [
    'Select and copy the three lines below.',
    '请选中下方三行复制。',
    '請選取下方三行複製。',
  ],
  prev: ['Previous', '上一例', '上一例'],
  next: ['Next', '下一例', '下一例'],
  see: ['See also', '关联示例', '延伸範例'],
  install: ['Run one example locally', '在本机复算一次', '在本機重算一次'],
  intro: [
    'Unzip the package and open a terminal in the extracted folder. Use Node.js 20 or newer. The standalone program includes its dependencies. It needs no API key.',
    '解压后在该文件夹打开终端。使用 Node.js 20 或更高版本。独立程序已包含依赖，无需 API 密钥。',
    '解壓縮後，在該資料夾開啟終端機。使用 Node.js 20 或更新版本。獨立程式已包含相依套件，無須 API 金鑰。',
  ],
  once: [
    'Put your saved request beside fatepal-local.mjs. Run this in macOS, Linux or Windows Command Prompt.',
    '将保存的请求放到 fatepal-local.mjs 旁边，在 macOS、Linux 或 Windows 命令提示符中执行。',
    '將已儲存的請求放在 fatepal-local.mjs 所在的資料夾，在 macOS、Linux 或 Windows 命令提示字元執行。',
  ],
  all: [
    'For the whole set, use requests.jsonl from the ZIP. Its 18 input lines produce 17 replies, including the handshake and tool list.',
    '复算全部示例时使用压缩包里的 requests.jsonl。18 行输入会得到 17 行响应，包含握手和工具列表。',
    '要重跑全部範例，請用壓縮檔中的 requests.jsonl。18 行輸入會收到 17 行回應，包含交握與工具清單。',
  ],
  client: ['Connect a trusted client', '连接可信客户端', '連接可信任的用戶端'],
  use: [
    'Create a separate stdio entry named fatepal-local. Use node as the command. The first argument is the absolute path to fatepal-local.mjs. The second is --allow-local-inputs. Leave out the shell redirection. Without the flag the program exits before reading requests.',
    '另建名为 fatepal-local 的 stdio 服务。命令为 node，两个参数依次是 fatepal-local.mjs 的绝对路径和 --allow-local-inputs。不要填入命令中的输入重定向。缺少该开关时，程序会在读取请求前退出。',
    '另設名為 fatepal-local 的 stdio 服務。指令為 node，兩個參數依序是 fatepal-local.mjs 的絕對路徑及 --allow-local-inputs。請省略指令中的輸入重新導向。若未啟用此選項，程式會在讀取請求前結束。',
  ],
  privacy: [
    'The local server works in memory over standard input and output. A client or model can still record or forward sensitive data, including derived times. Try the synthetic examples first. Omit names, addresses and personal histories.',
    '本机程序通过标准输入输出在内存中运算。客户端或模型仍可能记录或转发敏感数据，包括推算出的时间。请先用合成示例，不要填姓名、地址或个人经历。',
    '本機程式透過標準輸入輸出在記憶體中運算。用戶端或模型仍可能儲存或轉送敏感資料，包括推算的時間。請先用模擬範例，勿填姓名、地址或個人經歷。',
  ],
  verify: ['Keep the clock settings with the result', '复核时保留时钟设定', '複核時請保留時鐘設定'],
  convention: [
    'The June 1995 examples use civil time at UTC+08:00, 120° E, 30° N and a 23:00 day boundary. The New York chart uses civil time and midnight. The two switches default to apparent solar time and midnight when omitted.',
    '1995 年 6 月的示例使用东经 120°、北纬 30°、UTC+08:00 的民用时间，23 时换日。纽约示例使用民用时间，午夜换日。若省略两个开关，默认使用真太阳时和午夜换日。',
    '1995 年 6 月的範例採東經 120°、北緯 30°、UTC+08:00 的民用時間，23 時換日。紐約範例採民用時間，午夜換日。若省略兩個選項，預設採真太陽時與午夜換日。',
  ],
  zone: [
    'A numeric offset cannot check a time zone on its own. Include timeZone alongside offset to check that minute. Copy the resolver’s tzdb into requiredTzdb to stop if the database version changes. A version label alone cannot guarantee identical historical coverage.',
    '仅填数字时差无法核对当地时区。同时填写 timeZone 和 offset 才会检查该分钟。把解析结果中的 tzdb 填入 requiredTzdb，版本不同时会停止。不同环境即使标签一样，历史资料的覆盖也可能不同。',
    '只填數字時差無法核對當地時區。請同時填寫 timeZone 和 offset 以檢查該分鐘。將解析結果的 tzdb 填入 requiredTzdb，版本不同時就會停止。即使版本標籤相同，歷史資料涵蓋範圍仍可能有別。',
  ],
  scope: [
    'Synthetic illustrations of software conventions and traditional interpretations. No prediction or validation of personal outcomes. The English notes and Chinese readings use different wording and may cite different fields.',
    '示例展示软件规则和传统解读方法，不能据此预测个人结果。英文笔记独立撰写，所引字段可能与中文原文不同。',
    '範例展示軟體規則與傳統解讀方式，無法據此預測個人結果。英文筆記另行撰寫，引用的欄位可能與中文原文不同。',
  ],
  public: [
    '12 tools for public examples only',
    '只查公开案例的 12 项工具',
    '僅查閱公開案例的 12 項工具',
  ],
  constraints: [
    'Why six Zi Wei patterns never match in this profile',
    '六个紫微格局在当前设定下为何无法成立',
    '六種紫微格局在此設定下為何無法成立',
  ],
  protocol: ['Input reference', '参数说明', '參數說明'],
  tools: ['Tool schemas', '工具参数定义', '工具參數定義'],
  archive: ['All requests', '全部请求', '完整請求'],
  credit: ['Sources and licenses', '来源和授权', '來源與授權'],
  excerpt: ['Selected response fields', '响应节选', '回應節錄'],
  full: ['Full guide in Markdown', 'Markdown 全文', 'Markdown 全文'],
  instant: ['UTC time', 'UTC 时刻', 'UTC 時刻'],
  wall: ['New York', '纽约', '紐約'],
  rest: ['Back to examples', '回到示例', '回到範例'],
}
export const words = (i) => Object.fromEntries(Object.entries(copy).map(([k, v]) => [k, v[i]]))
