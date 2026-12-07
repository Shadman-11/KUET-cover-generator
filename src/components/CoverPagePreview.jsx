import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import logo from '../assets/logo.png'
import { byBlocks, toBlocks, infoLines, mainTitle, LABELS } from '../utils/model'
const W = 794, H = 1123
const SANS = 'Calibri, Carlito, "Segoe UI", Arial, sans-serif'
export default function CoverPagePreview({ d, type, tpl }) {
  const box = useRef(null)
  const [k, setK] = useState(0.6)
  useEffect(() => {
    const f = () => setK(Math.min(1, box.current.clientWidth / W)); f()
    const o = new ResizeObserver(f); o.observe(box.current); return () => o.disconnect()
  }, [])
  const grid = useRef(null), byCol = useRef(null)
  // Auto-fit: shrink only the students' font (Submitted To / Supervised By stays fixed at 16pt) (16pt down to 8pt) until the box ends inside the page.
  useLayoutEffect(() => {
    const g = grid.current, c = byCol.current; if (!g || !c) return
    let size = 16; c.style.fontSize = size + 'pt'
    while (size > 8 && g.offsetTop + g.offsetHeight > H - 48) { size -= 0.5; c.style.fontSize = size + 'pt' }
  }, [d, type, tpl])
  const by = byBlocks(d), to = toBlocks(d), info = infoLines(d, type), title = mainTitle(d, type)
  const boxed = tpl === 'boxed', modern = tpl === 'modern'
  const accent = type === 'lab' ? '#000' : '#2F5597', boxAccent = type === 'lab' ? '#000' : '#0070C0'
  const Logo = ({ h }) => <img src={logo} alt="KUET logo" style={{ height: h, width: 'auto' }} />
  const [tl, ...tr] = title.split(': ')
  const col = (head, blocks, i) => (
    <div ref={i === 0 ? byCol : null} className={`px-3 py-3 ${boxed && i === 0 ? 'border-r border-black' : ''}`} style={{ fontFamily: SANS, ...(i === 1 ? { fontSize: '16pt' } : {}) }}>
      <h3 className="text-center text-[20pt] font-bold mb-6" style={{ color: modern ? '#0b2a5b' : boxAccent }}>{head}</h3>
      {blocks.map((b, i) => <div key={i} className="leading-snug" style={{ marginBottom: '0.9em' }}>{b.map((l, j) => <p key={j}>{l}</p>)}</div>)}
    </div>)
  return (
    <div ref={box} style={{ height: H * k }} className="w-full">
      <div className="scaler" style={{ width: W, height: H, transform: `scale(${k})`, transformOrigin: 'top left' }}>
        <div id="cover" className="relative bg-white text-black flex flex-col shadow-xl" style={{ width: W, height: H, padding: boxed ? '72px 16px 40px' : '56px 48px 40px', fontFamily: SANS, boxSizing: 'border-box' }}>
          {boxed ? (
            <div className="flex items-center gap-5 mb-10 px-4"><Logo h={110} />
              <div><p className="text-[26pt] leading-tight" style={{ fontFamily: 'Cambria, Georgia, serif' }}>{d.university}</p>
                <p className="text-[18pt] mt-3">Department of {d.dept}</p></div></div>
          ) : modern ? (
            <div className="-mx-[48px] -mt-[56px] mb-6 bg-[#0b2a5b] text-white text-center py-9 border-b-[6px] border-[#b3202a]">
              <p className="text-[24pt] font-bold">{d.university}</p><p className="text-[16pt]">Department of {d.dept}</p></div>
          ) : (
            <div className="text-center mb-4"><p className="text-[24pt] font-bold" style={{ fontFamily: 'Cambria, Georgia, serif' }}>{d.university}</p><p className="text-[16pt]">Department of {d.dept}</p></div>
          )}
          {!boxed && <div className="flex justify-center my-5"><Logo h={130} /></div>}
          <h1 className="mt-4 text-center text-[24pt] uppercase tracking-wide" style={{ color: accent }}>{d.heading}</h1>
          <div className="text-center text-[17pt] mt-1">{info.map((l, i) => <p key={i}>{l}</p>)}</div>
          {title && <p className="mx-auto mt-5 max-w-[700px] text-center text-[19pt] font-bold"><span style={{ fontFamily: 'Arial, sans-serif', fontSize: '16pt' }}>{tl}{tr.length ? ': ' : ''}</span><span style={{ fontFamily: '"Times New Roman", serif' }}>{tr.join(': ')}</span></p>}
          <div ref={grid} className={`grid grid-cols-2 ${boxed ? 'border border-black min-h-[520px] mt-12' : 'mt-auto gap-6 mb-6'}`}>
            {col('SUBMITTED BY:', by, 0)}{col(LABELS[type].to, to, 1)}
          </div>
        </div>
      </div>
    </div>
  )
}
