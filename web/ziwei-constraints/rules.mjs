// Palace and star glyphs remain visible alongside the English terms used on the diagram.
const labels = {
  命: ['Life','命宫','命宮'], 身: ['Body','身宫','身宮'], 田宅: ['Property','田宅宫','田宅宮'],
  財帛: ['Wealth','财帛宫','財帛宮'], 紫微: ['Zi Wei','紫微','紫微'], 太陽: ['Sun','太阳','太陽'],
  太陰: ['Moon','太阴','太陰'], 武曲: ['Wu Qu','武曲','武曲'], 廉貞: ['Lian Zhen','廉贞','廉貞'],
  天相: ['Tian Xiang','天相','天相'], 天梁: ['Tian Liang','天梁','天梁'],
  祿存: ['Lu Cun','禄存','祿存'], 天馬: ['Horse','天马','天馬'], 擎羊: ['Blade','擎羊','擎羊'],
}
export const short = (key,i)=> i===1 ? ({命:'命',身:'身',田宅:'田宅',財帛:'财帛'}[key]||labels[key][i]) : key
export const placement = (key,i)=> i===0 ? labels[key][0]+' '+key : labels[key][i]

// Paths point to the original engine's check tree. Parent and child statuses stay separate.
export const guide = {
  'lights-emperor': {
    items:['命','紫微','太陽','太陰'], anchor:['命'], around:'neighbor', mode:'both',
    checks:[
      ['0','Zi Wei in Life','紫微守命','紫微坐命'],
      ['1','Sun and Moon flank Life','日月分夹命宫','日月分夾命宮'],
    ],
    story:[
      'At 18:59, Zi Wei occupies Life at 申. The Moon is next door at 酉, but the Sun is at 巳. At 19:00 the Sun at 午 and the Moon at 申 flank Life at 未. Zi Wei is now at 酉.',
      '18:59 紫微在申守命，太阴在隔壁的酉，太阳却在巳。19:00 命宫移到未，太阳在午、太阴在申，刚好分居两邻，紫微已到了酉。',
      '18:59 紫微坐命於申，太陰在隔壁的酉，太陽卻在巳。19:00 命宮移至未，太陽在午、太陰在申，剛好分居兩鄰，紫微已到酉。',
    ],
    proof:[
      'The Sun is always three places behind Zi Wei. Whenever Zi Wei occupies Life, the Sun cannot be one of its two immediate neighbors.',
      '太阳固定在紫微逆数第三位。只要紫微守命，太阳就无法紧邻命宫。',
      '太陽固定在紫微逆數第三位。只要紫微坐命，太陽就無法緊鄰命宮。',
    ],
    formula:'太陽 = z − 3',
  },
  'wealth-prison': {
    items:['命','身','武曲','廉貞'], anchor:['命','身'],mode:'either',
    checks:[
      ['0','Together in Life','同守命宫','同坐命宮'],
      ['0.0','Wu Qu in Life','武曲在命宫','武曲在命宮'],
      ['0.1','Lian Zhen in Life','廉贞在命宫','廉貞在命宮'],
      ['1','Together in Body','同守身宫','同坐身宮'],
      ['1.0','Wu Qu in Body','武曲在身宫','武曲在身宮'],
      ['1.1','Lian Zhen in Body','廉贞在身宫','廉貞在身宮'],
    ],
    story:[
      'At 04:59, Wu Qu occupies Life at 辰. At 05:00, Lian Zhen occupies Life at 卯. The individual checks switch, while both “together” checks still fail.',
      '04:59 武曲在辰守命。05:00 换成廉贞在卯守命。单星是否在命宫的结果对调了，两组“同守”仍然都不成立。',
      '04:59 武曲坐命於辰，05:00 換成廉貞坐命於卯。單星是否坐命的結果互換，兩組「同坐」仍然都不成立。',
    ],
    proof:[
      'Both stars follow Zi Wei. Wu Qu is four places back and Lian Zhen eight. The four-place gap rules out sharing any palace, including Life or Body.',
      '武曲和廉贞同属紫微星系，分别从紫微逆数四位、八位。两星总相差四宫，无法同守命宫或身宫。',
      '武曲、廉貞都屬紫微星系，分別從紫微逆數四位、八位。兩星始終相差四宮，無法同坐命宮或身宮。',
    ],
    formula:'武曲 = z − 4   ·   廉貞 = z − 8',
  },
  'shade-seal-body': {
    items:['身','田宅','天相','天梁'], anchor:['身'],around:'external',mode:'all',
    checks:[
      ['0','Body in Property','身宫落田宅','身宮落田宅'],
      ['1','Both stars meet Body externally','天梁、天相同时外会身宫','天梁、天相同時外會身宮'],
      ['2','Body clear of all five empty stars','身宫避开五颗空曜','身宮避開五顆空曜'],
    ],
    story:[
      'Body and Property switch between 未 and 申. Only Tian Xiang at 丑 meets Body at 02:59, only Tian Liang at 寅 at 03:00. Both charts keep 地空, 地劫, 天空, 截空 and 旬空 out of Body.',
      '身宫和田宅宫在未、申之间互换。02:59 只有丑位天相会身，03:00 只有寅位天梁会身。两次身宫都避开了地空、地劫、天空、截空、旬空。',
      '身宮與田宅宮在未、申之間對調。02:59 只有丑位天相會身，03:00 只有寅位天梁會身。兩次身宮都避開了地空、地劫、天空、截空、旬空。',
    ],
    proof:[
      'Property is three steps from Life. Body can be only 0, 2, 4, 6, 8 or 10 steps away. A second check also fails. The external meeting positions are 4, 6 and 8 steps from Body. Two adjacent stars cannot both occupy them.',
      '田宅宫与命宫相差三位，身宫与命宫只可能相差 0、2、4、6、8、10 位。另一个条件也有冲突。身宫外会只取相差 4、6、8 位的宫，容不下相邻的天相、天梁。',
      '田宅宮距命宮三位，身宮與命宮只會相差 0、2、4、6、8、10 位。另一個條件也有衝突。身宮外會只取相差 4、6、8 位的宮，放不下彼此相鄰的天相、天梁。',
    ],
    note:[
      'June 15, 2020 was day 24 of the leap fourth lunar month. These charts use split-halves. Under the upstream same-month setting the Body and Property pairs are 午/未 and 未/午. The rule still misses both times.',
      '2020 年 6 月 15 日对应农历闰四月廿四。本例沿用 split-halves。若直接调用上游的 same-month 设置，身宫和田宅宫分别为午和未、未和午，仍都未命中。',
      '2020 年 6 月 15 日是農曆閏四月廿四。此例沿用 split-halves。直接採用上游的 same-month 設定時，身宮與田宅宮分別落在午與未、未與午，兩次仍都不成立。',
    ],
  },
  'horse-and-blade': {
    items:['命','天馬','擎羊'], anchor:['命'],mode:'both',
    checks:[
      ['0','Horse in Life','天马在命宫','天馬在命宮'],
      ['1','Blade in Life','擎羊在命宫','擎羊在命宮'],
    ],
    story:[
      'The Horse stays at 亥 and the Blade stays at 戌. Life moves from 亥 to 戌 at 15:00. Each star occupies Life once, on a different chart.',
      '天马在亥、擎羊在戌，位置没变。15:00 命宫从亥移到戌，两颗星各在一张盘上守命。',
      '天馬在亥、擎羊在戌，位置不變。15:00 命宮從亥移至戌，兩顆星分別在兩張盤上坐命。',
    ],
    proof:[
      'Across all 60 year stem–branch pairs the Horse occupies 寅, 巳, 申 or 亥. The Blade occupies 卯, 辰, 午, 未, 酉, 戌, 子 or 丑. The sets have no common branch.',
      '遍查六十个年干支，天马只落寅、巳、申、亥，擎羊只落卯、辰、午、未、酉、戌、子、丑。两组地支没有交集。',
      '逐一檢查六十組年干支，天馬只落寅、巳、申、亥，擎羊只落卯、辰、午、未、酉、戌、子、丑。兩組地支沒有交集。',
    ],
    cross:'blade-at-noon',
  },
  'wealth-seal-lu': {
    items:['命','財帛','祿存','天相','天梁'],anchor:['祿存'],around:'neighbor',mode:'both',
    checks:[
      ['0','Lu Cun in either palace','禄存在命宫或财帛宫','祿存在命宮或財帛宮'],
      ['0.0','Lu Cun in Life','禄存在命宫','祿存在命宮'],
      ['0.1','Lu Cun in Wealth','禄存在财帛宫','祿存在財帛宮'],
      ['1','Tian Liang and Tian Xiang flank Lu Cun','天梁、天相分夹禄存','天梁、天相分夾祿存'],
    ],
    story:[
      'At 08:59 Lu Cun is in Life at 寅. Tian Xiang at 卯 is next door, but Tian Liang sits at 辰, leaving the flank at 丑 unfilled. At 09:00 Life moves to 丑 and Tian Xiang joins Lu Cun at 寅.',
      '08:59 禄存在寅守命。天相在卯，紧邻禄存，天梁却在辰，丑侧缺一颗。09:00 命宫移到丑，天相和禄存同在寅。',
      '08:59 祿存坐命於寅。天相在卯，緊鄰祿存，天梁卻在辰，丑側少了一顆。09:00 命宮移到丑，天相與祿存同在寅。',
    ],
    proof:[
      'In this definition the two flanking stars are Tian Xiang and Tian Liang. They are one step apart. Stars flanking a central palace must be two steps apart across it.',
      '这条判定取天相、天梁分夹禄存。两星固定相邻，只差一位。分夹同一个宫需要隔着目标宫相差两位。',
      '這條判定取天相、天梁分夾祿存。兩星固定相鄰，只差一位。要分夾同一宮，必須隔著目標宮相差兩位。',
    ],
    formula:'天相 = f + 4   ·   天梁 = f + 5',
  },
  'wealth-shade-seal': {
    items:['命','田宅','天相','天梁','武曲'],anchor:['天相'],around:'neighbor',mode:'both',
    checks:[
      ['0','Tian Xiang in either palace','天相在命宫或田宅宫','天相在命宮或田宅宮'],
      ['0.0','Tian Xiang in Life','天相在命宫','天相在命宮'],
      ['0.1','Tian Xiang in Property','天相在田宅宫','天相在田宅宮'],
      ['1','Wu Qu and Tian Liang flank Tian Xiang','武曲、天梁分夹天相','武曲、天梁分夾天相'],
    ],
    story:[
      'Tian Xiang is at 卯 and Tian Liang at 辰. Wu Qu would have to occupy 寅, but it is at 丑. Life leaves 卯 at 07:00 while the three stars keep their branches.',
      '天相在卯，天梁在辰。若要分夹，武曲应在寅，实际在丑。07:00 命宫从卯转到寅，三颗星所在的地支都没有变。',
      '天相在卯，天梁在辰。要分夾，武曲應在寅，實際卻在丑。07:00 命宮從卯移至寅，三顆星所在的地支都沒變。',
    ],
    proof:[
      'The difference between the positions of Wu Qu and Tian Xiang is always even. It can never be one step in either direction.',
      '武曲与天相的位置差恒为偶数，不可能正好相邻。即使天梁在天相一侧，武曲也到不了另一侧的邻宫。',
      '武曲與天相的位置差必為偶數，兩星無法緊鄰。即使天梁在天相一側，武曲也到不了另一側的鄰宮。',
    ],
    formula:'武曲 − 天相 = (z − 4) − (−z + 4) = 2z − 8',
  },
  'blade-at-noon': {
    items:['命','擎羊','天馬'],anchor:['命'],around:'branch',mode:'both',
    checks:[
      ['0','Life at Wu (午)','命宫在午','命宮在午'],
      ['1','Blade in Life','擎羊在命宫','擎羊在命宮'],
    ],
    story:[
      'At 00:59, Life and the Blade occupy 午. At 01:00 Life moves to 巳. The Blade stays at 午, and the Horse remains at 申 both times.',
      '00:59 命宫、擎羊都在午。01:00 命宫移到巳，擎羊仍在午。天马两次都在申。',
      '00:59 命宮與擎羊同在午。01:00 命宮移到巳，擎羊留在午。天馬兩次都在申。',
    ],
    proof:[
      'Wu (午) names the branch of Life. A birth at noon is not required. This variant checks only that Life is at 午 and contains the Blade. The similarly named 馬頭帶劍 requires the Horse as well and misses both charts.',
      '“午”指命宫的地支，不要求出生在中午。午宫式只查命在午、擎羊守命。另一个格名“马头带剑”还要求天马同守，两次都未命中。',
      '「午」指的是命宮地支，出生時間不必在中午。午宮式只看命在午、擎羊坐命。另一個格名「馬頭帶劍」還要求天馬同坐，兩次都不成立。',
    ],
    cross:'horse-and-blade',
  },
}
