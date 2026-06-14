import { Component, computed, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { DataService } from '../../core/services/data.service';
import { MarketDataService } from '../../core/services/market-data.service';
import { ProgressService } from '../../core/services/progress.service';
import { KpiTile } from '../../shared/components/ui/kpi-tile/kpi-tile';
import { ChartCard } from '../../shared/components/charts/chart-card/chart-card';
import { PercentChangePipe } from '../../shared/pipes/percent-change.pipe';
import { ChartSpec } from '../../core/models';

@Component({
  selector: 'lum-dashboard',
  imports: [RouterLink, KpiTile, ChartCard, PercentChangePipe, DecimalPipe],
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private data = inject(DataService);
  protected market = inject(MarketDataService);
  protected progress = inject(ProgressService);

  protected modules = toSignal(this.data.getModules(), { initialValue: [] });

  constructor() {
    this.market.init();
  }

  protected totalLessons = computed(() =>
    this.modules().reduce((s, m) => s + m.lessons.length, 0),
  );
  protected overallPct = computed(() => {
    const t = this.totalLessons();
    return t ? Math.round((this.progress.completedCount() / t) * 100) : 0;
  });

  /** Next uncompleted lesson across all modules. */
  protected nextLesson = computed(() => {
    for (const m of this.modules()) {
      for (const l of m.lessons) {
        if (!this.progress.isLessonComplete(l.id)) return { ...l, moduleTitle: m.title };
      }
    }
    return null;
  });

  protected gainers = computed(() =>
    [...this.market.stocks()].sort((a, b) => b.changePct - a.changePct).slice(0, 3),
  );
  protected losers = computed(() =>
    [...this.market.stocks()].sort((a, b) => a.changePct - b.changePct).slice(0, 3),
  );

  /** Line chart of the headline index. */
  protected indexChart = computed<ChartSpec>(() => {
    const idx = this.market.indices()[0];
    return {
      kind: 'line',
      title: idx ? `${idx.name} (${idx.symbol})` : 'Market',
      labels: (idx?.history ?? []).map((_, i) => `T${i + 1}`),
      series: [{ name: idx?.symbol ?? '', data: idx?.history ?? [], color: '#b21e72' }],
    };
  });
}
