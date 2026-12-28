# Pattern lookup · 规则索引

Choose a system and rule ID. Run `node src/cli.mjs rule bazi hurting examples/leap-day.json` for the full evidence. Results such as `review` and `needs-input` are kept distinct from matches.

The names and groupings below follow the [OpenFate releases](../NOTICE.md). This is a catalog of implemented conditions, not a list of predictions.

## bazi · 28

| ID | Name | Group |
| --- | --- | --- |
| `officer` | 正官格 | 月令 |
| `killings` | 七殺格 | 月令 |
| `wealth` | 正財格 | 月令 |
| `indirect-wealth` | 偏財格 | 月令 |
| `seal` | 正印格 | 月令 |
| `indirect-seal` | 偏印格 | 月令 |
| `food` | 食神格 | 月令 |
| `hurting` | 傷官格 | 月令 |
| `peer` | 比肩月令 | 月令 |
| `rob` | 月劫格 | 月令 |
| `lu` | 建祿格 | 月令 |
| `blade` | 月刃格 | 月令 |
| `transform-wood` | 化木格 | 化氣 |
| `transform-fire` | 化火格 | 化氣 |
| `transform-earth` | 化土格 | 化氣 |
| `transform-metal` | 化金格 | 化氣 |
| `transform-water` | 化水格 | 化氣 |
| `follow-wealth` | 從財格 | 從格 |
| `follow-power` | 從殺格 | 從格 |
| `follow-output` | 從兒格 | 從格 |
| `follow-mixed` | 從勢格 | 從格 |
| `follow-strength` | 從強格 | 從格 |
| `follow-dominant` | 從旺格 | 從格 |
| `dominant-wood` | 曲直格 | 專旺 |
| `dominant-fire` | 炎上格 | 專旺 |
| `dominant-earth` | 稼穡格 | 專旺 |
| `dominant-metal` | 從革格 | 專旺 |
| `dominant-water` | 潤下格 | 專旺 |

## ziwei · 83

| ID | Name | Group |
| --- | --- | --- |
| `wealth-shade-seal` | 財蔭夾印 | 定富局 |
| `lights-flank-wealth` | 日月夾財 | 定富局 |
| `wealth-lu-horse` | 財祿夾馬 | 定富局 |
| `shade-seal-body` | 蔭印拱身 | 定富局 |
| `lights-at-home` | 日月照璧 · 日月照壁 | 定富局 |
| `sun-at-noon` | 金燦光輝 | 定富局 |
| `lights-flank-life` | 日月夾命 | 定貴局 |
| `sun-at-mao` | 日出扶桑 · 日照雷門 | 定貴局 |
| `moon-at-hai` | 月落亥宮 · 月朗天門 | 定貴局 |
| `moon-at-zi-property` | 月生滄海 | 定貴局 |
| `assistants-emperor` | 輔弼拱主 | 定貴局 |
| `court-assembly` | 君臣慶會 | 定貴局 |
| `wealth-seal-lu` | 財印夾祿 | 定貴局 |
| `lu-horse-seal` | 祿馬佩印 | 定貴局 |
| `nobles-opposite` | 坐貴向貴 · 天乙拱命 | 定貴局 |
| `horse-and-blade` | 馬頭帶劍 | 定貴局 |
| `seven-kill-north` | 七殺朝斗 | 定貴局 |
| `lights-both-bright` | 日月並明 | 定貴局 |
| `pearl-at-sea` | 明珠出海 | 定貴局 |
| `lights-together` | 日月同臨 · 日月同宮 | 定貴局 |
| `punishment-prison` | 刑囚夾印 | 定貴局 |
| `three-transformations` | 科權祿拱 · 三奇嘉會 · 三奇加會 | 定貴局 |
| `fire-greedy` | 貪火相逢 · 火貪廟旺 | 定貴局 |
| `martial-at-mao` | 武曲守垣 · 將星得地 | 定貴局 |
| `treasury-minister` | 府相朝垣 | 定貴局 |
| `emperor-treasury-court` | 紫府朝垣 | 定貴局 |
| `hidden-literary` | 文星暗拱 · 昌曲夾命 | 定貴局 |
| `power-lu-in-life` | 權祿生逢 | 定貴局 |
| `blade-temple` | 羊刃入廟 | 定貴局 |
| `gate-machine-mao` | 巨機居卯 | 定貴局 |
| `visible-hidden-lu` | 明祿暗祿 | 定貴局 |
| `visible-ke-hidden-lu` | 科明暗祿 | 定貴局 |
| `lights-emperor` | 金輿扶駕 | 定貴局 |
| `lianzhen-void` | 生不逢時 | 定貧賤局 |
| `lu-two-malefics` | 祿逢兩殺 | 定貧賤局 |
| `horse-void` | 馬落空亡 | 定貧賤局 |
| `lights-obscured` | 日月藏輝 | 定貧賤局 |
| `wealth-prison` | 財與囚仇 | 定貧賤局 |
| `broken-army-fallen` | 一生孤貧 | 定貧賤局 |
| `four-malefics` | 君子在野 | 定貧賤局 |
| `two-lu-void` | 兩重華蓋 | 定貧賤局 |
| `wind-cloud` | 風雲際會 | 定雜局 |
| `brocade` | 錦上添花 | 定雜局 |
| `horse-weary` | 祿衰馬困 | 定雜局 |
| `return-in-glory` | 衣錦還鄉 | 定雜局 |
| `successive-limits` | 步數無依 | 定雜局 |
| `water-stars` | 水上駕星 | 定雜局 |
| `mixed-limits` | 吉凶相伴 | 定雜局 |
| `spring-after-winter` | 枯木逢春 | 定雜局 |
| `emperor-treasury` | 紫府同宮 | 補充星系與結構 |
| `war-wolf` | 殺破狼 | 補充星系與結構 |
| `machine-moon` | 機月同梁 | 補充星系與結構 |
| `sun-beam-literary-lu` | 陽梁昌祿 | 補充星系與結構 |
| `sun-gate` | 巨日同宮 | 補充星系與結構 |
| `jade-in-stone` | 石中隱玉 | 補充星系與結構 |
| `martial-greedy` | 武貪同行 · 武貪格 | 補充星系與結構 |
| `martial-seven-kill` | 武殺同宮 | 補充星系與結構 |
| `lian-minister` | 廉相同宮 | 補充星系與結構 |
| `companion-beam` | 同梁同宮 | 補充星系與結構 |
| `fire-greedy-seated` | 火貪同宮 · 火貪格 | 補充星系與結構 |
| `bell-greedy` | 鈴貪同宮 · 鈴貪格 | 補充星系與結構 |
| `flanking-assistants` | 左右夾命 | 補充星系與結構 |
| `flanking-nobles` | 魁鉞夾命 | 補充星系與結構 |
| `flanking-fire-bell` | 火鈴夾命 | 補充星系與結構 |
| `flanking-void` | 空劫夾命 | 補充星系與結構 |
| `blade-flanks-ji` | 羊陀夾忌 | 補充星系與結構 |
| `double-lu` | 雙祿朝垣 | 補充星系與結構 |
| `lu-horse` | 祿馬交馳 | 補充星系與結構 |
| `blade-at-noon` | 馬頭帶箭（午宮式） · 馬頭帶箭 | 補充星系與結構 |
| `lian-kill-blade` | 廉殺羊 | 補充星系與結構 |
| `gate-fire-blade` | 巨火羊 | 補充星系與結構 |
| `bell-chang-tuo-wu` | 鈴昌陀武 | 補充星系與結構 |
| `literary-pair` | 文桂文華 | 補充星系與結構 |
| `assisting-pair` | 左右同宮 | 補充星系與結構 |
| `sun-beam-at-mao` | 日梁同宮 | 補充星系與結構 |
| `emperor-noon` | 極向離明 | 補充星系與結構 |
| `emperor-life` | 紫微入命 | 補充星系與結構 |
| `born-lu-wealth` | 化祿入財 | 補充星系與結構 |
| `born-power-career` | 化權入官 | 補充星系與結構 |
| `machine-moon-three` | 機月同梁三星會 | 補充星系與結構 |
| `assistants-meet` | 輔弼同會 | 補充星系與結構 |
| `nobles-meet` | 魁鉞同會 | 補充星系與結構 |
| `ke-power` | 科權雙會 | 補充星系與結構 |

