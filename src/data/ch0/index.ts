import { ChapterDefinition, ChapterSection, NotebookItem } from '../types';

export const CH0_SECTIONS: ChapterSection[] = [
  {
    id: '0.1',
    number: '0.1',
    title: 'Cover Page & Edition Info',
    subtitle: 'PH3406 Open Quantum Systems · Version 4 (Jan 2026)',
  },
  {
    id: '0.2',
    number: '0.2',
    title: 'Table of Contents',
    subtitle: 'Full syllabus map across Chapters 1–6',
  },
  {
    id: '0.3',
    number: '0.3',
    title: 'Foreword',
    subtitle: 'Course motivation, conceptual aims, and recommended texts',
  },
];

export const CH0_ITEMS: NotebookItem[] = [
  {
    id: 'ch0-cover',
    numberLabel: 'Cover',
    title: 'PH3406 Open Quantum Systems',
    sectionId: '0.1',
    sectionTitle: '0.1 Cover Page & Edition Info',
    category: 'notes',
    pdfPageRef: 'p. 1',
    equationRefs: '',
    summary:
      'Cover page, course description, and Version 4 (Jan 2026) edition notice for PH3406 Open Quantum Systems.',
    problemStatement: '',
    steps: [],
    solvers: [],
    customView: 'cover',
  },
  {
    id: 'ch0-contents',
    numberLabel: 'Contents',
    title: 'Table of Contents',
    sectionId: '0.2',
    sectionTitle: '0.2 Table of Contents',
    category: 'notes',
    pdfPageRef: 'p. 3',
    equationRefs: '',
    summary:
      'Interactive chapter and section map covering Chapters 1 through 6 of the PH3406 lecture notes.',
    problemStatement: '',
    steps: [],
    solvers: [],
    customView: 'contents',
  },
  {
    id: 'ch0-foreword',
    numberLabel: 'Foreword',
    title: 'Foreword',
    sectionId: '0.3',
    sectionTitle: '0.3 Foreword',
    category: 'notes',
    pdfPageRef: 'p. 5',
    equationRefs: '',
    summary:
      'Course motivation, conceptual scope, acknowledgements, and recommended reading.',
    problemStatement: '',
    steps: [],
    solvers: [],
    customView: 'foreword',
  },
];

export const CHAPTER_0: ChapterDefinition = {
  id: 'ch0',
  shortLabel: 'Front Matter',
  headerTitle: 'PH3406 Notebook: Cover, Contents & Foreword',
  title: 'Front Matter: Cover & Foreword',
  subtitle: 'Cover Page, Course Contents & Foreword',
  pdfUrl: '/assets/aistudio/0_Front_Matter_62b012f3.pdf',
  pdfTitle: 'PH3406 Front Matter PDF (Cover, Contents & Foreword)',
  sections: CH0_SECTIONS,
  items: CH0_ITEMS,
  sandboxDefaultCode: '',
  noComputation: true,
};
