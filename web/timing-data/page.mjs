// SPDX-License-Identifier: MIT
import {fileLinks,esc,tabs,presets,init,license,prefixes,parseRoute,selectRow,yearBoundary} from './common.mjs'
import {names,line,key,restore} from './restore.mjs'
import {icon} from './art.mjs'
import {pane,summary,paired,raw} from './panels.mjs'

export function sideBar(w,data) {
  const {t}=w
  const choices=[
    ['all',t('All samples','全部端点','所有端點'),336],
    ['mismatch',t('Different start rows','年表与交运时刻不同','年表與交運時刻不同'),data.disagreements.length],
    ['missing',t('Unavailable onset','起运拒算','無法計算起運'),data.unavailable.length],
    ['rounding',t('Rounding trap','角度临界','角度臨界'),data.rounding.length],
    ['childhood',t('Childhood seat','童限','童限'),26],
    ...Object.entries(w.topic).map(([k,v])=>[k,v,48]),
  ]
  return `<aside class="side control" aria-label="${t('Sample selection','选择样例','選擇範例')}">
    <div class="picker">
      <form id="search" novalidate autocomplete="off">
      <label for="lookup">${t('Find a sample','查找合成样例','尋找合成範例')}</label>
      <div class="search"><input id="lookup" aria-describedby="bad-id" autocapitalize="characters" spellcheck="false" maxlength="12" value="FPX-103-A">
      <button type="submit" aria-label="${t('Find sample ID','查找编号','查找編號')}">${icon('find',20)}</button></div>
      <p role="alert" id="bad-id" hidden>${t('Use 1 to 168 with A or B, for example 103-B.','请输入 1 至 168 和 A 或 B，例如 103-B。','請輸入 1 至 168 及 A 或 B，例如 103-B。')}</p>
      </form>
      <div class="steps"><button type="button" data-nav="-1" aria-label="${t('Previous sample','上一个样例','上一個範例')}">${icon('prev')}</button>
      <button type="button" data-side="0" aria-pressed="true">${t('Side A','A 盘','A 盤')}</button>
      <button type="button" data-side="1" aria-pressed="false">${t('Side B','B 盘','B 盤')}</button>
      <button type="button" data-nav="1" aria-label="${t('Next sample','下一个样例','下一個範例')}">${icon('next')}</button></div>
      <div class="browse-bar"><a class="mobile-demos" href="#examples">${w.quick}</a><details class="browse"><summary>${icon('index')} ${t('Browse','筛选样例','篩選範例')} <span id="count">336</span> ${icon('detail',16)}</summary>
        <label for="filter">${t('Filter','筛选条件','篩選條件')}</label>
        <select id="filter">${choices.map(([k,s,n])=>`<option value="${k}">${s} · ${n}</option>`).join('')}</select>
        <label for="records">${t('Matching samples','匹配的样例','符合的範例')}</label>
        <select id="records"></select>
        <form id="locate" autocomplete="off" novalidate>
          <label for="file">${t('Find a JSONL row','按 JSONL 行号定位','依 JSONL 資料列號查詢')}</label>
          <select id="file">${names.map((name,i)=>`<option value="${i}">${name}.jsonl</option>`).join('')}</select>
          <label for="source-line">${t('Line','行号','資料列號')} · 1–<span id="limit">336</span></label>
          <div class="search"><input id="source-line" inputmode="numeric" maxlength="16" value="205" aria-describedby="bad-line">
          <button type="submit" aria-label="${t('Open line','打开此行','開啟這筆資料')}">${icon('right')}</button></div>
          <p role="alert" id="bad-line" hidden>${t('Use a whole number in this range.','请输入范围内的整数。','請輸入範圍內的整數。')}</p>
        </form>
      </details></div>
    </div>
    <div class="quick"><h2>${w.quick}</h2>${presets.map((href,i)=>`<a href="${href}" data-preset><span>${w.demos[i]}</span>${icon('right',16)}</a>`).join('')}</div>
  </aside>`
}

