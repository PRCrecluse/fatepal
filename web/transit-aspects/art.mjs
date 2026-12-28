// Decorative masthead. The quantitative diagram in result.mjs is separate.
export { mark } from '../personal-report/sky.mjs'

export function landscape() {
  const ticks = Array.from({ length:73 },(_,i) =>
    `<path transform="rotate(${i * 2.5 - 90} 262 147)" d="M262 10v${i % 6 ? 4 : 14}"/>`).join('')
  const stars = [[24,82,2],[64,50,2.5],[118,64,3],[151,27,2.5],[177,104,3],[339,58,2],
    [370,28,3],[406,55,2],[426,121,2.5],[452,94,1.5],[77,140,1.5]].map(([x,y,r]) =>
    `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')
  return `<svg class="season" aria-hidden="true" viewBox="0 0 480 176" fill="none">
<defs><linearGradient id="sun" x2=".8" y2="1"><stop stop-color="#f2bc73"/><stop offset="1" stop-color="#cb723e"/></linearGradient>
<linearGradient id="planet" x2=".85" y2="1"><stop stop-color="#8fbdad"/><stop offset="1" stop-color="#154f41"/></linearGradient>
<linearGradient id="haze" x2="1" y2="0"><stop stop-color="white" stop-opacity="0"/><stop offset=".15" stop-color="white"/><stop offset=".9" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
<mask id="horizon"><rect width="480" height="176" fill="url(#haze)"/></mask></defs>
<g mask="url(#horizon)">
<path stroke="#96ac9c" d="M24 82 64 50 118 64 151 27M339 58 370 28 406 55 454 31M426 121 452 94 472 103"/>
<g fill="#557f6d">${stars}</g>
<g stroke="#c3a169" stroke-width=".9"><path d="M125 147a137 137 0 0 1 274 0M131 147a131 131 0 0 1 262 0M149 147a113 113 0 0 1 226 0"/>${ticks}</g>
<g transform="rotate(-14 250 104)" stroke="#699682"><ellipse cx="250" cy="104" rx="224" ry="37"/><ellipse cx="250" cy="104" rx="152" ry="49" stroke-dasharray="4 3"/></g>
<g transform="rotate(9 255 105)" stroke="#bc995f"><ellipse cx="255" cy="105" rx="202" ry="41"/></g>
<circle cx="248" cy="90" r="44" fill="#ebdfbd"/><circle cx="248" cy="90" r="39" fill="url(#sun)"/>
<path d="M19 147H470M91 155H319M135 163H260M312 165H389" stroke="#739786"/>
<path d="M42 142Q77 170 240 121T428 42" stroke="#366a5a"/>
<g transform="rotate(-17 337 89)"><ellipse cx="337" cy="89" rx="42" ry="8" stroke="#397060" stroke-width="2"/>
<circle cx="337" cy="89" r="23" fill="url(#planet)"/><path d="M295 89a42 8 0 0 0 84 0" stroke="#acc3a7" stroke-width="4"/></g>
<circle cx="118" cy="128" r="10" fill="#236352"/><circle cx="124" cy="126" r="8" fill="#f4f3eb"/>
<path d="m192 29 3 10 10 3-10 3-3 10-3-10-10-3 10-3zM403 87l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#aa7339"/>
</g></svg>`
}
