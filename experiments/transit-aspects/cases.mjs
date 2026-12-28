// Public synthetic birth records and explicit target instants only.
import { cases } from '../../src/cases.mjs'
function repeatedTargets(id,natal) {
  const pair = cases.find((x) => x.id === id)
  return Object.freeze([pair.a,pair.b].map(({ date,time,offset }) =>
    Object.freeze({ date,time,offset,timeZone:pair.zone,transit:'Moon',natal,aspect:'square' })))
}

export const morning = Object.freeze({
  date:'1995-06-15', time:'09:37', gender:'female', longitude:120, latitude:30,
  offset:8, solar:false, midnight:false,
})
export const afternoon = Object.freeze({ ...morning, time:'13:37' })
export const sharedTime = Object.freeze({ date:'2002-12-01', time:'13:00', offset:8 })
export const sunJupiter = Object.freeze({
  startUtcDate:'2002-12-01', endUtcDate:'2002-12-02',
  transit:'Sun', natal:'Jupiter', aspect:'conjunction',
})
export const zeroSun = Object.freeze({
  startUtcDate:'2024-03-20', endUtcDate:'2024-03-21',
  transit:'Sun', natal:'Saturn', aspect:'conjunction', boundary:'orb', orb:6,
})
export const plutoUranus = Object.freeze({
  startUtcDate:'2023-01-01', endUtcDate:'2025-01-01',
  transit:'Pluto', natal:'Uranus', aspect:'conjunction',
})
export const foldTargets = repeatedTargets('FPX-049','Saturn')
export const phaseTargets = repeatedTargets('FPX-071','Midheaven')
export const station = Object.freeze({
  date:'2024-12-08', time:'00:00', offset:0, transit:'Neptune', natal:'Pluto', aspect:'trine',
})
export const spring = Object.freeze({ date:'2024-02-04', time:'16:27:07', offset:8 })
export const edge = (second) => ({
  date:'2024-03-20', time:'12:08:' + second, offset:0, transit:'Sun', natal:'Saturn', aspect:'conjunction',
})
