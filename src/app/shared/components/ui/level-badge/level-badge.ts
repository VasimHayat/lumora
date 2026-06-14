import { Component, computed, input } from '@angular/core';
import { Level } from '../../../../core/models';

/** Colored pill showing difficulty level. */
@Component({
  selector: 'lum-level-badge',
  template: `
    <span
      class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
      [style.background]="cfg().bg"
      [style.color]="cfg().color"
    >
      <span class="h-1.5 w-1.5 rounded-full" [style.background]="cfg().color"></span>
      {{ cfg().label }}
    </span>
  `,
})
export class LevelBadge {
  level = input.required<Level>();

  protected cfg = computed(() => {
    const map: Record<Level, { label: string; color: string; bg: string }> = {
      beginner: { label: 'Beginner', color: '#16a34a', bg: 'rgba(22,163,74,0.12)' },
      intermediate: { label: 'Intermediate', color: '#d97706', bg: 'rgba(217,119,6,0.12)' },
      advanced: { label: 'Advanced', color: '#dc2626', bg: 'rgba(220,38,38,0.12)' },
    };
    return map[this.level()];
  });
}
