// Local navigation only. A fragment must never contain form data.
export function shortcuts(w, report) {
  const { t } = w
  return `<nav class="within" aria-label="${t('Report sections', '报告章节', '報告章節')}">
 ${report.comparison ? `<a href="#changes">${t('Changes', '查看差异', '查看差異')}</a>` : ''}
 <a href="#readings">${t('Readings', '三盘解读', '三盤解讀')}</a>
 <a href="#checks">${t('Questions', '回顾问题', '回顧問題')}</a>
 <a href="#clock-notes">${t('Clocks', '排盘时间', '排盤時間')}</a>
 <a class="jump-save" href="#actions" hidden>${w.download}</a>
 </nav>`
}
