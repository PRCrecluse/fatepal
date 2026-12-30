// SPDX-License-Identifier: MIT
// Hand-checked worked examples. Assertions in the site builder guard the displayed numbers.
export function guide(w) {
  const { t } = w
  return [
    [t('Can I keep the first three pillars if I only know the date?',
      '只知道日期，前三柱都能保留吗？', '只知道日期，前三柱都能保留嗎？'),
    t('Sometimes the month or day also changes. At 120° E and UTC+08:00 on 4 April 2024, the civil clock gives 丁卯 through 15:02 and 戊辰 from 15:03. A day starting at 23:00 also changes 戊戌 to 己亥 for the last hour.',
      '月柱和日柱也可能变化。以 2024 年 4 月 4 日、东经 120°、UTC+08:00 为例，按民用时排盘，15:02 还是丁卯月，15:03 起为戊辰月。若在 23:00 换日，最后一小时的日柱又从戊戌变为己亥。',
      '月柱和日柱也可能改變。以 2024 年 4 月 4 日、東經 120°、UTC+08:00 為例，依民用時排盤，15:02 還是丁卯月，15:03 起為戊辰月。若在 23:00 換日，最後一小時的日柱又從戊戌變為己亥。'),
    t('The Qingming example above uses apparent solar time. The hour pillar first changes at 15:03 and the month pillar at 15:06. The separate solar-term table uses the actual UTC instant. Keep both results visible for those three minutes.',
      '上方清明示例使用真太阳时。按钟表读数，15:03 先换时柱，15:06 才换月柱。另一份节气表按实际 UTC 时刻查，15:03 至 15:05 这三分钟要保留两种结果。',
      '上方清明範例使用真太陽時。依鐘錶時間，15:03 先換時柱，15:06 才換月柱。另一份節氣表依實際 UTC 時刻查，15:03 至 15:05 這三分鐘要保留兩種結果。')],
    [t('What if all five questions sound the same?', '五条提示文字相同，依据也相同吗？','五則提示的文字相同，依據也相同嗎？'),
    t('Narrow the work example to 15:03–15:05. All three charts give 甲辰 丁卯 戊戌 庚申. Four prompts keep both their wording and evidence. The last prompt still asks about feedback, while its section cites three different Midheaven longitudes, 60.9813°, 61.2214° and 61.4613°.',
      '把工作示例缩到 15:03 至 15:05。三个时刻的四柱都是甲辰 丁卯 戊戌 庚申。四条提示的文字和依据都没变。最后一条仍在问别人如何评价这份工作，但对应段落引用的天顶黄经依次为 60.9813°、61.2214° 和 61.4613°。',
      '把工作範例縮到 15:03 至 15:05。三個時刻的四柱都是甲辰 丁卯 戊戌 庚申。四則提示的文字和依據都沒變。最後一則仍在問別人如何評價這份工作，但對應段落引用的天頂黃經依序為 60.9813°、61.2214° 和 61.4613°。')],
    [t('Why are there two results for 01:30?', '为什么一个 01:30 会有两份结果？','為什麼一個 01:30 會有兩份結果？'),
    t('New York clocks went back on 3 November 2024. At the example coordinates, 01:30 at UTC−04:00 gives 戊子 and 01:30 at UTC−05:00 gives 己丑 under the apparent solar clock. A record with an offset can settle the choice. Picking the question that feels familiar cannot.',
      '2024 年 11 月 3 日纽约时钟回拨。按示例坐标和真太阳时计算，UTC−04:00 的 01:30 对应戊子时，UTC−05:00 的 01:30 对应己丑时。要查有时区偏移的记录，不能凭哪条解读更像自己来选。',
      '2024 年 11 月 3 日紐約時鐘回撥。依範例座標和真太陽時計算，UTC−04:00 的 01:30 對應戊子時，UTC−05:00 的 01:30 對應己丑時。要查有時區偏移的紀錄，無法從哪一則解讀較像自己來判斷。')],
    [t('Can matching words hide a change in evidence?', '只比较文字，会漏掉多少变化？', '只比對文字，會漏掉多少變化？'),
    t('FatePal checks 17 synthetic windows. Two contain no real minute. In the remaining 15, three topics and five prompts give 225 comparisons. The wording stays the same in 110. In 26 of those, at least one cited field changes. The three language editions agree on these classifications and count once.',
      'FatePal 复算了 17 个模拟时段。两个时段在当地没有出现，余下 15 个各看三个主题、五条提示，共 225 项。110 项文字相同，其中 26 项至少有一处引用发生变化。简中、繁中和英文的分类一致，每项只计一次。',
      'FatePal 重算了 17 個模擬時段。兩個時段在當地沒有出現，其餘 15 個各看三個主題、五則提示，共 225 項。110 項文字相同，其中 26 項至少有一處引用改變。簡中、繁中與英文的分類一致，每項只計算一次。'),
    t('Try New York on 7 November 2021 from 01:20 through 01:40. The same 21 clock labels occur twice. On civil time, all five prompts about an agreement keep their wording and evidence. With apparent solar time, all five change. The additional Mercury exercise still uses Scorpio throughout. It makes no claim about the house.',
      '试试 2021 年 11 月 7 日纽约 01:20 至 01:40。21 个钟面分钟各出现两次。按民用时，约定主题的五条提示和依据都相同。改用真太阳时，五条文字都随时间变化。另做的练习只取水星所在星座，全程在天蝎座，宫位仍要分开看。',
      '試試 2021 年 11 月 7 日紐約 01:20 至 01:40。21 個鐘面分鐘各出現兩次。依民用時，約定主題的五則提示和依據都相同。改用真太陽時，五則文字都隨時間改變。另一個練習只取水星所在星座，全程在天蠍座，宮位仍要分開看。')],
    [t('How can I check the source?', '怎样复算？', '如何重算？'),
    t('The study compares FatePal with OpenFate MCP 0.8.0 on three synthetic dates. With the hour omitted, the relationship tool returns unknown-hour and leaves the hour pillar empty. Supplying each minute separately gives matching Four Pillars, rule IDs and cited values across all 4,320 comparisons. Both implementations use the same BaZi engine.',
      '对照实验选了三个模拟日期。调用 OpenFate MCP 0.8.0 的关系工具时，若省略时辰，工具返回 unknown-hour，时柱留空。逐分提供具体时刻后，4,320 组四柱、关系规则和引用值均与 FatePal 一致。双方使用同一八字引擎。',
      '比對實驗選了三個模擬日期。使用 OpenFate MCP 0.8.0 的關係工具時，若省略時辰，會得到 unknown-hour，時柱留空。逐分提供具體時刻後，4,320 組四柱、關係規則和引用值都與 FatePal 一致。雙方使用同一八字引擎。'),
    t('Use the JSON export for every cited path. Run the documented replay against the ordinary personal report or check the 120° E examples against the separate Four Pillars index.',
      '导出 JSON 可查看全部引用路径。按说明逐分重跑单时刻报告，或用四柱索引核对东经 120° 的示例。',
      '匯出 JSON 可查看全部引用路徑。依說明逐分重算單一時刻的報告，或用四柱索引核對東經 120° 的範例。')],
  ]
}
