export { mark } from '../personal-report/sky.mjs'

// Decorative dial, independent of the live 60-cell reading.
export function landscape() {
  const ticks = Array.from({length:60},(_,i) =>
    `<path transform="rotate(${i*6} 282 85)" d="M282 10v${i%5?5:12}" stroke-width="${i%5?1:2}"/>`).join('')
  return `<svg class="season" aria-hidden="true" viewBox="0 0 480 174" fill="none">
<defs><linearGradient id="disk" x1=".35" x2=".82" y2="1"><stop stop-color="#f5c478"/><stop offset="1" stop-color="#c9793e"/></linearGradient>
<linearGradient id="haze" x1="0" x2="1"><stop stop-color="white" stop-opacity="0"/><stop offset=".19" stop-color="white"/><stop offset=".91" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
<mask id="horizon"><rect width="480" height="174" fill="url(#haze)"/></mask></defs>
<g mask="url(#horizon)">
<circle cx="125" cy="89" r="35" fill="#ecdcb9"/><circle cx="125" cy="89" r="31" fill="url(#disk)"/>
<path stroke="#c99f61" d="M31 72H161M42 81H174M119 35H233M382 46H455"/>
<path stroke="#739681" d="M8 134Q65 118 111 124T219 115M7 143Q72 130 99 139T214 125M363 104H477M363 114H463M351 124H480"/>
<path d="M0 118 62 95 87 105 150 82 212 124 295 87 375 99 431 64 480 87V147H0Z" fill="#b8cbb7"/>
<path d="M0 142 85 109 144 125 196 103 281 141 366 114 405 120 470 90 480 147H0Z" fill="#5f927e"/>
<path d="M0 152 113 129 161 141 225 116 315 154 401 135 480 143" fill="#296954"/>
<circle cx="282" cy="85" r="81" fill="#f4f3eb" stroke="#bd9457"/>
<circle cx="282" cy="85" r="77" fill="#f8f6ee" stroke="#c4a05e"/>
<circle cx="282" cy="85" r="58" fill="#e8eee3" stroke="#9cb5a0"/>
<g stroke="#51836e">${ticks}</g>
<path stroke="#2d6252" stroke-width="4" stroke-linecap="round" d="M242 72 282 85 249 122"/>
<path stroke="#ba662b" stroke-width="2" d="M280 103 289 18"/>
<circle cx="282" cy="85" r="6" fill="#bf743c"/><circle cx="282" cy="85" r="2" fill="#f5d783"/>
<path stroke="#9eb8a4" d="M20 157H204M103 164H169M347 153H461"/>
<path fill="#a97138" d="m183 24 3 8 8 3-8 3-3 8-3-8-8-3 8-3zM392 18l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>
</g></svg>`
}
