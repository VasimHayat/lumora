import { Component, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { MarketDataService } from '../../core/services/market-data.service';
import { ProgressService } from '../../core/services/progress.service';
import { PercentChangePipe } from '../../shared/pipes/percent-change.pipe';
import { MarketCapPipe } from '../../shared/pipes/market-cap.pipe';

type SortKey = 'symbol' | 'price' | 'changePct' | 'marketCap' | 'pe';

@Component({
  selector: 'lum-markets',
  imports: [PercentChangePipe, MarketCapPipe, DecimalPipe],
  templateUrl: './markets.html',
})
export class Markets {
  protected market = inject(MarketDataService);
  protected progress = inject(ProgressService);

  protected sortKey = signal<SortKey>('marketCap');
  protected sortDir = signal<1 | -1>(-1);

  constructor() {
    this.market.init();
  }

  protected sortedStocks = computed(() => {
    const key = this.sortKey();
    const dir = this.sortDir();
    return [...this.market.stocks()].sort((a, b) => {
      const av = a[key];
      const bv = b[key];
      if (typeof av === 'string') return av.localeCompare(bv as string) * dir;
      return ((av as number) - (bv as number)) * dir;
    });
  });

  sortBy(key: SortKey) {
    if (this.sortKey() === key) {
      this.sortDir.update((d) => (d === 1 ? -1 : 1));
    } else {
      this.sortKey.set(key);
      this.sortDir.set(-1);
    }
  }

  heatColor(pct: number): string {
    const capped = Math.max(-3, Math.min(3, pct));
    const alpha = (Math.abs(capped) / 3) * 0.85 + 0.15;
    return capped >= 0 ? `rgba(22,163,74,${alpha})` : `rgba(220,38,38,${alpha})`;
  }

  toggleWatch(symbol: string, ev: Event) {
    ev.stopPropagation();
    this.progress.toggleWatch(symbol);
  }
}
