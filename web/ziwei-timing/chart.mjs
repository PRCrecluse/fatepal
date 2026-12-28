// MIT · the star and both Life markers are calculated from one natal ring.
import { layerKeys } from './model.mjs'
import { dial, icon } from './art.mjs'
import { pair, esc } from './words.mjs'

const code = (value) => `<code>${esc(value)}</code>`
export const place = (v) => v.index === null ? '—' : pair(v) + ' [' + v.index + ']'
const carrier = (r, w) => w.star(r) + ' · ' + w.type(r.type)

export function slider(w, span) {
  if (span.days === 1) return ''
  const { t } = w
  return `<div id="slider" class="live">
    <button type="button" data-jump="${span.first.date}" aria-label="${t('First date','跳到开始日期','前往開始日期')} ${span.first.date}">${span.first.date}</button>
    <input id="day-range" aria-label="${t('Day in interval','区间内日期','區間內日期')}" type="range" min="0" max="${span.days-1}" value="0" aria-valuetext="${span.first.date}" autocomplete="off">
    <button type="button" data-jump="${span.last.date}" aria-label="${t('Last date','跳到结束日期','前往結束日期')} ${span.last.date}">${span.last.date}</button>
  </div>`
}

export function dateBar(w, view, span) {
  const { t } = w
  const step = (n,label) => span.days === 1 ? '' : `<button class="step live" type="button" data-step="${n}" aria-label="${label}" title="${label}"${(n<0 ? span.first.date : span.last.date) === view.date ? ' disabled' : ''}>${icon(n<0?'back':'next')}</button>`
  return `<div class="date-heading">
    <div>${step(-1,t('Previous day','前一天','前一天'))}<h2 id="focus-date" tabindex="-1">${view.date}</h2>${step(1,t('Next day','后一天','後一天'))}</div>
    <p id="lunar-line">${w.lunar(view.lunar)} <span>·</span> ${w.age(view.nominalAge)}</p>
  </div>`
}

export function selected(w, view, chosen) {
  const { key, mark, other, otherMark } = chosen
  const { t, layerLabel, palace, type } = w
  const a = view.layers[key], b = view.layers[other]
  const x = mark.palaceIndex
  const title = w.star(mark) + t(' at index ', '在原盘下标 ', '在原盤索引 ') + x
  const sameRoot = a.index === b.index
  const sameStem = a.stem === b.stem
  const sameType = mark.type === otherMark?.type
  const description = sameStem ?
    sameRoot ? t('The stem and the Life index match. Both layers give this star the same mark and palace name.',
      '天干和命宫起点都相同，这颗星在两层的四化与宫名一致。',
      '天干與命宮起點都相同，這顆星在兩層的四化與宮名一致。')
    : t('The same stem selects the same four stars. Different Life positions give this star two palace names.',
      '天干相同，四化落在相同的四颗星上。命宫起点不同，这颗星就有了两个宫名。',
      '天干相同，四化落在相同的四顆星上。命宮起點不同，這顆星就有了兩個宮名。')
    : !otherMark ? t('Only the first of these two layers marks this star. You can still read its palace name in both.',
      '这两层中，只有第一层给这颗星标出四化。两层都能查到它所在宫位的名称。',
      '這兩層之中，只有第一層標出這顆星的四化。兩層都查得到它所在的宮位名稱。')
    : sameType ? t('These two stems give this star the same mark. Check the other three stars for differences.',
      '两个不同的天干给这颗星相同的四化，另外三颗星要逐一核对。',
      '兩個不同的天干讓這顆星有相同的四化，另外三顆星要逐一核對。')
    : t('The two stems assign different marks to the very same natal star. Its original position stays fixed.',
      '两个天干给同一颗星不同的四化。星曜在原盘的位置始终没变。',
      '兩個天干讓同一顆星有不同的四化。星曜在原盤的位置始終相同。')
  const line = (k, r, cls) => {
    const v = view.layers[k]
    return `<div class="star-line" data-key="${k}"><i class="pin ${cls}" aria-hidden="true"></i>
      <span>${layerLabel(v,k)} <b>${place(v)}</b></span>
      <strong>${type(r?.type)} · ${palace(v.palaceNames[x])}</strong></div>`
  }
  return `<div class="hero-data">
    <div>
      <h3 id="star-heading" tabindex="-1">${title}</h3>
      <p class="explain">${description}</p>
      <div class="legend">${line(key,mark,'primary-pin')}${line(other,otherMark,'other-pin')}</div>
      <p class="key"><i class="pin gem" aria-hidden="true"></i>${w.layer.natal} · ${palace(mark.natalPalace)} [${x}] · ${type(mark.natalType)} <span>${t('Circles show each Life index.', '圆圈标两层命宫。','圓圈標示兩層命宮。')}</span></p>
    </div>
    ${dial(view,chosen,w)}
  </div>`
}

