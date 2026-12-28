// MIT · the five input fixtures are also exercised at build time.
import { cases } from './model.mjs'

export function questions(w) {
  const { t } = w
  const qa = [
    [
      t('Why does Tai Yin have two palace names?', '太阴为什么会有两个宫名？', '太陰為何會有兩個宮名？'),
      t('On 2025-08-08, small limit and month are both 癸未. Both assign Ke to Tai Yin at natal index 11. Life starts at 5 and 9 respectively. Counting from there puts Tai Yin in Travel and Inner life. Its birth-year mark stays Ji.',
        '2025-08-08，小限和流月同为癸未，都让原盘下标 11 的太阴化科。两层命宫分别从 5 和 9 算起，太阴便分别对应迁移和福德。原盘记录的太阴化忌仍然保留。',
        '2025-08-08，小限與流月同為癸未，原盤索引 11 的太陰在兩層都化科。兩層命宮分別從 5 和 9 算起，太陰便分別對應遷移與福德。原盤記載的太陰化忌仍然保留。'),
    ],
    [
      t('Does every month start move a layer?', '每逢初一都换层吗？', '每逢初一都會換層嗎？'),
      t('Across 32 dates, July 25 starts leap month 6 and August 23 starts month 7. Neither changes a layer. The monthly pair and Life index change on August 9, day 16 of the leap month, from 癸未 [9] to 甲申 [10].',
        '这 32 天里，7 月 25 日是闰六月初一，8 月 23 日是七月初一，两天都没有换层。实际变化发生在 8 月 9 日闰六月十六，流月从癸未 [9] 转为甲申 [10]。',
        '這 32 天裡，7 月 25 日是閏六月初一，8 月 23 日是七月初一，這兩天都沒有換層。實際變化發生在 8 月 9 日閏六月十六，流月從癸未 [9] 轉為甲申 [10]。'),
    ],
    [
      t('When does nominal age advance?', '虚岁何时加一？', '虛歲何時增加一歲？'),
      t('On 2026-02-17, Lunar New Year, nominal age moves from 31 to 32. The year changes from 乙巳 to 丙午. The decade still covers ages 26–35 at index 1. The small limit and month both move.',
        '2026-02-17 是农历新年，虚岁从 31 增至 32，流年由乙巳转为丙午。大限仍在下标 1，覆盖虚岁 26 至 35。小限、流月都换了位置。',
        '2026-02-17 是農曆新年，虛歲從 31 增至 32，流年從乙巳轉為丙午。大限仍在索引 1，涵蓋虛歲 26 至 35。小限與流月都換了位置。'),
    ],
    [
      t('Can a decade begin at the same position?', '进入大限时，宫位会不动吗？', '進入大限時，宮位會維持原位嗎？'),
      t('For the 1994 chart, the childhood row and first decade both use 丁丑 [11]. On 1995-01-31 the status changes at nominal age 2. The Life position and its four carriers stay the same.',
        '1994 年出生的这张水二局命盘，童限和第一步大限都用丁丑 [11]。1995-01-31 进入虚岁 2，状态发生变化，这一层的命宫和四化星曜都没变。',
        '1994 年出生的這張水二局命盤，童限與第一個大限都用丁丑 [11]。1995-01-31 進入虛歲 2，狀態改變，這一層的命宮與四化星曜都沒變。'),
    ],
    [
      t('Why is the small limit missing?', '小限为何留空？', '小限為何留白？'),
      t('The 1901 chart reaches nominal age 121 on 2021-02-12. The small-limit table ends at 120, so its marks are left blank. The decade at index 9 continues through age 124. These are table boundaries with no implication for lifespan.',
        '1901 年的合成盘在 2021-02-12 到了虚岁 121。小限表只到 120，这一层的四化留空。下标 9 的大限仍可查到虚岁 124。表格范围与寿命无关。',
        '1901 年的模擬命盤在 2021-02-12 到了虛歲 121。小限表只列到 120，這一層的四化留白。索引 9 的大限仍可查到虛歲 124。表格範圍與壽命無關。'),
    ],
  ]
  return cases.map(({id,data},i)=>({
    id, q:qa[i][0], a:qa[i][1],
    input:data.birth+' · '+data.time+' UTC'+data.offset+' · '+w.female+' · '+w.civil+' · '+t('00:00 rollover','00:00 换日','00:00 換日'),
    dates:data.from+' → '+data.to,
  }))
}
