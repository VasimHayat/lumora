import { Component, input } from '@angular/core';

/** Small stat card: label, big value, optional change %, optional icon. */
@Component({
  selector: 'lum-kpi-tile',
  template: `
    <div
      class="rounded-2xl border border-[var(--p-content-border-color)] bg-[var(--p-content-background)] p-4 shadow-sm"
    >
      <div class="flex items-start justify-between">
        <span class="text-xs font-medium text-[var(--p-text-muted-color)]">{{ label() }}</span>
        @if (icon()) {
          <span class="grid h-8 w-8 place-items-center rounded-lg" [style.background]="iconBg()">
            <i [class]="icon()" [style.color]="iconColor()"></i>
          </span>
        }
      </div>
      <div class="mt-2 text-2xl font-bold tracking-tight">{{ value() }}</div>
      @if (change() !== null && change() !== undefined) {
        <div class="mt-1 flex items-center gap-1 text-xs font-semibold" [class]="changeClass()">
          <i [class]="change()! >= 0 ? 'pi pi-arrow-up-right' : 'pi pi-arrow-down-right'"></i>
          {{ change()! >= 0 ? '+' : '' }}{{ change() }}%
          @if (sub()) {
            <span class="font-normal text-[var(--p-text-muted-color)]">· {{ sub() }}</span>
          }
        </div>
      } @else if (sub()) {
        <div class="mt-1 text-xs text-[var(--p-text-muted-color)]">{{ sub() }}</div>
      }
    </div>
  `,
})
export class KpiTile {
  label = input.required<string>();
  value = input.required<string | number | null>();
  change = input<number | null>(null);
  sub = input<string>('');
  icon = input<string>('');
  iconColor = input<string>('#10b981');
  iconBg = input<string>('rgba(16,185,129,0.12)');

  changeClass() {
    return (this.change() ?? 0) >= 0 ? 'text-bull' : 'text-bear';
  }
}
