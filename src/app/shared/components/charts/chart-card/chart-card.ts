import { Component, computed, inject, input } from '@angular/core';
import { ChartModule } from 'primeng/chart';
import { ChartSpec } from '../../../../core/models';
import { ThemeService } from '../../../../core/services/theme.service';

/**
 * Reusable data chart built on PrimeNG <p-chart> (Chart.js 4).
 * Feed it a ChartSpec and it builds the Chart.js data + options for
 * line / bar / volume / donut. Re-themes automatically on dark-mode toggle.
 */
@Component({
  selector: 'lum-chart-card',
  imports: [ChartModule],
  template: `
    <div
      class="rounded-2xl border border-[var(--p-content-border-color)] bg-[var(--p-content-background)] p-4 shadow-sm"
    >
      @if (spec().title) {
        <div class="mb-3 text-sm font-semibold">{{ spec().title }}</div>
      }
      <div [style.height.px]="height()">
        <p-chart
          [type]="chartType()"
          [data]="data()"
          [options]="options()"
          [style]="{ height: '100%' }"
        />
      </div>
    </div>
  `,
})
export class ChartCard {
  spec = input.required<ChartSpec>();
  height = input(260);

  private theme = inject(ThemeService);
  private palette = ['#b21e72', '#6d1147', '#d94e97', '#a01a6d', '#ee82ba', '#c4ad98'];

  protected chartType = computed(() => {
    const k = this.spec().kind;
    if (k === 'donut') return 'doughnut';
    if (k === 'volume') return 'bar';
    return k; // 'line' | 'bar'
  });

  protected data = computed(() => {
    const s = this.spec();
    const series = s.series ?? [];

    if (s.kind === 'donut') {
      const single = series[0];
      return {
        labels: s.labels ?? [],
        datasets: [
          {
            data: single?.data ?? [],
            backgroundColor: (single?.data ?? []).map((_, i) => this.palette[i % this.palette.length]),
            borderWidth: 0,
          },
        ],
      };
    }

    return {
      labels: s.labels ?? [],
      datasets: series.map((ser, i) => {
        const color = ser.color ?? this.palette[i % this.palette.length];
        const isBar = s.kind === 'volume' || s.kind === 'bar';
        return {
          label: ser.name,
          data: ser.data,
          borderColor: color,
          backgroundColor: isBar ? color : this.alpha(color, 0.12),
          fill: !isBar,
          tension: 0.35,
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 4,
          borderRadius: isBar ? 4 : 0,
        };
      }),
    };
  });

  protected options = computed(() => {
    // depend on theme so options rebuild on toggle
    const dark = this.theme.isDark();
    const text = dark ? '#c9a9bd' : '#6b625b';
    const grid = dark ? 'rgba(201,169,189,0.15)' : 'rgba(107,98,91,0.12)';
    const isDonut = this.spec().kind === 'donut';

    return {
      maintainAspectRatio: false,
      responsive: true,
      plugins: {
        legend: {
          display: (this.spec().series?.length ?? 0) > 1 || isDonut,
          position: isDonut ? 'right' : 'top',
          labels: { color: text, usePointStyle: true, boxWidth: 8, padding: 14 },
        },
        tooltip: { mode: 'index', intersect: false },
      },
      ...(isDonut
        ? { cutout: '62%' }
        : {
            scales: {
              x: { ticks: { color: text, maxRotation: 0 }, grid: { display: false } },
              y: { ticks: { color: text }, grid: { color: grid } },
            },
          }),
    };
  });

  private alpha(hex: string, a: number): string {
    const h = hex.replace('#', '');
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    return `rgba(${r},${g},${b},${a})`;
  }
}
