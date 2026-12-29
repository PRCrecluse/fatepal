// SPDX-License-Identifier: MIT
import {esc} from './common.mjs'
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const ray=(x,y,s=5)=>`<path d="M${x-s} ${y}Q${x} ${y} ${x} ${y-s}Q${x} ${y} ${x+s} ${y}Q${x} ${y} ${x} ${y+s}Q${x} ${y} ${x-s} ${y}Z"/>`
const polar=(a,r,c=120)=>[c+r*Math.sin(a*Math.PI/180),c-r*Math.cos(a*Math.PI/180)].map(v=>+v.toFixed(3))
const from=(a,r)=>polar(a,r).join(' ')
const line=(a,b,css)=>`<path class="${css}" d="M${a}L${b}"/>`
const paths={
  find:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14m5 12 6 6',
  next:'m9 5 7 7-7 7', prev:'m15 5-7 7 7 7', right:'M4 12h16m-6-6 6 6-6 6',
  down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  external:'M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5M13 4h7v7M9 15 20 4',
  link:'M9 15l6-6M8.5 10 6 12.5a4 4 0 1 0 5.5 5.5l2.5-2.5M10 8.5 12.5 6a4 4 0 1 1 5.5 5.5L15.5 14',
  index:'M8 5h12M8 12h12M8 19h12M3 5h1M3 12h1M3 19h1',
  seconds:'M12 5a8 8 0 1 0 .001 16A8 8 0 0 0 12 5Zm0 4v4l3 2M10 2h4m4 5 2-2',
  cycle:'M3 5h18v15H3zm4-3v6m10-6v6M3 10h18m-14 5h3m4 0h3',
  ziwei:'M3 3h18v18H3zm5 0v18m8-18v18M3 8h18M3 16h18',
  transit:'M21 12a9 9 0 1 1-9-9M4 17l12-4 3-8M21 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
  detail:'m5 9 7 7 7-7',
  minus:'M5 12h14', plus:'M5 12h14M12 5v14',
}
export const icon=(name,n=18)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
export const seal=`<svg viewBox="0 0 40 40" aria-hidden="true" width="36" height="36"><circle cx="20" cy="20" r="18" fill="#114f42"/><g stroke="#f9e9b3" stroke-width=".9" fill="none">${repeat(4,i=>`<ellipse cx="20" cy="20" rx="6.8" ry="14" transform="rotate(${i*45} 20 20)"/>`)}</g><g fill="#fff8de">${ray(20,20,12)}</g></svg>`
export const dial=`<svg class="dial" width="126" height="126" aria-hidden="true" viewBox="0 0 240 240"><g fill="none" stroke="#a59a70"><circle cx="120" cy="120" r="106"/><circle cx="120" cy="120" r="82"/><circle cx="120" cy="120" r="58" stroke-dasharray="1 5"/>
${repeat(60,i=>line(from(i*6,101),from(i*6,i%5?96:87),''))}
<path d="M120 6v228M6 120h228" stroke-width=".8" opacity=".7"/>
<ellipse cx="120" cy="120" rx="116" ry="37" transform="rotate(-36 120 120)" stroke="#386655" stroke-width="1.7"/>
<circle cx="120" cy="120" r="31" fill="#c99043" stroke="#886a3e"/>
<circle cx="120" cy="120" r="37" stroke="#c99043"/><circle cx="183" cy="68" r="10" fill="#165846" stroke="#fffaf0" stroke-width="4"/>
<g fill="#165846" stroke="none">${ray(65,69,15)}${ray(181,159,13)}</g></g></svg>`

export function timeline(boundary) {
  const start=Date.UTC(2025,0,1), end=Date.UTC(2026,0,1)
  const x=d=>+(1000*(d-start)/(end-start)).toFixed(4)
  const now=x(Date.UTC(2025,7,9,12))
  const gate=boundary ? x(Date.parse(boundary.replace(' ','T')+'Z')) : null
  const inside=gate!==null&&gate>=0&&gate<=1000
  return `<svg aria-hidden="true" class="track" preserveAspectRatio="none" viewBox="0 0 1000 42">
    <rect x="0" width="1000" y="12" height="18" rx="5" fill="#bbd9c8"/>
    ${inside?`<path d="M${gate} 12H996Q1000 12 1000 17V25Q1000 30 996 30H${gate}Z" fill="#efd7a7"/>`:''}
    ${repeat(11,i=>`<path d="M${x(Date.UTC(2025,i+1,1))} 12v18" stroke="#fffdf5" stroke-width="1.7"/>`)}
    <path d="M${now} 2v35" stroke="#115341" stroke-width="4"/>
    <path d="M${now-10} 0h20l-10 11Z" fill="#115341"/>
    ${inside?`<path d="M${gate} 6v34" stroke="#995527" stroke-width="4"/><path d="M${gate-10} 42h20l-10-11Z" fill="#995527"/>`:''}
  </svg><div class="months" aria-hidden="true">${repeat(12,i=>'<span>'+String(i+1).padStart(2,'0')+'</span>')}</div>`
}

