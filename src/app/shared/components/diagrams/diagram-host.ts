import { Component, input } from '@angular/core';
import { DiagramKind } from '../../../core/models';
import { CandlestickAnatomy } from './candlestick-anatomy/candlestick-anatomy';
import { OrderBook } from './order-book/order-book';
import { MarketStructure } from './market-structure/market-structure';
import { BullBearCycle } from './bull-bear-cycle/bull-bear-cycle';
import { TimeValue } from './time-value/time-value';
import { IndexBasket } from './index-basket/index-basket';
import { IncomeStatementWaterfall } from './income-statement-waterfall/income-statement-waterfall';
import { BalanceSheet } from './balance-sheet/balance-sheet';
import { OptionsPayoff } from './options-payoff/options-payoff';
import { EfficientFrontier } from './efficient-frontier/efficient-frontier';
import { HeadShoulders } from './head-shoulders/head-shoulders';
import { DoubleTop } from './double-top/double-top';

/** Renders the named SVG concept diagram requested by a lesson block. */
@Component({
  selector: 'lum-diagram',
  imports: [
    CandlestickAnatomy,
    OrderBook,
    MarketStructure,
    BullBearCycle,
    TimeValue,
    IndexBasket,
    IncomeStatementWaterfall,
    BalanceSheet,
    OptionsPayoff,
    EfficientFrontier,
    HeadShoulders,
    DoubleTop,
  ],
  template: `
    @switch (kind()) {
      @case ('candlestick-anatomy') {
        <lum-candlestick-anatomy />
      }
      @case ('order-book') {
        <lum-order-book />
      }
      @case ('market-structure') {
        <lum-market-structure />
      }
      @case ('bull-bear-cycle') {
        <lum-bull-bear-cycle />
      }
      @case ('time-value') {
        <lum-time-value />
      }
      @case ('index-basket') {
        <lum-index-basket />
      }
      @case ('income-statement-waterfall') {
        <lum-income-statement-waterfall />
      }
      @case ('balance-sheet') {
        <lum-balance-sheet />
      }
      @case ('options-payoff') {
        <lum-options-payoff />
      }
      @case ('efficient-frontier') {
        <lum-efficient-frontier />
      }
      @case ('head-shoulders') {
        <lum-head-shoulders />
      }
      @case ('double-top') {
        <lum-double-top />
      }
      @default {
        <div class="rounded-xl border border-dashed border-[var(--p-content-border-color)] p-6 text-center text-sm text-[var(--p-text-muted-color)]">
          Diagram "{{ kind() }}" coming soon
        </div>
      }
    }
  `,
})
export class DiagramHost {
  kind = input.required<DiagramKind>();
}
