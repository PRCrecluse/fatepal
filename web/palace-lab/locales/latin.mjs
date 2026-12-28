// Palace order here is keyed by the original name. It does not describe the position in a chart.
const names = ['命宮', '兄弟', '夫妻', '子女', '財帛', '疾厄', '遷移', '僕役', '官祿', '田宅', '福德', '父母']
const elements = ['水二局', '木三局', '金四局', '土五局', '火六局']
const light = {
  廟: 'Miao 廟', 旺: 'Wang 旺', 得: 'De 得', 利: 'Li 利', 平: 'Ping 平', 不: 'Bu 不', 陷: 'Xian 陷',
}

export function pinyin(separator, localElements, titles) {
  if (localElements.length !== elements.length || titles.length !== names.length) throw Error('Missing label')
  const lookup = Object.fromEntries(names.map((n, i) => [n, titles[i]]))
  const display = Object.fromEntries(elements.map((e, i) => [e, localElements[i] + ' ' + (i + 2) + ' ' + e]))
  return {
    palace: (p) => lookup[p.name][0],
    full: (p) => lookup[p.name][1],
    script: (n) => light[n] || display[n] || n,
    pinyin: true, separator,
  }
}