export function graph(samples,n) {
  if (!samples[0].onset) return ''
  const at=s=>Date.parse(s.onset.replace(' ','T')+'Z')
  const values=samples.map(at), min=Math.min(...values), span=Math.max(...values)-min
  const height=v=>+(16+57*(v-min)/span).toFixed(2)
  return `<svg viewBox="0 0 600 90" class="bars" aria-hidden="true" preserveAspectRatio="none">
    <path d="M0 10h600M0 40h600M0 70h600" stroke="#dce4d8" stroke-dasharray="2 5"/>
    ${samples.map((s,i)=>`<rect x="${i*10+1}" y="${83-height(values[i])}" width="8" height="${height(values[i])}" rx="1.4" fill="${i===n?'#a55922':s.run_index%2?'#347561':'#7faa93'}"/>`).join('')}
    <path d="M${n*10+5} 3v85" stroke="#9b4e16" stroke-width="2"/></svg>`
}

function ring(face,label) {
  return `<svg class="wheel" viewBox="0 0 240 240" role="img" aria-label="${esc(label)}">
    <circle cx="120" cy="120" r="115" fill="#143f36"/>
    <g fill="none" stroke="#93b8a7"><circle cx="120" cy="120" r="108" opacity=".6"/>
    <circle cx="120" cy="120" r="83" opacity=".55"/>
    ${repeat(60,i=>line(from(i*6,108),from(i*6,i%5?105:100),''))}</g>
    ${face}</svg>`
}
export function wheel(r,label) {
  const a=i=>i*30+15
  const glyphs=[...'寅卯辰巳午未申酉戌亥子丑']
  const center=r.seat_index===r.star_index
  return ring(
    `<g stroke="#94bda6" stroke-width=".75" opacity=".66" fill="none">
      ${repeat(12,i=>line(from(i*30,46),from(i*30,107),''))}
      <circle cx="120" cy="120" r="46"/></g>`+
    glyphs.map((s,i)=>{
      const [x,y]=polar(a(i),65)
      const [nx,ny]=polar(a(i),94)
      const star=i===r.star_index, seat=i===r.seat_index
      return `<g>${star||seat?`<circle cx="${x}" cy="${y}" r="14" fill="${star?'#e8c17c':'#d8f2dc'}" stroke="${center?'#d8f2dc':'none'}" stroke-width="2"/>`:''}
        <text x="${x}" y="${y+5}" class="glyph" fill="${star||seat?'#163d32':'#f0f6e8'}">${s}</text>
        <text x="${nx}" y="${ny+3.7}" fill="#c4dacc">${i}</text></g>`
    }).join('')+
    `<text x="120" y="115" fill="#f7e6bc" class="focus-text">${r.star}</text>
    <text x="120" y="137" fill="#bbddca" class="glyph">${r.mark}</text>`,label)
}

export function orbit(row,label) {
  const a=row.transit_deg,b=row.natal_deg
  const delta=((b-a)%360+360)%360
  const start=from(a,76),end=from(b,76)
  const disc=(angle,r,color,k)=>{
    const [x,y]=polar(angle,r)
    return `<circle cx="${x}" cy="${y}" r="10" fill="${color}"/><text x="${x}" y="${y+4}" fill="#11372c">${k}</text>`
  }
  // Separate radii keep T, N and cardinal labels legible at conjunctions and 0°.
  const cardinal=n=>{
    const [x,y]=polar(n,n%180===0?93:90)
    return `<text fill="#bad7c6" x="${x}" y="${y+4}">${n}°</text>`
  }
  return ring(`<path d="M120 120 L${start}A76 76 0 0 ${delta<180?1:0} ${end}Z" fill="#51786a" opacity=".58"/>
    <path d="M${from(a,76)}L120 120" stroke="#edc180" stroke-width="2"/>
    <path d="M${from(b,72)}L120 120" stroke="#dbfae4" stroke-width="2"/>
    <path d="M${start}A76 76 0 0 ${delta<180?1:0} ${end}" fill="none" stroke="#edc180" stroke-width="2.5"/>
    ${[0,90,180,270].map(cardinal).join('')}
    ${disc(a,75,'#edc180','T')}${disc(b,50,'#dbfae4','N')}
    <circle cx="120" cy="120" r="29" fill="#153f37" stroke="#789989"/>
    <text class="glyph" x="120" y="125" fill="#fff0c8">${row.angle_deg}°</text>`,label)
}
