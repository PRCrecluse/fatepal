// Keep the static guide and its Markdown edition in sync.
const en = {
    subtitle: 'How much can a few minutes change a birth chart?',
    response:
      'On 29 February 2024 at 120° E, 30.25° N in the Shanghai time zone, a record of 22:45–23:15 crosses the start of the Zi hour. With the day starting at 23:00, six of twelve labels stay fixed. Move the day boundary to midnight and nine stay fixed. These counts cover the 31 sampled instants in each example.',
    overview:
      'The examples use synthetic inputs. The calculator starts with FPW-001 and selects the first label change. It can also follow your own time range. You can save this single HTML file and reopen it offline.',
    rows: 'The example table counts civil minutes first, then actual chart instants. An em dash means there were too few instants to compare. Click an ID to load the complete record.',
    answer: [
      [
        '001',
        'Why can the hour stay the same when the day changes?',
        'Compare FPW-001 and FPW-002 at 23:00. The day becomes 甲子 in the first run and remains 癸亥 in the second. The hour is 甲子 in both because this engine takes the hour stem from the following day at 23:00. Zi Wei advances its placement date only in the first run.',
      ],
      [
        '004',
        'Why do 21 minutes yield 42 charts?',
        'New York repeated 01:20–01:40 on 7 November 2021. Each clock label corresponds to two instants, first at UTC−04:00, then at UTC−05:00. FPW-003 keeps the civil clock and yields 11 unchanged labels. FPW-004 applies apparent solar time and yields seven. In both, the engine gives 戊戌 for the month. The UTC check gives 己亥 after the Start of Winter crossing.',
      ],
      [
        '005',
        'What if the clock skipped the recorded time?',
        'On 14 March 2021 in New York, 60 of 71 labels in FPW-005 never occurred. Eleven instants remain. FPW-006 falls entirely inside the gap. FPW-012 shows an entire skipped date in Apia. The calculator leaves both comparisons empty.',
      ],
      [
        '010',
        'Is 16:28 the exact start of spring?',
        'In Shanghai on 4 February 2024 the last pre-transition sample is 16:27:00 and the first post-transition sample is 16:28:00. The separate DE421 calculation places the crossing near 16:27:07.59 local time. A grid of whole minutes can bracket an event without locating its exact second.',
      ],
      [
        '014',
        'Can the two endpoints agree and still conceal a change?',
        'Yes. FPW-014 begins and ends with 寅 as the life palace branch. Between those two instants the life palace visits all twelve branches. Checking every minute produces 36 intervals when all twelve fields and clock breaks are included.',
      ],
      [
        '016',
        'Can one second matter?',
        'At 23:00 in FPW-016 the two corrected clocks read 22:59:59 and 23:00:00. The day and two-hour period differ. FPW-017 straddles midnight within the same two-hour period. In FPW-015 at noon in Apia the clocks differ by a full date because their longitude corrections handle the date line differently. The warning preserves both values.',
      ],
    ],
    method: [
      'Choose the recorded local date, both clock endpoints, time zone and coordinates. A named zone follows the time-zone rules on your device. A fixed offset bypasses zone changes. Missing seconds use :00. Equal endpoints request one clock label. An earlier end crosses midnight. The limit is 1,440 local labels.',
      'For each label, retain every UTC instant that round-trips to it, then sort by UTC. A repeated label can produce two rows. A nonexistent label produces none. Historical offsets with seconds or outside −12 to +14 hours are listed and excluded. No rounding or probability weights are applied.',
      'Each row compares four pillars, Zi Wei placement date, life and body branches, life palace stars and the signs of the ascendant, midheaven, Sun and Moon. A new interval begins at a field change, offset or occurrence change, or a discontinuity in UTC. Degrees can move within a sign.',
      'The 39 chapters track the first change in wording separately from the fields cited in that edition. The 147 rules track status counts. A rule can stay matched while its supporting values change. Select one of the 83 Zi Wei rules to check its raw values. Historical events required by a rule remain unspecified.',
      'In the 17 examples, 3,320 wall-clock labels include 1,551 gaps and 72 repeats. The 1,841 rows cover 1,716 distinct UTC instants. The same instant can appear in more than one example. The two chart clocks disagree on the effective day in five rows. Using one common reference clock for a sensitivity check gives 69 intervals instead of the original 71.',
    ],
    credit:
      'FatePal selected the examples and built the calculator and verification scripts. Chart readings and rules adapt OpenFate sources. Code is MIT. Example rows and adapted readings are CC BY 4.0. Third-party components retain their licenses.',
  },
  cn = {
    subtitle: '只记得一个大概的出生时间，还能看出多少？',
    response:
      '以东经 120°、北纬 30.25° 为例，按上海时区记录的 2024 年 2 月 29 日 22:45 至 23:15 跨过了子初。选择 23 点换日，12 个字段中有 6 个全程相同。改在午夜换日，就有 9 个相同。两次分别取了 31 个整分钟。',
    overview:
      '以下案例均为合成数据。页面默认加载 FPW-001，选中首次出现字段变化的分钟。也可以输入自己的时间范围，下载整个 HTML 文件即可离线使用。',
    rows: '先数钟表上的分钟，再看实际能排几次盘。横线表示时刻不足，无法比较。点选编号可载入完整参数。',
    answer: [
      [
        '001',
        '为什么日柱变了，时柱却相同？',
        '把 FPW-001 和 FPW-002 都调到 23:00。前者的日柱变为甲子，后者仍是癸亥。引擎在 23 点后都用次日天干推算时干，时柱同为甲子。紫微安星日期只在第一组进入次日。',
      ],
      [
        '004',
        '为什么 21 分钟能排出 42 张盘？',
        '2021 年 11 月 7 日，纽约的 01:20 至 01:40 出现了两次，先是 UTC−04:00，后是 UTC−05:00。FPW-003 按钟表时间排盘，有 11 个字段全程相同。FPW-004 改用真太阳时，只剩 7 个。两组月柱均为戊戌，按实际时刻查节气，立冬后已是己亥。',
      ],
      [
        '005',
        '出生记录落在跳过的时段内怎么办？',
        '2021 年 3 月 14 日纽约的 FPW-005 区间有 71 个钟表分钟，其中 60 个没有对应时刻，只能排出 11 张盘。FPW-006 整段都在跳时内。FPW-012 则遇到阿皮亚跳过一整天。这两组都保留空白。',
      ],
      [
        '010',
        '16:28 就是立春的准确时刻吗？',
        '上海时间 2024 年 2 月 4 日，16:27:00 的样本还没立春，16:28:00 已过立春。另用 DE421 星历复核，交界约在当地 16:27:07.59。逐分钟取样可以确定前后区间，不能精确到秒。',
      ],
      [
        '014',
        '只比较起点和终点够吗？',
        'FPW-014 从零点算到当天 23:59。两个端点的命宫都在寅，中间却走遍了十二地支。把 12 个字段和时钟变化一起计算，全天共分 36 段。',
      ],
      [
        '016',
        '一秒钟会影响排盘吗？',
        'FPW-016 的当地时间是 23:00，八字和紫微校正后分别是 22:59:59 和 23:00:00，跨过了日界和时辰。FPW-017 跨过午夜，两个时刻都在子时。阿皮亚的 FPW-015 在正午还会因日期变更线附近的经度处理不同，相差一整天。页面会同时列出两种取时。',
      ],
    ],
    method: [
      '输入当地日期、起止时间、时区和经纬度。地区时区使用设备内的历史时区规则，固定时差不随夏令时变化。每个整分钟取第 0 秒。起止相同只查这个钟表分钟，结束时间较早表示跨到次日。最多取 1,440 个钟表分钟。',
      '将每个钟表分钟换算为 UTC，再逐一换回当地时间核对。保留全部匹配时刻并按 UTC 排序。回拨可能排出两张盘，跳时则没有对应时刻。精确到秒或超出 UTC−12 至 UTC+14 的历史时差会单列，不作四舍五入。各分钟不分配概率。',
      '比较年、月、日、时四柱，紫微安星日期、命宫地支、身宫地支和命宫主星，以及上升、天顶、太阳和月亮所在星座。任一项发生变化、时差或重复次序变化、UTC 时间不连续时，另起一段。星座相同，黄经仍可能移动。',
      '39 章解读分别记录文字和原文引用值首次变化的时间。147 条规则按判断状态计数。同一条规则可以一直符合，依据却不同。选中 83 条紫微规则中的任意一条即可回查原盘。需要额外经历的条件保留未判断状态。',
      '17 组示例共 3,320 个钟表分钟，其中 1,551 个不存在，72 个重复出现。1,841 条观测对应 1,716 个不同的 UTC 时刻，部分时刻在多组出现。两套取时有 5 条跨日界差异。若改用统一的参考太阳钟做敏感性检查，分段由原先的 71 段变为 69 段。',
    ],
    credit:
      'FatePal 编写示例、计算界面和核验脚本。排盘解读与规则改编自 OpenFate。代码采用 MIT 许可，样本数据和改编解读采用 CC BY 4.0 许可。第三方组件沿用各自许可。',
  },
  tw = {
    subtitle: '只記得大概的出生時段，還能看出多少？',
    response:
      '以東經 120°、北緯 30.25° 為例，依上海時區記錄的 2024 年 2 月 29 日 22:45 至 23:15 橫跨子初。採用晚上 11 點換日，12 個欄位中有 6 個全程相同。改採午夜換日，則有 9 個相同。兩次各取了 31 個整分鐘。',
    overview:
      '以下皆為模擬範例。開啟時會載入 FPW-001，選取欄位第一次改變的分鐘。也可以自行輸入出生時段，下載整份 HTML 檔即可離線使用。',
    rows: '先算鐘面上的分鐘數，再看實際能排出幾張命盤。橫線表示時刻太少，無法比對。點選編號即可載入完整設定。',
    answer: [
      [
        '001',
        '日柱變了，為什麼時柱還是一樣？',
        '將 FPW-001 與 FPW-002 都調到 23:00。第一組的日柱改為甲子，第二組仍為癸亥。這套排法在晚上 11 點後都用隔天的天干推時干，因此時柱同為甲子。紫微安星日期只有第一組進到隔天。',
      ],
      [
        '004',
        '為什麼 21 分鐘能排出 42 張命盤？',
        '2021 年 11 月 7 日，紐約的 01:20 至 01:40 出現兩次，先是 UTC−04:00，再來是 UTC−05:00。FPW-003 依鐘面時間排盤，有 11 個欄位全程相同。FPW-004 改用真太陽時後，剩下 7 個。兩組月柱都是戊戌，依實際時刻核對節氣，立冬後已進入己亥月。',
      ],
      [
        '005',
        '出生紀錄落在跳過的時段內怎麼辦？',
        '2021 年 3 月 14 日紐約的 FPW-005 時段共有 71 個鐘面分鐘，其中 60 個沒有對應時刻，只能排出 11 張命盤。FPW-006 整段都落在跳時內。FPW-012 則遇到阿皮亞略過一整天。兩組都保留空白。',
      ],
      [
        '010',
        '16:28 就是立春的確切時間嗎？',
        '上海時間 2024 年 2 月 4 日，16:27:00 還沒立春，16:28:00 已過立春。另用 DE421 星曆核對，交界約在當地 16:27:07.59。每分鐘取樣可以判斷節氣交界落在哪一段，無法精確到秒。',
      ],
      [
        '014',
        '只比對頭尾兩個時刻就夠了嗎？',
        'FPW-014 從凌晨零點算到當天 23:59。頭尾的命宮都在寅，中間卻走遍十二地支。將 12 個欄位與時鐘變化一併計算，全天可分成 36 段。',
      ],
      [
        '016',
        '只差一秒會影響排盤嗎？',
        'FPW-016 當地時間為 23:00，八字與紫微校正後分別是 22:59:59 和 23:00:00，跨過了換日與時辰的分界。FPW-017 跨過午夜，兩個時刻仍同屬子時。阿皮亞的 FPW-015 在中午也會因為換日線附近的經度算法不同，整整差了一天。頁面會並列兩種取時。',
      ],
    ],
    method: [
      '輸入當地日期、起訖時間、時區與經緯度。地區時區會依裝置內的歷年時區規則換算，固定時差不受日光節約時間影響。每個整分鐘取第 0 秒。起訖相同只查這個鐘面分鐘，結束時間較早表示跨到隔天。最多取 1,440 個鐘面分鐘。',
      '將每個鐘面分鐘換算為 UTC，再逐一換回當地時間核對。保留所有吻合的時刻，依 UTC 先後排列。時鐘往回調時可能排出兩張命盤，往前跳時則沒有對應時刻。精確到秒或超出 UTC−12 至 UTC+14 的歷史時差會另列，不四捨五入。各分鐘不分配機率。',
      '比對年、月、日、時四柱，紫微安星日期、命宮地支、身宮地支與命宮主星，以及上升、天頂、太陽和月亮所在星座。任一欄位、時差或重複次序改變，或 UTC 時間不連續時，另起一段。星座相同，黃經仍可能移動。',
      '39 章解讀分別記錄文字和原文引用值第一次變化的時刻。147 條規則依判斷狀態計數。同一條規則即使全程符合，依據仍可能改變。可從 83 條紫微規則中任選一條回查原盤。若需要其他人生經歷才能判斷，則保留未判定狀態。',
      '17 組範例共 3,320 個鐘面分鐘，其中 1,551 個不存在，72 個重複出現。1,841 筆觀測對應 1,716 個不同的 UTC 時刻，部分時刻出現在多組範例中。兩種取時有 5 筆跨越換日分界。若改用統一的參考太陽鐘做敏感度分析，區段數由原本的 71 段變為 69 段。',
    ],
    credit:
      'FatePal 撰寫範例、計算介面與核對程式。命盤解讀與規則改編自 OpenFate。程式碼採用 MIT 授權，範例資料與改寫的解讀採用 CC BY 4.0 授權。第三方元件沿用各自的授權。',
  }
export const guide = (lang) => ({ 'zh-CN': cn, 'zh-TW': tw, en })[lang]
