import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, of, switchMap } from 'rxjs';
import { DataService } from '../../../../core/services/data.service';
import { ProgressService } from '../../../../core/services/progress.service';
import { LessonBlockComponent } from '../../components/lesson-block/lesson-block';
import { QuizPanel } from '../../components/quiz-panel/quiz-panel';
import { LevelBadge } from '../../../../shared/components/ui/level-badge/level-badge';

@Component({
  selector: 'lum-lesson-view',
  imports: [RouterLink, LessonBlockComponent, QuizPanel, LevelBadge],
  templateUrl: './lesson-view.html',
})
export class LessonView {
  private route = inject(ActivatedRoute);
  private data = inject(DataService);
  protected progress = inject(ProgressService);

  private lessonId = toSignal(this.route.paramMap.pipe(map((p) => p.get('lessonId') ?? '')), {
    initialValue: '',
  });

  protected lesson = toSignal(
    this.route.paramMap.pipe(
      switchMap((p) => this.data.getLesson(p.get('lessonId') ?? '')),
    ),
  );

  protected quiz = toSignal(
    this.route.paramMap.pipe(
      switchMap((p) => this.data.getLesson(p.get('lessonId') ?? '')),
      switchMap((lesson) => (lesson?.quizId ? this.data.getQuiz(lesson.quizId) : of(undefined))),
    ),
  );

  private allLessons = toSignal(this.data.getLessons(), { initialValue: [] });

  /** Sibling lessons in the same module for prev/next navigation. */
  private siblings = computed(() => {
    const l = this.lesson();
    if (!l) return [];
    return this.allLessons().filter((x) => x.moduleId === l.moduleId);
  });

  protected currentIndex = computed(() =>
    this.siblings().findIndex((x) => x.id === this.lessonId()),
  );

  protected prev = computed(() => this.siblings()[this.currentIndex() - 1] ?? null);
  protected next = computed(() => this.siblings()[this.currentIndex() + 1] ?? null);

  protected isDone = computed(() => this.progress.isLessonComplete(this.lessonId()));

  toggleComplete() {
    this.progress.toggleLesson(this.lessonId());
  }
}
