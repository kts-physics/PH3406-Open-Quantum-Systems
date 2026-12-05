import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  FlaskConical,
  Menu,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { CHAPTERS, getChapterById } from './data/chapters';
import { ItemCategory, NotebookItem } from './data/types';
import { MathFormula, MathText } from './components/MathText';
import { LectureRenderer } from './components/LectureRenderer';
import { PythonCell } from './components/PythonCell';
import { PdfViewer } from './components/PdfViewer';
import { BlochSphereLab } from './components/BlochSphereLab';
import { SternGerlachLab } from './components/SternGerlachLab';
import { RabiPlotter } from './components/RabiPlotter';
import { BellChshLab } from './components/BellChshLab';
import { FrontMatterCover, FrontMatterContents } from './components/FrontMatterCover';
import { ForewordView } from './components/ForewordView';
import { KernelStatus, pythonKernel } from './lib/pythonKernel';
import { assetUrl } from './lib/assetUrl';

type NavView = 'all' | 'notes' | 'example' | 'problem' | 'sandbox';
type ReaderMode = 'focused' | 'continuous';

interface SectionTheme {
  bannerBg: string;
  sidebarBg: string;
  headingText: string;
  accentText: string;
  activeItemBg: string;
  activeItemText: string;
  headerBorder: string;
}

