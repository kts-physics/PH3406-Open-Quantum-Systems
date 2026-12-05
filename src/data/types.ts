export type ItemCategory = 'notes' | 'example' | 'problem' | 'lab';

export type VisualizerType =
  | 'none'
  | 'bloch-sphere'
  | 'stern-gerlach'
  | 'rabi-plot'
  | 'bell-chsh';

export interface DerivationStep {
  id: string;
  title: string;
  explanation: string;
  equationLatex?: string;
}

export interface SolverTab {
  id: string;
  label: string;
  engine: 'sympy' | 'numpy' | 'hybrid';
  description: string;
  code: string;
}

export interface VisualizerConfig {
  type: VisualizerType;
  initialTheta?: number;
  initialPhi?: number;
  hamiltonianPreset?: 'sz' | 'sx' | 'sy' | 'hadamard' | 'nmr' | 'static-bloch';
  rabiPreset?: 'double-dot' | 'interaction-picture';
  bellPreset?: 'singlet' | 'phi-plus' | 'product';
  caption?: string;
}

export type LectureBlockKind =
  | 'quote'
  | 'prose'
  | 'note'
  | 'postulate'
  | 'definition'
  | 'theorem'
  | 'callout'
  | 'figure'
  | 'table'
  | 'references';

export interface LectureBlock {
  id: string;
  kind: LectureBlockKind;
  label?: string;
  title?: string;
  body?: string;
  bullets?: string[];
  equations?: Array<{ number?: string; latex: string }>;
  table?: { headers: string[]; rows: string[][] };
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  attribution?: string;
}

export interface EpigraphItem {
  quote: string;
  attribution?: string;
}

export interface NotebookItem {
  id: string;
  numberLabel: string;
  title: string;
  sectionId: string;
  sectionTitle: string;
  category: ItemCategory;
  pdfPageRef: string;
  equationRefs: string;
  summary: string;
  problemStatement: string;
  epigraph?: EpigraphItem | EpigraphItem[];
  keyEquations?: Array<{ label: string; latex: string }>;
  lectureBlocks?: LectureBlock[];
  steps: DerivationStep[];
  solvers: SolverTab[];
  visualizer?: VisualizerConfig;
  customView?: 'cover' | 'contents' | 'foreword';
}

export interface ChapterSection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
}

export interface ChapterDefinition {
  id: string;
  shortLabel: string;
  headerTitle: string;
  title: string;
  subtitle: string;
  pdfUrl: string;
  pdfTitle: string;
  sections: ChapterSection[];
  items: NotebookItem[];
  sandboxDefaultCode: string;
  noComputation?: boolean;
}
