// SPDX-License-Identifier: MIT
// A reversible encoding of one fixed synthetic package. No birth input or ephemeris.
// The index builder compares the decoded objects with every original JSONL record.
export const names = ['endpoints', 'birth_seconds', 'ziwei_layers', 'transit_aspects']
export const widths = [1, 60, 20, 120]
export const layers = ['natal', 'decadal', 'age', 'yearly', 'monthly']
export const marks = ['祿', '權', '科', '忌']
export const targets = ['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto']
export const points = [...targets,'Ascendant','Midheaven']
const angles = { conjunction:0, sextile:60, square:90, trine:120, opposition:180 }
const branches = [...'寅卯辰巳午未申酉戌亥子丑']
const titles = '命宮 父母 福德 田宅 官祿 僕役 遷移 疾厄 財帛 子女 夫妻 兄弟'.split(' ')
export const pad = x => String(x).padStart(2,'0')
export const line = (i, table, offset = 0) => i * widths[table] + offset + 1
const unpackStars = stars => stars.map(s => ({ name:s[0], transformation:s[1] ?? null }))

export function key(i) {
  const pair_id = 'FPX-' + String((i >> 1) + 1).padStart(3, '0')
  const side = i % 2 === 0 ? 'A' : 'B'
  return { endpoint_id:pair_id+'-'+side, pair_id, side }
}

export function endpoint(data, i) {
  const {fields, rows} = data
  const [flat, z, sky, cycles] = rows[i]
  const base = Object.fromEntries(fields.map((name,j)=>[name,flat[j]]))
  const table = cycles?.slice(1).map((pair,j)=>({
    index:j+1, pair, start_year:cycles[0]+10*j, end_year:cycles[0]+10*j+9,
  })) ?? null
  const [lifePalaceIndex,bodyPalaceIndex,raw] = data.palaces[z]
  const palaces = raw.map(([stem,age,major,minor],index)=>({
    index, name:titles[(index-lifePalaceIndex+12)%12], branch:branches[index], stem,
    decadeAges:[age,age+9], majorStars:unpackStars(major), minorStars:unpackStars(minor),
  }))
  const positions = targets.map((body,j)=>({body,longitude:sky[j]}))
  const natal = {positions,angles:{ascendant:sky[10],midheaven:sky[11]}}
  const {in_orb_count,...rest} = base
  return { ...key(i), ...rest, cycle_table:table, ziwei:{lifePalaceIndex,bodyPalaceIndex,palaces}, natal, in_orb_count }
}

export function birthRows(data, i, e) {
  const [jie,jie_utc,forward,initial,runs] = data.rows[i][4]
  const available = e.cycle_status === 'CALCULATED'
  let run_index = 0
  return Array.from({ length:60 }, (_,second)=>{
    if (second === runs[run_index+1]?.[0]) run_index++
    const [start,years,months,days,hours,at,engine_start_age] = runs[run_index]
    const suffix = pad(second)
    const local = e.birth_date+'T'+e.birth_time+':'+suffix
    const utc = e.birth_utc.slice(0,17)+suffix+'Z'
    const interval = available ? initial + (forward ? -second : second) : null
    return {
      ...key(i), second, run_index, local, utc, pillar_clock:e.solar ? e.pillar_clock : local,
      pillars:e.pillars, status:e.cycle_status, reason:e.cycle_reason, jie, jie_utc,
      interval_seconds:interval, remainder_seconds:available ? interval%30 : null, forward,
      years, months, days, hours, onset:at===null ? null : at+suffix,
      first_cycle:e.cycle_table?.[0].pair ?? null, engine_start_age,
    }
  })
}

export function layerRows(data, i, e) {
  const {palaces} = e.ziwei
  const carriers = new Map()
  for (const p of palaces) for (const list of ['majorStars','minorStars']) {
    p[list].forEach((star,j) => carriers.set(star.name, {
      index:p.index, natal_mark:star.transformation, path:'/palaces/'+p.index+'/'+list+'/'+j,
    }))
  }
  const {reference} = data
  return data.rows[i][5].flatMap(([seat_index,layer_pair,state,proof],k)=>{
    const seat = palaces[seat_index]
    const [rule,s] = Object.entries(reference.heavenlyStems).find(([,v])=>v.stem===layer_pair[0])
    return s.mutagen.map((star_key,j)=>{
      const star = reference.stars[star_key]
      const {index:star_index,natal_mark,path} = carriers.get(star)
      return {
        ...key(i), target_date:reference.target.date, nominal_age:e.nominal_age, layer:layers[k], state,
        layer_pair, seat_index, seat_name:seat.name, seat_branch:seat.branch, seat_ref:'/palaces/'+seat_index,
        proof_json:JSON.stringify(proof), mark:marks[j], star, star_key, star_index,
        natal_palace:palaces[star_index].name, layer_palace:titles[(star_index-seat_index+12)%12],
        natal_mark, star_ref:path+'/name', natal_mark_ref:path+'/transformation',
        rule_ref:'/heavenlyStems/'+rule+'/mutagen/'+j,
      }
    })
  })
}

// The five-angle selection and signed error follow FatePal src/transit-aspects.mjs.
// This snapshot has no exact ties, stationary speeds or zero errors.
export function aspectRows(data, i) {
  const {transit:sky, target} = data.reference
  const target_utc = sky.instant.replace('.000Z','Z')
  const rows = []
  for (const [j,p] of sky.positions.entries()) for (const [n,natal] of points.entries()) {
    const natal_deg = data.rows[i][2][n]
    const delta = (((p.longitude-natal_deg+180)%360+360)%360)-180
    const separation_deg = Math.abs(delta)
    let type='conjunction', error=separation_deg
    for (const [name,angle] of Object.entries(angles)) {
      const distance=Math.abs(separation_deg-angle)
      if (distance<error) { error=distance; type=name }
    }
    const signed = delta - (delta<0 ? -angles[type] : angles[type])
    const rate = Math.sign(signed)*p.speedDegPerDay
    const in_orb = error <= target.orb
    const prefix = '/transit/positions/'+j+'/'
    const ref = n<10 ? '/natal/positions/'+n+'/longitude' : '/natal/angles/'+natal.toLowerCase()
    rows.push({
      ...key(i), row_index:0, target_utc, transit:p.body, natal, aspect:type, angle_deg:angles[type],
      transit_deg:p.longitude, natal_deg, separation_deg, signed_error_deg:signed, deviation_deg:error,
      margin_deg:target.orb-error, in_orb, nearest_tie:false, motion:p.motion, speed_deg_day:p.speedDegPerDay,
      orb_rate_deg_day:rate, trend:rate<0 ? 'closing' : 'opening',
      phase:in_orb ? (rate<0 ? 'applying' : 'separating') : null,
      refs:[prefix+'longitude',ref,prefix+'speedDegPerDay'],
    })
  }
  rows.sort((a,b)=>a.deviation_deg-b.deviation_deg)
  rows.forEach((r,j)=>{ r.row_index=j })
  return rows
}

export function restore(data, i) {
  if (!Number.isInteger(i) || i<0 || i>=data.rows.length) throw RangeError('Unknown synthetic endpoint.')
  const e=endpoint(data,i)
  return [[e],birthRows(data,i,e),layerRows(data,i,e),aspectRows(data,i)]
}
