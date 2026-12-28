// MIT · the masthead is decorative. In the live dial, each angle corresponds to a real index.
export const mark = '<svg aria-hidden="true" width="36" height="36" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#183f35"/><circle cx="20" cy="20" r="13" stroke="#84ad9d" fill="none"/><path d="M20 4 23 17 36 20 23 23 20 36 17 23 4 20 17 17Z" fill="#f8d998"/><circle cx="20" cy="20" r="3" fill="#1d5647"/><circle cx="29" cy="11" r="1.7" fill="#e9f3e7"/></svg>'
const icons = {
  lock:'<rect x="5" y="10" width="14" height="11" rx="2.7"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  next:'<path d="m9 5 7 7-7 7"/>',
  back:'<path d="m15 5-7 7 7 7"/>',
  arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
  reset:'<path d="M4 10a8 8 0 1 1 1 6M4 5v5h5"/>',
  pointer:'<path d="m4 4 6 16 3-7 7-3Z"/>',
}
export const icon = (key) => `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`
const each = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('')
const light = (x,y,r,fill) => `<path fill="${fill}" transform="translate(${x} ${y}) scale(${r})" d="M0 -1 .18 -.2 1 0 .18 .2 0 1 -.18 .2 -1 0 -.18 -.2Z"/>`

export function almanac() {
  const ridges = [
    'M6 148 42 139 74 129 86 130 115 113 131 120 164 111 188 99 203 105 243 79 262 89 269 88 287 99 301 101 334 126 355 118 380 119 409 109 465 138 495 148Z',
    'M19 153 52 146 91 132 103 130 142 111 154 113 181 90 195 95 206 93 261 120 272 119 302 105 317 99 338 76 350 82 361 79 392 96 406 111 438 121 490 153Z',
    'M45 153 95 144 148 125 176 121 209 113 232 121 276 136 294 129 318 124 343 111 363 107 386 93 393 94 406 87 427 98 441 119 461 124 495 153Z',
    'M12 153 63 144 87 140 104 133 125 133 147 125 177 112 204 122 242 138 270 145 301 153Z',
  ]
  const colors = ['#c3d4c4','#96b5a7','#78a08f','#4c7869']
  return `<svg class="almanac" viewBox="0 0 500 176" fill="none" aria-hidden="true">
  <defs><linearGradient id="veil"><stop stop-color="#f5f3ea"/><stop offset=".25" stop-color="#f5f3ea" stop-opacity="0"/><stop offset=".78" stop-color="#f5f3ea" stop-opacity="0"/><stop offset="1" stop-color="#f5f3ea"/></linearGradient></defs>
  <g stroke="#bc995e" stroke-width=".9"><path d="M34 141Q237 -81 467 130" stroke-dasharray="1.2 4"/><path d="M145 146a116 116 0 0 1 232 0"/><path d="M137 146a124 124 0 0 1 248 0" opacity=".5"/>
  ${each(41,(i)=>`<path d="M261 30v${i%5?5:11}" transform="rotate(${(i-20)*4} 261 146)"/>`)}</g>
  <path d="M240 47A31 31 0 1 0 291 82 34 34 0 0 1 240 47" fill="#ce9b50"/>
  ${light(269,60,8,'#a1672b')}${light(195,64,5,'#ac783b')}${light(399,53,6,'#9c703c')}${light(103,78,6,'#bc9151')}
  <g fill="#ab8248"><circle cx="132" cy="56" r="2.2"/><circle cx="376" cy="30" r="2"/><circle cx="315" cy="71" r="1.8"/></g>
  ${ridges.map((d,i)=>`<path d="${d}" fill="${colors[i]}"/>`).join('')}
  <path d="M12 153H495M76 158H388M179 163H361" stroke="#6b8a78" stroke-width=".85"/>
  <rect width="500" height="176" fill="url(#veil)"/></svg>`
}

const polar = (idx, radius) => [150 + Math.sin(idx*Math.PI/6)*radius, 150 - Math.cos(idx*Math.PI/6)*radius].map((v) => +v.toFixed(3))
const translate = (idx, radius) => `translate(${polar(idx,radius).join(' ')})`
export function dial(view, selection, w) {
  const { mark, key, other } = selection
  const primary = view.layers[key].index, secondary = view.layers[other].index
  const star = mark.palaceIndex
  const branches = [...'寅卯辰巳午未申酉戌亥子丑']
  return `<svg class="dial" aria-hidden="true" viewBox="0 0 300 300">
  <g fill="none" stroke="#71988c">
  <circle cx="150" cy="150" r="145" opacity=".42"/><circle cx="150" cy="150" r="139" opacity=".5"/>
  <circle cx="150" cy="150" r="95"/><circle cx="150" cy="150" r="78" opacity=".26"/>
  <circle cx="150" cy="150" r="56" stroke="#a8bfb0" stroke-dasharray="1.5 3.5" opacity=".83"/>
  ${each(60,i=>`<path d="M150 11v${i%5===0?8:4}" transform="rotate(${i*6} 150 150)"/>`)}
  ${each(12,i=>`<path d="M150 12v43" transform="rotate(${i*30+15} 150 150)" opacity=".55"/>`)}
  </g>
  ${each(12,(i)=>`<g text-anchor="middle" fill="${i===star?'#ffe0a1':'#e0efe6'}">
    <text x="0" y="5" transform="${translate(i,118)}" font-size="17" font-weight="600">${branches[i]}</text>
    <text x="0" y="4" transform="${translate(i,78)}" font-size="13" font-weight="600">${i}</text>
  </g>`)}
  <g transform="${translate(star,118)}"><rect width="31" height="31" x="-15.5" y="-15.5" rx="9" fill="#ffda95" transform="rotate(45)"/><text fill="#123f35" text-anchor="middle" y="6" font-size="18" font-weight="600">${branches[star]}</text></g>
  <circle transform="${translate(primary,95)}" r="6" fill="#95ead2" stroke="#104638" stroke-width="2"/>
  <circle transform="${translate(secondary,95)}" r="8.5" fill="none" stroke="#f6fff5" stroke-width="2.1"/>
  <g text-anchor="middle" fill="#ffda95">
   <text x="150" y="149" font-size="27" font-weight="600">${w.language==='zh-CN'?w.star(mark):mark.star}</text>
   <text x="150" y="172" font-size="15" fill="#f2f5e8">${branches[star]} · ${star}</text>
  </g>
  ${light(150,117,6,'#d2aa68')}</svg>`
}
