/**
 * Curriculum domain models.
 * A `Module` groups `Lesson`s. A lesson is built from ordered content `blocks`
 * so the same renderer can display text, diagrams, charts, callouts and key-points.
 */

export type Level = 'beginner' | 'intermediate' | 'advanced';

/** The visual a lesson block can render. Drives the <lesson-block> switch. */
export type BlockType =
  | 'text' // a paragraph / markdown-lite string
  | 'heading' // sub-heading inside a lesson
  | 'callout' // highlighted tip / warning / note
  | 'keypoints' // bulleted "remember this" list
  | 'diagram' // a named SVG concept diagram
  | 'chart' // a data chart (line / volume / donut / bar)
  | 'candlestick' // custom SVG candlestick chart from OHLC data
  | 'formula' // a formula with explanation
  | 'table'; // simple comparison table

export type CalloutKind = 'tip' | 'warning' | 'note' | 'example';

/** Identifiers for the hand-built SVG diagrams in shared/components/diagrams. */
export type DiagramKind =
  | 'market-structure'
  | 'order-book'
  | 'candlestick-anatomy'
  | 'bull-bear-cycle'
  | 'time-value'
  | 'index-basket'
  | 'income-statement-waterfall'
  | 'balance-sheet'
  | 'options-payoff'
  | 'efficient-frontier'
  | 'head-shoulders'
  | 'double-top'
  | 'order-flow';

export interface ChartSpec {
  kind: 'line' | 'volume' | 'donut' | 'bar';
  title?: string;
  /** Reference to a dataset key in stocks.json / inline data. */
  dataKey?: string;
  /** Inline data for self-contained lesson charts. */
  labels?: string[];
  series?: { name: string; data: number[]; color?: string }[];
}

export interface Candle {
  t: string; // label / date
  o: number;
  h: number;
  l: number;
  c: number;
  v?: number;
}

export interface LessonBlock {
  type: BlockType;
  text?: string;
  level?: number; // for heading
  calloutKind?: CalloutKind;
  items?: string[]; // keypoints / table-less lists
  diagram?: DiagramKind;
  chart?: ChartSpec;
  candles?: Candle[];
  formula?: { expression: string; where?: string[] };
  table?: { headers: string[]; rows: string[][] };
  caption?: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  summary: string;
  level: Level;
  durationMin: number;
  /** PrimeIcon class, e.g. 'pi pi-chart-line'. */
  icon: string;
  blocks: LessonBlock[];
  quizId?: string;
}

export interface ModuleSummary {
  id: string;
  title: string;
  description: string;
  level: Level;
  icon: string;
  accent: string; // tailwind/hex accent for the module card
  lessons: LessonRef[];
}

export interface LessonRef {
  id: string;
  title: string;
  durationMin: number;
}