## western · 36

| ID | Name | Group |
| --- | --- | --- |
| `grand-trine` | 大三角 · Grand Trine | 相位圖形 |
| `t-square` | T 三角 · T-Square | 相位圖形 |
| `minor-grand-trine` | 小三角 · Minor Grand Trine | 相位圖形 |
| `wedge` | 調停三角 · Wedge | 相位圖形 |
| `grand-cross` | 大十字 · Grand Cross | 相位圖形 |
| `kite` | 風箏 · Kite | 相位圖形 |
| `mystic-rectangle` | 神祕矩形 · Mystic Rectangle | 相位圖形 |
| `cradle` | 搖籃 · Cradle | 相位圖形 |
| `grand-sextile` | 大六分相 · Grand Sextile | 相位圖形 |
| `yod` | 上帝之指 · Yod | 相位圖形 |
| `boomerang` | 迴力鏢 · Boomerang Yod | 相位圖形 |
| `thors-hammer` | 雷神之鎚 · Thor’s Hammer | 相位圖形 |
| `golden-yod` | 黃金指向 · Golden Yod | 相位圖形 |
| `eye` | 眼形三角 · Eye | 相位圖形 |
| `irritation-triangle` | 刺激三角 · Irritation Triangle | 相位圖形 |
| `small-learning` | 小學習三角 · Small Learning Triangle | 相位圖形 |
| `medium-learning` | 中學習三角（30° 式） · Medium Learning Triangle | 相位圖形 |
| `learning-60-90-150` | 學習三角（60° 式） · 60–90–150 Learning Triangle | 相位圖形 |
| `search-triangle` | 尋索三角 · Search Triangle | 相位圖形 |
| `trapeze` | 梯形 · Trapeze | 相位圖形 |
| `irritation-rectangle` | 刺激矩形 · Irritation Rectangle | 相位圖形 |
| `striving` | 奮進形 · Striving Figure | 相位圖形 |
| `double-ambivalence` | 雙重調停形 · Double Ambivalence Figure | 相位圖形 |
| `large-learning` | 大學習三角 · Large Learning Triangle | 相位圖形 |
| `quintile-triangle` | 五分相三角 · Quintile Triangle | 相位圖形 |
| `pentagram` | 五芒星 · Grand Quintile | 相位圖形 |
| `sign-stellium` | 同星座群星 · Sign Stellium | 群星 |
| `house-stellium` | 同宮群星 · House Stellium | 群星 |
| `conjunction-cluster` | 緊密合相群 · Conjunction Cluster | 群星 |
| `bundle` | 束狀 · Bundle | 全盤分布 |
| `bowl` | 碗狀 · Bowl | 全盤分布 |
| `bucket` | 桶狀 · Bucket | 全盤分布 |
| `locomotive` | 火車頭 · Locomotive | 全盤分布 |
| `seesaw` | 蹺蹺板 · Seesaw | 全盤分布 |
| `splay` | 三足形 · Splay | 全盤分布 |
| `splash` | 散點形 · Splash | 全盤分布 |
