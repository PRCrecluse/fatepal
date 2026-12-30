// SPDX-License-Identifier: MIT
// Add links only for a fixed, public FPX identifier. The birth form is never read.
function attachRows(lookup, labels) {
  const $ = id => document.getElementById(id)
  const lang = () => Object.hasOwn(labels, $('language').value) ? $('language').value : 'en'
  const pair = document.createElement('details')
  pair.id = 'caseSources'
  $('caseInputs').parentElement.after(pair)
  const chapter = document.createElement('span')
  chapter.id = 'chapterSources'
  $('linkCase').after(chapter)
  function jump(key) {
    const a = document.createElement('a')
    const [base, title] = labels[lang()]
    const [z, h] = lookup[key]
    a.textContent = key + ' · ' + z + '–' + (z + 11) + ' / ' + h + '–' + (h + 9) + ' ↗'
    a.href = base + '#' + key
    a.title = title + ' · ziwei_borrowing / house_placements'
    a.rel = 'noreferrer noopener'
    a.target = '_blank'
    return a
  }
  function refreshCase() {
    const id = $('case').value
    const a = id + '-A', b = id + '-B'
    pair.hidden = !Object.hasOwn(lookup, a) || !Object.hasOwn(lookup, b)
    if (pair.hidden) return pair.replaceChildren()
    const heading = document.createElement('summary')
    heading.textContent = labels[lang()][1]
    const label = document.createElement('small')
    label.textContent = 'ziwei_borrowing / house_placements · ' + labels[lang()][2]
    pair.replaceChildren(heading, label, document.createElement('br'), jump(a), document.createElement('br'), jump(b))
  }
  function refreshChapter() {
    chapter.replaceChildren()
    if (!$('linkCase').hasAttribute('href') || $('linkLine').hidden) return
    const params = new URLSearchParams($('linkCase').hash.slice(1))
    const key = params.get('case') + '-' + params.get('side')
    if (Object.hasOwn(lookup, key)) {
      const title = document.createElement('small')
      title.textContent = labels[lang()][1] + ' · ziwei_borrowing / house_placements · ' + labels[lang()][2]
      chapter.append(document.createElement('br'), title, document.createElement('br'), jump(key))
    }
  }
  refreshCase()
  refreshChapter()
  new MutationObserver(refreshCase).observe($('case'), {childList: true})
  new MutationObserver(refreshChapter).observe($('linkCase'), {attributes: true, attributeFilter: ['href']})
  $('language').addEventListener('change', () => { refreshCase(); refreshChapter() })
}
