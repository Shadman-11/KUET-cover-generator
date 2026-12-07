import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
export async function generatePDF(filename) {
  const el = document.getElementById('cover')
  const canvas = await html2canvas(el, { scale: 3, backgroundColor: '#ffffff', useCORS: true,
    onclone: (doc) => doc.querySelectorAll('.scaler').forEach(s => { s.style.transform = 'none' }) })
  const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' })
  pdf.addImage(canvas.toDataURL('image/jpeg', 0.97), 'JPEG', 0, 0, 210, 297)
  pdf.save(`${filename}.pdf`)
}