export function report(w,data) {
  const {t}=w
  const s=init(),group=restore(data,s.i)
  return `<article id="card" tabindex="-1" class="card">
    <div class="top"><div id="identity">${summary(w,group[0][0])}</div>
      <button class="control copy" type="button" data-copy aria-label="${w.link}">${icon('link')} <span>${w.link}</span></button></div>
    <div role="status" aria-live="polite" class="control" id="notice"></div>
    <input id="copy-fallback" hidden readonly aria-label="${w.link}">
    <div id="tabs" class="control" role="tablist" aria-label="${t('Tables','数据表','資料表')}">
      ${tabs.map((v,i)=>`<button id="tab-${v}" data-tab="${v}" role="tab" type="button" aria-controls="result" aria-selected="${!i}" tabindex="${i?-1:0}">${icon(v,17)}${w.tabNames[i]}</button>`).join('')}
    </div>
    <div id="result" tabindex="0" role="tabpanel" aria-labelledby="tab-cycle">
      <div id="chooser"></div><div id="answer">${pane(w,group,s)}</div><div id="counterpart">${paired(w,group,restore(data,s.i^1),s)}</div><div id="raw">${raw(w,data,group,s)}</div>
    </div>
    <div class="static-other">${tabs.slice(1).map(tab=>{
      const next={...s,tab}
      return `<section>${pane(w,group,next)}${raw(w,data,group,next)}</section>`
    }).join('')}</div>
  </article>`
}

export function notes(w,data) {
  const {t}=w
  return [
    [w.demos[0],t(
      'FPX-103-A has 乙酉 in the year table for 2025. The first cycle, 甲申, began on 2015-09-05 at 16:22. Its tenth anniversary is after the target, so the exact row is still 1.',
      'FPX-103-A 的 2025 年表写着乙酉。第一步甲申始于 2015-09-05 16:22。查询日还没到十周年，实际仍是第 1 步。',
      'FPX-103-A 的 2025 年表寫著乙酉。第一步甲申始於 2015-09-05 16:22。查詢日還沒到十週年，仍是第 1 步。')],
    [w.demos[1],t(
      'For FPX-002-A, moving from second 10 to 11 cuts the interval to the solar term from 401,670 to 401,669 seconds. One fewer complete 30-second unit moves the onset from 20:08:10 to 19:08:11 on 2001-09-15.',
      'FPX-002-A 的出生秒从 10 变为 11，距节气的间隔从 401,670 秒缩至 401,669 秒。每满 30 秒折算一小时，少一整组，起运从 2001-09-15 的 20:08:10 提前到 19:08:11。',
      'FPX-002-A 的出生秒數從 10 變為 11，距節氣的間隔從 401,670 秒縮至 401,669 秒。每滿 30 秒折算一小時，少一整組，起運從 2001-09-15 的 20:08:10 提前到 19:08:11。')],
    [w.demos[2],t(
      'FPX-049-A and B both read 01:30 in New York on 2021-11-07. They correspond to 05:30 and 06:30 UTC. For both, the month pillar disagrees with the solar-term interval. Both sides of FPX-053 have the same refusal, leaving 240 unavailable seconds.',
      'FPX-049 的 A、B 都是纽约 2021-11-07 的 01:30，对应 05:30 和 06:30 UTC。两边的月柱与节气区间不符，FPX-053 两边也遇到同一问题，共 240 秒保留拒算原因。',
      'FPX-049 的 A、B 都是紐約 2021-11-07 的 01:30，對應 05:30 和 06:30 UTC。兩側的月柱與節氣區間不符，FPX-053 兩側也遇到相同情況，共 240 秒保留無法計算的原因。')],
    [w.demos[3],t(
      'On leap month 6, day 16, Zi Wei uses effective month 7. FPX-002-A gives (3 − 1 + 0 + 7) mod 12 = 9. The monthly Life seat is index 9. Wu Qu (武曲) stays at index 0 and carries Quan (權) at birth and Ke (科) in the month.',
      '闰六月十六按第 7 月安流月命宫。FPX-002-A 代入 (3 − 1 + 0 + 7) mod 12 = 9，流月命宫在索引 9。武曲始终在索引 0，本命化权，流月化科。',
      '閏六月十六按第 7 月安流月命宮。FPX-002-A 代入 (3 − 1 + 0 + 7) mod 12 = 9，流月命宮在索引 9。武曲始終在索引 0，本命化權，流月化科。')],
    [w.demos[4],t(
      'For FPX-034-A, Venus is 6.000308334° from a sextile to natal Saturn. It rounds to 6.000° but misses the inclusive 6° limit. Three records would flip if rounded first. Both sides of FPX-034 share this angle. FPX-075-B, Mars to the natal Midheaven, gives 6.000411584°.',
      'FPX-034-A 的行运金星与本命土星距精确六分相差 6.000308334°。保留三位小数会显示 6.000°，实际超出 6°。提前舍入会误收 3 行，其中 FPX-034 两边角度相同，FPX-075-B 的火星对本命中天偏差为 6.000411584°。',
      'FPX-034-A 的行運金星與本命土星距精確六分相差 6.000308334°。取到小數第三位會顯示 6.000°，實際超出 6°。先四捨五入會誤收 3 筆，其中 FPX-034 兩側角度相同，FPX-075-B 的火星對本命中天偏差為 6.000411584°。')],
    [w.demos[5],t(
      'In FPX-003-A, retrograde Saturn approaches a square to the natal Moon and moves away from a square to natal Saturn. The angles are 85.267505463° and 94.999261068°. The signed errors have opposite signs, so the same speed produces opposite rates of change. Compare lines 496 and 499 of transit_aspects.jsonl.',
      'FPX-003-A 中，同一颗逆行土星正接近与本命月亮的四分相，同时远离与本命土星的四分相。夹角分别为 85.267505463° 和 94.999261068°。带符号偏差一正一负，速度相同，偏差变化率方向相反。可核对 transit_aspects.jsonl 第 496、499 行。',
      'FPX-003-A 中，同一顆逆行土星正接近與本命月亮的四分相，同時遠離與本命土星的四分相。夾角分別為 85.267505463° 和 94.999261068°。帶正負號的偏差一正一負，速度相同，偏差變化率方向相反。可核對 transit_aspects.jsonl 第 496、499 筆。')],
  ]
}

