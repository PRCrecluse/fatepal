// Shared by the static example and the offline browser. Keep the full natal root in memory only.
import { notation, regionalSamples } from './copy.mjs'
import { cases } from '../../src/cases.mjs'
import { offsetText } from '../../src/index.mjs'
import { createZiweiPalaceReader } from '../../src/ziwei-palace.mjs'
import { starName } from '../../src/notes.mjs'
import cnStars from '../../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/zh-CN/star.js'
import twStars from '../../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/zh-TW/star.js'

export const morning = {
  date: '1995-06-15', time: '09:37', offset: 8, gender: 'female',
  longitude: 120, latitude: 30, solar: false, midnight: false,
}
export const groups = ['majorStars', 'minorStars', 'auxiliaryStars']
export const roles = ['base', 'opposite', 'trine', 'trine']
export const allSamples = [...cases, { id: 'morning', a: morning, topic: 'morning' }]
export const firstCase = 'FPX-018'
export const defaultPalace = (id) =>
  ({ 'FPX-018': 'Career', 'FPX-002': 'Partnership', morning: 'Travel' })[id] || 'Life'
export const dated = (x) => x.replace('T', ' ').replace('.000Z', 'Z')
export const asUtc = (n) => 'UTC' + offsetText(n)
export const quartet = (v) => [v.base, v.opposite, ...v.trines]
export const pathFor = (p, group) => p.pointer + '/' + group
export const day = (p) => p.midnight ? '00:00' : '23:00'
const minor = {
  祿存: 'Lu Cun', 天馬: 'Tian Ma', 擎羊: 'Qing Yang', 陀羅: 'Tuo Luo', 火星: 'Huo Xing',
  鈴星: 'Ling Xing', 天魁: 'Tian Kui', 天鉞: 'Tian Yue', 地空: 'Di Kong', 地劫: 'Di Jie',
}
const aux = {
  劫殺: 'Jie Sha', 天空: 'Tian Kong', 天刑: 'Tian Xing', 天姚: 'Tian Yao', 解神: 'Jie Shen',
  陰煞: 'Yin Sha', 天喜: 'Tian Xi', 天官: 'Tian Guan', 天福: 'Tian Fu', 天哭: 'Tian Ku',
  天虛: 'Tian Xu', 龍池: 'Long Chi', 鳳閣: 'Feng Ge', 紅鸞: 'Hong Luan', 孤辰: 'Gu Chen',
  寡宿: 'Gua Su', 蜚廉: 'Fei Lian', 破碎: 'Po Sui', 台輔: 'Tai Fu', 封誥: 'Feng Gao',
  天巫: 'Tian Wu', 天月: 'Tian Yue', 三台: 'San Tai', 八座: 'Ba Zuo', 恩光: 'En Guang',
  天貴: 'Tian Gui', 天才: 'Tian Cai', 天壽: 'Tian Shou', 截空: 'Jie Kong', 旬空: 'Xun Kong',
  月德: 'Yue De', 天傷: 'Tian Shang', 天使: 'Tian Shi', 天廚: 'Tian Chu', 年解: 'Nian Jie',
  大耗: 'Da Hao', 龍德: 'Long De', 咸池: 'Xian Chi', 天德: 'Tian De',
}
const cn = cnStars.default ?? cnStars
const tw = twStars.default ?? twStars
const simple = Object.fromEntries(Object.keys(tw).map((key) => [tw[key], cn[key]]))
Object.assign(simple, {
  命宮: '命宫', 官祿: '官禄', 財帛: '财帛', 遷移: '迁移', 僕役: '仆役', 祿: '禄', 權: '权',
  廟: '庙', 金四局: '金四局',
})
const latin = (name) => minor[name] || aux[name] || starName(name)
// Use Pinyin together with the exact characters when a Latin-script locale requests it.
// Keep values in the evidence table untouched, even where the display uses a modern spelling.
const roman = (name) => name === '華蓋' ? 'Hua Gai' : latin(name)
function localLabels(style) {
  const { palace, full, separator } = style
  const script = style.script ?? ((name) => name)
  const star = style.star ?? ((name) => roman(name) + ' ' + name)
  const main = (p, fallback) => p.majorStars.map((s) => star(s.name)).join(separator) || fallback
  const type = style.type ?? ((k) => 'Hua ' + ({ 祿: 'Lu', 權: 'Quan', 科: 'Ke', 忌: 'Ji' })[k])
  const change = style.change ?? ((t) => style.pinyin ? roman(t.star) + ' · ' + type(t.type) : script(t.star) + type(t.type))
  const message = (names) => names.map(style.phrase ?? (style.pinyin ? roman : script)).join(separator)
  return { script, palace, full, star, main, type, change, message, original: style.original || style.pinyin }
}

export function labels(i) {
  const style = notation(i)
  if (style) return localLabels(style)
  const script = (name) => i === 1 ? simple[name] || name : name
  const palace = (p) => i === 0 ? p.english : script(p.name)
  const full = (p) => {
    const name = palace(p)
    if (!i) return name + ' · ' + p.name
    return name === script('命宮') ? name : name + (i === 1 ? '宫' : '宮')
  }
  const star = (name) => i === 0 && latin(name) !== name ? latin(name) + ' ' + name : script(name)
  const main = (p, fallback) => p.majorStars.map((s) => star(s.name)).join(i ? '、' : ' · ') || fallback
  const type = (k) => i ? '化' + script(k) : 'Hua ' + ({ 祿: 'Lu', 權: 'Quan', 科: 'Ke', 忌: 'Ji' })[k]
  const change = (t) => i ? script(t.star) + type(t.type) : latin(t.star) + ' · ' + type(t.type)
  return { script, palace, full, star, main, type, change, original: i === 0 }
}

function prepare(input) {
  const reader = createZiweiPalaceReader(input)
  try {
    const { palaces, timing, lunar, fiveElementsClass, lifePalaceIndex, bodyPalaceIndex } = reader.root()
    const info = reader.list()
    return {
      input, reader, palaces: palaces.map((p, k) => ({ ...p, ...info[k] })),
      timing, lunar, fiveElementsClass, lifePalaceIndex, bodyPalaceIndex,
    }
  } catch (err) {
    reader.close()
    throw err
  }
}

export function sample(id) {
  const item = allSamples.find((v) => v.id === id) || regionalSamples.find((v) => v.id === id)
  if (!item) throw Error('Unknown example')
  const a = prepare(item.a)
  try {
    return { id, a, b: item.b ? prepare(item.b) : null, zone: item.zone || '' }
  } catch (err) {
    a.reader.close()
    throw err
  }
}

export function custom(input, zone = '') {
  return { id: null, a: prepare(input), b: null, zone }
}

export function close(state) {
  state.a.reader.close()
  state.b?.reader.close()
}

export function inspect(state, side, target) {
  const active = state[side]
  const view = active.reader.read(target)
  const peer = state.b && state[side === 'a' ? 'b' : 'a'].reader.read(view.base.name)
  const pair = !peer ? [] : side === 'a' ? [view, peer] : [peer, view]
  return { state, side, active, view, pair }
}
