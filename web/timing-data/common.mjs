// SPDX-License-Identifier: MIT
import {key, layers, marks, pad, targets, points, widths, aspectRows} from './restore.mjs'

export const base='https://prcrecluse.github.io/fatepal/'
export const repo='https://github.com/PRCrecluse/fatepal'
export const license='https://creativecommons.org/licenses/by/4.0/'
export const langs=['en','zh-CN','zh-TW']
export const prefixes=['','zh-cn/','zh-tw/']
export const labels=['English','简体中文','繁體中文']
export const tabs=['cycle','seconds','ziwei','transit']
export const markKeys=['lu','quan','ke','ji']
export const init=()=>({i:204,tab:'cycle',second:11,layer:4,mark:2,transit:'Venus',natal:'Saturn'})
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
export const offset=n=>'UTC'+(n<0?'−':'+')+pad(Math.floor(Math.abs(n)/60))+':'+pad(Math.abs(n)%60)
export const stamp=s=>s.replace('T',' ').replace('Z',' UTC')
export const yearBoundary=(date,years)=>{
  const year=Number(date.slice(0,4))+years
  const day=date.slice(5,10)==='02-29' && new Date(Date.UTC(year,2,0)).getUTCDate()===28 ? '02-28' : date.slice(5,10)
  return year+'-'+day+date.slice(10)
}
export const deg=n=>(n>0?'+':'')+n.toFixed(9).replace('-','−')+'°'
export function fileLinks(data) {
  const source=repo+'/blob/'+data.commit+'/'
  return {
    source, release:repo+'/releases/tag/'+data.release,
    zip:repo+'/releases/download/'+data.release+'/FatePal-Timing.zip',
    pair:i=>source+'data/pairs.jsonl#L'+((i>>1)+1),
  }
}
export function indexOfId(value) {
  const match=/^(?:FPX-?)?(\d{1,3})-?([AB])?$/i.exec(value.trim())
  if (!match || +match[1]<1 || +match[1]>168) return -1
  return (+match[1]-1)*2+(match[2]?.toUpperCase()==='B'?1:0)
}
export function parseRoute(hash) {
  const [id,tab='cycle',a,b,...rest]=hash.replace(/^#/,'').split('/')
  const i=indexOfId(id)
  if (i<0 || id!==key(i).endpoint_id || !tabs.includes(tab) || rest.length) return null
  const s={...init(),i,tab}
  if (tab==='cycle') return a===undefined?s:null
  if (tab==='seconds') return /^[0-5]?\d$/.test(a) && b===undefined ? {...s,second:Number(a)} : null
  if (tab==='ziwei') return layers.includes(a)&&markKeys.includes(b)?{...s,layer:layers.indexOf(a),mark:markKeys.indexOf(b)}:null
  return targets.includes(a)&&points.includes(b)?{...s,transit:a,natal:b}:null
}
export function route(s) {
  const suffix={cycle:'',seconds:'/'+pad(s.second),ziwei:'/'+layers[s.layer]+'/'+markKeys[s.mark],transit:'/'+s.transit+'/'+s.natal}
  return '#'+key(s.i).endpoint_id+'/'+s.tab+suffix[s.tab]
}
export function selectRow(group,state) {
  const table=tabs.indexOf(state.tab)
  const sub=[0,state.second,state.layer*4+state.mark,
    group[3].findIndex(r=>r.transit===state.transit&&r.natal===state.natal)][table]
  return {table, sub, record:group[table][sub]}
}
// Source lines are one-based. Within transit_aspects the pair order is per chart.
export function stateForLine(data,table,n) {
  const width=widths[table]
  if (!Number.isInteger(table) || !width || !Number.isInteger(n) || n<1 || n>width*data.rows.length) return null
  const i=Math.floor((n-1)/width), local=(n-1)%width
  const s={...init(),i,tab:tabs[table]}
  if (table===1) return {...s,second:local}
  if (table===2) return {...s,layer:Math.floor(local/4),mark:local%4}
  if (table===3) {
    const r=aspectRows(data,i)[local]
    return {...s,transit:r.transit,natal:r.natal}
  }
  return s
}
export const presets=[
  '#FPX-103-A/cycle','#FPX-002-A/seconds/11','#FPX-049-A/seconds/00',
  '#FPX-002-A/ziwei/monthly/ke','#FPX-034-A/transit/Venus/Saturn',
  '#FPX-003-A/transit/Saturn/Moon',
]
const planets=[
  'Sun 太阳 太陽','Moon 月亮 月亮','Mercury 水星 水星','Venus 金星 金星','Mars 火星 火星',
  'Jupiter 木星 木星','Saturn 土星 土星','Uranus 天王星 天王星','Neptune 海王星 海王星',
  'Pluto 冥王星 冥王星','Ascendant 上升点 上升點','Midheaven 中天 中天',
]
const starNames={
  廉貞:['Lian Zhen','廉贞'],破軍:['Po Jun','破军'],武曲:['Wu Qu'],太陽:['Tai Yang','太阳'],
  天機:['Tian Ji','天机'],天梁:['Tian Liang'],紫微:['Zi Wei'],太陰:['Tai Yin','太阴'],
  天同:['Tian Tong'],文昌:['Wen Chang'],巨門:['Ju Men','巨门'],貪狼:['Tan Lang','贪狼'],
  右弼:['You Bi'],文曲:['Wen Qu'],左輔:['Zuo Fu','左辅'],
}
const houses={
  命宮:['Life','命宫'],父母:['Parents'],福德:['Wellbeing'],田宅:['Property'],官祿:['Career','官禄'],
  僕役:['Friends','仆役'],遷移:['Travel','迁移'],疾厄:['Health'],財帛:['Wealth','财帛'],
  子女:['Children'],夫妻:['Spouse'],兄弟:['Siblings'],
}
export function words(language) {
  const index=langs.indexOf(language)
  const t=(en,cn,tw)=>[en,cn,tw][index]
  const localized=(collection,s)=>t(collection[s][0],collection[s][1]||s,s)
  const topic={
    rollover:t('Day boundary','换日','換日'),solar:t('Solar clock','真太阳时','真太陽時'),
    fold:t('Repeated time','回拨时刻','重複時刻'),hour:t('Hour','时辰','時辰'),
    minutes:t('Minute','分钟','分鐘'),latitude:t('Latitude','纬度','緯度'),longitude:t('Longitude','经度','經度'),
  }
  const phases={
    applying:t('Applying','入相','入相'),separating:t('Separating','出相','出相'),
    outside:t('Outside orb','超出容许度','超出容許度'),closing:t('Closing','趋近','趨近'),opening:t('Opening','远离','遠離'),
    direct:t('Direct','顺行','順行'),retrograde:t('Retrograde','逆行','逆行'),
  }
  const aspects={
    conjunction:t('Conjunction','合相','合相'),sextile:t('Sextile','六分相','六分相'),
    square:t('Square','四分相','四分相'),trine:t('Trine','三分相','三分相'),opposition:t('Opposition','对分相','對分相'),
  }
  return {
    t,index,language,topic,phases,aspects,
    planet:body=>planets[points.indexOf(body)].split(' ')[index],
    star:s=>localized(starNames,s),house:s=>localized(houses,s),
    level:s=>s===null ? t('No mark','无四化','無四化') : t(['Lu','Quan','Ke','Ji'][marks.indexOf(s)],['禄','权','科','忌'][marks.indexOf(s)],s),
    levels:t(['Natal','Decade','Age','Year','Month'],['本命','大限','小限','流年','流月'],['本命','大限','小限','流年','流月']),
    mark:s=>s===null?t('None','无','無'):t(['Lu','Quan','Ke','Ji'][marks.indexOf(s)]+' '+s,'化'+['禄','权','科','忌'][marks.indexOf(s)],'化'+s),
    badge:t('Synthetic data','合成数据','合成資料'),
    title:t('Timing data explorer','时间层数据浏览器','時間層資料瀏覽器'),
    pageTitle:t('Explore 336 synthetic charts across BaZi, Zi Wei and Western astrology','336 个合成命盘的八字起运、紫微四化与西占行运','336 個合成命盤的八字起運、紫微四化與西洋占星行運'),
    description:t('Compare the year table with the actual cycle boundary, inspect each birth second and trace the star or angle behind a result.',
      '核对年表与起运时刻的差别，逐秒查看候选记录，追溯紫微四化和行运相位的计算依据。',
      '核對年表與起運時刻的差異，逐秒查看可能的結果，追溯紫微四化與行運相位的計算依據。'),
    tabNames:t(['BaZi cycle','Seconds','Zi Wei','Transits'],['八字大运','出生秒','紫微四化','行运相位'],['八字大運','出生秒','紫微四化','行運相位']),
    demos:t(['Year vs. actual start','A one-second reversal','Two 01:30s, no onset','One star, two marks','Just outside 6°','One planet, opposite phases'],
      ['年表与起运不同','一秒之差，起运提前','两次 01:30 均缺起运','同一颗星，两种四化','看似 6°，实则超出','同一行运星，入相与出相'],
      ['年表與起運不同','相差一秒，起運提前','兩次 01:30 都缺起運','同一顆星，兩種四化','看似 6°，實際超出','同一行運星，入相與出相']),
    line:n=>t('Line '+n,'第 '+n+' 行','第 '+n+' 行'),
    link:t('Copy link','复制链接','複製連結'), download:t('Save row','保存该行','儲存這筆'),
    zip:t('All four tables','下载四张表','下載四張表'),
    archive:t('Complete dataset','完整数据集','完整資料集'),
    source:t('Sources and limits','来源与局限','來源與限制'),
    quick:t('Worked examples','示例导览','範例導覽'),
    date:t('Target date','查询日期','查詢日期'),
  }
}