export function coverage(w) {
  const {t}=w
  return [
    t('168 synthetic pairs give 336 endpoints, spanning 232 distinct UTC birth instants. Only 48 endpoints include a published time zone. The other 288 use their recorded offsets. No location or clock is inferred.',
      '168 对合成记录共有 336 个端点，对应 232 个不同的出生瞬间。只有 48 个端点附有时区，其余 288 个用记录中的偏移，不推测地点或时刻。',
      '168 對合成紀錄共有 336 個端點，對應 232 個不同的出生瞬間。僅 48 個端點附有時區，其餘 288 個採用記錄的時差，不推測地點或時刻。'),
    t('BaZi compares nominal civil labels at the fixed target. The year changes at Li Chun using UTC+08:00. The first onset comes from the engine. Later boundaries use ten-year anniversaries. At birth second 00, 300 endpoints have started, 32 are waiting and 4 are unavailable.',
      '八字按固定查询时刻的民用时间标签比较，以 UTC+8 的立春分年。首运取引擎结果，之后按十周年递推。出生秒为 00 时，300 例已起运，32 例尚未起运，4 例无法计算。',
      '八字以固定查詢時刻的民用時間標示比較，依 UTC+8 的立春分年。首運採用引擎結果，之後按十週年推算。出生秒數為 00 時，300 例已起運，32 例尚未起運，4 例無法計算。'),
    t('In birth_seconds, 19,920 of 20,160 candidates have a calculated onset. The pillars stay constant within each synthetic minute. The other three tables fix the birth second at 00. Zi Wei has 6,720 marks across five layers. The decade layer uses the childhood rule on 26 charts.',
      '出生秒表的 20,160 行中，19,920 行能算起运。同一分钟内四柱不变。其他三表把出生秒固定为 00。紫微五层共有 6,720 条四化，其中 26 个端点的大限按童限处理。',
      '出生秒數表的 20,160 筆中，19,920 筆能算出起運。同一分鐘內四柱不變。其餘三表把出生秒數固定為 00。紫微五層共有 6,720 筆四化，其中 26 個端點的大限採用童限。'),
    t('The 332 complete minutes contain 19,588 adjacent second pairs. The onset is 1 second later in 18,942 pairs, 3,599 seconds earlier in 574 and 3,601 seconds later in 72. See FPX-001-A, seconds 06 and 07, at birth_seconds.jsonl lines 7 and 8.',
      '332 个完整分钟内有 19,588 组相邻秒。起运推后 1 秒的有 18,942 组，提前 3,599 秒的有 574 组，推后 3,601 秒的有 72 组。最后一种可查 FPX-001-A 第 06 秒和 07 秒，对应 birth_seconds.jsonl 第 7、8 行。',
      '332 個完整分鐘內有 19,588 組相鄰秒數。起運延後 1 秒的有 18,942 組，提早 3,599 秒的有 574 組，延後 3,601 秒的有 72 組。最後一種可查 FPX-001-A 第 06 秒和 07 秒，對應 birth_seconds.jsonl 第 7、8 筆。'),
    t('Zi Wei uses the target date as supplied. This Zhongzhou chart uses OpenFate Zi Wei 0.3.0 and iztro 2.5.8. With the split-month setting, day 16 starts the half of the leap month that counts toward the next month. The layer branch may differ from the natal branch at the Life seat.',
      '紫微按所给日期计算，使用 OpenFate Zi Wei 0.3.0 的中州盘和 iztro 2.5.8。此处采用闰月分半法，十六日起按下一个月取位。本层干支中的地支可能与本层命宫所在的本命宫支不同。',
      '紫微依指定日期計算，採用 OpenFate Zi Wei 0.3.0 的中州盤及 iztro 2.5.8。這裡將閏月分成兩半，從十六日起按次月安宮。本層干支的地支可能與該層命宮所在的本命宮支不同。'),
    t('The Western table holds 40,320 pairs at one instant. Of these, 5,062 are applying and 4,980 separating. The other 30,278 have no in-orb phase. The viewer reconstructs published fields locally. It does not calculate a new ephemeris. These examples cannot identify individuals or validate predictions.',
      '西占表只取一个瞬间，共 40,320 行。其中 5,062 行入相，4,980 行出相，另 30,278 行超出容许度。浏览器在本机还原公开字段，不独立编算星历，不能据此识别个人或证明预测效果。',
      '西洋占星表只取一個瞬間，共 40,320 筆。其中 5,062 筆入相，4,980 筆出相，另 30,278 筆超出容許度。瀏覽器在本機還原公開欄位，不另行編算星曆，無法據此辨認個人或驗證預測成效。'),
  ]
}

