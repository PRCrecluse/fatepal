// id, request number, related case, navigation labels, question, explanation.
export const groups = [
  [
    ['Civil time', '当地时间', '當地時間'],
    [
      [
        'fold',
        4,
        'gap',
        ['A repeated minute', '同一分钟出现两次', '同一分鐘出現兩次'],
        [
          'Why does 01:30 have two UTC times?',
          '同一个 01:30 为什么对应两个 UTC 时刻？',
          '同一個 01:30 為什麼對應兩個 UTC 時刻？',
        ],
        [
          'On 7 November 2021 New York clocks repeated the hour starting at 01:00. A record of 01:30 fits both instants. Keep both candidates unless another record identifies the offset. The next chart uses the first one as an example.',
          '2021 年 11 月 7 日，纽约时钟回拨，凌晨 1 点这一小时走了两遍。只凭 01:30 无法选定偏移。没有其他记录佐证时，保留两种可能。下面的排盘取第一次作为示范。',
          '2021 年 11 月 7 日，紐約時鐘撥慢，凌晨 1 點這個小時走了兩遍。只憑 01:30 無法判定時差。若無其他紀錄佐證，請保留兩種可能。下方排盤以第一次為例。',
        ],
      ],
      [
        'gap',
        5,
        'fold',
        ['A skipped minute', '被跳过的分钟', '跳過的分鐘'],
        [
          'What happens to 02:30 in the spring?',
          '春季的 02:30 去哪了？',
          '春天的 02:30 到哪裡去了？',
        ],
        [
          'On 10 March 2024 the New York clock went from 01:59 to 03:00. There is no candidate for 02:30. Stop and check the record. Borrowing an adjacent offset would create a different instant.',
          '2024 年 3 月 10 日，纽约时钟从 01:59 跳到 03:00。02:30 没有对应时刻。请停下来查原始记录。借用前后一小时的时差，会排出另一个时刻的盘。',
          '2024 年 3 月 10 日，紐約時鐘從 01:59 跳到 03:00。02:30 沒有對應時刻。請先停下來查原始紀錄。若套用前後一小時的時差，就會排到另一個時刻。',
        ],
      ],
      [
        'chart',
        6,
        'cycle',
        ['The first 01:30', '第一次 01:30', '第一次 01:30'],
        [
          'Can the chart be calculated if cycle onset is unresolved?',
          '起运时间算不出来，排盘还能看吗？',
          '起運時間無法確定，還能看命盤嗎？',
        ],
        [
          'Yes. At UTC−04:00 the chart has Wu Qu in the Life palace at 戌 and a Virgo ascendant. The reading uses 戊戌 for the month. The same instant on the UTC+08:00 term table gives 己亥. Keep the two conventions separate and leave the cycle date empty.',
          '可以。取 UTC−04:00，命宫在戌，主星为武曲，上升星座是处女座。原盘月柱取戊戌，同一瞬间按 UTC+08:00 节气表核对为己亥。两套月柱分开看，起运日期留空。',
          '可以。採 UTC−04:00，命宮在戌，主星是武曲，上升星座為處女座。原盤月柱取戊戌，同一瞬間依 UTC+08:00 節氣表核對為己亥。兩套月柱分開看，起運日期留白。',
        ],
      ],
    ],
  ],
  [
    ['BaZi', '八字', '八字'],
    [
      [
        'cycle',
        14,
        'chart',
        ['Cycle onset', '起运与首运', '起運與首運'],
        [
          'Where did the first cycle date come from?',
          '首运从哪一天开始？',
          '第一步大運從哪天開始？',
        ],
        [
          'At 09:37 on 15 June 1995 this configuration runs forward. The first cycle is 癸未. The recorded start is 17 December 2002 at 09:37. Only includeCycle asks for these details. A precise onset can reveal the original minute.',
          '输入 1995 年 6 月 15 日 09:37，按示例设定顺行，首运癸未，2002 年 12 月 17 日 09:37 起运。只有开启 includeCycle 才返回这些细节。起运时刻可能透露原始分钟。',
          '輸入 1995 年 6 月 15 日 09:37，依範例設定順行，第一步大運是癸未，於 2002 年 12 月 17 日 09:37 起運。開啟 includeCycle 才會傳回細節。起運時刻可能透露原始分鐘。',
        ],
      ],
      [
        'comparison',
        13,
        'clash',
        ['Same words, different field', '同一句话，依据变了', '同一句話，依據變了'],
        [
          'Can a cited value change while the wording stays the same?',
          '文字没变，引用的十神也没变吗？',
          '文字相同，引用的十神也相同嗎？',
        ],
        [
          'Yes. Move only the time from 09:37 to 13:37. The fourth English BaZi note keeps its wording. The Ten God of the hour stem changes from Indirect Resource (偏印) to Friend (比肩). This comparison covers two endpoints and one language.',
          '把 09:37 改为 13:37，英文八字笔记第 4 章的文字不变，引用的时干十神却从偏印变成比肩。这里只比较两个时刻的英文内容。',
          '只把 09:37 改為 13:37，英文八字筆記第 4 章用字相同，引用的時干十神卻從偏印變成比肩。這裡只比對兩個時刻的英文內容。',
        ],
      ],
      [
        'no-link',
        10,
        'clash',
        ['09:37 · No direct link', '09:37 · 未取到日时关系', '09:37 · 未取到日時關係'],
        [
          'What does an empty selection mean at 09:37?',
          '09:37 为什么没有选中日时关系？',
          '09:37 為何沒有選到日時關係？',
        ],
        [
          'The branch of the day is 丑 and the hour branch is 巳. This rule selects no direct link between those two positions. It says nothing about another person or about every other interaction in the chart.',
          '日支为丑，时支为巳。这一条规则没有选中两个位置之间的直接关系。它只看这张盘的日支和时支，不能据此推断他人的情况。',
          '日支是丑，時支是巳。這條規則沒有選到這兩個位置之間的直接關係。此處只看同一張命盤的日支與時支，無法推論他人的情況。',
        ],
      ],
      [
        'clash',
        11,
        'no-link',
        ['13:37 · A clash', '13:37 · 丑未相冲', '13:37 · 丑未相沖'],
        [
          'Which two branches select the 13:37 reading?',
          '13:37 的解读依据是哪两个地支？',
          '13:37 的解讀依據是哪兩個地支？',
        ],
        [
          'The hour changes to 未 while the day stays 丑. The selected interaction records both roles. Read the identifier alongside the full relationship basis. A branch relation is a traditional classification and cannot predict a relationship.',
          '时支变成未，日支仍是丑。命中记录同时标明「日」和「时」，可在完整关系依据中核对。地支相冲是传统分类，不能用来断定现实关系。',
          '時支變為未，日支仍是丑。符合的紀錄同時標出「日」和「時」，可回到完整依據查閱。地支相沖是傳統分類，無法據此判斷實際的人際關係。',
        ],
      ],
      [
        'unknown',
        12,
        'no-link',
        ['Hour unknown', '时辰不详', '時辰不詳'],
        ['Can I leave the hour out?', '不知道出生时辰，能留空吗？', '不知道出生時辰，能留白嗎？'],
        [
          'For this relationship tool, supply only the date and the cycle convention field gender. The hour-dependent reading stays unresolved. A missing hour and a known hour with no selected link give different answers.',
          '这项工具允许只传日期和排运规则使用的 gender 字段。依赖时辰的部分留空。缺少时辰与已知时辰但未命中关系是两种结果。',
          '此工具允許只提供日期和排運規則使用的 gender 欄位。需要時辰的部分先留白。時辰不詳和時辰已知但未符合關係，是兩種不同的結果。',
        ],
      ],
      [
        'lu',
        16,
        'comparison',
        ['The Jian Lu checks', '建禄格的两项条件', '建祿格的兩項條件'],
        [
          'What supports the Jian Lu classification?',
          '建禄格的结论能查到哪一步？',
          '建祿格的判定能查到哪一步？',
        ],
        [
          'The rule accepts the month classification and finds Direct Officer among the visible stems. It cites the four pillars as a whole. The two checks do not come with individual field pointers. Keep that limit with the result.',
          '规则先按月令取建禄，再从年、月、时干查到正官。原始依据指向整组四柱，没有为两项条件分别标注字段。转述时须保留这个限制。',
          '規則先依月令取建祿，再從年、月、時干查到正官。原始依據指向整組四柱，兩項條件沒有各自的欄位路徑。轉述時請保留這項限制。',
        ],
      ],
    ],
  ],
  [
    ['Zi Wei Dou Shu', '紫微斗数', '紫微斗數'],
    [
      [
        'catalog',
        3,
        'life',
        ['Find a chapter', '查章节编号', '查章節編號'],
        [
          'How do I find a chapter without sending a birth record?',
          '不提供出生信息，能查章节和格局吗？',
          '不提供出生資訊，也能查章節與格局嗎？',
        ],
        [
          'Ask the catalog for ziwei. It lists 13 chapters and 83 pattern IDs. Chapter numbers start at 1. The first is life. This call lists available choices and does not evaluate any chart for the caller.',
          '只传 ziwei 就能取得 13 章目录和 83 个格局编号。章节从 1 开始，第 1 章是 life。此请求只列可选项，不为调用者排盘。',
          '只需傳入 ziwei，就能取得 13 章目錄及 83 個格局編號。章節從 1 開始，第 1 章是 life。這筆請求只列出選項，無須為使用者排盤。',
        ],
      ],
      [
        'life',
        7,
        'lights',
        ['Life and Travel', '命宫与迁移宫', '命宮與遷移宮'],
        [
          'Which stars are in the Life palace?',
          '命宫和对宫各有哪些主星？',
          '命宮和對宮各有哪些主星？',
        ],
        [
          'Life is at 丑 and contains Tai Yang (太陽) and Tai Yin (太陰). The opposite Travel palace at 未 has no principal stars. The same two names appear in the Chinese chapter and the English note. Follow the palace indices to verify each claim.',
          '命宫在丑，太阳、太阴同坐。对面的迁移宫在未，没有主星。中文原文和英文笔记都提到这两颗主星，沿宫位编号可以核对两边各自的星曜列表。',
          '命宮在丑，太陽、太陰同坐。對面的遷移宮在未，沒有主星。中文原文和英文筆記都提到這兩顆主星，可依宮位編號查閱兩宮的星曜清單。',
        ],
      ],
      [
        'lights',
        17,
        'life',
        ['Sun and Moon together', '日月同临', '日月同臨'],
        [
          'How does the rule check for both stars?',
          '怎样核对「日月同临」的两项条件？',
          '如何核對「日月同臨」的兩項條件？',
        ],
        [
          'The pattern checks the Life palace twice, once for each star. Both checks refer to the same palace name and different entries in its list of principal stars. The pattern ID and the chapter’s wording rule serve different purposes.',
          '格局规则在命宫分别查太阳和太阴。两项条件共用同一条宫名记录，主星则分别取列表中的两项。格局编号与章节选文的规则编号各有用途。',
          '格局規則在命宮分別查太陽和太陰。兩項條件引用同一筆宮名紀錄，主星則分別取自清單中的兩筆資料。格局編號與章節選文的規則編號各有用途。',
        ],
      ],
      [
        'pending',
        9,
        'lights',
        ['A rule left open', '保留待定', '暫不判定'],
        [
          'Why is water-stars unresolved?',
          '「水上驾星」为什么仍待定？',
          '「水上駕星」為何仍待確認？',
        ],
        [
          'The selected convention depends on observations that are absent here. The chart alone cannot establish the sequence. Keep needs-input and an empty evidence list. Do not infer or request personal history to complete the example.',
          '这条规则还依赖逐年记录，单凭这张盘无法确认。应保留 needs-input 和空的依据列表。不要为了补齐样例而推测或索取个人经历。',
          '這條規則還需要逐年紀錄，單憑命盤無法確認。請保留 needs-input 及空白的依據清單。請勿為了補齊範例而臆測或索取個人經歷。',
        ],
      ],
    ],
  ],
  [
    ['Western astrology', '西洋占星', '西洋占星'],
    [
      [
        'trine',
        8,
        'square',
        ['Grand Trine', '大三角', '大三角'],
        [
          'How far is the nearest trio from a Grand Trine?',
          '最接近大三角的三颗星差多少？',
          '最接近大三角的三顆星差多少？',
        ],
        [
          'For the Moon, Venus and Mars, all three separations miss 120° by more than the 6° allowance. Even the nearest edge, Moon to Mars, is off by 10.67°. The closest trio is useful for checking a miss.',
          '月亮、金星、火星这组三条边与 120° 的差距都超过容许的 6°。最接近的月亮与火星仍差 10.67°。可以根据这组最接近的候选核对未命中的原因。',
          '月亮、金星、火星這組的三個夾角與 120° 的差距都超過容許的 6°。最接近的月亮與火星仍相差 10.67°。可藉由最接近的候選組合核對未符合的原因。',
        ],
      ],
      [
        'square',
        15,
        'trine',
        ['T-Square', 'T 三角', 'T 三角'],
        [
          'Which planet is the apex of the first T-Square?',
          '第一组 T 三角的顶点是哪颗行星？',
          '第一組 T 三角的頂點是哪顆行星？',
        ],
        [
          'Mars. Mercury and Jupiter are almost opposite. Both make a square to Mars within the 6° allowance. The tool finds two instances. The three angles below describe the first one only.',
          '是火星。水星与木星接近对分，两者与火星的夹角都在 90° 的容许范围内。工具共找到两组，以下角度仅对应第一组。',
          '是火星。水星和木星接近對分，兩者與火星的夾角都落在 90° 的容許範圍內。工具共找到兩組，下方角度僅屬於第一組。',
        ],
      ],
    ],
  ],
]
