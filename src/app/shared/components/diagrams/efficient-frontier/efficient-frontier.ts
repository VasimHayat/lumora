import { Component } from '@angular/core';

/** Risk vs. return: the efficient frontier curve, with individual stocks sitting below it. */
@Component({
  selector: 'lum-efficient-frontier',
  templateUrl: './efficient-frontier.html',
})
export class EfficientFrontier {
  /** Scattered single-asset points (less efficient — inside/right of the frontier). */
  readonly assets = [
    { x: 300, y: 210 },
    { x: 360, y: 170 },
    { x: 420, y: 200 },
    { x: 470, y: 140 },
    { x: 250, y: 230 },
    { x: 390, y: 240 },
  ];
}