export function resources(w,data,site,canonical) {
  const {t}=w, links=fileLinks(data)
  return [
    [w.archive+' · FatePal-Timing.zip · 43.8 MB',links.zip],
    [t('Dataset release','数据版本','資料版本')+' · '+data.release,links.release],
    [t('Synthetic birth inputs','合成输入','合成輸入'),links.source+'data/pairs.jsonl'],
    [t('Birth-second calculation','出生秒计算','出生秒數計算'),links.source+'src/bazi-second.mjs'],
    [t('Cycle calculation','起运计算','起運計算'),links.source+'src/luck-cycle.mjs'],
    [t('Zi Wei layers','紫微时间层','紫微時間層'),links.source+'src/ziwei-timing.mjs'],
    [t('Transit calculation','行运计算','行運計算'),links.source+'src/transit-aspects.mjs'],
    [t('Source credits','计算署名','計算來源'),links.source+'NOTICE.md'],
    [t('Try another target date','自选日期对照','自選日期比較'),site+prefixes[w.index]+'date-study/'],
    [t('Chart Lab home','Chart Lab 首页','Chart Lab 首頁'),site],
    [t('Markdown edition','Markdown 版本','Markdown 版本'),canonical+'index.md'],
  ]
}


function appendix(w,data) {
  const {t}=w
  const how=t('Four charts have yet to reach the first onset. Six stay in row 1 until September. All ten look one row ahead if read by year alone. The final column gives the next nominal boundary at birth second 00.',
    '有 4 例尚未起运，另 6 例到 9 月才结束第一步。按年份查表都会提前一步。最后一列为出生秒固定在 00 时的下一次起运或交运时刻。',
    '有 4 例尚未起運，另 6 例要到 9 月才結束第一步。只看年份都會提前一步。最後一欄是出生秒數設為 00 時的下一次起運或交運時刻。')
  const title=t('Where do the two methods disagree?','哪 10 例按年查表会提前一步？','哪 10 例只看年份會提早一步？')
  const labels=[t('Sample','样例','範例'),t('Year','年表','年表'),t('At target','查询日','查詢日'),t('Next start','下一分界','下一分界')]
  const rows=data.disagreements.map(i=>{
    const [[e]]=restore(data,i)
    const next=yearBoundary(e.first_onset,10*(e.cycle_index??0))
    return [e.endpoint_id,e.cycle_table[e.year_cycle_index-1].pair,e.active_cycle??t('Waiting','未起运','未起運'),next,line(i,0)]
  })
  const locate=href=>{
    const s=parseRoute(href),{table,sub}=selectRow(restore(data,s.i),s)
    const n=line(s.i,table,sub)
    return {href,id:key(s.i).endpoint_id,where:names[table]+'.jsonl · '+w.line(n),n}
  }
  const more={
    1:locate('#FPX-001-A/seconds/07'),
    4:locate('#FPX-075-B/transit/Mars/Midheaven'),
    5:locate('#FPX-003-A/transit/Saturn/Saturn'),
  }
  const cases=notes(w,data).map(([title,body],i)=>({title,body,...locate(presets[i]),extra:more[i]}))
  const navigate=t('Open Browse to find a record by file and line. For example, line 59 in ziwei_layers.jsonl opens the monthly Ke mark for FPX-002-A. In a chart, the A/B comparison keeps the same selection on both sides, even when the row order changes.',
    '展开“筛选样例”，选择文件并输入行号。例如 ziwei_layers.jsonl 第 59 行对应 FPX-002-A 的流月化科。使用 A/B 对照时，两侧保持同一选择条件，排序不同也能核对同一组星体。',
    '展開「篩選範例」，指定檔案並輸入資料列號。例如 ziwei_layers.jsonl 第 59 筆對應 FPX-002-A 的流月化科。A/B 比較沿用相同條件，即使排序不同，也能核對同一組星體。')
  const formats=t('The ZIP contains UTF-8 JSON Lines and Parquet, plus FIELDS.md, provenance.json and a verifier. Cite the version, file, one-based line number and endpoint ID. To share a row, include its table key, the credits and a description of any changes.',
    '压缩包包含 UTF-8 JSON Lines 与 Parquet，另附 FIELDS.md、provenance.json 和验证程序。引用时写明版本、文件名、行号（从 1 起）与端点编号。分享单行时请附表内键、署名和改动说明。',
    '壓縮檔內含 UTF-8 JSON Lines 與 Parquet，另附 FIELDS.md、provenance.json 及驗證程式。引用時請註明版本、檔名、資料列號（從 1 起）和端點編號。分享單筆資料時，請附上表內鍵值、署名及修改說明。')
  const credits=t('Data and explanations adapted for this viewer','数据与说明经整理用于本浏览器','資料與說明經整理後用於本瀏覽器')+
    ' · FatePal contributors, OpenFate Engineering, OpenFate, SylarLong & iztro contributors, 6tail, Donald Cross.'
  return {how,title,labels,rows,cases,formats,credits,navigate}
}

