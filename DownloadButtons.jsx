import { useState } from 'react'
import { Download, FileText, Printer } from 'lucide-react'
import { validate } from '../utils/model'
import { generatePDF } from '../utils/generatePDF'
import { generateDOCX } from '../utils/generateDOCX'
export default function DownloadButtons({ d, type, tpl, onInvalid }) {
  const [busy, setBusy] = useState('')
  const name = `${type}-cover-${d.students[0]?.roll || 'page'}`
  const run = (key, fn) => async () => {
    if (Object.keys(validate(d, type)).length) return onInvalid()
    setBusy(key)
    try { await fn() } catch (e) { console.error(e); alert('Export failed: ' + e.message) }
    setBusy('')
  }
  const cls = 'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition disabled:opacity-60'
  return (
    <div className="flex flex-wrap gap-3">
      <button disabled={!!busy} onClick={run('pdf', () => generatePDF(name))} className={`${cls} bg-[#0b2a5b] text-white hover:bg-[#12397a]`}><Download size={16} />{busy === 'pdf' ? 'Creating…' : 'Download PDF'}</button>
      <button disabled={!!busy} onClick={run('docx', () => generateDOCX(d, type, tpl, name))} className={`${cls} bg-[#b3202a] text-white hover:bg-[#8f1a22]`}><FileText size={16} />{busy === 'docx' ? 'Creating…' : 'Download DOCX'}</button>
      <button disabled={!!busy} onClick={run('print', async () => window.print())} className={`${cls} border border-slate-300 bg-white hover:bg-slate-50`}><Printer size={16} />Print</button>
    </div>
  )
}
