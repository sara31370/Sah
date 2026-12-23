import { DesignPattern, FlowNode, PhaseOption } from '../types';
import { PATTERNS_PART_A } from './patternsPartA';
import { PATTERNS_PART_B } from './patternsPartB';

export const PATTERNS: DesignPattern[] = [...PATTERNS_PART_A, ...PATTERNS_PART_B];

export const PHASE_OPTIONS: PhaseOption[] = [
  { id: 'all', label: 'همه الگوها' },
  { id: 'ingestion', label: 'دریافت و آماده‌سازی' },
  { id: 'knowledge', label: 'دانش و بازیابی' },
  { id: 'generation', label: 'تولید و قالب‌بندی' },
  { id: 'governance', label: 'حاکمیت و تاب‌آوری' },
];

export const SECTION_DEFS = [
  { key: 'overview', number: 1, title: 'معرفی و هدف' },
  { key: 'problem', number: 2, title: 'مسئله‌ای که حل می‌کند' },
  { key: 'architecture', number: 3, title: 'معماری و اجزا' },
  { key: 'dataFlow', number: 4, title: 'جریان داده و تعامل' },
  { key: 'tradeoffs', number: 5, title: 'مزایا و معایب' },
  { key: 'implementation', number: 6, title: 'ملاحظات پیاده‌سازی' },
  { key: 'evaluation', number: 7, title: 'ارزیابی و معیارهای موفقیت' },
  { key: 'relations', number: 8, title: 'ارتباط با سایر الگوها' },
  { key: 'example', number: 9, title: 'مثال کاربردی در حوزه اسناد سازمانی' },
] as const;

export const FLOW_NODES: FlowNode[] = [
  {
    id: 'actor-in',
    title: 'کاربر / تحلیل‌گر',
    subtitle: 'ثبت پرسش یا بارگذاری سند',
    kind: 'actor',
  },
  {
    id: 'guardrails-in',
    title: 'Guardrails',
    subtitle: 'کنترل ورودی',
    kind: 'pattern',
    patternId: 'guardrails',
  },
  {
    id: 'doc-ingestion',
    title: 'Document Ingestion',
    subtitle: 'دریافت و نرمال‌سازی',
    kind: 'pattern',
    patternId: 'document-ingestion',
  },
  {
    id: 'ocr-layout',
    title: 'OCR & Layout Parsing',
    subtitle: 'استخراج ساختار',
    kind: 'pattern',
    patternId: 'ocr-layout-parsing',
  },
  {
    id: 'chunking-indexing',
    title: 'Chunking & Indexing',
    subtitle: 'قطعه‌بندی و نمایه',
    kind: 'pattern',
    patternId: 'chunking-indexing',
  },
  {
    id: 'knowledge-graph',
    title: 'Knowledge Graph',
    subtitle: 'اتصال دانش بین اسناد',
    kind: 'pattern',
    patternId: 'knowledge-graph',
  },
  {
    id: 'planning',
    title: 'Planning',
    subtitle: 'هماهنگی مراحل',
    kind: 'orchestrator',
  },
  {
    id: 'semantic-cache',
    title: 'Semantic Cache',
    subtitle: 'پاسخ مشابه',
    kind: 'pattern',
    patternId: 'semantic-cache',
  },
  {
    id: 'rag',
    title: 'RAG',
    subtitle: 'بازیابی مستند',
    kind: 'pattern',
    patternId: 'rag',
  },
  {
    id: 'prompt-template',
    title: 'Prompt Template',
    subtitle: 'ساخت دستور',
    kind: 'pattern',
    patternId: 'prompt-template',
  },
  {
    id: 'model-gateway',
    title: 'Model Gateway',
    subtitle: 'فراخوانی مدل',
    kind: 'pattern',
    patternId: 'model-gateway',
  },
  {
    id: 'structured-output',
    title: 'Structured Output',
    subtitle: 'قالب پاسخ مستند',
    kind: 'pattern',
    patternId: 'structured-output',
  },
  {
    id: 'guardrails-out',
    title: 'Guardrails',
    subtitle: 'کنترل خروجی',
    kind: 'pattern',
    patternId: 'guardrails',
  },
  {
    id: 'hitl',
    title: 'Human-in-the-Loop',
    subtitle: 'بازبینی موارد حساس',
    kind: 'pattern',
    patternId: 'human-in-the-loop',
  },
  {
    id: 'actor-out',
    title: 'کاربر / تحلیل‌گر',
    subtitle: 'دریافت پاسخ مستند',
    kind: 'actor',
  },
];

export const DIAGRAM_CAPTION =
  'Human-in-the-Loop فقط برای موارد حساس یا مبهم بازبینی انسانی را فعال می‌کند؛ Fallback نیز شکست مراحل را با مسیر جایگزین امن مدیریت می‌کند.';

export const PLANNING_NOTE =
  'لایه Planning نقش هماهنگ‌کننده مرکزی جریان پرسش‌محور را بر عهده دارد: نوع درخواست کاربر (پاسخ به پرسش، مقایسه اسناد، یا استخراج فیلد کلیدی) را تشخیص می‌دهد، توالی بررسی Semantic Cache، بازیابی ترکیبی RAG و پیمایش Knowledge Graph را زمان‌بندی می‌کند و هنگام نیاز به اطلاعات تکمیلی از چند سند مختلف، مراحل را به‌صورت کنترل‌شده اجرا می‌نماید.';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(value: number | string, padTwo = false): string {
  const raw = padTwo ? String(value).padStart(2, '0') : String(value);
  return raw.replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}
