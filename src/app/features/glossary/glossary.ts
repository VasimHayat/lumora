import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { DataService } from '../../core/services/data.service';
import { LevelBadge } from '../../shared/components/ui/level-badge/level-badge';

@Component({
  selector: 'lum-glossary',
  imports: [FormsModule, LevelBadge],
  templateUrl: './glossary.html',
})
export class Glossary {
  private data = inject(DataService);

  protected terms = toSignal(this.data.getGlossary(), { initialValue: [] });
  protected query = signal('');
  protected activeCategory = signal('All');

  protected categories = computed(() => [
    'All',
    ...Array.from(new Set(this.terms().map((t) => t.category))).sort(),
  ]);

  protected filtered = computed(() => {
    const q = this.query().toLowerCase().trim();
    const cat = this.activeCategory();
    return this.terms()
      .filter((t) => cat === 'All' || t.category === cat)
      .filter(
        (t) =>
          !q ||
          t.term.toLowerCase().includes(q) ||
          t.definition.toLowerCase().includes(q),
      )
      .sort((a, b) => a.term.localeCompare(b.term));
  });

  setCategory(c: string) {
    this.activeCategory.set(c);
  }
}
