// MIT · endpoint differences and events are deliberately shown separately.
import { moving } from './model.mjs'
import { place } from './chart.mjs'
import { icon } from './art.mjs'
import { esc } from './words.mjs'

export function calendar(w, span, date) {
  const { first, last, events, endpointChanges:diff } = span
  const { t } = w
  const title = t('What changed between these dates?', '这段时间哪里变了？', '這段期間有哪些變化？')
  if (span.days === 1) return `<section class="paper">
    <h3>${w.one} · ${date}</h3>
    <p>${t('Choose two different dates to check the intervening month starts and changes.', '选择两个不同的日期，就能逐日核对区间内的初一与换层。', '選擇兩個不同的日期，即可逐日核對期間的初一與換層。')}</p></section>`
  const reason = (k) => {
    const fields = []
    if (diff.seats.includes(k)) fields.push(w.life)
    if (diff.transformations.includes(k)) fields.push(t('Four marks', '四化','四化'))
    if (diff.status.includes(k)) fields.push(t('Status','状态','狀態'))
    if (!fields.length && diff.changed.includes(k)) fields.push(t('Branch','地支','地支'))
    return fields.join(' · ') || w.noChange
  }
  const period = (v) => v.index === null ? w.status[v.state] :
    place(v) + (v.state === 'childhood' ? ' · ' + w.layer.childhood : '')
  const jump = (date,label) => `<button type="button" class="live jump" data-jump="${date}" aria-label="${label} ${date}">${icon('arrow')}</button>`
  return `<section class="paper calendar"><h3>${title}</h3>
    <p>${t('Compare the two endpoints first. Both dates count toward the interval.',
      '先看起止日的差异，首尾两天都计入区间。',
      '先比較起訖日的差異，兩天都計入期間。')}</p>
    <div class="changes">
      <div class="end-title"><b>${t('Layer','层次','層次')}</b><b>${first.date}</b><b>${last.date}</b><b>${t('Changes','变化','變化')}</b></div>
      ${moving.map((k)=>`<div data-delta="${k}" class="end-row${diff.changed.includes(k)?' changed':''}">
        <strong>${w.layer[k]}</strong><span>${period(first.layers[k])}</span><span>${period(last.layers[k])}</span>
        <small>${reason(k)}</small></div>`).join('')}
    </div>
    <h4>${t('Calendar boundaries','日历分界','日曆分界')} · ${w.count(span.days)}</h4>
    <p>${t('Each event compares that date with the day before. A lunar month can begin without a change of layer.',
      '每个分界都与前一天比较。农历到了初一，时间层也可能保持不变。',
      '每個分界都與前一天比較。即使到了農曆初一，時間層也可能維持原狀。')}</p>
    ${events.length ? `<ol class="events">${events.map((ev)=>{
      const text = ev.changed.length ? ev.changed.map((k)=>w.layer[k]).join(' · ') : w.noChange
      const statuses = ev.status.map((k)=>ev.layers[k].state === 'outside-table' ?
        t(w.layer[k]+' moves beyond its table.', w.layer[k]+'超出表格范围。', w.layer[k]+'超出表格範圍。')
        : t('Childhood ends and the first decade begins.', '童限结束，进入第一步大限。', '童限結束，進入第一個大限。'))
      return `<li data-event="${ev.date}"${ev.date===date?' aria-current="date"':''}>
       <div><time datetime="${ev.date}">${ev.date}</time><small>${w.kind[ev.kind]}</small></div>
       <div><b>${text}</b><small>${w.layer.monthly} · ${place(ev.layers.monthly)}</small>${statuses.map((s)=>`<small>${s}</small>`).join('')}</div>
       ${jump(ev.date,t('Inspect date', '查看这一天','查看這一天'))}
      </li>`
    }).join('')}</ol>` : `<p class="notice">${t('No boundary occurs after the first date in this span.', '起始日之后，区间内没有遇到分界。','起始日之後，期間沒有遇到分界。')}</p>`}
   </section>`
}