export function catalogue(w,data,site,canonical) {
  const {t}=w, a=appendix(w,data)
  return `<section id="examples" class="reference">
    <h2>${w.quick}</h2><p class="guide control">${a.navigate}</p>
    <div class="examples">${a.cases.map(({title,body,href,where,id,extra},i)=>`<details>
      <summary><span>0${i+1}</span>${title} ${icon('detail')}</summary>
      <p>${body}</p><div class="citation"><span>${where}</span>
        <a class="control" data-preset href="${href}">${id} ${icon('right',16)}</a>
        ${extra?`<a class="control" data-preset href="${extra.href}">${extra.id} · L${extra.n} ${icon('right',16)}</a>`:''}
      </div>
    </details>`).join('')}</div>
    <h2>${a.title}</h2><p>${a.how}</p>
    <div class="list"><table><thead><tr>${a.labels.map(l=>`<th scope="col">${l}</th>`).join('')}</tr></thead>
    <tbody>${a.rows.map(([id,year,live,date,n])=>`<tr>
      <th scope="row"><a data-preset class="control" href="#${id}/cycle">${id}</a><span class="static-other">${id}</span> <small>L${n}</small></th>
      <td>${year}</td><td>${live}</td><td>${date}</td></tr>`).join('')}</tbody></table></div>
    <p class="note">L · endpoints.jsonl · ${t('one-based lines','行号从 1 开始','資料列號從 1 起算')}</p>
    </section>
    <section id="sources" class="sources">
    <div><h2>${w.source}</h2>${coverage(w).map(p=>`<p>${p}</p>`).join('')}<p>${a.formats}</p></div>
    <div class="resources">${resources(w,data,site,canonical).map(([title,url],i)=>`<a href="${esc(url)}">${title} ${icon(i?'external':'down',17)}</a>`).join('')}
    <div class="checksum">SHA-256 · FatePal-Timing.zip<br>${data.archiveHash}</div></div></section>
    <footer><p>${a.credits} <a href="${license}">CC BY 4.0</a> · ${t('Code','代码','程式碼')} MIT</p>
      <details><summary>${t('Attribution and licenses','署名与许可','署名及授權')} ${icon('detail')}</summary>
      <pre tabindex="0">${esc(data.licenses+'\n'+data.software)}</pre></details></footer>`
}

