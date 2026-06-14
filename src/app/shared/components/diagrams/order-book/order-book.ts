import { Component } from '@angular/core';

interface Row {
  price: number;
  size: number;
  pct: number; // depth bar width %
}

/** Static bid/ask order-book visual with the spread highlighted. */
@Component({
  selector: 'lum-order-book',
  templateUrl: './order-book.html',
})
export class OrderBook {
  // Asks (sellers) — shown high to low
  readonly asks: Row[] = [
    { price: 101.4, size: 320, pct: 40 },
    { price: 101.2, size: 540, pct: 65 },
    { price: 101.0, size: 880, pct: 100 },
  ];
  // Bids (buyers) — shown high to low
  readonly bids: Row[] = [
    { price: 100.8, size: 910, pct: 100 },
    { price: 100.6, size: 600, pct: 70 },
    { price: 100.4, size: 410, pct: 48 },
  ];

  readonly bestAsk = 101.0;
  readonly bestBid = 100.8;
  get spread() {
    return +(this.bestAsk - this.bestBid).toFixed(2);
  }
}
