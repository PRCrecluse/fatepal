// MIT · CC BY 4.0 examples. One synthetic record and explicit dates, with no external calls.
import { createZiweiPalaceReader } from '../src/ziwei-palace.mjs'
import { ziweiTiming, ziweiTimingWindow } from '../src/ziwei-timing.mjs'
import { ziweiTimingMarkdown } from '../src/ziwei-timing-text.mjs'

const language = process.argv[2] ?? 'en'
if (process.argv.length > 3 || !['en', 'zh-CN', 'zh-TW', '--json'].includes(language)) {
  process.stderr.write('Use en, zh-CN, zh-TW or --json.\n')
  process.exitCode = 2
} else {
  const reader = createZiweiPalaceReader({
    date: '1995-06-15', time: '09:37', offset: 8, longitude: 120, latitude: 30.25,
    gender: 'female', solar: false, midnight: true,
  })
  try {
    const natal = reader.root()
    const day = ziweiTiming(natal, '2025-08-08')
    const window = ziweiTimingWindow(natal, '2025-07-24', '2025-08-24')
    if (language === '--json') console.log(JSON.stringify({ day, window }, null, 2))
    else process.stdout.write(ziweiTimingMarkdown(day, language) + '\n' + ziweiTimingMarkdown(window, language))
  } finally {
    reader.close()
  }
}