const SECTION_THEMES: Record<string, SectionTheme> = {
  '0.1': {
    bannerBg: 'bg-slate-800 text-white',
    sidebarBg: 'bg-slate-800 text-white',
    headingText: 'text-slate-900',
    accentText: 'text-indigo-700',
    activeItemBg: 'bg-indigo-50 text-indigo-950',
    activeItemText: 'text-indigo-700 font-semibold',
    headerBorder: 'border-slate-200',
  },
  '0.2': {
    bannerBg: 'bg-indigo-700 text-white',
    sidebarBg: 'bg-indigo-700 text-white',
    headingText: 'text-indigo-900',
    accentText: 'text-indigo-700',
    activeItemBg: 'bg-indigo-50 text-indigo-950',
    activeItemText: 'text-indigo-700 font-semibold',
    headerBorder: 'border-indigo-200',
  },
  '0.3': {
    bannerBg: 'bg-sky-800 text-white',
    sidebarBg: 'bg-sky-800 text-white',
    headingText: 'text-sky-950',
    accentText: 'text-sky-800',
    activeItemBg: 'bg-sky-50 text-sky-950',
    activeItemText: 'text-sky-800 font-semibold',
    headerBorder: 'border-sky-200',
  },
  '1.1': {
    bannerBg: 'bg-indigo-700 text-white',
    sidebarBg: 'bg-indigo-700 text-white',
    headingText: 'text-indigo-900',
    accentText: 'text-indigo-700',
    activeItemBg: 'bg-indigo-50 text-indigo-950',
    activeItemText: 'text-indigo-700 font-semibold',
    headerBorder: 'border-indigo-200',
  },
  '1.2': {
    bannerBg: 'bg-sky-700 text-white',
    sidebarBg: 'bg-sky-700 text-white',
    headingText: 'text-sky-900',
    accentText: 'text-sky-700',
    activeItemBg: 'bg-sky-50 text-sky-950',
    activeItemText: 'text-sky-700 font-semibold',
    headerBorder: 'border-sky-200',
  },
  '1.3': {
    bannerBg: 'bg-teal-700 text-white',
    sidebarBg: 'bg-teal-700 text-white',
    headingText: 'text-teal-900',
    accentText: 'text-teal-700',
    activeItemBg: 'bg-teal-50 text-teal-950',
    activeItemText: 'text-teal-700 font-semibold',
    headerBorder: 'border-teal-200',
  },
  '1.4': {
    bannerBg: 'bg-violet-700 text-white',
    sidebarBg: 'bg-violet-700 text-white',
    headingText: 'text-violet-900',
    accentText: 'text-violet-700',
    activeItemBg: 'bg-violet-50 text-violet-950',
    activeItemText: 'text-violet-700 font-semibold',
    headerBorder: 'border-violet-200',
  },
  '1.5': {
    bannerBg: 'bg-amber-800 text-white',
    sidebarBg: 'bg-amber-800 text-white',
    headingText: 'text-amber-950',
    accentText: 'text-amber-800',
    activeItemBg: 'bg-amber-50 text-amber-950',
    activeItemText: 'text-amber-800 font-semibold',
    headerBorder: 'border-amber-200',
  },
  '1.7': {
    bannerBg: 'bg-emerald-700 text-white',
    sidebarBg: 'bg-emerald-700 text-white',
    headingText: 'text-emerald-900',
    accentText: 'text-emerald-700',
    activeItemBg: 'bg-emerald-50 text-emerald-950',
    activeItemText: 'text-emerald-700 font-semibold',
    headerBorder: 'border-emerald-200',
  },
  '2.1': {
    bannerBg: 'bg-indigo-700 text-white',
    sidebarBg: 'bg-indigo-700 text-white',
    headingText: 'text-indigo-900',
    accentText: 'text-indigo-700',
    activeItemBg: 'bg-indigo-50 text-indigo-950',
    activeItemText: 'text-indigo-700 font-semibold',
    headerBorder: 'border-indigo-200',
  },
  '2.2': {
    bannerBg: 'bg-sky-700 text-white',
    sidebarBg: 'bg-sky-700 text-white',
    headingText: 'text-sky-900',
    accentText: 'text-sky-700',
    activeItemBg: 'bg-sky-50 text-sky-950',
    activeItemText: 'text-sky-700 font-semibold',
    headerBorder: 'border-sky-200',
  },
  '2.3': {
    bannerBg: 'bg-teal-700 text-white',
    sidebarBg: 'bg-teal-700 text-white',
    headingText: 'text-teal-900',
    accentText: 'text-teal-700',
    activeItemBg: 'bg-teal-50 text-teal-950',
    activeItemText: 'text-teal-700 font-semibold',
    headerBorder: 'border-teal-200',
  },
  '2.4': {
    bannerBg: 'bg-violet-700 text-white',
    sidebarBg: 'bg-violet-700 text-white',
    headingText: 'text-violet-900',
    accentText: 'text-violet-700',
    activeItemBg: 'bg-violet-50 text-violet-950',
    activeItemText: 'text-violet-700 font-semibold',
    headerBorder: 'border-violet-200',
  },
  '2.5': {
    bannerBg: 'bg-rose-700 text-white',
    sidebarBg: 'bg-rose-700 text-white',
    headingText: 'text-rose-900',
    accentText: 'text-rose-700',
    activeItemBg: 'bg-rose-50 text-rose-950',
    activeItemText: 'text-rose-700 font-semibold',
    headerBorder: 'border-rose-200',
  },
  '2.6': {
    bannerBg: 'bg-amber-800 text-white',
    sidebarBg: 'bg-amber-800 text-white',
    headingText: 'text-amber-950',
    accentText: 'text-amber-800',
    activeItemBg: 'bg-amber-50 text-amber-950',
    activeItemText: 'text-amber-800 font-semibold',
    headerBorder: 'border-amber-200',
  },
  '2.7': {
    bannerBg: 'bg-slate-700 text-white',
    sidebarBg: 'bg-slate-700 text-white',
    headingText: 'text-slate-900',
    accentText: 'text-slate-700',
    activeItemBg: 'bg-slate-100 text-slate-950',
    activeItemText: 'text-slate-800 font-semibold',
    headerBorder: 'border-slate-300',
  },
  '2.9': {
    bannerBg: 'bg-emerald-700 text-white',
    sidebarBg: 'bg-emerald-700 text-white',
    headingText: 'text-emerald-900',
    accentText: 'text-emerald-700',
    activeItemBg: 'bg-emerald-50 text-emerald-950',
    activeItemText: 'text-emerald-700 font-semibold',
    headerBorder: 'border-emerald-200',
  },
  '3.1': {
    bannerBg: 'bg-indigo-700 text-white',
    sidebarBg: 'bg-indigo-700 text-white',
    headingText: 'text-indigo-900',
    accentText: 'text-indigo-700',
    activeItemBg: 'bg-indigo-50 text-indigo-950',
    activeItemText: 'text-indigo-700 font-semibold',
    headerBorder: 'border-indigo-200',
  },
  '3.2': {
    bannerBg: 'bg-sky-700 text-white',
    sidebarBg: 'bg-sky-700 text-white',
    headingText: 'text-sky-900',
    accentText: 'text-sky-700',
    activeItemBg: 'bg-sky-50 text-sky-950',
    activeItemText: 'text-sky-700 font-semibold',
    headerBorder: 'border-sky-200',
  },
  '3.3': {
    bannerBg: 'bg-teal-700 text-white',
    sidebarBg: 'bg-teal-700 text-white',
    headingText: 'text-teal-900',
    accentText: 'text-teal-700',
    activeItemBg: 'bg-teal-50 text-teal-950',
    activeItemText: 'text-teal-700 font-semibold',
    headerBorder: 'border-teal-200',
  },
  '3.4': {
    bannerBg: 'bg-violet-700 text-white',
    sidebarBg: 'bg-violet-700 text-white',
    headingText: 'text-violet-900',
    accentText: 'text-violet-700',
    activeItemBg: 'bg-violet-50 text-violet-950',
    activeItemText: 'text-violet-700 font-semibold',
    headerBorder: 'border-violet-200',
  },
  '3.5': {
    bannerBg: 'bg-cyan-700 text-white',
    sidebarBg: 'bg-cyan-700 text-white',
    headingText: 'text-cyan-900',
    accentText: 'text-cyan-700',
    activeItemBg: 'bg-cyan-50 text-cyan-950',
    activeItemText: 'text-cyan-700 font-semibold',
    headerBorder: 'border-cyan-200',
  },
  '3.6': {
    bannerBg: 'bg-emerald-700 text-white',
    sidebarBg: 'bg-emerald-700 text-white',
    headingText: 'text-emerald-900',
    accentText: 'text-emerald-700',
    activeItemBg: 'bg-emerald-50 text-emerald-950',
    activeItemText: 'text-emerald-700 font-semibold',
    headerBorder: 'border-emerald-200',
  },
  '4.1': {
    bannerBg: 'bg-indigo-700 text-white',
    sidebarBg: 'bg-indigo-700 text-white',
    headingText: 'text-indigo-900',
    accentText: 'text-indigo-700',
    activeItemBg: 'bg-indigo-50 text-indigo-950',
    activeItemText: 'text-indigo-700 font-semibold',
    headerBorder: 'border-indigo-200',
  },
  '4.2': {
    bannerBg: 'bg-sky-700 text-white',
    sidebarBg: 'bg-sky-700 text-white',
    headingText: 'text-sky-900',
    accentText: 'text-sky-700',
    activeItemBg: 'bg-sky-50 text-sky-950',
    activeItemText: 'text-sky-700 font-semibold',
    headerBorder: 'border-sky-200',
  },
  '4.3': {
    bannerBg: 'bg-teal-700 text-white',
    sidebarBg: 'bg-teal-700 text-white',
    headingText: 'text-teal-900',
    accentText: 'text-teal-700',
    activeItemBg: 'bg-teal-50 text-teal-950',
    activeItemText: 'text-teal-700 font-semibold',
    headerBorder: 'border-teal-200',
  },
  '4.4': {
    bannerBg: 'bg-violet-700 text-white',
    sidebarBg: 'bg-violet-700 text-white',
    headingText: 'text-violet-900',
    accentText: 'text-violet-700',
    activeItemBg: 'bg-violet-50 text-violet-950',
    activeItemText: 'text-violet-700 font-semibold',
    headerBorder: 'border-violet-200',
  },
  '4.5': {
    bannerBg: 'bg-cyan-700 text-white',
    sidebarBg: 'bg-cyan-700 text-white',
    headingText: 'text-cyan-900',
    accentText: 'text-cyan-700',
    activeItemBg: 'bg-cyan-50 text-cyan-950',
    activeItemText: 'text-cyan-700 font-semibold',
    headerBorder: 'border-cyan-200',
  },
  '4.6': {
    bannerBg: 'bg-rose-700 text-white',
    sidebarBg: 'bg-rose-700 text-white',
    headingText: 'text-rose-900',
    accentText: 'text-rose-700',
    activeItemBg: 'bg-rose-50 text-rose-950',
    activeItemText: 'text-rose-700 font-semibold',
    headerBorder: 'border-rose-200',
  },
  '4.7': {
    bannerBg: 'bg-blue-700 text-white',
    sidebarBg: 'bg-blue-700 text-white',
    headingText: 'text-blue-900',
    accentText: 'text-blue-700',
    activeItemBg: 'bg-blue-50 text-blue-950',
    activeItemText: 'text-blue-700 font-semibold',
    headerBorder: 'border-blue-200',
  },
  '4.8': {
    bannerBg: 'bg-slate-700 text-white',
    sidebarBg: 'bg-slate-700 text-white',
    headingText: 'text-slate-900',
    accentText: 'text-slate-700',
    activeItemBg: 'bg-slate-100 text-slate-950',
    activeItemText: 'text-slate-800 font-semibold',
    headerBorder: 'border-slate-300',
  },
  '4.9': {
    bannerBg: 'bg-amber-800 text-white',
    sidebarBg: 'bg-amber-800 text-white',
    headingText: 'text-amber-950',
    accentText: 'text-amber-800',
    activeItemBg: 'bg-amber-50 text-amber-950',
    activeItemText: 'text-amber-800 font-semibold',
    headerBorder: 'border-amber-200',
  },
  '4.10': {
    bannerBg: 'bg-indigo-700 text-white',
    sidebarBg: 'bg-indigo-700 text-white',
    headingText: 'text-indigo-900',
    accentText: 'text-indigo-700',
    activeItemBg: 'bg-indigo-50 text-indigo-950',
    activeItemText: 'text-indigo-700 font-semibold',
    headerBorder: 'border-indigo-200',
  },
  '4.11': {
    bannerBg: 'bg-sky-700 text-white',
    sidebarBg: 'bg-sky-700 text-white',
    headingText: 'text-sky-900',
    accentText: 'text-sky-700',
    activeItemBg: 'bg-sky-50 text-sky-950',
    activeItemText: 'text-sky-700 font-semibold',
    headerBorder: 'border-sky-200',
  },
  '4.13': {
    bannerBg: 'bg-emerald-700 text-white',
    sidebarBg: 'bg-emerald-700 text-white',
    headingText: 'text-emerald-900',
    accentText: 'text-emerald-700',
    activeItemBg: 'bg-emerald-50 text-emerald-950',
    activeItemText: 'text-emerald-700 font-semibold',
    headerBorder: 'border-emerald-200',
  },
  '5.1': {
    bannerBg: 'bg-indigo-700 text-white',
    sidebarBg: 'bg-indigo-700 text-white',
    headingText: 'text-indigo-900',
    accentText: 'text-indigo-700',
    activeItemBg: 'bg-indigo-50 text-indigo-950',
    activeItemText: 'text-indigo-700 font-semibold',
    headerBorder: 'border-indigo-200',
  },
  '5.2': {
    bannerBg: 'bg-sky-700 text-white',
    sidebarBg: 'bg-sky-700 text-white',
    headingText: 'text-sky-900',
    accentText: 'text-sky-700',
    activeItemBg: 'bg-sky-50 text-sky-950',
    activeItemText: 'text-sky-700 font-semibold',
    headerBorder: 'border-sky-200',
  },
  '5.3': {
    bannerBg: 'bg-teal-700 text-white',
    sidebarBg: 'bg-teal-700 text-white',
    headingText: 'text-teal-900',
    accentText: 'text-teal-700',
    activeItemBg: 'bg-teal-50 text-teal-950',
    activeItemText: 'text-teal-700 font-semibold',
    headerBorder: 'border-teal-200',
  },
  '5.4': {
    bannerBg: 'bg-violet-700 text-white',
    sidebarBg: 'bg-violet-700 text-white',
    headingText: 'text-violet-900',
    accentText: 'text-violet-700',
    activeItemBg: 'bg-violet-50 text-violet-950',
    activeItemText: 'text-violet-700 font-semibold',
    headerBorder: 'border-violet-200',
  },
  '5.5': {
    bannerBg: 'bg-cyan-700 text-white',
    sidebarBg: 'bg-cyan-700 text-white',
    headingText: 'text-cyan-900',
    accentText: 'text-cyan-700',
    activeItemBg: 'bg-cyan-50 text-cyan-950',
    activeItemText: 'text-cyan-700 font-semibold',
    headerBorder: 'border-cyan-200',
  },
  '5.6': {
    bannerBg: 'bg-rose-700 text-white',
    sidebarBg: 'bg-rose-700 text-white',
    headingText: 'text-rose-900',
    accentText: 'text-rose-700',
    activeItemBg: 'bg-rose-50 text-rose-950',
    activeItemText: 'text-rose-700 font-semibold',
    headerBorder: 'border-rose-200',
  },
  '5.7': {
    bannerBg: 'bg-blue-700 text-white',
    sidebarBg: 'bg-blue-700 text-white',
    headingText: 'text-blue-900',
    accentText: 'text-blue-700',
    activeItemBg: 'bg-blue-50 text-blue-950',
    activeItemText: 'text-blue-700 font-semibold',
    headerBorder: 'border-blue-200',
  },
  '5.8': {
    bannerBg: 'bg-slate-700 text-white',
    sidebarBg: 'bg-slate-700 text-white',
    headingText: 'text-slate-900',
    accentText: 'text-slate-700',
    activeItemBg: 'bg-slate-100 text-slate-950',
    activeItemText: 'text-slate-800 font-semibold',
    headerBorder: 'border-slate-300',
  },
  '5.9': {
    bannerBg: 'bg-sky-700 text-white',
    sidebarBg: 'bg-sky-700 text-white',
    headingText: 'text-sky-900',
    accentText: 'text-sky-700',
    activeItemBg: 'bg-sky-50 text-sky-950',
    activeItemText: 'text-sky-700 font-semibold',
    headerBorder: 'border-sky-200',
  },
  '5.10': {
    bannerBg: 'bg-emerald-700 text-white',
    sidebarBg: 'bg-emerald-700 text-white',
    headingText: 'text-emerald-900',
    accentText: 'text-emerald-700',
    activeItemBg: 'bg-emerald-50 text-emerald-950',
    activeItemText: 'text-emerald-700 font-semibold',
    headerBorder: 'border-emerald-200',
  },
  '6.1': {
    bannerBg: 'bg-indigo-700 text-white',
    sidebarBg: 'bg-indigo-700 text-white',
    headingText: 'text-indigo-900',
    accentText: 'text-indigo-700',
    activeItemBg: 'bg-indigo-50 text-indigo-950',
    activeItemText: 'text-indigo-700 font-semibold',
    headerBorder: 'border-indigo-200',
  },
  '6.2': {
    bannerBg: 'bg-sky-700 text-white',
    sidebarBg: 'bg-sky-700 text-white',
    headingText: 'text-sky-900',
    accentText: 'text-sky-700',
    activeItemBg: 'bg-sky-50 text-sky-950',
    activeItemText: 'text-sky-700 font-semibold',
    headerBorder: 'border-sky-200',
  },
  '6.3': {
    bannerBg: 'bg-teal-700 text-white',
    sidebarBg: 'bg-teal-700 text-white',
    headingText: 'text-teal-900',
    accentText: 'text-teal-700',
    activeItemBg: 'bg-teal-50 text-teal-950',
    activeItemText: 'text-teal-700 font-semibold',
    headerBorder: 'border-teal-200',
  },
  '6.4': {
    bannerBg: 'bg-violet-700 text-white',
    sidebarBg: 'bg-violet-700 text-white',
    headingText: 'text-violet-900',
    accentText: 'text-violet-700',
    activeItemBg: 'bg-violet-50 text-violet-950',
    activeItemText: 'text-violet-700 font-semibold',
    headerBorder: 'border-violet-200',
  },
  '6.5': {
    bannerBg: 'bg-cyan-700 text-white',
    sidebarBg: 'bg-cyan-700 text-white',
    headingText: 'text-cyan-900',
    accentText: 'text-cyan-700',
    activeItemBg: 'bg-cyan-50 text-cyan-950',
    activeItemText: 'text-cyan-700 font-semibold',
    headerBorder: 'border-cyan-200',
  },
  '6.6': {
    bannerBg: 'bg-sky-700 text-white',
    sidebarBg: 'bg-sky-700 text-white',
    headingText: 'text-sky-900',
    accentText: 'text-sky-700',
    activeItemBg: 'bg-sky-50 text-sky-950',
    activeItemText: 'text-sky-700 font-semibold',
    headerBorder: 'border-sky-200',
  },
  '6.7': {
    bannerBg: 'bg-emerald-700 text-white',
    sidebarBg: 'bg-emerald-700 text-white',
    headingText: 'text-emerald-900',
    accentText: 'text-emerald-700',
    activeItemBg: 'bg-emerald-50 text-emerald-950',
    activeItemText: 'text-emerald-700 font-semibold',
    headerBorder: 'border-emerald-200',
  },
};

