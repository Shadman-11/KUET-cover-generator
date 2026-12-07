import { Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle, HeightRule } from 'docx'
import { saveAs } from 'file-saver'
import logo from '../assets/logo.png'
import { byBlocks, toBlocks, infoLines, mainTitle, LABELS } from './model'
const p = (t, o = {}) => new Paragraph({ alignment: o.left ? AlignmentType.LEFT : AlignmentType.CENTER, spacing: { after: o.after ?? 120 },
  children: [new TextRun({ text: t, bold: o.b, italics: o.i, size: (o.sz || 12) * 2, font: 'Times New Roman', color: o.color })] })
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' }
export async function generateDOCX(d, type, tpl, filename) {
  const L = LABELS[type], boxed = tpl === 'boxed'
  const units = (bl) => bl.reduce((a, b) => a + b.length + 1, 0) // auto-fit: smaller text for long lists
  const u = units(byBlocks(d))
  const fs = u <= 10 ? 20 : u <= 13 ? 18 : u <= 16 ? 16 : u <= 20 ? 14 : u <= 26 ? 12 : 10
  const borders = boxed ? undefined : { top: none, bottom: none, left: none, right: none }
  const cell = (head, blocks, size) => new TableCell({ width: { size: 50, type: WidthType.PERCENTAGE }, borders, margins: { top: 120, bottom: 120, left: 140, right: 140 },
    children: [p(head, { b: true, sz: 18, after: 200, color: accent }), ...blocks.flatMap(b => [...b.map(l => p(l, { left: true, sz: size, after: 40 })), p('', { after: 80 })])] })
  const title = mainTitle(d, type)
  const img = await (await fetch(logo)).arrayBuffer()
  const accent = type === 'lab' ? '000000' : '0070C0'
  const head = new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none }, rows: [new TableRow({ children: [
    new TableCell({ width: { size: 18, type: WidthType.PERCENTAGE }, borders: { top: none, bottom: none, left: none, right: none }, children: [new Paragraph({ children: [new ImageRun({ type: 'png', data: img, transformation: { width: 75, height: 85 } })] })] }),
    new TableCell({ width: { size: 82, type: WidthType.PERCENTAGE }, borders: { top: none, bottom: none, left: none, right: none }, children: [p(d.university, { left: true, sz: 24, after: 80 }), p(`Department of ${d.dept}`, { left: true, sz: 17 })] })] })] })
  const doc = new Document({ sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 567, right: 567 } } },
    children: [
      head, p('', { after: 400 }),
      p(d.heading.toUpperCase(), { sz: 24, after: 120, color: accent }),
      ...(title ? [p(title, { b: true, sz: 18, after: 200 })] : []),
      ...infoLines(d, type).map(l => p(l, { sz: 17 })),
      p('', { after: 400 }),
      new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: [new TableRow({ height: { value: boxed ? 5000 : 3000, rule: HeightRule.ATLEAST },
        children: [cell('SUBMITTED BY:', byBlocks(d), fs), cell(L.to, toBlocks(d), 20)] })] }),
    ] }] })
  saveAs(await Packer.toBlob(doc), `${filename}.docx`)
}
