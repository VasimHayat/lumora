import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { DataService } from '../../../../core/services/data.service';
import { ProgressService } from '../../../../core/services/progress.service';
import { LevelBadge } from '../../../../shared/components/ui/level-badge/level-badge';
import { LessonRef } from '../../../../core/models';

@Component({
  selector: 'lum-module-list',
  imports: [RouterLink, LevelBadge],
  templateUrl: './module-list.html',
})
export class ModuleList {
  private data = inject(DataService);
  protected progress = inject(ProgressService);

  protected modules = toSignal(this.data.getModules(), { initialValue: [] });

  protected totalLessons = computed(() =>
    this.modules().reduce((sum, m) => sum + m.lessons.length, 0),
  );

  protected overallPct = computed(() => {
    const total = this.totalLessons();
    return total ? Math.round((this.progress.completedCount() / total) * 100) : 0;
  });

  moduleCompleted(lessons: LessonRef[]): number {
    return lessons.filter((l) => this.progress.isLessonComplete(l.id)).length;
  }

  isDone(id: string) {
    return this.progress.isLessonComplete(id);
  }
}
