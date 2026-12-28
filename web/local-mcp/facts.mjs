const map = {
  3: ['System|Chapters|Rules', '体系|章节|格局', '系統|章節|格局'],
  4: [
    'Local time|UTC−04:00|UTC−05:00',
    '当地时间|UTC−04:00|UTC−05:00',
    '當地時間|UTC−04:00|UTC−05:00',
  ],
  5: ['Last minute|Skipped|Next minute', '跳时前|不存在|下一分钟', '跳時前|不存在|下一分鐘'],
  6: ['BaZi|Life palace|Ascendant', '八字|命宫|上升点', '八字|命宮|上升點'],
  7: [
    'Life palace|Principal stars|Opposite · stars',
    '命宫|主星|对宫及主星',
    '命宮|主星|對宮及主星',
  ],
  8: [
    'Moon · Venus|Moon · Mars|Venus · Mars',
    '月亮 · 金星|月亮 · 火星|金星 · 火星',
    '月亮 · 金星|月亮 · 火星|金星 · 火星',
  ],
  9: ['Rule|Status|Fields', '格局|状态|依据字段', '格局|狀態|依據欄位'],
  10: ['Local time|Rule|Selected', '当地时间|选文规则|选中关系数', '當地時間|選文規則|符合筆數'],
  12: ['Hour|Rule|Selected', '时辰|选文规则|选中关系数', '時辰|選文規則|符合筆數'],
  13: ['First input|Second input|Change', '输入一|输入二|变化类型', '輸入一|輸入二|變動項目'],
  14: ['Direction|First cycle|Cycle onset', '方向|首运|起运时间', '方向|首運|起運時間'],
  15: [
    'Mercury · Mars|Mercury · Jupiter|Mars · Jupiter',
    '水星 · 火星|水星 · 木星|火星 · 木星',
    '水星 · 火星|水星 · 木星|火星 · 木星',
  ],
  16: ['Classification|Support|Status', '格局|依据|状态', '格局|依據|狀態'],
  17: ['First star|Second star|Status', '主星一|主星二|状态', '主星一|主星二|狀態'],
}
export function facts(q, i) {
  return map[q.id === 11 ? 10 : q.id][i].split('|').map((k, j) => [k, q.facts[j]])
}
