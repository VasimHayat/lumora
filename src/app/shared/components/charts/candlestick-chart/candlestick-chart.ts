import { Component, computed, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Candle } from '../../../../core/models';

interface DrawnCandle {
  x: number;
  wickTop: number;
  wickBottom: number;
  bodyTop: number;
  bodyH: number;
  bull: boolean;
  bodyW: number;
  label: string;
  raw: Candle;
}

/**
 * Pure-SVG candlestick chart. Maps OHLC values into a viewBox so it scales
 * responsively. Green = close >= open (bullish), red = close < open (bearish).
 */
@Component({
  selector: 'lum-candlestick-chart',
  imports: [DecimalPipe],
  templateUrl: './candlestick-chart.html',
})
export class CandlestickChart {
  candles = input.required<Candle[]>();
  title = input<string>('');

  // viewBox geometry
  readonly W = 720;
  readonly H = 320;
  readonly padL = 48;
  readonly padR = 12;
  readonly padT = 12;
  readonly padB = 28;

  protected bullColor = '#16a34a';
  protected bearColor = '#dc2626';

  private get plotW() {
    return this.W - this.padL - this.padR;
  }
  private get plotH() {
    return this.H - this.padT - this.padB;
  }

  protected min = computed(() => Math.min(...this.candles().map((c) => c.l)));
  protected max = computed(() => Math.max(...this.candles().map((c) => c.h)));

  /** Y price gridlines (5 evenly spaced). */
  protected yTicks = computed(() => {
    const min = this.min();
    const max = this.max();
    const ticks = [];
    for (let i = 0; i <= 4; i++) {
      const price = min + ((max - min) * i) / 4;
      ticks.push({ price, y: this.yFor(price) });
    }
    return ticks;
  });

  protected drawn = computed<DrawnCandle[]>(() => {
    const data = this.candles();
    const n = data.length;
    const slot = this.plotW / n;
    const bodyW = Math.max(4, slot * 0.6);

    return data.map((c, i) => {
      const x = this.padL + slot * i + slot / 2;
      const bull = c.c >= c.o;
      const bodyTop = this.yFor(Math.max(c.o, c.c));
      const bodyBottom = this.yFor(Math.min(c.o, c.c));
      return {
        x,
        wickTop: this.yFor(c.h),
        wickBottom: this.yFor(c.l),
        bodyTop,
        bodyH: Math.max(1, bodyBottom - bodyTop),
        bull,
        bodyW,
        label: c.t,
        raw: c,
      };
    });
  });

  private yFor(price: number): number {
    const min = this.min();
    const max = this.max();
    const ratio = (price - min) / (max - min || 1);
    return this.padT + this.plotH - ratio * this.plotH;
  }
}
