import { Component, computed, signal } from '@angular/core';
import { ChartCard } from '../../shared/components/charts/chart-card/chart-card';
import { CandlestickChart } from '../../shared/components/charts/candlestick-chart/candlestick-chart';
import { Callout } from '../../shared/components/ui/callout/callout';
import { Candle, ChartSpec } from '../../core/models';

type LabType = 'candlestick' | 'line' | 'bar' | 'donut';

@Component({
  selector: 'lum-charts-lab',
  imports: [ChartCard, CandlestickChart, Callout],
  templateUrl: './charts-lab.html',
})
export class ChartsLab {
  protected type = signal<LabType>('candlestick');

  protected readonly options: { key: LabType; label: string; icon: string }[] = [
    { key: 'candlestick', label: 'Candlestick', icon: 'pi pi-chart-bar' },
    { key: 'line', label: 'Line', icon: 'pi pi-chart-line' },
    { key: 'bar', label: 'Bar', icon: 'pi pi-chart-bar' },
    { key: 'donut', label: 'Donut', icon: 'pi pi-chart-pie' },
  ];

  protected candles: Candle[] = [
    { t: 'Mon', o: 100, h: 105, l: 98, c: 104 },
    { t: 'Tue', o: 104, h: 106, l: 101, c: 102 },
    { t: 'Wed', o: 102, h: 108, l: 102, c: 107 },
    { t: 'Thu', o: 107, h: 109, l: 104, c: 105 },
    { t: 'Fri', o: 105, h: 112, l: 105, c: 111 },
    { t: 'Sat', o: 111, h: 113, l: 109, c: 110 },
    { t: 'Sun', o: 110, h: 115, l: 110, c: 114 },
  ];

  protected spec = computed<ChartSpec>(() => {
    const labels = this.candles.map((c) => c.t);
    const closes = this.candles.map((c) => c.c);
    switch (this.type()) {
      case 'line':
        return { kind: 'line', title: 'Closing price (line)', labels, series: [{ name: 'Close', data: closes }] };
      case 'bar':
        return { kind: 'bar', title: 'Closing price (bar)', labels, series: [{ name: 'Close', data: closes }] };
      case 'donut':
        return {
          kind: 'donut',
          title: 'Sample allocation',
          labels: ['Stocks', 'Bonds', 'Cash', 'Crypto'],
          series: [{ name: 'Weight', data: [55, 25, 15, 5] }],
        };
      default:
        return { kind: 'line', labels, series: [{ name: 'Close', data: closes }] };
    }
  });

  protected explanation = computed(() => {
    const map: Record<LabType, string> = {
      candlestick:
        'Candlesticks show all four prices (open, high, low, close) per period. Best for spotting momentum, reversals and patterns.',
      line: 'Line charts connect closing prices. Cleanest way to see the overall trend, but they hide intraday highs and lows.',
      bar: 'Bar (column) charts are great for comparing discrete values — like volume per day or revenue per quarter.',
      donut: 'Donut/pie charts show proportions of a whole — ideal for portfolio allocation or sector weights.',
    };
    return map[this.type()];
  });

  set(t: LabType) {
    this.type.set(t);
  }
}
