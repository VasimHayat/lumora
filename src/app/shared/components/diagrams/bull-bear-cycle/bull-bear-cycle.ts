import { Component } from '@angular/core';

/** The market cycle: a bull climb, a bear decline, then recovery — with the emotions that drive each phase. */
@Component({
  selector: 'lum-bull-bear-cycle',
  templateUrl: './bull-bear-cycle.html',
})
export class BullBearCycle {
  readonly bull = '#16a34a';
  readonly bear = '#dc2626';
}
