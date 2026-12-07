import { useEffect, useState } from 'react'
import { FileText, FlaskConical, FolderKanban, GraduationCap, RotateCcw } from 'lucide-react'
import CoverForm from './components/CoverForm'
import CoverPagePreview from './components/CoverPagePreview'
import DownloadButtons from './components/DownloadButtons'
import { defaults, validate, LABELS } from './utils/model'

const load = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f } catch { return f } }
const CARDS = [
  { t: 'assignment', icon: FileText, desc: 'Course assignments with title, submission date, students and teachers.' },
  { t: 'lab', icon: FlaskConical, desc: 'Lab report cover with course info and a Submitted By / Submitted To box.' },
  { t: 'project', icon: FolderKanban, desc: 'Project or thesis cover with project title and supervisor details.' },
]
const TPLS = [['classic', 'Classic'], ['boxed', 'Boxed (KUET Lab)'], ['modern', 'Modern']]

export default function App() {
  const prefs = load('kuet-prefs', {})
  const [type, setType] = useState(prefs.type || null)
  const [save, setSave] = useState(!!prefs.save)
  const [tpl, setTpl] = useState(prefs.tpl || 'boxed')
  const [show, setShow] = useState(false)
  const [docs, setDocs] = useState(() => {
    const saved = prefs.save ? load('kuet-data', null) : null
    const base = Object.fromEntries(Object.keys(LABELS).map(t => [t, { ...defaults(t), ...(prefs.dept ? { dept: prefs.dept } : {}) }]))
    return saved ? { ...base, ...saved } : base
  })
  const d = type && docs[type]
  const set = (patch) => setDocs(s => ({ ...s, [type]: { ...s[type], ...patch } }))
  useEffect(() => {
    localStorage.setItem('kuet-prefs', JSON.stringify({ type, save, tpl, dept: d?.dept }))
    save ? localStorage.setItem('kuet-data', JSON.stringify(docs)) : localStorage.removeItem('kuet-data')
  }, [type, save, tpl, docs])
  const choose = (t) => { setType(t); setShow(false); setTimeout(() => document.getElementById('generate')?.scrollIntoView(), 50) }
  const nav = 'text-sm font-medium text-slate-600 hover:text-[#b3202a]'
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
          <div className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#0b2a5b] text-[10px] font-bold text-[#0b2a5b]">KUET</div>
          <div className="mr-auto"><h1 className="text-base font-bold leading-tight text-[#0b2a5b] sm:text-lg">KUET Academic Cover Page Generator</h1>
            <p className="hidden text-xs text-slate-500 sm:block">A Smart Academic Document Generator for KUET Students.</p></div>
          <nav className="flex gap-5"><a className={nav} href="#home">Home</a><a className={nav} href="#generate">Generate</a><a className={nav} href="#about">About</a></nav>
        </div>
      </header>

      <section id="home" className="bg-gradient-to-b from-[#0b2a5b] to-[#12397a] px-4 py-20 text-center text-white">
        <GraduationCap className="mx-auto mb-4" size={44} />
        <h2 className="mx-auto max-w-2xl text-3xl font-bold sm:text-5xl">Create Your Academic Cover Page in Seconds</h2>
        <p className="mx-auto mt-4 max-w-xl text-blue-100">Generate professional KUET assignment, lab report, and project report cover pages effortlessly.</p>
        <a href="#types" className="mt-8 inline-block rounded-lg bg-[#b3202a] px-7 py-3 font-semibold shadow transition hover:bg-[#8f1a22]">Get Started</a>
      </section>

      <section id="types" className="mx-auto grid max-w-5xl gap-5 px-4 py-14 md:grid-cols-3">
        {CARDS.map(({ t, icon: I, desc }) => (
          <div key={t} className={`rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${type === t ? 'ring-2 ring-[#0b2a5b]' : ''}`}>
            <I className="text-[#b3202a]" size={30} />
            <h3 className="mt-3 text-lg font-bold text-[#0b2a5b]">{LABELS[t].name} Cover Page</h3>
            <p className="mt-1 min-h-12 text-sm text-slate-600">{desc}</p>
            <button onClick={() => choose(t)} className="mt-4 w-full rounded-lg bg-[#0b2a5b] py-2 text-sm font-semibold text-white hover:bg-[#12397a]">Create Now</button>
          </div>))}
      </section>

      <section id="generate" className="mx-auto max-w-7xl px-4 pb-16">
        {!type ? <p className="rounded-xl border border-dashed p-10 text-center text-slate-500">Choose a document type above to start.</p> : (
          <>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <h2 className="mr-auto text-2xl font-bold text-[#0b2a5b]">{LABELS[type].name} Cover Page</h2>
              <div className="flex gap-1 rounded-lg bg-slate-200 p-1">{CARDS.map(c => <button key={c.t} onClick={() => choose(c.t)} className={`rounded-md px-3 py-1 text-sm ${type === c.t ? 'bg-white font-semibold shadow' : ''}`}>{LABELS[c.t].name}</button>)}</div>
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <CoverForm type={type} d={d} set={set} errs={validate(d, type)} show={show} />
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                  <button onClick={() => { setDocs(s => ({ ...s, [type]: { ...defaults(type), dept: d.dept } })); setShow(false) }} className="flex items-center gap-1 rounded-lg border bg-white px-3 py-2 font-medium hover:bg-slate-50"><RotateCcw size={15} />Reset Form</button>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={save} onChange={e => setSave(e.target.checked)} />Save my data on this device</label>
                </div>
              </div>
              <div className="lg:sticky lg:top-24 lg:self-start">
                <div className="mb-3 flex flex-wrap gap-2">{TPLS.map(([k, n]) => <button key={k} onClick={() => setTpl(k)} className={`rounded-full border px-3 py-1 text-sm transition ${tpl === k ? 'border-[#0b2a5b] bg-[#0b2a5b] text-white' : 'bg-white hover:bg-slate-100'}`}>{n}</button>)}</div>
                <div className="mb-4"><DownloadButtons d={d} type={type} tpl={tpl} onInvalid={() => setShow(true)} />
                  {show && Object.keys(validate(d, type)).length > 0 && <p className="mt-2 text-sm text-red-600">Please fill in the highlighted required fields.</p>}</div>
                <CoverPagePreview d={d} type={type} tpl={tpl} />
              </div>
            </div>
          </>)}
      </section>

      <section id="about" className="border-t bg-white px-4 py-12 text-center">
        <h2 className="text-xl font-bold text-[#0b2a5b]">About</h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">Everything runs in your browser. Nothing is uploaded. Choose a document type, fill in your details, check the live A4 preview, then download a PDF, an editable DOCX, or print directly. This tool is unofficial; replace <code>src/assets/logo.svg</code> with the official logo if you are permitted to use it.</p>
      </section>
      <footer className="bg-[#0b2a5b] py-4 text-center text-sm text-blue-100">Made for KUET Students | Developed by KUET Students</footer>
    </div>)
}
