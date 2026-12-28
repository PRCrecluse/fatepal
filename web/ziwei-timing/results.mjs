import { activeChart } from './chart.mjs'
import { rules, calendar, birthProof } from './boundaries.mjs'

export function results(w, model, view, chosen, preset) {
  const { t } = w
  const label = preset === 'custom' ? w.custom : w.sample + ' · ' + w.example[preset]
  return `<div id="now" tabindex="-1"><div class="context">
    <b id="origin">${label}</b>
    <span>${t('Birth','出生','出生')} ${model.root.input.datetime.slice(0,16).replace('T',' ')} UTC${model.root.input.datetime.slice(-6)} · ${w[model.root.input.gender]}</span>
  </div>
  ${activeChart(w,model,view,chosen)}</div>
  <div class="lower">
  ${calendar(w,model.span,view.date)}
  <section class="paper checks">
    <div id="calculations">${rules(w,model.root,view)}</div>
    ${birthProof(w,model.root)}
  </section></div>`
}
