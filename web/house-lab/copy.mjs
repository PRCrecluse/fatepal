// A locale module provides its UI, article and optional worked examples.
// The client receives only the active locale's UI and public input tuples.
import en from './locales/en.mjs'
import cn from './locales/zh-CN.mjs'
import tw from './locales/zh-TW.mjs'
import ja from './locales/ja.mjs'
import ko from './locales/ko.mjs'
import id from './locales/id.mjs'
import vi from './locales/vi.mjs'
import pt from './locales/pt-BR.mjs'
import es from './locales/es.mjs'
import fr from './locales/fr.mjs'
import de from './locales/de.mjs'
import it from './locales/it.mjs'
export { bodies, signs } from './bodies.mjs'

export const registry = [en, cn, tw, ja, ko, id, vi, pt, es, fr, de, it]
export const locales = registry.map((x) => x.lang)
export const names = registry.map((x) => x.name)
export const paths = registry.map((x) => x.path)
const keys = (o) => Object.keys(o).sort().join(',')
function validate(template, value, field) {
  if (typeof template === 'string') {
    if (typeof value !== 'string' || !value.trim() || /[<>]/.test(value))
      throw Error('Missing or unsafe label ' + field)
    const tokens = (s) =>
      Array.from(new Set(s.match(/\{\w+\}/g) || []))
        .sort()
        .join(',')
    if (tokens(template) !== tokens(value)) throw Error('Check dynamic fields in ' + field)
    return
  }
  if (!value || keys(template) !== keys(value)) throw Error('Review fields in ' + field)
  for (const [key, v] of Object.entries(template)) validate(v, value[key], field + '.' + key)
}
if (new Set(paths).size !== registry.length || new Set(locales).size !== registry.length)
  throw Error('Duplicate locale')
export function words(i) {
  const { ui, text, lang, companion, regional } = registry[i]
  validate(en.ui, ui, lang + '.ui')
  validate(en.text, text, lang + '.text')
  const localCases = Object.fromEntries(
    (regional?.cases ?? []).map(({ id, label, row, focus }) => [id, { label, row, focus }]),
  )
  return { i, lang, companion, ...ui, localCases, decimalComma: !!registry[i].decimalComma }
}
