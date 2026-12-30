// SPDX-License-Identifier: MIT
// Six unsigned 32-bit little-endian fields per row. See FIELDS.md.
import { writeSync } from 'node:fs'
import { rows, policies } from '../../experiments/pillar-index/index.mjs'
const data = Buffer.allocUnsafe(8192 * 24)
let size = 0
function flush() {
  let offset = 0
  while (offset < size) {
    const count = writeSync(1, data, offset, size - offset)
    if (!count) throw new Error('Incomplete stream')
    offset += count
  }
  size = 0
}
for (const row of rows()) {
  data.writeUInt32LE(row.start, size)
  data.writeUInt32LE(row.stop, size + 4)
  for (const [i, key] of policies.entries()) data.writeUInt32LE(row[key], size + i * 4 + 8)
  size += 24
  if (size === data.length) flush()
}
flush()
