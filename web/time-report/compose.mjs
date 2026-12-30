// SPDX-License-Identifier: MIT
import { overview, questions, fields, exportsView, extra } from './summary.mjs'
import { panel } from './compare.mjs'

export function render(w, r, title, initial) {
  const sections = r.slots.length ? extra(w, r) + questions(w, r) + fields(w, r) + panel(w, r, initial) : ''
  const nav = r.slots.length ? '<nav class="within" aria-label="' + w.title + '">' +
    [['questions', w.prompts], ['fields', w.chart], ['compare', r.focus ? w.pair : w.single], ['save', w.save]]
      .map(([id, label]) => '<a href="#' + id + '">' + label + '</a>').join('') + '</nav>' : ''
  return overview(w, r, title) + nav + sections + exportsView(w, r) + '<p class="scope">' + w.scope + '</p>'
}
