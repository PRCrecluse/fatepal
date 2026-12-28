// Synthetic windows. Coordinates are illustrative reference points, never birth records.
const east = { zone: 'Asia/Shanghai', longitude: 120, latitude: 30.25 }
const ny = { zone: 'America/New_York', longitude: -74.006, latitude: 40.7128 }
const lh = { zone: 'Australia/Lord_Howe', longitude: 159.08, latitude: -31.55 }
const np = { zone: 'Asia/Kathmandu', longitude: 85.324, latitude: 27.7172 }
const make = (id, date, from, to, place, options = {}) => ({
  id: 'FPW-' + String(id).padStart(3, '0'),
  input: { date, from, to, ...place, gender: 'female', solar: false, midnight: true, ...options },
})
export const examples = [
  make(1, '2024-02-29', '22:45', '23:15', east, { midnight: false }),
  make(2, '2024-02-29', '22:45', '23:15', east),
  make(3, '2021-11-07', '01:20', '01:40', ny),
  make(4, '2021-11-07', '01:20', '01:40', ny, { solar: true }),
  make(5, '2021-03-14', '01:55', '03:05', ny),
  make(6, '2021-03-14', '02:15', '02:20', ny),
  make(7, '2024-04-07', '01:15', '02:15', lh),
  make(8, '2024-10-06', '01:45', '02:45', lh),
  make(9, '2024-01-12', '06:45', '07:15', np, { solar: true }),
  make(10, '2024-02-04', '16:10', '16:45', east),
  make(11, '2024-02-29', '23:45', '00:15', {
    zone: 'Asia/Taipei',
    longitude: 121.5654,
    latitude: 25.033,
  }),
  make(12, '2011-12-30', '00:00', '23:59', {
    zone: 'Pacific/Apia',
    longitude: -171.75,
    latitude: -13.833,
  }),
  make(13, '1986-01-01', '00:00', '00:29', np),
  make(14, '2024-02-29', '00:00', '23:59', east),
  // Three sensitivity checks, designed to find disagreements in clock conventions.
  make(
    15,
    '2011-12-31',
    '11:59',
    '12:01',
    { zone: 'Pacific/Apia', longitude: -171.75, latitude: -13.833 },
    { solar: true },
  ),
  make(
    16,
    '2024-02-29',
    '22:59',
    '23:01',
    { ...east, longitude: 123.097 },
    { solar: true, midnight: false },
  ),
  make(17, '2024-02-29', '23:59', '00:01', { ...east, longitude: 123.095 }, { solar: true }),
]
