import { Component, computed, input } from '@angular/core';
import { CalloutKind } from '../../../../core/models';

/** Highlighted box for tips / warnings / notes / examples inside lessons. */
@Component({
  selector: 'lum-callout',
  template: `
    <div class="my-4 flex gap-3 rounded-xl border-l-4 p-4" [style.border-color]="cfg().color" [style.background]="cfg().bg">
      <i [class]="cfg().icon" class="mt-0.5 text-lg" [style.color]="cfg().color"></i>
      <div class="text-sm leading-relaxed">
        <div class="mb-0.5 font-semibold" [style.color]="cfg().color">{{ cfg().title }}</div>
        <div class="text-[var(--p-text-color)]"><ng-content /></div>
      </div>
    </div>
  `,
})
export class Callout {
  kind = input<CalloutKind>('note');

  protected cfg = computed(() => {
    const map: Record<CalloutKind, { title: string; icon: string; color: string; bg: string }> = {
      tip: { title: 'Tip', icon: 'pi pi-lightbulb', color: '#16a34a', bg: 'rgba(22,163,74,0.08)' },
      warning: {
        title: 'Watch out',
        icon: 'pi pi-exclamation-triangle',
        color: '#d97706',
        bg: 'rgba(217,119,6,0.08)',
      },
      note: { title: 'Note', icon: 'pi pi-info-circle', color: '#2563eb', bg: 'rgba(37,99,235,0.08)' },
      example: {
        title: 'Example',
        icon: 'pi pi-bookmark',
        color: '#7c3aed',
        bg: 'rgba(124,58,237,0.08)',
      },
    };
    return map[this.kind()];
  });
}