export function markdown(w,data,site,canonical,urls,languageLabels) {
  const {t}=w, a=appendix(w,data)
  const lines=[
    '# '+w.title,'',w.pageTitle+t('.','。','。'),'',w.description,'',
    '['+t('Open explorer','打开数据浏览器','開啟資料瀏覽器')+']('+canonical+') · '+
    urls.map((url,i)=>'['+languageLabels[i]+']('+url+'index.md)').join(' · '),'',
    w.badge+' · '+data.release+' · '+w.date+' 2025-08-09 12:00:00 UTC+08:00 · 04:00 UTC','',
    '## '+w.quick,'',a.navigate,'',
  ]
  for (const {title,body,href,where,id,extra} of a.cases) {
    lines.push('### '+title,'',body,'','['+id+' · '+where+']('+canonical+href+')','')
    if(extra)lines.push('['+extra.id+' · '+extra.where+']('+canonical+extra.href+')','')
  }
  lines.push('## '+a.title,'',a.how,'','| '+a.labels.join(' | ')+' |','| --- | --- | --- | --- |')
  for (const [id,year,live,date,n] of a.rows) lines.push('| ['+id+' · L'+n+']('+canonical+'#'+id+'/cycle) | '+year+' | '+live+' | '+date+' |')
  lines.push('','L · endpoints.jsonl · '+t('one-based lines','行号从 1 开始','資料列號從 1 起算'),'',
    '## '+w.source,'',...coverage(w).flatMap(x=>[x,'']),a.formats,'',
    ...resources(w,data,site,canonical).slice(0,-1).map(([title,url])=>'- ['+title+']('+url+')'),'',
    'SHA-256 · FatePal-Timing.zip','',data.archiveHash,'',
    'timing-v1.0.0 · '+data.commit,'',a.credits+' [CC BY 4.0]('+license+') · '+t('Code','代码','程式碼')+' MIT','')
  return lines.join('\n')
}