const THEME_PALETTE: SectionTheme[] = [
  SECTION_THEMES['1.1'],
  SECTION_THEMES['1.2'],
  SECTION_THEMES['1.3'],
  SECTION_THEMES['1.4'],
  SECTION_THEMES['1.5'],
  SECTION_THEMES['1.7'],
];

const getSectionTheme = (sectionId: string, fallbackIndex = 0): SectionTheme =>
  SECTION_THEMES[sectionId] ?? THEME_PALETTE[fallbackIndex % THEME_PALETTE.length];

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>(CHAPTERS[0].id);
  const [navView, setNavView] = useState<NavView>('all');
  const [readerMode, setReaderMode] = useState<ReaderMode>('focused');
  const [activeId, setActiveId] = useState<string>(CHAPTERS[0].items[0]?.id ?? '');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [revealedSteps, setRevealedSteps] = useState<Record<string, boolean>>({});
  const [revealAll, setRevealAll] = useState<boolean>(false);
  const [verifiedMap, setVerifiedMap] = useState<Record<string, boolean>>({});
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [pdfOpen, setPdfOpen] = useState<boolean>(false);
  const pdfPanelRef = useRef<HTMLElement | null>(null);
  const [autoRunSignal, setAutoRunSignal] = useState<number>(0);
  const [kernelInfo, setKernelInfo] = useState<{ status: KernelStatus; message: string }>({
    status: 'idle',
    message: '',
  });

  const activeChapter = useMemo(
    () => getChapterById(activeChapterId),
    [activeChapterId]
  );

  useEffect(() => {
    return pythonKernel.subscribe((status, message) => {
      setKernelInfo({ status, message });
    });
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeChapter.items.filter((item) => {
      const catMatch =
        navView === 'all' ||
        navView === 'sandbox' ||
        (navView === 'notes' && (item.category === 'notes' || item.category === 'lab')) ||
        (navView === 'example' && item.category === 'example') ||
        (navView === 'problem' && item.category === 'problem');
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.numberLabel.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.sectionTitle.toLowerCase().includes(q)
      );
    });
  }, [activeChapter, navView, searchQuery]);

  const activeItem: NotebookItem = useMemo(() => {
    return (
      filteredItems.find((it) => it.id === activeId) ??
      activeChapter.items.find((it) => it.id === activeId) ??
      activeChapter.items[0]
    );
  }, [activeChapter, activeId, filteredItems]);

  const navSequence = filteredItems.length > 0 ? filteredItems : activeChapter.items;
  const activeIndex = navSequence.findIndex((it) => it.id === activeItem.id);
  const prevItem = activeIndex > 0 ? navSequence[activeIndex - 1] : null;
  const nextItem =
    activeIndex >= 0 && activeIndex < navSequence.length - 1
      ? navSequence[activeIndex + 1]
      : null;

  const chapterVerifiedCount = activeChapter.items.filter(
    (item) => verifiedMap[item.id] === true
  ).length;

  const handleSelectChapter = (chapterId: string, sectionNumber?: string) => {
    const nextCh = getChapterById(chapterId);
    setActiveChapterId(nextCh.id);
    setSearchQuery('');
    setPdfOpen(false);
    setSidebarOpen(false);

    let targetItem = nextCh.items[0];
    if (sectionNumber) {
      const exactMatch = nextCh.items.find((it) => it.sectionId === sectionNumber);
      if (exactMatch) {
        targetItem = exactMatch;
      } else {
        const refMatch = nextCh.items.find((it) =>
          it.title.toLowerCase().includes('reference')
        );
        const targetSec = nextCh.sections.find((s) => s.number === sectionNumber);
        if (targetSec && targetSec.title.toLowerCase().includes('reference') && refMatch) {
          targetItem = refMatch;
        } else if (
          targetSec &&
          targetSec.title.toLowerCase().includes('problem')
        ) {
          targetItem =
            nextCh.items.find((it) => it.category === 'problem') ?? targetItem;
        }
      }
    }

    setActiveId(targetItem?.id ?? '');
    if (navView === 'sandbox' || nextCh.noComputation) {
      setNavView('all');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectNav = (view: NavView) => {
    setNavView(view);
    if (view === 'notes' && activeItem.category !== 'notes' && activeItem.category !== 'lab') {
      const firstNote = activeChapter.items.find(
        (i) => i.category === 'notes' || i.category === 'lab'
      );
      if (firstNote) setActiveId(firstNote.id);
    } else if (view === 'example' && activeItem.category !== 'example') {
      const firstEx = activeChapter.items.find((i) => i.category === 'example');
      if (firstEx) setActiveId(firstEx.id);
    } else if (view === 'problem' && activeItem.category !== 'problem') {
      const firstProb = activeChapter.items.find((i) => i.category === 'problem');
      if (firstProb) setActiveId(firstProb.id);
    }
  };

  const handleSelectItem = (id: string) => {
    setActiveId(id);
    if (navView === 'sandbox') {
      setNavView('all');
    }
    setSidebarOpen(false);
    if (readerMode === 'continuous') {
      requestAnimationFrame(() => {
        document.getElementById(`unit-${id}`)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleStep = (stepId: string) => {
    setRevealedSteps((prev) => ({
      ...prev,
      [stepId]: !(prev[stepId] ?? revealAll),
    }));
  };

  const handleToggleRevealAll = (item: NotebookItem) => {
    const next = !revealAll;
    setRevealAll(next);
    const updated: Record<string, boolean> = { ...revealedSteps };
    for (const s of item.steps) {
      updated[s.id] = next;
    }
    setRevealedSteps(updated);
  };

  const handleVerified = (itemId: string, passed: boolean) => {
    setVerifiedMap((prev) => ({ ...prev, [itemId]: passed }));
  };

  const categoryLabel = (cat: ItemCategory) => {
    if (cat === 'example') return 'Worked Example';
    if (cat === 'problem') return 'Problem Set';
    if (cat === 'lab') return 'Lecture & Lab';
    return 'Lecture Material';
  };

  const sandboxSolvers = useMemo(
    () => [
      {
        id: `${activeChapter.id}-freeform-sandbox`,
        label: 'Quantum Mechanics Python Scratchpad',
        engine: 'hybrid' as const,
        description:
          'Write and execute arbitrary SymPy or NumPy expressions using preloaded Pauli matrices, kets, and verification helpers.',
        code: activeChapter.sandboxDefaultCode,
      },
    ],
    [activeChapter]
  );

  const renderUnit = (
    item: NotebookItem,
    isContinuous: boolean,
    showSectionBanner = true
  ) => {
    const isLecture = item.category === 'notes' || item.category === 'lab';
    const sectionIdx = activeChapter.sections.findIndex((s) => s.id === item.sectionId);
    const theme = getSectionTheme(item.sectionId, sectionIdx >= 0 ? sectionIdx : 0);
    const sectionMeta = activeChapter.sections.find((s) => s.id === item.sectionId);

    const epigraphs = item.epigraph
      ? Array.isArray(item.epigraph)
        ? item.epigraph
        : [item.epigraph]
      : [];

    return (
      <article
        key={item.id}
        id={`unit-${item.id}`}
        className={`space-y-6 ${
          isContinuous ? 'scroll-mt-36 border-b border-slate-200 pb-12 last:border-b-0' : ''
        }`}
      >
        {epigraphs.length > 0 && (
          <div className="space-y-3">
            {epigraphs.map((ep, epIdx) => (
              <figure
                key={epIdx}
                className="rounded-lg border border-slate-300/80 bg-[#EDF2F7] px-6 py-4"
              >
                <blockquote className="font-quote text-[15.5px] italic leading-relaxed text-slate-800">
                  <MathText text={ep.quote} />
                </blockquote>
                {ep.attribution && (
                  <figcaption className="mt-2 text-xs font-medium text-slate-600">
                    {ep.attribution}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}

        {/* Eye-catching Colored Section Header */}
        {showSectionBanner && (
          <div
            className={`flex flex-wrap items-center justify-between gap-3 rounded-lg px-4 py-2.5 shadow-xs ${theme.bannerBg}`}
          >
            <div className="min-w-0">
              <div className="text-sm font-semibold tracking-tight">
                {item.sectionTitle}
              </div>
              {isContinuous && sectionMeta?.subtitle && (
                <div className="text-xs opacity-90">{sectionMeta.subtitle}</div>
              )}
            </div>
            {!isContinuous && (
              <button
                type="button"
                onClick={() => {
                  setPdfOpen((prev) => {
                    const next = !prev;
                    if (next) {
                      requestAnimationFrame(() => {
                        pdfPanelRef.current?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'nearest',
                        });
                      });
                    }
                    return next;
                  });
                }}
                className="inline-flex items-center gap-1.5 rounded-md bg-white/15 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/25 transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="h-3.5 w-3.5" />
                {pdfOpen ? 'Hide Source PDF' : 'Source PDF'}
              </button>
            )}
          </div>
        )}

        {/* Unit Header */}
        <header className={`space-y-2.5 border-b pb-5 ${theme.headerBorder}`}>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className={`font-semibold ${theme.accentText}`}>{item.numberLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{item.customView ? 'Front Matter' : categoryLabel(item.category)}</span>
            <span aria-hidden="true">·</span>
            <span>PDF {item.pdfPageRef}</span>
            {item.equationRefs && (
              <>
                <span aria-hidden="true">·</span>
                <span>{item.equationRefs}</span>
              </>
            )}
          </div>

          <h1
            className={`font-display font-semibold tracking-tight [text-wrap:balance] ${theme.headingText} ${
              isContinuous ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
            }`}
          >
            {item.title}
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">{item.summary}</p>
        </header>

        {/* Custom Front Matter Views or Standard Lecture/Problem Material */}
        {item.customView === 'cover' ? (
          <FrontMatterCover
            onOpenForeword={() => handleSelectItem('ch0-foreword')}
            onOpenContents={() => handleSelectItem('ch0-contents')}
            onSelectChapter={handleSelectChapter}
          />
        ) : item.customView === 'contents' ? (
          <FrontMatterContents onSelectChapter={handleSelectChapter} />
        ) : item.customView === 'foreword' ? (
          <ForewordView />
        ) : isLecture && item.lectureBlocks && item.lectureBlocks.length > 0 ? (
          <section className="space-y-4">
            <p className="text-[15px] leading-7 text-slate-700">
              <MathText text={item.problemStatement} />
            </p>
            <LectureRenderer blocks={item.lectureBlocks} />
          </section>
        ) : (
          <section className="rounded-lg border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <BookOpen className="h-4 w-4 text-blue-600" />
              <span>Problem Statement</span>
            </div>
            <div className="space-y-3 text-[15px] leading-7 text-slate-800 whitespace-pre-line">
              <MathText text={item.problemStatement} />
            </div>

            {item.keyEquations && item.keyEquations.length > 0 && (
              <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                {item.keyEquations.map((eq, idx) => (
                  <div key={idx} className="rounded-md bg-slate-50 px-4 py-2.5">
                    <div className="text-xs font-medium text-slate-500">{eq.label}</div>
                    <MathFormula display latex={eq.latex} />
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {!item.customView && !isLecture && item.lectureBlocks && item.lectureBlocks.length > 0 && (
          <LectureRenderer blocks={item.lectureBlocks} />
        )}

        {/* Interactive Physics Stage (Bloch Sphere / Stern-Gerlach / Rabi Plotter) */}
        {item.visualizer && item.visualizer.type !== 'none' && (
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <FlaskConical className="h-4 w-4 text-blue-600" />
              <span>Interactive Physics Simulation</span>
            </div>
            {item.visualizer.type === 'bloch-sphere' && (
              <BlochSphereLab
                initialTheta={item.visualizer.initialTheta}
                initialPhi={item.visualizer.initialPhi}
                hamiltonianPreset={item.visualizer.hamiltonianPreset}
                caption={item.visualizer.caption}
              />
            )}
            {item.visualizer.type === 'stern-gerlach' && (
              <SternGerlachLab caption={item.visualizer.caption} />
            )}
            {item.visualizer.type === 'rabi-plot' && (
              <RabiPlotter
                preset={item.visualizer.rabiPreset ?? 'interaction-picture'}
                caption={item.visualizer.caption}
              />
            )}
            {item.visualizer.type === 'bell-chsh' && (
              <BellChshLab
                initialState={item.visualizer.bellPreset ?? 'singlet'}
                caption={item.visualizer.caption}
              />
            )}
          </section>
        )}

        {/* Step-by-Step Mathematical Derivation (for Examples & Problems) */}
        {item.steps.length > 0 && (
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Step-by-Step Mathematical Solution
              </h2>
              <button
                type="button"
                onClick={() => handleToggleRevealAll(item)}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                {revealAll ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" />
                    Hide Steps (Self-Test)
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" />
                    Reveal All Steps
                  </>
                )}
              </button>
            </div>

            <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
              {item.steps.map((step, idx) => {
                const isOpen = revealedSteps[step.id] ?? revealAll;
                return (
                  <div key={step.id} className="p-4 sm:px-6">
                    <button
                      type="button"
                      onClick={() => handleToggleStep(step.id)}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-blue-700">
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-semibold text-slate-900">
                          {step.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="mt-3 space-y-2 pl-7 text-sm leading-relaxed text-slate-700">
                        <MathText text={step.explanation} />
                        {step.equationLatex && (
                          <div className="rounded-md bg-slate-50 px-4 py-2">
                            <MathFormula display latex={step.equationLatex} />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Executable Python Solver & Verification */}
        {item.solvers.length > 0 && (
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-blue-600" />
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  {isLecture
                    ? 'Interactive Code Verification (SymPy & NumPy)'
                    : 'Real-Time Python Verification (SymPy & NumPy)'}
                </h2>
              </div>
              {!isContinuous && (
                <button
                  type="button"
                  onClick={() => setNavView('sandbox')}
                  className="text-xs font-medium text-blue-600 hover:underline whitespace-nowrap shrink-0"
                >
                  Open Freeform Sandbox
                </button>
              )}
            </div>

            <PythonCell
              itemId={item.id}
              solvers={item.solvers}
              onVerified={handleVerified}
              autoRunSignal={!isContinuous ? autoRunSignal : undefined}
            />
          </section>
        )}
      </article>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar: Row 1 (NTU Crest, Title, Author/Affiliation & Primary Action) + Row 2 (Navigation Tabs) */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:flex-nowrap">
          {/* Brand Masthead */}
          <div className="flex items-center gap-3.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((o) => !o)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden shrink-0"
              aria-label="Toggle chapter index"
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <img
              src={assetUrl('/assets/aistudio/NTU_logo_497172a3.jpeg')}
              alt="Nanyang Technological University"
              className="h-10 sm:h-12 w-auto shrink-0 object-contain"
            />
            <div className="hidden sm:block h-9 w-px bg-slate-200 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <button
                type="button"
                onClick={() => {
                  setNavView('all');
                  setActiveId(activeChapter.items[0]?.id ?? '');
                }}
                className="font-display text-base sm:text-xl font-semibold tracking-tight text-slate-900 text-left leading-snug block"
              >
                {activeChapter.headerTitle}
              </button>
              <p className="mt-0.5 text-xs text-slate-600 leading-snug">
                <span className="font-semibold text-slate-800">KOH Teck Seng</span>
                {' · Senior Lecturer · School of Physical and Mathematical Sciences, Nanyang Technological University'}
              </p>
            </div>
          </div>

          {/* Primary Action Button */}
          <div className="flex items-center shrink-0">
            {activeChapter.noComputation ? (
              <button
                type="button"
                onClick={() => handleSelectChapter('ch1')}
                className="rounded-md bg-indigo-700 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0"
              >
                Open Chapter 1
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (readerMode === 'continuous' && navView !== 'sandbox') {
                    setReaderMode('focused');
                  }
                  setAutoRunSignal((n) => n + 1);
                }}
                className="rounded-md bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                {kernelInfo.status === 'loading'
                  ? 'Loading Python...'
                  : 'Verify Active Unit'}
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Dedicated Navigation Tabs Bar + Chapter Selector */}
        <div className="border-t border-slate-100 bg-slate-50/70">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
            <nav
              aria-label="Notebook views"
              className="flex items-center gap-6 overflow-x-auto text-sm font-medium"
            >
              {(activeChapter.noComputation
                ? ([{ id: 'all', label: 'Front Matter' }] as const)
                : ([
                    { id: 'all', label: 'Full Flow' },
                    { id: 'notes', label: 'Lecture Notes' },
                    { id: 'example', label: 'Examples' },
                    { id: 'problem', label: 'Problems' },
                    { id: 'sandbox', label: 'Sandbox' },
                  ] as const)
              ).map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleSelectNav(link.id)}
                  className={`whitespace-nowrap shrink-0 border-b-2 py-2.5 transition-colors ${
                    navView === link.id
                      ? 'border-blue-600 text-blue-700 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2 py-1.5 shrink-0">
              <label
                htmlFor="chapter-select"
                className="text-xs font-medium text-slate-500 whitespace-nowrap"
              >
                Section:
              </label>
              <select
                id="chapter-select"
                value={activeChapter.id}
                onChange={(e) => handleSelectChapter(e.target.value)}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
              >
                {CHAPTERS.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.id === 'ch0' ? ch.title : `Chapter ${ch.title}`}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        {/* Left Navigation Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'fixed inset-y-0 left-0 z-20 block w-80 bg-white shadow-xl pt-36' : 'hidden'
          } lg:static lg:block lg:w-80 lg:shrink-0 lg:border-r lg:border-slate-200 lg:bg-white lg:pt-0`}
        >
          <div className="flex h-full flex-col">
            <div className="border-b border-slate-200 p-4 space-y-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter notes, examples, problems..."
                  className="w-full rounded-md border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{activeChapter.shortLabel} · PDF Order</span>
                {activeChapter.noComputation ? (
                  <span className="font-mono text-slate-700">
                    {activeChapter.items.length} sections
                  </span>
                ) : (
                  <span className="font-mono text-slate-700">
                    Verified {chapterVerifiedCount}/{activeChapter.items.length}
                  </span>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-5">
              {activeChapter.sections.map((sec, secIdx) => {
                const secItems = filteredItems.filter((i) => i.sectionId === sec.id);
                if (secItems.length === 0) return null;
                const secTheme = getSectionTheme(sec.id, secIdx);
                return (
                  <div key={sec.id} className="space-y-1">
                    <div
                      className={`rounded-md px-2.5 py-1.5 text-xs font-semibold tracking-wide ${secTheme.sidebarBg}`}
                    >
                      {sec.number} {sec.title}
                    </div>
                    <ul className="space-y-0.5">
                      {secItems.map((item) => {
                        const isActive = navView !== 'sandbox' && item.id === activeItem.id;
                        const isVerified = verifiedMap[item.id] === true;
                        const isExampleOrProb =
                          item.category === 'example' || item.category === 'problem';
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => handleSelectItem(item.id)}
                              className={`flex w-full items-start justify-between gap-2 rounded-md py-2 text-left transition-colors ${
                                isExampleOrProb ? 'pl-4 pr-2.5' : 'px-2.5'
                              } ${
                                isActive
                                  ? secTheme.activeItemBg
                                  : 'text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                                  <span
                                    className={
                                      isActive
                                        ? secTheme.activeItemText
                                        : item.category === 'example'
                                          ? 'text-slate-700 font-semibold'
                                          : ''
                                    }
                                  >
                                    {item.numberLabel}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{item.pdfPageRef}</span>
                                </div>
                                <div className="truncate text-xs font-medium text-slate-900">
                                  {item.title}
                                </div>
                              </div>
                              {isVerified && (
                                <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}

              {filteredItems.length === 0 && (
                <div className="px-3 py-8 text-center text-xs text-slate-500">
                  No {activeChapter.shortLabel} units match “{searchQuery}”.
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 bg-slate-50/70 px-4 py-2.5 text-[11px] text-slate-500">
              Last updated: 4 December 2026
            </div>
          </div>
        </aside>

        {/* Backdrop for mobile drawer */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-10 bg-slate-900/30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Notebook Canvas */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 lg:px-10">
          {navView === 'sandbox' ? (
            <div className="mx-auto max-w-4xl space-y-6">
              <div className="space-y-2 border-b border-slate-200 pb-5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>Interactive Python Environment</span>
                  <span aria-hidden="true">·</span>
                  <span>SymPy Symbolic & NumPy Numerical</span>
                </div>
                <h1 className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Quantum Mechanics Python Sandbox
                </h1>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
                  Test custom Hilbert space operators, verify commutator identities, diagonalize Hamiltonians, or plot time-evolution probabilities directly in your browser.
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4 text-xs text-slate-700 space-y-2">
                <div className="font-semibold text-slate-900">Pre-loaded Quantum Helpers</div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 font-mono text-[11px]">
                  <div>• ket0, ket1, bra0, bra1, ket_plus, ket_minus</div>
                  <div>• sx, sy, sz, I2 (SymPy) & np_sx, np_sy, np_sz</div>
                  <div>• dag(M), comm(A, B), anticomm(A, B)</div>
                  <div>• show_latex(label, expr), verify(label, bool)</div>
                </div>
              </div>

              <PythonCell
                itemId={`${activeChapter.id}-sandbox`}
                solvers={sandboxSolvers}
                autoRunSignal={autoRunSignal}
              />
            </div>
          ) : (
            <div className="mx-auto max-w-4xl space-y-6">
              {/* Sub-bar: Sequence Info + Reader Flow Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="text-xs text-slate-500">
                  {activeChapter.title} · Ordered by PDF sequence ({navSequence.length} units)
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 rounded-md bg-slate-200/70 p-0.5">
                    <button
                      type="button"
                      onClick={() => setReaderMode('focused')}
                      className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${
                        readerMode === 'focused'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Focused Unit
                    </button>
                    <button
                      type="button"
                      onClick={() => setReaderMode('continuous')}
                      className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${
                        readerMode === 'continuous'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Continuous Flow
                    </button>
                  </div>
                </div>
              </div>

              {/* Collapsible Source PDF Reference (in Focused Mode) */}
              {readerMode === 'focused' && pdfOpen && (
                <section
                  ref={pdfPanelRef}
                  className="rounded-lg border border-slate-200 bg-white overflow-hidden scroll-mt-32"
                >
                  <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-700">
                    <span>
                      {activeChapter.shortLabel} Lecture Notes PDF ({activeItem.pdfPageRef})
                    </span>
                    <button
                      type="button"
                      onClick={() => setPdfOpen(false)}
                      className="text-slate-500 hover:text-slate-900"
                    >
                      Close
                    </button>
                  </div>
                  <PdfViewer
                    pdfUrl={activeChapter.pdfUrl}
                    title={activeChapter.pdfTitle}
                    targetPage={(() => {
                      const offsets: Record<string, number> = {
                        ch0: 0,
                        ch1: 6,
                        ch2: 34,
                        ch3: 50,
                        ch4: 66,
                        ch5: 86,
                        ch6: 110,
                      };
                      const match = activeItem.pdfPageRef.match(/\d+/);
                      const bookPage = match ? parseInt(match[0], 10) : 1;
                      const offset = offsets[activeChapter.id] ?? 0;
                      return Math.max(1, bookPage - offset);
                    })()}
                  />
                </section>
              )}

              {readerMode === 'continuous' ? (
                <div className="space-y-12">
                  {navSequence.map((item, idx) => {
                    const prevSecId = idx > 0 ? navSequence[idx - 1].sectionId : null;
                    const showBanner = item.sectionId !== prevSecId;
                    return renderUnit(item, true, showBanner);
                  })}
                </div>
              ) : (
                <>
                  {renderUnit(activeItem, false, true)}

                  {/* Previous / Next Navigation Footer */}
                  <footer className="flex items-center justify-between gap-4 border-t border-slate-200 pt-6 pb-8">
                    {prevItem ? (
                      <button
                        type="button"
                        onClick={() => handleSelectItem(prevItem.id)}
                        className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-left hover:bg-slate-50"
                      >
                        <ChevronLeft className="h-4 w-4 text-slate-500 shrink-0" />
                        <div>
                          <div className="text-[11px] text-slate-500">Previous</div>
                          <div className="text-xs font-semibold text-slate-900">
                            {prevItem.numberLabel} · {prevItem.title}
                          </div>
                        </div>
                      </button>
                    ) : (
                      <div />
                    )}

                    {nextItem && (
                      <button
                        type="button"
                        onClick={() => handleSelectItem(nextItem.id)}
                        className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-right hover:bg-slate-50"
                      >
                        <div>
                          <div className="text-[11px] text-slate-500">Next</div>
                          <div className="text-xs font-semibold text-slate-900">
                            {nextItem.numberLabel} · {nextItem.title}
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-slate-500 shrink-0" />
                      </button>
                    )}
                  </footer>
                </>
              )}
            </div>
          )}

          <div className="mx-auto mt-10 max-w-4xl border-t border-slate-200 pt-4 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
            <span>
              KOH Teck Seng · Senior Lecturer · School of Physical and Mathematical Sciences, Nanyang Technological University
            </span>
            <span>Last updated: 4 December 2026</span>
          </div>
        </main>
      </div>
    </div>
  );
}
