import { Component, computed, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChartCard } from '../../shared/components/charts/chart-card/chart-card';
import { ChartSpec } from '../../core/models';

@Component({
  selector: 'lum-calculators',
  imports: [FormsModule, ChartCard, DecimalPipe],
  templateUrl: './calculators.html',
})
export class Calculators {
  // ---- Compound growth ----
  protected principal = signal(1000);
  protected monthly = signal(200);
  protected rate = signal(8); // annual %
  protected years = signal(10);

  /** Year-by-year balance with monthly compounding. */
  private growthSeries = computed(() => {
    const r = this.rate() / 100 / 12;
    const months = this.years() * 12;
    let bal = this.principal();
    const yearly: number[] = [this.principal()];
    let contributed = this.principal();
    for (let m = 1; m <= months; m++) {
      bal = bal * (1 + r) + this.monthly();
      contributed += this.monthly();
      if (m % 12 === 0) yearly.push(Math.round(bal));
    }
    return { yearly, finalBalance: Math.round(bal), contributed: Math.round(contributed) };
  });

  protected finalBalance = computed(() => this.growthSeries().finalBalance);
  protected totalContributed = computed(() => this.growthSeries().contributed);
  protected totalInterest = computed(() => this.finalBalance() - this.totalContributed());

  protected growthChart = computed<ChartSpec>(() => ({
    kind: 'line',
    title: 'Projected balance by year',
    labels: this.growthSeries().yearly.map((_, i) => `Y${i}`),
    series: [{ name: 'Balance', data: this.growthSeries().yearly, color: '#10b981' }],
  }));

  // ---- Position size ----
  protected account = signal(10000);
  protected riskPct = signal(1);
  protected entry = signal(100);
  protected stop = signal(95);

  protected riskAmount = computed(() => (this.account() * this.riskPct()) / 100);
  protected perShareRisk = computed(() => Math.max(0, this.entry() - this.stop()));
  protected shares = computed(() => {
    const psr = this.perShareRisk();
    return psr > 0 ? Math.floor(this.riskAmount() / psr) : 0;
  });
  protected positionValue = computed(() => this.shares() * this.entry());

  // ---- Risk / reward ----
  protected rrEntry = signal(100);
  protected rrStop = signal(95);
  protected rrTarget = signal(115);

  protected rrRisk = computed(() => Math.max(0, this.rrEntry() - this.rrStop()));
  protected rrReward = computed(() => Math.max(0, this.rrTarget() - this.rrEntry()));
  protected rrRatio = computed(() => {
    const risk = this.rrRisk();
    return risk > 0 ? this.rrReward() / risk : 0;
  });

  num(v: string | number): number {
    const n = typeof v === 'number' ? v : parseFloat(v);
    return isNaN(n) ? 0 : n;
  }
}
