// The builder renders the initial answer and sends these same pure functions to the browser.
// Inputs are the frozen synthetic records and local translations only.
export function drawStudy(data) {
  const { keys, t, groups, root } = data
  const esc = (value) =>
    String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
  const label = (k) => esc(t.fields[keys.indexOf(k)])
  const bars = (field) => {
    const bar = (mode, n) =>
      `<span class="solar-count"><span class="rail"><span class="fill ${mode}" style="width:${((100 * n) / 24).toFixed(3)}%"></span></span><b>${n}<small> / 24</small></b></span>`
    return groups
      .map(({ fields }, i) => {
        const { civil, solar } = fields[field]
        return `<tr><th scope="row">${esc(t.topics[i])}</th><td>${bar('civil', civil)}</td><td>${bar('sun', solar)}</td></tr>`
      })
      .join('')
  }
  function offset(hours) {
    const n = Math.round(Math.abs(hours) * 60)
    return (
      'UTC' +
      (hours < 0 ? '−' : '+') +
      String(Math.floor(n / 60)).padStart(2, '0') +
      ':' +
      String(n % 60).padStart(2, '0')
    )
  }
  const value = (k, v, day) => {
    if (['baziClock', 'ziweiClock', 'instant'].includes(k)) {
      const [date, time] = v.split('T')
      return (day === date ? '' : '<small>' + esc(date) + '</small> ') + esc(time.slice(0, 8))
    }
    if (k === 'midnight') return v ? '00:00' : '23:00'
    if (k === 'offset') return offset(v)
    if (['latitude', 'longitude', 'ascendant'].includes(k)) return esc(v) + '°'
    if (k === 'ascendantSign' && t.lang !== 'en') {
      const idx =
        'Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces'
          .split(' ')
          .indexOf(v)
      const names =
        t.lang === 'zh-CN'
          ? '白羊 金牛 双子 巨蟹 狮子 处女 天秤 天蝎 射手 摩羯 水瓶 双鱼'
          : '牡羊 金牛 雙子 巨蟹 獅子 處女 天秤 天蠍 射手 摩羯 水瓶 雙魚'
      return names.split(' ')[idx] + '座'
    }
    return esc(v)
  }
  function present(r) {
    const { a, b, variable: k } = r
    const inputs = ['time', 'offset', 'longitude', 'latitude', 'midnight']
    const common = [
      a.date,
      r.zone,
      ...inputs
        .filter((key) => key !== k)
        .map(
          (key) =>
            (['midnight', 'longitude', 'latitude'].includes(key) ? t[key] + ' ' : '') +
            value(key, a[key], a.date),
        ),
    ].filter(Boolean)
    const details = [
      'instant',
      'baziClock',
      'day',
      'hour',
      'ziweiClock',
      'ziweiDate',
      'lifeBranch',
      'ascendant',
      'ascendantSign',
    ]
    function table(mode) {
      const { left, right } = r[mode]
      const row = (key) => {
        const diff = left[key] !== right[key]
        return `<tr data-key="${key}" class="${diff ? 'different' : ''}"><th scope="row">${label(key)}</th><td>${value(key, left[key], a.date)}</td><td>${value(key, right[key], b.date)}</td></tr>`
      }
      return `<div class="plate"><table data-clock="${mode}"><caption>${esc(t[mode])}</caption><thead><tr><th scope="col">${esc(t[k])}</th><th scope="col">A · ${value(k, a[k], a.date)}</th><th scope="col">B · ${value(k, b[k], b.date)}</th></tr></thead><tbody>${details.map(row).join('')}</tbody></table></div>`
    }
    const terms = ['FPX-049', 'FPX-053'].includes(r.id)
      ? `<p class="term">${esc(t.term)} <a href="${root}${t.prefix}verification/#${r.id}-A">${esc(t.checks)}</a></p>`
      : ''
    return `<div class="case-info"><h3>${r.id} · ${esc(t.topics[groups.findIndex((g) => g.topic === r.topic)])}</h3><p>${common.map(esc).join(' · ')}</p></div>
  <div class="sheets">${table('civil')}${table('solar')}</div>${terms}
  <div class="follow"><a href="${root}#case=${r.id}&amp;lang=${t.lang}">${esc(t.open)} ↗</a><a class="deep" href="#case=${r.id}">${esc(t.link)} · ${r.id}</a></div>`
  }
  return { bars, present }
}

export function activateStudy(data, draw) {
  const { bars, present } = draw(data)
  const q = (selector) => document.querySelector(selector)
  const rows = data.cases
  const choice = q('#case-picker'),
    field = q('#axis')
  const previous = q('#prev'),
    next = q('#next')
  const here = q('#inspect')
  const index = new Map(rows.map((r, i) => [r.id, i]))
  let at = index.get('FPX-049')
  const render = (i, shouldScroll) => {
    if (!Number.isInteger(i) || i < 0 || i >= rows.length) return
    at = i
    const row = rows[i]
    choice.value = row.id
    previous.disabled = i === 0
    next.disabled = i === rows.length - 1
    q('#detail').innerHTML = present(row)
    q('#announcement').textContent = q('#detail h3').textContent
    for (const a of document.querySelectorAll('a[data-locale]')) a.hash = 'case=' + row.id
    if (shouldScroll) here.scrollIntoView({ block: 'start' })
  }
  const readHash = () => {
    const id = new URLSearchParams(location.hash.slice(1)).get('case')
    if (index.has(id)) render(index.get(id), true)
    else if (!location.hash) render(index.get('FPX-049'), false)
  }
  const go = (i) => {
    if (!rows[i]) return
    const hash = '#case=' + rows[i].id
    if (location.hash !== hash) history.pushState(null, '', hash)
    render(i, false)
  }
  previous.onclick = () => go(at - 1)
  next.onclick = () => go(at + 1)
  choice.onchange = () => go(index.get(choice.value))
  field.onchange = () => {
    if (!data.keys.includes(field.value)) return
    q('#bars').innerHTML = bars(field.value)
    q('#measure').textContent = field.selectedOptions[0].textContent
  }
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#case="]')
    if (link && link.hash === location.hash) readHash()
  })
  for (const element of document.querySelectorAll('[data-js]')) element.hidden = false
  field.value = 'hour'
  field.onchange()
  render(at, false)
  readHash()
  window.addEventListener('hashchange', readHash)
}
