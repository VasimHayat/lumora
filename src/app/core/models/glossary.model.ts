import { Level } from './curriculum.model';

export interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
  level: Level;
  related?: string[];
}
