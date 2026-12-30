// Short case notes are authored in all three languages. The builder binds the values to the actual rows.
export const examples = [
  [
    'FPX-001',
    [
      'Which day starts at 23:00?',
      '晚上十一点以后，日柱算哪一天？',
      '晚上十一點過後，日柱要算哪一天？',
    ],
    [
      'The clock reads 23:55 on 29 February 2024, UTC+08:00. Changing the day boundary from midnight to 23:00 changes the day pillar from 癸亥 to 甲子. The hour stays 甲子 under these rules. Zi Wei uses 1 March for placement. The same instant and coordinates give the same Ascendant of 237.9188°.',
      '2024 年 2 月 29 日 23:55，东八区。原本到午夜才换日，日柱是癸亥。改为 23 点换日，日柱变成甲子，紫微安星日期也移到 3 月 1 日。这套算法排出的时柱始终是甲子。时刻和坐标都没变，上升点黄经同为 237.9188°。',
      '東八區 2024 年 2 月 29 日晚上 11 點 55 分，採午夜換日，日柱是癸亥。改採子初換日，日柱變成甲子，紫微安星日期也改為 3 月 1 日。兩種設定下，這套算法都排出甲子時。時間點與座標相同，上升點黃經都是 237.9188°。',
    ],
  ],
  [
    'FPX-025',
    [
      'Why does 01:04 fall in the Zi hour?',
      '凌晨 1:04 为什么又回到子时？',
      '凌晨 1 點 04 分怎麼會排出子時？',
    ],
    [
      'At 115° E, the site lies five degrees west of the UTC+08:00 reference meridian. Longitude accounts for −20 minutes. Including the equation of time gives 00:31:26. The hour pillar changes from 癸丑 to 壬子. Apply the correction once to the civil clock.',
      '地点在东经 115°，比东八区的标准经线偏西 5°，经度项先减 20 分钟。再计入当天的均时差，真太阳时为 00:31:26，时柱由癸丑变为壬子。原始钟表时间只校正一次。',
      '地點在東經 115°，比東八區的標準經線偏西 5°，先扣掉 20 分鐘。再計入當天的均時差，真太陽時為 00:31:26，時柱從癸丑變成壬子。請從原始鐘錶時間開始，只校正一次。',
    ],
  ],
  [
    'FPX-049',
    [
      'When does 01:30 happen twice?',
      '同一天怎么会有两个凌晨 1:30？',
      '同一天怎麼會有兩個凌晨 1 點半？',
    ],
    [
      'New York repeated 01:30 on 7 November 2021. The two offsets give 05:30 and 06:30 UTC. The Ascendant moves from 152.4349° to 164.2864°. In FPX-065 on Lord Howe Island the gap between the two candidates is only 30 minutes. Keep both until a record identifies the offset.',
      '纽约在 2021 年 11 月 7 日回拨时钟，两个 01:30 对应 05:30 和 06:30 UTC。上升点黄经从 152.4349° 变为 164.2864°。豪勋爵岛的 FPX-065 却只相隔 30 分钟。未确认原始记录的时差前，请保留两个候选时刻。',
      '紐約在 2021 年 11 月 7 日將時鐘往回撥，兩個 01:30 分別對應 05:30 與 06:30 UTC。上升點黃經從 152.4349° 變成 164.2864°。豪勳爵島的 FPX-065 則只相差 30 分鐘。確認原始紀錄的時差前，請保留兩個可能的時間點。',
    ],
  ],
  [
    'FPX-073',
    [
      'Can one minute change the hour pillar?',
      '只差一分钟，时柱就会变吗？',
      '只差一分鐘，時柱就會改變嗎？',
    ],
    [
      'At 00:59 on the leap-day fixture the hour pillar is 壬子. At 01:00 it is 癸丑. The branch boundary lies between those readings. The day pillar stays fixed. The 24 tests in this group were chosen specifically to cross such a boundary.',
      '闰日这组样例里，00:59 还是壬子时，01:00 已是癸丑时。两次排盘的日柱没变，变的是时辰。这个分组专门挑了 24 组跨过时辰边界的时刻。',
      '這組閏日範例中，00:59 是壬子時，01:00 已經是癸丑時。兩次排盤的日柱相同，時辰卻不同。這一組刻意挑選 24 對剛好跨過時辰交界的時間。',
    ],
  ],
  [
    'FPX-099',
    [
      'Does a 15-minute shift change the rising sign?',
      '相差 15 分钟，上升星座一定会变吗？',
      '差 15 分鐘，上升星座一定會變嗎？',
    ],
    [
      'At 120° E and 30.25° N on 29 February 2004, 02:22 and 02:37 give 268.8755° and 272.3361°. The Ascendant crosses 270° from Sagittarius into Capricorn. All 24 quarter-hour pairs move in degrees. Only five cross a sign boundary.',
      '2004 年 2 月 29 日，东经 120°、北纬 30.25°。时间从 02:22 移到 02:37，上升点从 268.8755° 移到 272.3361°，越过 270°，由射手进入摩羯。这 24 组里度数都变了，只有 5 组跨过星座分界。',
      '2004 年 2 月 29 日，東經 120°、北緯 30.25°。從 02:22 到 02:37，上升點由 268.8755° 移到 272.3361°，跨越 270°，從射手座進入摩羯座。這 24 組的度數都改變了，只有 5 組換了星座。',
    ],
  ],
  [
    'FPX-121',
    [
      'Does latitude move the Midheaven?',
      '只改纬度，天顶会跟着移动吗？',
      '只改緯度，天頂也會移動嗎？',
    ],
    [
      'The same instant and longitude give a Midheaven of 161.0221° at both 10° N and 45° N. The local horizon changes, so the Ascendant moves from 250.0475° to 234.7556°. These results use the geocentric calculation documented here.',
      '固定时刻和经度，从北纬 10° 移到北纬 45°，当地地平线改变，上升点黄经从 250.0475° 变成 234.7556°。在这套地心计算中，两地的天顶黄经都是 161.0221°。',
      '時間點和經度固定，從北緯 10° 移到北緯 45°，當地地平線改變，上升點黃經從 250.0475° 變成 234.7556°。這套地心算法在兩地算出的天頂黃經都是 161.0221°。',
    ],
  ],
  [
    'FPX-145',
    [
      'Does 15° of longitude mean 15° on the ecliptic?',
      '经度差 15°，天顶黄经也差 15° 吗？',
      '經度相差 15°，天頂黃經也會差 15° 嗎？',
    ],
    [
      'Moving from 111° E to 126° E with the clock, offset and latitude fixed gives Midheavens of 149.1038° and 165.0474°. Local sidereal angle and ecliptic longitude use different reference planes. The geocentric solar and lunar longitudes stay fixed.',
      '钟表时间、时差和纬度都固定，从东经 111° 到 126°，天顶黄经从 149.1038° 变为 165.0474°。地方恒星角和黄经的参考平面不同。太阳和月亮的地心黄经保持不变。',
      '固定鐘錶時間、時差和緯度，從東經 111° 移到 126°，天頂黃經從 149.1038° 變成 165.0474°。地方恆星角和黃經採用的參考平面不同，太陽與月亮的地心黃經則相同。',
    ],
  ],
  [
    'FPX-065',
    [
      'Can the two occurrences of a birth time be only 30 minutes apart?',
      '同一个出生时间，为什么两次只差半小时？',
      '同一個出生時間，兩次怎麼只差半小時？',
    ],
    [
      'On Lord Howe Island, 01:45 on 4 April 2021 occurred at 14:45 and 15:15 UTC on the previous day. The offsets were +11:00 and +10:30. Both civil-time charts give 辛丑 as the hour pillar. The Ascendant moves from 311.1389° to 317.4312° within Aquarius. Keep both instants if the record gives no offset.',
      '2021 年 4 月 4 日，豪勋爵岛的 01:45 先后对应 UTC+11:00 和 UTC+10:30。换成世界时，是前一天的 14:45 和 15:15。按钟表时间排盘，时柱都是辛丑。上升点黄经从 311.1389° 移到 317.4312°，仍在水瓶座。原始记录若没写时差，请同时保留这两种可能。',
      '2021 年 4 月 4 日，豪勳爵島兩次出現凌晨 1 點 45 分。當地時差先後為 UTC+11:00、UTC+10:30，換算成世界時，分別是前一天的 14:45、15:15。依鐘錶時間排盤，時柱同為辛丑。上升點黃經從 311.1389° 移至 317.4312°，都在水瓶座。若原始紀錄沒註明時差，請保留兩個可能的時間點。',
    ],
  ],
]
export const checkExamples = [
  [
    'FP-031',
    [
      'Can four valid pillars still disagree?',
      '四柱分别都合法，为什么仍然报错？',
      '四柱各自都合法，為什麼還會出錯？',
    ],
    [
      'The four pairs in 甲辰戊寅甲午甲子 are individually valid. Holding 甲 as the year stem and 寅 as the month branch gives 丙寅, yet the supplied month is 戊寅. Only year_month fails. Check the original record before editing either column.',
      '甲辰戊寅甲午甲子里的每一柱都能单独成立。固定年干甲和月支寅，推得丙寅，原文却写戊寅。只有 year_month 没通过。先核对原件，再决定该改哪一栏。',
      '甲辰戊寅甲午甲子中的每一柱都能單獨成立。固定年干甲與月支寅，推得丙寅，原文卻是戊寅。只有 year_month 未通過。請先查對原件，再決定要更正哪一欄。',
    ],
  ],
  [
    'FP-044',
    [
      'What can be checked when a column is empty?',
      '缺了月柱，还能核对日柱和时柱吗？',
      '缺了月柱，還能核對日柱和時柱嗎？',
    ],
    [
      'The two commas in 甲辰,,甲午,庚子 preserve an empty month. The month fails, so the checker skips year_month. It still has a day and an hour. A 甲 day and the 子 branch imply 甲子, so day_hour also fails.',
      '甲辰,,甲午,庚子中间的连续逗号保留了空月柱。月柱检查失败，跳过 year_month。日柱和时柱仍可核对，甲日子时应为甲子，录入的庚子没有通过 day_hour。',
      '甲辰,,甲午,庚子中連續兩個逗號保留了空白的月柱。月柱檢查失敗，因此略過 year_month。日柱和時柱仍可核對。甲日子時應為甲子，輸入的庚子無法通過 day_hour。',
    ],
  ],
  [
    'FP-048',
    [
      'How do empty fields differ from an empty line?',
      '四个空字段和一行空格有什么区别？',
      '四個空白欄位和一行空格有什麼差別？',
    ],
    [
      'Three full-width commas delimit four empty fields. All four column checks fail and both relationship checks are skipped. FP-016 contains just three spaces. It fails at format, before any column checks.',
      '三个全角逗号划出了四个空字段，四柱检查逐一失败，两项跨柱检查都跳过。FP-016 只有三个半角空格，在 format 就停止，不进入逐柱检查。',
      '三個全形逗號分出四個空白欄位，四柱檢查逐一失敗，兩項跨柱檢查都略過。FP-016 只有三個半形空格，在 format 就停止，不會進入逐柱檢查。',
    ],
  ],
]
