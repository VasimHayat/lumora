import { Component } from '@angular/core';

/** Classic option payoff "hockey sticks": a long call (left) and a long put (right). */
@Component({
  selector: 'lum-options-payoff',
  templateUrl: './options-payoff.html',
})
export class OptionsPayoff {
  readonly bull = '#16a34a';
  readonly bear = '#dc2626';
}
