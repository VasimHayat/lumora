import { Pipe, PipeTransform } from '@angular/core';

/** Formats large numbers compactly: 1_250_000_000_000 -> "1.25T". */
@Pipe({ name: 'marketCap' })
export class MarketCapPipe implements PipeTransform {
  transform(value: number | null | undefined, prefix = '$'): string {
    if (value == null || isNaN(value)) return '—';
    const abs = Math.abs(value);
    const units: [number, string][] = [
      [1e12, 'T'],
      [1e9, 'B'],
      [1e6, 'M'],
      [1e3, 'K'],
    ];
    for (const [size, suffix] of units) {
      if (abs >= size) return `${prefix}${(value / size).toFixed(2)}${suffix}`;
    }
    return `${prefix}${value.toFixed(0)}`;
  }
}
