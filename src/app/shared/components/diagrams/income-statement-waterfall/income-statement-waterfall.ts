import { Component } from '@angular/core';

/**
 * Vertical "waterfall" of an income statement: total Revenue at the top narrows,
 * step by step, down to Net Income — then divides into EPS.
 * Box widths are proportional to the dollar value (a funnel feel).
 */
@Component({
  selector: 'lum-income-statement-waterfall',
  templateUrl: './income-statement-waterfall.html',
})
export class IncomeStatementWaterfall {}
