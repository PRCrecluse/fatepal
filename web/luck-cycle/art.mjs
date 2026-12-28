// A decorative calendar arc, not a scale or a chart of the entered time.
export { mark } from '../personal-report/sky.mjs'
export function landscape() {
  const ticks = Array.from({ length: 73 }, (_, j) =>
    `<path transform="rotate(${j * 2.5 - 90} 278 138)" d="M278 9v${j % 6 ? 4 : 13}"/>`).join('')
  const labels = [...'子丑寅卯辰巳午未申酉戌亥'].map((s, j) => {
    const angle = (j * 15 + 7.5) * Math.PI / 180
    return `<text x="${(278 - Math.cos(angle) * 109).toFixed(2)}" y="${(142 - Math.sin(angle) * 109).toFixed(2)}">${s}</text>`
  }).join('')
  return `<svg class="season" aria-hidden="true" viewBox="0 0 480 176" fill="none">
<defs><linearGradient id="dawn" x2="0" y2="1"><stop stop-color="#d77948"/><stop offset="1" stop-color="#f4ca7f"/></linearGradient>
<linearGradient id="haze" x2="1" y2="0"><stop stop-color="white" stop-opacity="0"/><stop offset=".18" stop-color="white"/><stop offset=".89" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
<mask id="horizon"><rect width="480" height="176" fill="url(#haze)"/></mask></defs>
<g stroke="#bba36f" stroke-width=".85"><path d="M149 138a129 129 0 0 1 258 0M154 138a124 124 0 0 1 248 0M183 138a95 95 0 0 1 190 0"/>${ticks}</g>
<g font-family="serif" text-anchor="middle" font-size="12" fill="#906330">${labels}</g>
<circle cx="278" cy="103" r="39" fill="url(#dawn)"/><circle cx="278" cy="103" r="45" stroke="#c78d53" stroke-width=".85"/>
<g mask="url(#horizon)">
<path fill="#c3d3c7" d="M0 112 31 99 47 104 57 98 78 103 91 96 112 89 124 94 147 82 159 84 186 97 198 93 229 109 251 103 299 118 329 104 355 94 371 100 403 76 420 82 434 78 480 100V135H0Z"/>
<path fill="#92b4a7" d="M0 139 27 121 40 114 56 117 71 106 88 109 108 98 138 113 153 109 169 119 189 112 210 99 235 110 251 112 275 124 303 114 320 116 345 102 362 109 379 103 408 112 432 99 464 105 480 90V139Z"/>
<path fill="#598b77" d="M0 130 39 126 62 129 92 118 112 122 133 110 158 118 174 130 199 125 228 135 258 136 273 139H0ZM289 139 323 127 353 123 393 98 416 104 435 101 480 123V139Z"/>
<path fill="#225d51" d="M0 151 33 143 62 134 83 135 104 129 113 131 128 123 147 130 175 137 217 142 159 144 133 149ZM318 146 357 138 390 126 408 127 446 112 479 119V153Z"/>
<g stroke-linecap="round"><path d="M18 156h142m14-5h45m-99 11h87m16-16h15m-70 22h69m89-13h147m-176 9h87m-29-16h106M233 155h7" stroke="#759d8a"/>
<path d="M229 143h90m-73 4h55m-32 4h21m-40 3h39m-19 5h19m-31 4h22m-4 5h10" stroke="#c68240"/></g></g>
<path d="M72 74q8-4 14 2 4-7 12-7m4-10q5-2 10 3 2-5 10-5m-11 19q5-2 9 2 3-5 8-5" stroke="#366555" stroke-width="1.55" stroke-linecap="round"/></svg>`
}
