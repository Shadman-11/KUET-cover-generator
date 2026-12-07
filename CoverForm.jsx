import { Plus, Trash2 } from 'lucide-react'
import { DEPTS, SF, TF, blankS, blankT, LABELS } from '../utils/model'
export const Inp = ({ label, value, onChange, err, type = 'text', ph }) => (
  <label className="block text-sm"><span className="font-medium text-slate-700">{label}</span>
    <input type={type} placeholder={ph} value={value} onChange={e => onChange(e.target.value)}
      className={`mt-1 w-full rounded-lg border px-3 py-2 outline-none transition focus:ring-2 focus:ring-blue-900/30 ${err ? 'border-red-500' : 'border-slate-300'}`} />
    {err && <span className="text-xs text-red-600">{err}</span>}</label>)
const Card = ({ title, children }) => <fieldset className="rounded-xl border border-slate-200 bg-white p-4"><legend className="px-2 text-sm font-bold text-[#0b2a5b]">{title}</legend>{children}</fieldset>
// One form component serves all three document types (lab / assignment / project).
export default function CoverForm({ type, d, set, errs, show }) {
  const e = show ? errs : {}
  const upd = (key, i, f, v) => set({ [key]: d[key].map((x, j) => j === i ? { ...x, [f]: v } : x) })
  const add = (key, blank) => set({ [key]: [...d[key], blank()] })
  const del = (key, i) => set({ [key]: d[key].filter((_, j) => j !== i) })
  const list = (key, fields, blank, noun, max) => d[key].map((x, i) => (
    <div key={i} className="mb-3 rounded-lg bg-slate-50 p-3">
      <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500">{noun} {i + 1}
        {d[key].length > 1 && <button onClick={() => del(key, i)} className="flex items-center gap-1 text-red-600 hover:underline"><Trash2 size={13} />Remove</button>}</div>
      <div className="grid gap-3 sm:grid-cols-2">{fields.map(([f, l]) => <Inp key={f} label={l} value={x[f]} onChange={v => upd(key, i, f, v)} />)}</div>
    </div>))
  const supervisor = type === 'project'
  return (
    <div className="space-y-4">
      <Card title="Document">
        <div className="grid gap-3 sm:grid-cols-2">
          <Inp label="University Name" value={d.university} onChange={v => set({ university: v })} />
          <label className="block text-sm"><span className="font-medium text-slate-700">Department</span>
            <select value={d.dept} onChange={ev => set({ dept: ev.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
              {DEPTS.map(x => <option key={x}>{x}</option>)}</select></label>
          <Inp label="Document Heading" value={d.heading} onChange={v => set({ heading: v })} err={e.heading} />
          {type === 'assignment' && <Inp label="Assignment Title" value={d.assignmentTitle} onChange={v => set({ assignmentTitle: v })} err={e.assignmentTitle} />}
          {supervisor && <Inp label="Project Title" value={d.projectTitle} onChange={v => set({ projectTitle: v })} err={e.projectTitle} />}
          <Inp label={`Course Code${supervisor ? ' (optional)' : ''}`} value={d.courseCode} onChange={v => set({ courseCode: v })} err={e.courseCode} />
          <Inp label={`Course Title${supervisor ? ' (optional)' : ''}`} value={d.courseTitle} onChange={v => set({ courseTitle: v })} err={e.courseTitle} />
          {type !== 'lab' && <Inp label="Submission Date" ph="DD/MM/YYYY" value={d.date} onChange={v => set({ date: v })} />}
        </div>
      </Card>
      <Card title="Submitted By">
        {list('students', SF, blankS, 'Student')}
        {e.students && <p className="mb-2 text-xs text-red-600">{e.students}</p>}
        <button onClick={() => add('students', blankS)} className="flex items-center gap-1 text-sm font-semibold text-[#0b2a5b] hover:underline"><Plus size={15} />Add Another Student</button>
      </Card>
      <Card title={LABELS[type].to.replace(':', '').replace(/^\w/, c => c) }>
        {list('teachers', TF, blankT, supervisor ? 'Supervisor' : 'Teacher')}
        {e.teachers && <p className="mb-2 text-xs text-red-600">{e.teachers}</p>}
        <button onClick={() => add('teachers', blankT)} className="flex items-center gap-1 text-sm font-semibold text-[#0b2a5b] hover:underline"><Plus size={15} />{supervisor ? 'Add Another Supervisor' : 'Add Another Teacher'}</button>
      </Card>
    </div>)
}
