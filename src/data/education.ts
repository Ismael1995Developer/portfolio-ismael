import type { Course, EducationItem, Language } from './types.ts';
import type { Lang } from '../i18n/langs.ts';

/** Formação acadêmica. Fonte: currículo; situação da FSG confirmada pelo dono em 15/12/2026. */
export const education: EducationItem[] = [
  { title: 'Análise e Desenvolvimento de Sistemas', institution: 'UniFtec — Caxias do Sul', detail: 'Concluído em 2023', kind: 'concluida' },
  { title: 'Técnico em Eletrotécnica', institution: 'UniFtec — Caxias do Sul', detail: 'Concluído em 2020', kind: 'concluida' },
  { title: 'Engenharia de Software', institution: 'Faculdade da Serra Gaúcha (FSG) — Caxias do Sul', detail: 'Em andamento · 4º semestre', kind: 'andamento' },
];

export const courses: Course[] = [
  { title: 'React do Zero à Maestria' },
  { title: 'JavaScript do Básico ao Avançado', detail: 'Node.js e projetos' },
  { title: 'Desenvolvimento Web', detail: 'HTML, CSS, JavaScript, jQuery, Bootstrap, PHP e MySQL' },
];

export const languages: Language[] = [
  { name: 'Português', level: 'Nativo' },
  { name: 'Inglês', level: 'Técnico: leitura de documentação e comunicação escrita' },
];

const educationEn: EducationItem[] = [
  { title: 'Systems Analysis and Development (Associate degree)', institution: 'UniFtec — Caxias do Sul, Brazil', detail: 'Completed in 2023', kind: 'concluida' },
  { title: 'Electrical Technician', institution: 'UniFtec — Caxias do Sul, Brazil', detail: 'Completed in 2020', kind: 'concluida' },
  { title: 'Software Engineering (Bachelor’s)', institution: 'Faculdade da Serra Gaúcha (FSG) — Caxias do Sul, Brazil', detail: 'In progress · 4th semester', kind: 'andamento' },
];

const coursesEn: Course[] = [
  { title: 'React from Zero to Mastery' },
  { title: 'JavaScript from Basic to Advanced', detail: 'Node.js and projects' },
  { title: 'Web Development', detail: 'HTML, CSS, JavaScript, jQuery, Bootstrap, PHP and MySQL' },
];

const languagesEn: Language[] = [
  { name: 'Portuguese', level: 'Native' },
  { name: 'English', level: 'Technical: reading documentation and written communication' },
];

export function getEducation(lang: Lang): { education: EducationItem[]; courses: Course[]; languages: Language[] } {
  return lang === 'en' ? { education: educationEn, courses: coursesEn, languages: languagesEn } : { education, courses, languages };
}
