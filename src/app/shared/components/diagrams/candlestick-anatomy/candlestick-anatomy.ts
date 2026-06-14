import { Component } from '@angular/core';

/** Labeled diagram explaining the parts of a candlestick (bullish vs bearish). */
@Component({
  selector: 'lum-candlestick-anatomy',
  templateUrl: './candlestick-anatomy.html',
})
export class CandlestickAnatomy {
  readonly bull = '#16a34a';
  readonly bear = '#dc2626';
}
