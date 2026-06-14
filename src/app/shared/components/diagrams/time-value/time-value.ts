import { Component } from '@angular/core';

interface Node {
  x: number;
  barTop: number;
  label: string;
  value: string;
}

/** TVM timeline: $1,000 today growing into the future at 8% (compounding). */
@Component({
  selector: 'lum-time-value',
  templateUrl: './time-value.html',
})
export class TimeValue {
  readonly baseline = 230;
  // value -> bar height scaled so $4,661 ≈ 160px
  readonly nodes: Node[] = [
    { x: 130, barTop: this.top(1000), label: 'Today', value: '$1,000' },
    { x: 300, barTop: this.top(1469), label: 'Year 5', value: '$1,469' },
    { x: 470, barTop: this.top(2159), label: 'Year 10', value: '$2,159' },
    { x: 640, barTop: this.top(4661), label: 'Year 20', value: '$4,661' },
  ];

  /** Smooth path through the bar tops for the growth curve. */
  readonly curve = this.nodes
    .map((n, i) => `${i === 0 ? 'M' : 'L'}${n.x},${n.barTop}`)
    .join(' ');

  private top(v: number): number {
    return this.baseline - (v / 4661) * 160;
  }
}
