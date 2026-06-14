import { Component } from '@angular/core';

interface Chip {
  y: number;
  symbol: string;
  weight: string;
}

/** Shows several stocks rolling up into one index number (market-cap weighted). */
@Component({
  selector: 'lum-index-basket',
  templateUrl: './index-basket.html',
})
export class IndexBasket {
  readonly chips: Chip[] = [
    { y: 30, symbol: 'NVTX', weight: '28%' },
    { y: 80, symbol: 'LUMR', weight: '24%' },
    { y: 130, symbol: 'HELX', weight: '20%' },
    { y: 180, symbol: 'ORBT', weight: '16%' },
    { y: 230, symbol: 'VERA', weight: '12%' },
  ];

  /** Cubic path from a chip's right edge to the index box. */
  pathFor(y: number): string {
    const startX = 210;
    const startY = y + 19;
    const endX = 470;
    const endY = 150;
    const midX = (startX + endX) / 2;
    return `M${startX},${startY} C${midX},${startY} ${midX},${endY} ${endX},${endY}`;
  }
}
