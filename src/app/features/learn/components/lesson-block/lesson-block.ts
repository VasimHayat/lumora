import { Component, computed, input } from '@angular/core';
import { LessonBlock } from '../../../../core/models';
import { ChartCard } from '../../../../shared/components/charts/chart-card/chart-card';
import { CandlestickChart } from '../../../../shared/components/charts/candlestick-chart/candlestick-chart';
import { DiagramHost } from '../../../../shared/components/diagrams/diagram-host';
import { Callout } from '../../../../shared/components/ui/callout/callout';

/** Renders a single lesson content block based on its `type`. */
@Component({
  selector: 'lum-lesson-block',
  imports: [ChartCard, CandlestickChart, DiagramHost, Callout],
  templateUrl: './lesson-block.html',
})
export class LessonBlockComponent {
  block = input.required<LessonBlock>();

  /** Render a tiny subset of markdown: **bold** -> <strong>. */
  protected html = computed(() => {
    const t = this.block().text ?? '';
    return t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  });
}
