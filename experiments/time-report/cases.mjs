// Synthetic civil times only, never records of people. All range endpoints inclusive.
import { examples } from '../window/examples.mjs'

const day = (id, date, geo, extra = {}) => ({
  id, input: { date, ...geo, gender: 'female', solar: true, midnight: false, ...extra },
})
const beijing = { zone: 'Asia/Shanghai', latitude: 39.9, longitude: 116.39 }
const east = { offset: 8, latitude: 30.25, longitude: 120 }
const ny = { zone: 'America/New_York', latitude: 40.7128, longitude: -74.006 }
export const cases = [
  ...examples,
  day('qingming', '2024-04-04', east, { from: '15:00', to: '15:09' }),
  day('three', '2024-04-04', east, { from: '15:03', to: '15:05' }),
  day('april', '2024-04-04', east),
  day('spring', '2024-02-04', beijing),
  day('summer', '1995-06-15', beijing, { midnight: true }),
  day('skip', '2024-03-10', ny, { midnight: true }),
  day('repeat', '2024-11-03', ny, { midnight: true }),
  day('fold', '2024-11-03', ny, { from: '01:30', to: '01:30', midnight: true }),
  day('paris', '1911-03-10', { zone: 'Europe/Paris', latitude: 48.86, longitude: 2.35 },
    { from: '23:40', to: '00:04', solar: false, midnight: true }),
  day('seconds', '1919-12-31', { zone: 'Asia/Kathmandu', latitude: 27.72, longitude: 85.324 },
    { from: '23:00', to: '23:20', solar: false }),
  day('civil', '2024-04-04', east, { solar: false }),
  day('leap', '2024-02-29', east, { solar: false }),
  day('civil-summer', '1995-06-15', east, { solar: false }),
  day('autumn', '1988-10-09', beijing, { gender: 'male' }),
  day('chatham', '2024-04-07', { zone: 'Pacific/Chatham', latitude: -43.95, longitude: -176.55 },
    { midnight: true, gender: 'male' }),
  day('island', '1999-12-31', { offset: 4, latitude: -20.16, longitude: 57.5 }, { gender: 'male' }),
]
