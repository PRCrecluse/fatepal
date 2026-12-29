// SPDX-License-Identifier: MIT
import {esc,offset,stamp,yearBoundary,deg,fileLinks,route,selectRow} from './common.mjs'
import {names,marks,targets,points,pad,line} from './restore.mjs'
import {icon,timeline,graph,wheel,orbit} from './art.mjs'

const dot=(text,kind='')=>`<span class="flag ${kind}">${text}</span>`
const facts=(rows,extra='')=>`<dl class="facts ${extra}">${rows.map(([name,value])=>`<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl>`
const title=(h,badge)=>`<div class="heading"><h2>${h}</h2>${badge||''}</div>`
const opt=(v,s,active)=>`<option value="${v}"${active?' selected':''}>${s}</option>`
const pressed=(label,attr,v,active)=>`<button type="button" data-${attr}="${v}" aria-pressed="${active}">${label}</button>`

export function summary(w,e) {
  const {t}=w
  const coord=(n,pos,neg)=>Math.abs(n)+'° '+(n<0?neg:pos)
  return `<div class="identity"><div class="identity-line"><strong>${e.endpoint_id}</strong>
    <span>${w.topic[e.topic]}</span></div>
    <details class="settings"><summary>${e.birth_date} · ${e.birth_time} ${offset(e.offset_min)} ${icon('detail',15)}</summary>
    ${facts([
      [t('Birth instant','出生瞬间','出生瞬間'),stamp(e.birth_utc)],
      [t('Location','位置','位置'),coord(e.longitude,'E','W')+' · '+coord(e.latitude,'N','S')],
      [t('Cycle setting','排运设置','排運設定'),e.gender==='female'?t('Female','女','女'):t('Male','男','男')],
      [t('Solar correction','真太阳时修正','真太陽時校正'),e.solar?t('On','开','開'):t('Off','关','關')],
      [t('Day begins','换日点','換日時刻'),e.midnight?'00:00':'23:00'],
      [t('Zone source','时区依据','時區依據'),e.zone?e.zone+' · '+t('occurrence ','第 ','第 ')+e.fold_occurrence+t('',' 次',' 次'):t('Recorded offset only','仅用记录偏移','僅採用記錄時差')],
    ])}</details></div>`
}

function noReceipt(w,e) {
  const {t}=w
  return `<div class="warning">
    <strong>${t('The instant is known. The onset is unavailable.','出生瞬间可确定，起运时间无法给出。','出生瞬間已知，無法算出起運時刻。')}</strong>
    <p>${t('On this repeated clock reading the chart’s month pillar conflicts with the solar-term boundary at the civil instant. All 60 seconds retain the refusal. The four pillars still exist.',
      '这个钟表时刻在回拨时出现两次。按排盘钟得到的月柱与民用瞬间所在的节气区间不符。60 秒全部保留拒算原因，四柱仍可查看。',
      '時鐘回撥時，這個時刻出現兩次。排盤鐘的月柱與民用時間對應的節氣區間不符。60 秒都保留無法計算起運的原因，仍可查看四柱。')}</p>
    <code>${e.cycle_reason}</code></div>`
}

export function cycle(w,e) {
  const {t}=w
  const q=title(t('Which cycle is active?','查询日在哪步大运？','查詢日行到哪一步大運？'),
    e.cycle_reason ? dot(t('Unavailable','拒算','無法計算'),'clay') :
    e.year_label_matches===false ? dot(t('Different rows','两种结果','兩種結果'),'clay') :
    e.cycle_index ? dot(t('Same row','两者一致','兩者相同')) : dot(t('Before onset','尚未起运','尚未起運')))
  if (e.cycle_reason) return q+noReceipt(w,e)+facts([
    [t('Local reading','当地时刻','當地時刻'),e.birth_date+' '+e.birth_time+' · '+e.zone],
    [t('Chosen instant','所选瞬间','所選瞬間'),stamp(e.birth_utc)],
    [t('Four pillars','四柱','四柱'),e.pillars],[t('Occurrence','回拨次序','重複次序'),e.fold_occurrence+' / 2'],
  ])+`<p class="note">${t('Switch A and B to inspect both offsets. Neither side uses a fallback onset.','切换 A、B 查看同一钟表时刻的两种偏移，两边都没有用旧算法补值。','切換 A、B 可查同一時刻的兩個時差，兩側都沒有以舊算法補值。')}</p>`
  const mismatch=e.year_label_matches===false
  const exact=e.cycle_table[e.cycle_index-1], annual=e.cycle_table[e.year_cycle_index-1]
  const next=e.cycle_table[e.cycle_index??0]
  const gate=yearBoundary(e.first_onset,10*(next.index-1))
  const activeFrom=exact && yearBoundary(e.first_onset,10*(exact.index-1))
  const mark=(r,live)=>r
    ? `<strong>${r.pair}<small>${t('Row '+r.index,'第 '+r.index+' 步','第 '+r.index+' 步')}</small></strong><p>${live?t('From ','始于 ','起於 ')+activeFrom:r.start_year+' – '+r.end_year}</p>`
    : `<strong class="pending">${live?t('Before onset','未起运','尚未起運'):t('No row yet','年表未开始','年表尚未開始')}</strong><p>${live?t('First onset ','起运 ','起運 ')+e.first_onset:t('Table starts in ','年表起于 ','年表始於 ')+e.cycle_table[0].start_year}</p>`
  const explain=!exact
    ? t('The first cycle '+next.pair+' begins on '+gate+'. The target is earlier.',
      '首运 '+next.pair+' 在 '+gate+' 才开始，查询日尚未起运。',
      '首運 '+next.pair+' 要到 '+gate+' 才開始，查詢日尚未起運。')
    : mismatch
      ? t('Row '+next.index+' begins on '+gate+'. Until then, '+exact.pair+' stays active.',
        '第 '+next.index+' 步要到 '+gate+' 才开始，在此之前仍是 '+exact.pair+' 运。',
        '第 '+next.index+' 步要到 '+gate+' 才開始，在此之前仍行 '+exact.pair+' 運。')
      : t('The next boundary is '+gate+', when '+next.pair+' begins.',
        '下一次交运在 '+gate+'，届时进入 '+next.pair+' 运。','下一次交運在 '+gate+'，屆時進入 '+next.pair+' 運。')
  const thisYear=[activeFrom,gate].find(v=>v&&v.startsWith('2025'))
  return q+`<div class="answer-grid">
    <div class="answer"><span>${t('Year table','按年表','依年份查表')} · 2025</span>${mark(annual,false)}</div>
    <div class="answer primary"><span>${t('At target','按实际边界','依交運時刻')} · <bdi>08-09</bdi></span>${mark(exact,true)}</div>
  </div>
  <div class="calendar"><div class="keyline">
      <span class="pine">${t('Target','查询日','查詢日')} 08-09</span>
      ${thisYear?`<span class="gold">${t('Cycle boundary','交运日','交運日')} ${thisYear.slice(5,10)}</span>`:`<span>${t('No boundary in 2025','2025 年内未交运','2025 年內沒有交運')}</span>`}
    </div>${timeline(thisYear)}</div>
  <p class="lead">${explain}</p>
  <p class="note">${t('The table uses whole years. The exact comparison adds ten-year anniversaries to the first nominal onset, with the birth second set to 00.',
    '年表按整年标注。这里固定出生秒为 00，在首次起运的民用时刻上逐次加十年，核对实际分界。',
    '年表以整年標示。這裡把出生秒數設為 00，以首次起運的民用時刻為準，每隔十年核對交運分界。')}</p>
  <details class="more"><summary>${t('All nine cycle rows','查看九步大运','查看九步大運')} ${icon('detail')}</summary>
  <p class="note">${t('First onset','首次起运','首次起運')} · ${e.first_onset}</p>
  <div class="cycles">${e.cycle_table.map(r=>`<div class="${r===exact?'current':r===annual?'labelled':''}"><span>${r.index}</span><b>${r.pair}</b><small>${r.start_year}–${r.end_year}</small></div>`).join('')}</div>
  ${facts([[t('Four pillars','四柱','四柱'),e.pillars],[t('Annual pair','流年','流年'),e.annual_pair]])}</details>`
}

export function secondControl(w,n) {
  const {t}=w
  const label=t('Birth second','出生秒数','出生秒數')
  return `<div class="control seconds-range"><label for="second">${label} <output id="value" for="second">${pad(n)}</output></label>
    <button type="button" data-step="-1" aria-label="${t('Previous second','上一秒','上一秒')}">${icon('minus')}</button>
    <input type="range" min="0" max="59" step="1" value="${n}" id="second">
    <button type="button" data-step="1" aria-label="${t('Next second','下一秒','下一秒')}">${icon('plus')}</button></div>`
}

export function seconds(w,e,rows,n) {
  const {t}=w,s=rows[n],prev=rows[n-1]
  const group=rows.filter((r,i)=>!i||r.run_index!==rows[i-1].run_index)
  const utc=t('Birth UTC','出生 UTC','出生 UTC')
  const head=title(t('What changes in a second?','一秒之差会改变什么？','差一秒會改變什麼？'),
    dot(e.distinct_onsets+' '+t('distinct onsets','个起运时刻','個起運時刻'),!s.onset?'clay':''))
  if (!s.onset) return head+noReceipt(w,e)+facts([
    [t('Civil clock','民用时间','民用時間'),stamp(s.local)+' '+offset(e.offset_min)],[utc,stamp(s.utc)],
    [t('Selected offset','所选偏移','所選時差'),offset(e.offset_min)],[t('Pillars','四柱','四柱'),s.pillars],
  ])
  const h=Date.parse(s.onset.replace(' ','T')+'Z')
  const delta=n?(h-Date.parse(prev.onset.replace(' ','T')+'Z'))/1000:null
  const diff=delta===null?t('First second of this minute','本分钟的第一秒','本分鐘的第一秒'):
    (delta<0?t('Earlier by ','比上一秒提前 ','比前一秒提早 '):t('Later by ','比上一秒推后 ','比前一秒延後 '))+
    Math.abs(delta).toLocaleString('en-US')+t(' s',' 秒',' 秒')
  const jump=delta<0
    ? t('One fewer whole hour outweighs the later birth second.','少折算一小时，抵消出生晚的一秒后，起运反而提前。','少折算一小時，扣除晚出生的一秒後，起運反而提早。')
    : delta===3601
      ? t('One more whole hour plus the later birth second moves the onset forward by 3,601 seconds.','多折算一小时，加上出生晚的一秒，起运推后 3,601 秒。','多折算一小時，加上晚出生的一秒，起運延後 3,601 秒。')
      : ''
  return head+`<div class="second-answer"><span>${t('Onset for birth at','出生时刻','出生時刻')} ${s.local.slice(11)}</span>
    <strong>${s.onset}</strong><p>${diff}${n?`<small> · ${t('previous','上一秒','前一秒')} ${prev.onset.slice(11)}</small>`:''}</p></div>
    ${graph(rows,n)}
    <div class="runstrip control">${group.map((row,j)=>{
      const a=row.second,b=(group[j+1]?.second??60)-1
      return pressed((a===b?pad(a):pad(a)+'–'+pad(b))+' s', 'jump',a,j===s.run_index)
    }).join('')}</div>
    <p class="note">${t('Bars show relative onset time. Select a group to inspect its first second. Labels in the same group can still differ.',
      '柱高表示起运时刻的相对早晚。选择一段可查看首秒，同段内的起运时间仍会变化。',
      '長條高度表示起運時刻的相對早晚。選擇一組可查看第一秒，同組內的起運時間仍會變化。')}</p>
    <p class="lead">${t('Each complete 30 seconds to the term adds one symbolic hour. ',
      '与节气的间隔每满 30 秒，折算一小时。','距節氣每滿 30 秒，折算一小時。')}
      ${jump}
      <span class="math">${s.interval_seconds.toLocaleString('en-US')} ÷ 30 = ${Math.floor(s.interval_seconds/30).toLocaleString('en-US')} ${t('remainder','余','餘')} ${s.remainder_seconds}</span></p>
    ${facts([[utc,stamp(s.utc)],[t('Solar term','所取节气','所取節氣'),s.jie+' · '+stamp(s.jie_utc)],
      [t('Pillar clock','四柱用时','四柱用時'),stamp(s.pillar_clock)],
      [t('Converted offset','折算偏移','折算時距'),s.years+t(' y ',' 年 ',' 年 ')+s.months+t(' mo ',' 月 ',' 月 ')+s.days+t(' d ',' 天 ',' 天 ')+s.hours+t(' h',' 小时',' 小時')]])}
    <p class="note">${e.solar?t('The pinned solar correction starts at second 00. The civil instant still changes at each second. ',
      '此版真太阳时从整分钟校正，起运采用的民用瞬间仍逐秒变化。','此版真太陽時從整分鐘校正，起運採用的民用瞬間仍逐秒變化。'):''}
    ${t('The candidate here does not change the other three tables. They use birth second 00.',
      '这里只查看候选秒。其他三张表固定使用出生第 00 秒。','這裡只檢視候選秒數。其他三張表固定使用出生第 00 秒。')}</p>`
}


export function layerControls(w,rows,s) {
  const {t}=w
  return `<div class="control ziwei-controls">
    <div class="levels" role="group" aria-label="${t('Time layer','时间层','時間層')}">${w.levels.map((l,i)=>
      pressed(l,'layer',i,i===s.layer)).join('')}</div>
    <div class="marks" role="group" aria-label="${t('Transformation','四化','四化')}">${marks.map((m,j)=>
      pressed('<span>'+w.level(m)+'</span> '+w.star(rows[s.layer*4+j].star),'mark',j,j===s.mark)).join('')}</div></div>`
}

export function ziwei(w,e,r,s) {
  const {t}=w,p=JSON.parse(r.proof_json)
  const seat=w.house(r.seat_name),star=w.star(r.star)
  const child=r.state==='childhood'
  const tab=w.levels[s.layer]
  let rule
  if (s.layer===0) rule=t('The natal Life index comes from ','本命命宫索引来自 ','本命命宮索引來自 ')+'<code>'+p.lifeRef+'</code>'+t('.','。','。')
  if (s.layer===1) rule=child?t('Nominal age '+e.nominal_age+' precedes the first decade at '+p.firstDecadeAge+'. This seat uses the childhood sequence.',
    '虚岁 '+e.nominal_age+'，还未到首限的 '+p.firstDecadeAge+' 岁，本层按童限选宫。',
    '虛歲 '+e.nominal_age+'，尚未到首限的 '+p.firstDecadeAge+' 歲，這一層採用童限。')
    :t('Nominal age '+e.nominal_age+' is in the inclusive range ','虚岁 '+e.nominal_age+'，落在大限区间 ','虛歲 '+e.nominal_age+'，落在大限區間 ')+p.range.join('–')+' · <code>'+p.rangeRef+'</code>'
  if (s.layer===2) rule=t('Start at index '+p.firstIndex+' for the birth branch '+p.birthBranch+', then move one seat per year.',
    '生年支为 '+p.birthBranch+'，从索引 '+p.firstIndex+' 起，每岁移动一宫。','生年支為 '+p.birthBranch+'，從索引 '+p.firstIndex+' 起，每歲移動一宮。')+
    `<span class="math">(${p.firstIndex} ${p.step>0?'+':'−'} (${p.nominalAge} − 1)) mod 12 = ${r.seat_index}</span>`
  if (s.layer===3) rule=t('The lunar year is '+p.lunarYear+'. Its branch 巳 selects seat 3 with 寅 at zero.',
    '农历 '+p.lunarYear+' 年为乙巳，取巳支所在的宫位。以寅为 0，巳是 3。',
    '農曆 '+p.lunarYear+' 年為乙巳，取巳支所在的宮位。以寅為 0，巳是 3。')
  if (s.layer===4) rule=t('On day 16 of leap month 6, use month 7. Take the yearly seat minus the birth month, add the birth hour index and the effective target month, then wrap at 12.',
    '闰六月十六按第 7 月计算。流年宫位减去出生月份，加上时辰序号和目标月份，再除以 12 取余数。',
    '閏六月十六按第 7 月計算。流年宮位減出生月份，加上時辰序號和目標月份，再除以 12 取餘數。')+
    `<span class="math">(${p.yearlyIndex} − ${p.birthMonth} + ${p.birthHourIndex} + ${p.targetMonth}) mod 12 = ${r.seat_index}</span>`
  return title(tab+' · '+r.layer_pair,dot(child?t('Childhood','童限','童限'):t('Nominal age ','虚岁 ','虛歲 ')+e.nominal_age))+
    `<div class="geometry"><div class="figure">${wheel(r,tab+' '+seat+' '+r.seat_index+' · '+star+' '+r.star_index)}</div>
    <div class="reading"><div class="keyline"><span class="pine">${t('Life seat','本层命宫','本層命宮')}</span>
      <span class="gold">${t('Carrier','四化星','四化星')}</span></div>
      <h3>${star}${w.index===0?' ('+r.star+')':''} · ${w.mark(r.mark)}</h3>
      ${facts([[t('Life seat','本层命宫','本層命宮'),r.seat_index+' · '+r.seat_branch+' · '+seat],
        [t('Natal location','本命所在宫','本命所在宮'),r.star_index+' · '+w.house(r.natal_palace)],
        [t('Layer label','本层宫名','本層宮名'),w.house(r.layer_palace)],
        [t('Natal mark','本命四化','本命四化'),w.mark(r.natal_mark)]])}
    </div></div>
    <p class="explain">${rule}</p>
    <p class="note">${t('The layer’s stem selects the star. Its natal position and mark stay fixed as the palace labels change. Indices start at 寅 = 0.',
      '各层按天干取四化星。换层时宫名随之改变，本命星的位置与原有四化保留。索引从寅宫 0 开始。',
      '各層依天干選取四化星。換層時宮名跟著改變，本命星的位置和原有四化保留。索引從寅宮 0 起算。')}</p>
    <details class="more"><summary>${t('Trace the four field paths','核对四个字段路径','核對四個欄位路徑')} ${icon('detail')}</summary>
    ${facts([[t('Seat','宫位','宮位'),'<code>'+r.seat_ref+'</code>'],[t('Carrier','星曜','星曜'),'<code>'+r.star_ref+'</code> → '+r.star],
      [t('Natal mark','本命四化','本命四化'),'<code>'+r.natal_mark_ref+'</code> → '+(r.natal_mark??'null')],[t('Stem table','四化表','四化表'),'<code>'+r.rule_ref+'</code> → '+r.star_key+' → '+r.star]],'paths')}
    <p class="note">${t('Resolve the first three from endpoints.ziwei and the last from provenance.json → reference.',
      '前三项从 endpoints.ziwei 查询，最后一项从 provenance.json 的 reference 查询。',
      '前三項從 endpoints.ziwei 查詢，最後一項從 provenance.json 的 reference 查詢。')}</p></details>`
}

export function transitControls(w,s) {
  const {t}=w
  return `<div class="control bodies">
    <label>${t('T · Transit','T · 行运星','T · 行運星')}<select id="transit">${targets.map(v=>opt(v,w.planet(v),v===s.transit)).join('')}</select></label>
    <label>${t('N · Natal point','N · 本命点','N · 本命點')}<select id="natal">${points.map(v=>opt(v,w.planet(v),v===s.natal)).join('')}</select></label>
    </div><div class="control short">
      <button type="button" data-short="nearest">${t('Smallest deviation','最接近精确相位','最接近精確相位')}</button>
      <button type="button" data-short="edge">${t('Closest to 6°','最接近 6°','最接近 6°')}</button>
      <button type="button" data-short="applying">${w.phases.applying}</button>
      <button type="button" data-short="separating">${w.phases.separating}</button>
    </div>`
}
export function transit(w,e,r) {
  const {t}=w,inside=r.in_orb
  const rounded=Number(r.deviation_deg.toFixed(3))<=6
  const phase=w.phases[r.phase??'outside']
  const rule=!inside?t('Phase is left blank outside the orb, even when the two points are closing.',
      '超出容许度时相位阶段留空，即使偏差在缩小也一样。','超出容許度時相位階段留空，即使偏差正在縮小也一樣。'):
    (r.phase==='applying'?t('The error is shrinking, so the contact is applying.','偏差正在缩小，属于入相。','偏差正在縮小，屬於入相。'):
      t('The error is growing, so the contact is separating.','偏差正在增大，属于出相。','偏差正在增大，屬於出相。'))
  const a=w.planet(r.transit)+' → '+w.planet(r.natal)
  return title(w.aspects[r.aspect]+' · '+r.angle_deg+'°',dot(phase,inside?'':'clay'))+
    `<div class="geometry"><div class="figure">${orbit(r,a+' · '+phase)}</div><div class="reading">
    <div class="keyline"><span class="gold">T · ${w.planet(r.transit)}</span><span class="pine">N · ${w.planet(r.natal)}</span></div>
    <h3 class="num">${r.deviation_deg.toFixed(9)}°</h3>
    <p class="note">${t('Deviation · inclusive 6° limit','相位偏差 · 容许度含 6°','相位偏差 · 容許度含 6°')}</p>
    ${facts([[t('Separation','两点夹角','兩點夾角'),r.separation_deg.toFixed(9)+'°'],
      [t('Margin','容许度余量','容許度餘量'),deg(r.margin_deg)],
      [w.phases[r.motion],deg(r.speed_deg_day)+t('/day','/天','/天')],
      [w.phases[r.trend],deg(r.orb_rate_deg_day)+t('/day','/天','/天')]])}</div></div>
    ${rounded!==inside?`<div class="warning"><strong>${t('Rounding changes the answer.','提前舍入会改变结果。','先四捨五入會改變結果。')}</strong>
       <p>${t('Three decimal places give 6.000°. The stored value exceeds 6° and has no phase.',
          '保留三位小数会显示 6.000°。原值大于 6°，因此没有入相或出相标记。',
          '取到小數第三位會顯示 6.000°。原值大於 6°，因此不標示入相或出相。')}</p></div>`:''}
    <p class="lead">${rule}</p>
    <p class="note">${t('Hold the natal longitude fixed. At 04:00 UTC, '+e.in_orb_count+' of the 120 pairs meet the limit. Positive orb rates mean opening. The drawing measures longitude clockwise from 0°.',
      '本命黄经保持不动。04:00 UTC 时，120 对中有 '+e.in_orb_count+' 对符合容许度。偏差变化率为正表示远离。图示黄经从 0° 顺时针量起。',
      '本命黃經保持不動。04:00 UTC 時，120 組中有 '+e.in_orb_count+' 組符合容許度。偏差變化率為正表示遠離。圖中黃經從 0° 順時針量起。')}</p>
    <details class="more"><summary>${t('Longitudes and source fields','黄经及来源字段','黃經與來源欄位')} ${icon('detail')}</summary>
      ${facts([[w.planet(r.transit)+' · T',String(r.transit_deg)+'°'],[w.planet(r.natal)+' · N',String(r.natal_deg)+'°'],
        [t('Signed error','带符号偏差','帶正負號的偏差'),String(r.signed_error_deg)+'°'],
        [t('Field paths','字段路径','欄位路徑'),r.refs.map(x=>'<code>'+x+'</code>').join('<br>')]],'paths')}
      <p class="note">${t('Resolve the two transit paths from provenance.json → reference and the natal path from the endpoint.',
        '两条行运路径以 provenance.json 的 reference 为根，本命路径从端点记录查询。',
        '兩個行運路徑以 provenance.json 的 reference 為根，本命路徑從端點資料查詢。')}</p>
      <p class="note">${t('Use the shorter separation and the nearest of five angles. Motion at one instant cannot date an exact crossing.',
      '取两点的较短夹角，再与五个主要相位角中最接近的一个比较。单一时刻无法确定精确交会时间。',
      '取兩點的較短夾角，再與五個主要相位角中最接近的一個比較。只看這個瞬間無法判定精確交會時間。')}</p></details>`
}

export function raw(w,data,group,s) {
  const {t}=w, {table,sub,record}=selectRow(group,s)
  const filename=names[table]+'.jsonl'
  return `<details class="raw">
    <summary>${icon('index')}<span>${filename} · ${w.line(line(s.i,table,sub))}</span>
      <b>${t('View row','查看原行','檢視資料列')} ${icon('detail',15)}</b></summary>
    <p class="note">${t('This one-based line number points into the extracted file. The embedded index restores the same field values. Spacing and key order may differ.',
      '行号从 1 开始，对应解压后的文件。内置索引还原相同字段值，排版与键顺序可能不同。',
      '列號從 1 起算，對應解壓縮後的檔案。內建索引還原相同欄位值，排版與鍵值順序可能不同。')}</p>
    <pre tabindex="0" id="row-${s.tab}">${esc(JSON.stringify(record,null,2))}</pre>
    <div class="raw-actions"><a href="${fileLinks(data).pair(s.i)}">${t('Original input','原始输入','原始輸入')} · L${(s.i>>1)+1} ${icon('external',15)}</a>
      <button class="control" type="button" data-save>${icon('down')} ${w.download}</button></div>
    <p class="checksum">SHA-256 · ${filename}<br>${data.files[filename]}</p></details>`
}

export function pane(w,group,s){
  const e=group[0][0], {record}=selectRow(group,s)
  if (s.tab==='cycle') return cycle(w,e)
  if (s.tab==='seconds') return seconds(w,e,group[1],s.second)
  if (s.tab==='ziwei') return ziwei(w,e,record,s)
  return transit(w,e,record)
}
export function controls(w,group,s) {
  if (s.tab==='seconds') return secondControl(w,s.second)
  if (s.tab==='ziwei') return layerControls(w,group[2],s)
  if (s.tab==='transit') return transitControls(w,s)
  return ''
}

// Compare the same selector on A and B. The transit row number can differ across sides.
export function paired(w,group,other,s) {
  const {t}=w
  const a=s.i%2 ? other : group, b=s.i%2 ? group : other
  const setting=e=>{
    if (e.topic==='rollover') return e.midnight?'00:00':'23:00'
    if (e.topic==='solar') return e.solar?t('On','开','開'):t('Off','关','關')
    if (e.topic==='fold') return offset(e.offset_min)
    if (e.topic==='longitude') return e.longitude+'°'
    if (e.topic==='latitude') return e.latitude+'°'
    return e.birth_time
  }
  const compare=g=>{
    const e=g[0][0]
    const {table,sub,record:r}=selectRow(g,s)
    const i=(s.i&~1)+(e.side==='B'?1:0)
    const unavailable=t('Unavailable','无法计算','無法計算')
    let outcome,note
    if (s.tab==='cycle') {
      outcome=r.active_cycle??(r.cycle_reason?unavailable:t('Before onset','尚未起运','尚未起運'))
      note=r.first_onset?t('First onset','首次起运','首次起運')+' · '+r.first_onset:r.cycle_reason
    } else if (s.tab==='seconds') {
      outcome=r.onset??unavailable
      note=stamp(r.utc)
    } else if (s.tab==='ziwei') {
      outcome=w.star(r.star)+' · '+w.mark(r.mark)
      note=t('Life seat','本层命宫','本層命宮')+' '+r.seat_index+' · '+t('Star in ','星在','星在')+w.house(r.layer_palace)
    } else {
      outcome=w.phases[r.phase??'outside']
      note=w.aspects[r.aspect]+' · '+r.deviation_deg.toFixed(9)+'°'
    }
    return `<div><h3>${e.side} · ${setting(e)}</h3>
      <strong>${outcome}</strong><p>${note}</p>
      <a class="control" data-preset href="${route({...s,i})}">${e.endpoint_id} · L${line(i,table,sub)} ${icon('right',15)}</a>
      <span class="static-other">${e.endpoint_id} · L${line(i,table,sub)}</span>
    </div>`
  }
  const e=group[0][0]
  return `<details class="more paired"><summary>${t('Compare A and B','对照 A、B 两盘','比較 A、B 兩盤')} · ${w.topic[e.topic]} ${icon('detail')}</summary>
    <div class="pair-results">${compare(a)}${compare(b)}</div></details>`
}

