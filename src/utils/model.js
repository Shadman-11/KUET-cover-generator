export const DEPTS = ['Civil Engineering','Computer Science and Engineering','Electrical and Electronic Engineering','Electronics and Communication Engineering','Mechanical Engineering','Industrial Engineering and Management','Energy Science and Engineering','Biomedical Engineering','Materials Science and Engineering','Chemical Engineering','Urban and Regional Planning','Architecture','Mathematics','Physics','Chemistry','Humanities']
export const LABELS = {
  lab: { name: 'Lab Report', heading: 'LAB REPORTS', to: 'SUBMITTED TO:' },
  assignment: { name: 'Assignment', heading: 'ASSIGNMENT', to: 'SUBMITTED TO:' },
  project: { name: 'Project Report', heading: 'PROJECT REPORT', to: 'SUPERVISED BY:' },
}
export const SF = [['name','Student Name'],['roll','Roll Number'],['group','Group'],['year','Year'],['semester','Semester'],['session','Academic Session']]
export const TF = [['name','Name'],['designation','Designation'],['department','Department (e.g. CSE)']]
const blankS = () => ({ name:'', roll:'', group:'', year:'', semester:'', session:'' })
const blankT = () => ({ name:'', designation:'', department:'' })
export { blankS, blankT }
export const defaults = (t) => ({
  university: 'Khulna University of Engineering & Technology',
  dept: 'Computer Science and Engineering', heading: LABELS[t].heading,
  assignmentTitle: '', projectTitle: '', courseCode: '', courseTitle: '', date: '',
  students: [blankS()], teachers: [blankT()],
})
export const byBlocks = (d) => d.students.filter(s => s.name || s.roll).map(s =>
  SF.filter(([k]) => s[k]).map(([k, l]) => `${l.replace('Student ','').replace('Roll Number','Roll').replace('Academic ','')}: ${s[k]}`))
export const toBlocks = (d) => d.teachers.filter(t => t.name).map(t =>
  [t.name, [t.designation, t.department && `Department of ${t.department}`, t.designation || t.department ? 'KUET' : ''].filter(Boolean).join(', ')].filter(Boolean))
export const infoLines = (d, type) => [
  d.courseCode && (type === 'project' ? `COURSE NO: ${d.courseCode}` : `Course Code: ${d.courseCode}`),
  d.courseTitle && `Course Title: ${d.courseTitle}`,
  type !== 'lab' && d.date && `Date of Submission: ${d.date}`].filter(Boolean)
export const mainTitle = (d, type) => type === 'assignment' && d.assignmentTitle ? `Assignment Title: ${d.assignmentTitle}` : type === 'project' && d.projectTitle ? `Project Title: ${d.projectTitle}` : ''
export function validate(d, type) {
  const e = {}, need = (k) => { if (!String(d[k] || '').trim()) e[k] = 'Required' }
  need('heading')
  if (type === 'lab') { need('courseCode'); need('courseTitle') }
  if (type === 'assignment') { need('assignmentTitle'); need('courseCode'); need('courseTitle') }
  if (type === 'project') need('projectTitle')
  if (!d.students.some(s => s.name.trim() && s.roll.trim())) e.students = 'Add at least one student with name and roll.'
  if (!d.teachers.some(t => t.name.trim())) e.teachers = 'Add at least one name.'
  return e
}
