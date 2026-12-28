// Decorative horizon. The scale is ornamental and never represents a user's chart.
export const mark = `<svg width="37" height="37" viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#183f35"/><circle cx="20" cy="20" r="13" stroke="#84ad9d"/><path d="M20 4 23 17 36 20 23 23 20 36 17 23 4 20 17 17Z" fill="#f8d998"/><circle cx="20" cy="20" r="3" fill="#1d5647"/><circle cx="29" cy="11" r="1.7" fill="#e9f3e7"/></svg>`
export function sky() {
  const ridges = [
    'M9 149 40 134 53 129 65 132 81 124 93 126 113 117 121 120 139 115 158 100 165 100 181 93 199 102 206 99 219 105 243 87 254 91 262 88 277 100 286 101 306 112 324 108 351 98 383 104 404 96 417 100 439 92 447 94 472 83 516 98',
    'M13 150 57 145 76 140 108 146 122 139 135 139 145 134 162 131 174 124 188 126 205 116 220 120 238 117 256 126 271 120 291 122 309 107 323 107 337 95 361 82 373 85 395 71 407 75 425 69 448 80 456 76 475 92 497 95 518 111',
    'M62 155 92 147 111 148 141 136 161 138 187 123 199 123 225 106 252 118 280 130 302 128 326 134 352 124 386 118 395 111 418 110 428 105 441 106 466 98 501 104',
    'M206 163 233 161 272 152 291 152 313 145 332 142 342 136 354 136 375 129 389 131 407 126 428 127 443 120 464 119 486 108 508 113',
  ]
  const colors = ['#bbcfc0', '#96b5a8', '#709c8a', '#396f60']
  const tick = Array.from(
    { length: 96 },
    (_, i) =>
      `<path transform="rotate(${i * 3.75} 284 110)" d="M284 10v${i % 8 === 0 ? 10 : i % 4 === 0 ? 7 : 3}"/>`,
  ).join('')
  const stars = [
    [58, 87],
    [104, 69],
    [154, 79],
    [219, 49],
    [257, 59],
    [305, 33],
    [348, 55],
    [383, 48],
    [403, 22],
    [453, 39],
  ]
  const star = (x, y, s) =>
    `<path d="M${x} ${y - s}l${s * 0.22} ${s * 0.78} ${s * 0.78} ${s * 0.22} -${s * 0.78} ${s * 0.22} -${s * 0.22} ${s * 0.78} -${s * 0.22} -${s * 0.78} -${s * 0.78} -${s * 0.22} ${s * 0.78} -${s * 0.22}Z" fill="#94572b"/>`
  return `<svg class="landscape" aria-hidden="true" viewBox="0 0 520 193" fill="none">
 <defs><linearGradient id="mist"><stop stop-color="white" stop-opacity="0"/><stop offset=".23" stop-color="white"/><stop offset=".78" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
 <linearGradient id="rise" x2="0" y2="1"><stop stop-color="#de8c56"/><stop offset="1" stop-color="#efc992"/></linearGradient>
 <linearGradient id="water" x2="0" y2="1"><stop stop-color="white"/><stop offset=".78" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
 <mask id="fade"><rect width="520" height="193" fill="url(#mist)"/></mask><mask id="base"><rect width="520" height="193" fill="url(#water)"/></mask>
 <pattern id="grain" width="7" height="4" patternUnits="userSpaceOnUse"><path d="M0 1h5" stroke="#355747" stroke-width=".45" opacity=".23"/></pattern></defs>
 <g mask="url(#base)"><g stroke="#b29562" stroke-width=".85" opacity=".9"><circle cx="284" cy="110" r="101"/><circle cx="284" cy="110" r="89"/><circle cx="284" cy="110" r="73" stroke-dasharray="1 4"/>${tick}
 <path d="M112 110h359M284 1v179M200 55l168 110M334 23l-99 172" opacity=".5"/></g>
 <circle cx="284" cy="93" r="32" fill="url(#rise)"/><circle cx="284" cy="93" r="38" stroke="#ca8453" stroke-width=".7"/>
 <path d="M${stars.map((x) => x.join(' ')).join('L')}" stroke="#818870" stroke-width=".78"/>
 ${stars.map(([x, y], i) => (i === 3 || i === 5 || i === 8 ? star(x, y, i === 3 ? 9 : 7) : `<circle cx="${x}" cy="${y}" r="2.4" fill="#f7f4e5" stroke="#927040"/>`)).join('')}
 <g mask="url(#fade)">${ridges.map((d, i) => `<path d="${d}V${156 + i * 5}H0Z" fill="${colors[i]}"/><path d="${d}V${156 + i * 5}H0Z" fill="url(#grain)"/>`).join('')}
 <path d="M0 150h355l-43 3-54 4h81l-38 4H159l91 5h-80l61 11H0Z" fill="#f4f3eb"/>
 <g stroke="#386854" stroke-width=".8" opacity=".75"><path d="M10 150h346m-308 5h191m-63 4h73m-161 3h59m56 7h66M181 178h29m23-7h89m-9 7h89m23-58h80M40 95h98m1-6h48M63 100h44"/></g>
 <path d="M244 151h43m-33 3h25m-8 4h-26" stroke="#c18346" stroke-width="1.4"/></g>
 <g stroke="#18483f" stroke-width="1.2"><path d="M122 111q7-3 13 3 3-7 11-7m6-13q5-1 8 4 3-5 9-5"/></g></g></svg>`
}