export function endpoints(w, span) {
  const { first, last, endpointChanges:{changed} } = span
  const { t } = w
  if (span.days === 1) return `<div class="summary">${w.one} · ${first.date}</div>`
  const k = changed[0]
  const result = !k ? t('All four layers agree','四层都相同','四層都相同') : changed.length === 1 ?
    w.layer[k] + ' · ' + place(first.layers[k]) + ' → ' + place(last.layers[k])
    : t('Changed · ','有变化 · ','有變化 · ') + changed.map((key)=>w.layer[key]).join(' · ')
  return `<div class="summary"><span>${t('Endpoint comparison','首尾对照','起訖比較')} · ${w.count(span.days)}</span><strong>${result}</strong></div>`
}

export function matrix(w, view, chosen) {
  const { t } = w
  const types = ['祿','權','科','忌'].map(w.type)
  return `<div class="matrix-title"><h3>${t('Four transformations','四化落点','四化落點')}</h3>
    <p class="live">${icon('pointer')}${t('Pick a star to trace it.', '点选星曜查看依据。','點選星曜查看依據。')}</p></div>
    <p class="caption">${t('Brackets give the Life index in each row. Each star shows its palace in that layer.',
      '每行方括号里是这一层的命宫下标，星名下方是这颗星在本层的宫名。',
      '每列方括號內是這一層的命宮索引，星名下方是這顆星在本層的宮名。')}</p>
    <div class="grid-caption" aria-hidden="true"><span>${t('Layer','层次','層次')}</span>${types.map((type)=>`<span>${type}</span>`).join('')}</div>
    ${layerKeys.map((key)=>{
      const v = view.layers[key], name = w.layerLabel(v,key)
      const inactive = v.state === 'outside-table'
      const entries = inactive ?
        `<p class="outside">${t('Table ends at nominal age ', '表格只列到虚岁 ', '表格只列到虛歲 ')}${v.limit} · ${t('No marks assigned','不列四化','不列四化')}</p>`
        : v.transformations.map((r,i)=>{
          const selected = key === chosen.key && i === chosen.slot
          const same = chosen.mark.star === r.star
          const label = name + ' ' + place(v) + ' · ' + carrier(r,w) + ' · ' + w.palace(r.layerPalace)
          return `<button type="button" class="carrier${same ? ' related' : ''}" data-layer="${key}" data-slot="${i}" aria-label="${esc(label)}" aria-pressed="${selected}" aria-controls="diagram evidence" disabled>
            <em>${types[i]}</em><b>${w.star(r)}</b><small>${w.palace(r.layerPalace)}</small></button>`
        }).join('')
      return `<div class="matrix-row" data-row="${key}" role="group" aria-label="${name}">
        <div class="row-name"><b>${name}</b><small>${inactive ? w.status[v.state] : place(v)}</small></div>${entries}</div>`
    }).join('')}`
}

export function evidence(w, view, chosen) {
  const { mark, key, slot, other } = chosen
  const { t } = w
  const heading = t('Trace ', '复核', '核對') + carrier(mark,w)
  const proof = [
    [w.natalStar,mark.starRef,mark.star],
    [t('Birth-year mark','本命四化','本命四化'),mark.natalTypeRef,mark.natalType ?? 'null'],
    [t('Stem table','天干表','天干表'),mark.ruleRef,mark.starKey],
    [t('Selected layer','所选层','選取的層次'),'/layers/' + key + '/transformations/' + slot + '/type',mark.type],
    ...[key,other].map((k)=>[w.layerLabel(view.layers[k],k),'/layers/'+k+'/palaceNames/'+mark.palaceIndex,
      view.layers[k].palaceNames[mark.palaceIndex]]),
  ]
  return `<details id="trace"><summary>${heading}</summary>
    <p>${t('The first two paths use the original chart. The third uses the stem table. The last three use the selected date’s result. A null birth-year mark means this star has no natal transformation.',
      '前两条路径查原盘，第三条查天干表，最后三条查所选日期的结果。本命四化为 null 表示这颗星没有本命四化。',
      '前兩條路徑查原盤，第三條查天干表，最後三條查所選日期的結果。本命四化為 null 表示這顆星沒有本命四化。')}</p>
    <dl class="proof">${proof.map(([k,p,v])=>`<div><dt>${k}</dt><dd>${code(p)} <b>= ${esc(v)}</b></dd></div>`).join('')}</dl>
    <p>${code(view.sources.natal)} · ${code(view.sources.rule)} · ${code(view.profile)}</p>
    </details>`
}

export function activeChart(w, model, view, chosen) {
  const { span } = model
  return `<section class="result-panel" aria-labelledby="focus-date">
    <div class="dark">
     <div id="date-bar">${dateBar(w,view,span)}</div>
     <div id="diagram">${selected(w,view,chosen)}</div>
     ${slider(w,span)}
     ${endpoints(w,span)}
    </div>
    <div class="matrix">
      <div id="cells">${matrix(w,view,chosen)}</div>
      <div id="evidence">${evidence(w,view,chosen)}</div>
    </div>
  </section>`
}