export function rules(w, root, view) {
  const { t } = w
  const { decadal, age, monthly } = view.layers
  const p = monthly.proof
  const d = decadal.state === 'childhood' ?
    t('Childhood applies up to the first decade at nominal age ', '当前是童限，第一步大限始于虚岁 ', '目前是童限，第一個大限始於虛歲 ') + decadal.proof.firstDecadeAge
    : decadal.state === 'outside-table' ? w.status[decadal.state] + ' · ' + w.age(decadal.limit)
      : w.age(decadal.proof.range.join('–')) + ' · ' + decadal.proof.rangeRef
  const a = age.proof ? age.proof.birthBranch + ' · (' + age.proof.firstIndex + (age.proof.step < 0 ? ' − ' : ' + ') +
    (view.nominalAge-1) + ') mod 12 = ' + age.index :
    w.status[age.state] + ' · ' + w.age(age.limit)
  const month = '(' + p.yearlyIndex + ' − ' + p.birthMonth + ' + ' + p.birthHourIndex + ' + ' +
    p.targetMonth + ') mod 12 = ' + monthly.index
  const rows = [
    [t('Nominal age','虚岁','虛歲'),view.lunar.year+' − '+root.lunar.year+' + 1 = '+view.nominalAge],
    [w.layerLabel(decadal,'decadal'), d],
    [w.layer.age, a],
    [w.layer.monthly, month],
  ]
  return `<h3>${w.method}</h3>
    <dl class="proof">${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    <p>${t('The year and nominal age turn at Lunar New Year. For the small limit, count from the birth branch’s starting palace, forward for the male setting or backward for the female setting.',
      '虚岁和流年都以农历新年为界。小限从生年地支对应的起始宫位算起，按男顺女逆的规则逐年移动。',
      '虛歲與流年都以農曆新年為界。小限從生年地支對應的起始宮位算起，依男順女逆的規則逐年移動。')}</p>
    <p>${t('For the monthly Life index, start at the year index, subtract the effective birth month, then add the birth hour index and effective target month. Count palaces from 寅 = 0, hours from 子 = 0 and lunar months from 1.',
      '算流月命宫时，先用流年命宫下标减去折算后的生月，再加出生时辰序号和折算后的目标月。宫位从寅记 0，时辰从子记 0，农历月份从 1 起算。',
      '計算流月命宮時，先以流年命宮索引減去換算後的生月，再加上出生時辰序號與換算後的目標月。宮位從寅編為 0，時辰從子編為 0，農曆月份從 1 起算。')}</p>
    <p>${t('The month pair is '+monthly.stem+monthly.branch+'. Its stem '+monthly.stem+' selects the four carriers. The monthly Life palace sits at natal index '+monthly.index+', branch '+monthly.seat.branch+' ('+w.palace(monthly.seat.name)+').',
      '流月干支为'+monthly.stem+monthly.branch+'，由天干'+monthly.stem+'决定四化。流月命宫落在原盘下标 '+monthly.index+'，对应'+monthly.seat.branch+'位的'+w.palace(monthly.seat.name)+'。',
      '流月干支為'+monthly.stem+monthly.branch+'，由天干'+monthly.stem+'決定四化。流月命宮落在原盤索引 '+monthly.index+'，對應'+monthly.seat.branch+'位的'+w.palace(monthly.seat.name)+'。')}</p>
    <p>${t('In a leap month, add one from day 16. Apply this separately at birth and at the selected date.',
      '闰月从十六起加一个月，生月与所选日期各算一次。','閏月從十六日起加一個月，生月與所選日期分別換算。')}
    ${t('Birth','出生','出生')} +${p.birthLeapShift} · ${t('Selected date','所选日期','所選日期')} +${p.targetLeapShift}</p>`
}

export function birthProof(w, root) {
  const { t } = w
  const x = root.timing
  const date = x.clockDateTime.replace('T',' ')
  const rows = [
    [w.chart, root.input.datetime.slice(0,16).replace('T',' ')+' UTC'+root.input.datetime.slice(-6)],
    [t('Cycle setting','排限性别','排限性別'),w[root.input.gender]+' · '+w.bureau(root.fiveElementsClass)],
    [w.clock,(x.clock === 'civil' ? w.civil : w.solar + ' · ' + x.longitude + '°') + ' · ' + date],
    [t('Correction','时钟修正','時鐘修正'),x.correctionSeconds+t(' seconds',' 秒',' 秒')],
    [t('Day starts','换日','換日'),(x.dayBoundary==='midnight'?'00:00':'23:00') +
      (x.rolledDate ? t(' · advanced one date',' · 进一天',' · 往後推一天'):'')],
    [t('Placement date','排盘日期','排盤日期'), x.placementDate+' · '+w.lunar(root.lunar)],
    [t('Hour index','时辰序号','時辰序號'),x.hourIndex + ' · ' + [...'子丑寅卯辰巳午未申酉戌亥'][x.hourIndex]],
  ]
  return `<details id="natal-trace"><summary>${t('Birth clock and placement','出生时钟与安星日期','出生時鐘與安星日期')}</summary>
    <dl class="proof">${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    <p>${t('The birth settings affect the natal chart. Each target date is already an effective Gregorian label. No solar or timezone correction is applied to it.',
      '出生设置用于排本命盘。目标日期视为已确定的公历排盘日，不再进行太阳时或时区换算。',
      '出生設定用於排本命盤。目標日期視為已確定的西曆排盤日，不再進行太陽時或時區換算。')}</p></details>`
}
