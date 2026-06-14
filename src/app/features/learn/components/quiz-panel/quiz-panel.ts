import { Component, computed, inject, input, signal } from '@angular/core';
import { Quiz } from '../../../../core/models';
import { ProgressService } from '../../../../core/services/progress.service';

/** Inline multiple-choice quiz with instant feedback and scoring. */
@Component({
  selector: 'lum-quiz-panel',
  templateUrl: './quiz-panel.html',
})
export class QuizPanel {
  quiz = input.required<Quiz>();

  private progress = inject(ProgressService);

  /** Map of questionId -> chosen option index. */
  protected answers = signal<Record<string, number>>({});
  protected submitted = signal(false);

  protected score = computed(() => {
    const a = this.answers();
    return this.quiz().questions.filter((q) => a[q.id] === q.correctIndex).length;
  });

  protected total = computed(() => this.quiz().questions.length);
  protected allAnswered = computed(
    () => Object.keys(this.answers()).length === this.total(),
  );
  protected pct = computed(() => Math.round((this.score() / this.total()) * 100));

  choose(questionId: string, optionIndex: number) {
    if (this.submitted()) return;
    this.answers.update((a) => ({ ...a, [questionId]: optionIndex }));
  }

  isChosen(questionId: string, optionIndex: number) {
    return this.answers()[questionId] === optionIndex;
  }

  submit() {
    if (!this.allAnswered()) return;
    this.submitted.set(true);
    this.progress.saveQuizResult({
      quizId: this.quiz().id,
      score: this.score(),
      total: this.total(),
      takenAt: Date.now(),
    });
  }

  retry() {
    this.answers.set({});
    this.submitted.set(false);
  }
}
