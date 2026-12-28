// Display only. The original chapter, rule and check text is already Traditional Chinese.
// UI strings, BaZi table values and interaction labels have different sources.
import { Converter } from 'opencc-js'

let cn, tw
export const simplify = (x) => (cn ??= Converter({ from: 'tw', to: 'cn' }))(String(x))

// These are complete table cells, not substitutions inside arbitrary prose.
export function traditionalize(value) {
  const text = String(value)
  if (['藏干', '丑', '子丑'].includes(text)) return text
  return (tw ??= Converter({ from: 'cn', to: 'tw' }))(text)
}

// @openfate/bazi-engine interaction descriptions mix English, branches and Chinese.
const terms = { 相冲: '相沖', 三会: '三會', 无恩之刑: '無恩之刑', 持势之刑: '持勢之刑', 无礼之刑: '無禮之刑' }
const original = (value, kind) =>
  kind === 'interaction'
    ? String(value).replace(/相冲|三会|无恩之刑|持势之刑|无礼之刑/g, (word) => terms[word])
    : String(value)

const simplified = (value, kind) => (kind === 'interaction' ? String(value) : simplify(value))
export const readingScript = (locale) =>
  locale === 'zh-CN' ? simplified : locale === 'zh-TW' ? original : String
