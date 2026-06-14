import { Pipe, PipeTransform } from '@angular/core';

/** Formats a number as a signed percentage, e.g. 1.2 -> "+1.20%". */
@Pipe({ name: 'percentChange' })
export class PercentChangePipe implements PipeTransform {
  transform(value: number | null | undefined, digits = 2): string {
    if (value == null || isNaN(value)) return '—';
    const sign = value > 0 ? '+' : '';
    return `${sign}${value.toFixed(digits)}%`;
  }
}
