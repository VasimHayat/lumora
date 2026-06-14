import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay, map } from 'rxjs';
import {
  ModuleSummary,
  Lesson,
  GlossaryTerm,
  Stock,
  MarketIndex,
  SectorPerf,
  Quiz,
} from '../models';

interface CurriculumFile {
  modules: ModuleSummary[];
  lessons: Lesson[];
}

interface MarketFile {
  stocks: Stock[];
  indices: MarketIndex[];
  sectors: SectorPerf[];
}

/**
 * Single source of truth for all static JSON. Each file is fetched once and
 * cached via shareReplay, so components can subscribe freely.
 * To go live later: swap the URLs for API endpoints — nothing else changes.
 */
@Injectable({ providedIn: 'root' })
export class DataService {
  private http = inject(HttpClient);
  private readonly base = 'data';

  private curriculum$ = this.http
    .get<CurriculumFile>(`${this.base}/curriculum.json`)
    .pipe(shareReplay(1));

  private market$ = this.http.get<MarketFile>(`${this.base}/market.json`).pipe(shareReplay(1));

  private glossary$ = this.http
    .get<GlossaryTerm[]>(`${this.base}/glossary.json`)
    .pipe(shareReplay(1));

  private quizzes$ = this.http.get<Quiz[]>(`${this.base}/quizzes.json`).pipe(shareReplay(1));

  getModules(): Observable<ModuleSummary[]> {
    return this.curriculum$.pipe(map((c) => c.modules));
  }

  getModule(id: string): Observable<ModuleSummary | undefined> {
    return this.curriculum$.pipe(map((c) => c.modules.find((m) => m.id === id)));
  }

  getLessons(): Observable<Lesson[]> {
    return this.curriculum$.pipe(map((c) => c.lessons));
  }

  getLesson(id: string): Observable<Lesson | undefined> {
    return this.curriculum$.pipe(map((c) => c.lessons.find((l) => l.id === id)));
  }

  getLessonsForModule(moduleId: string): Observable<Lesson[]> {
    return this.curriculum$.pipe(map((c) => c.lessons.filter((l) => l.moduleId === moduleId)));
  }

  getStocks(): Observable<Stock[]> {
    return this.market$.pipe(map((m) => m.stocks));
  }

  getIndices(): Observable<MarketIndex[]> {
    return this.market$.pipe(map((m) => m.indices));
  }

  getSectors(): Observable<SectorPerf[]> {
    return this.market$.pipe(map((m) => m.sectors));
  }

  getGlossary(): Observable<GlossaryTerm[]> {
    return this.glossary$;
  }

  getQuiz(id: string): Observable<Quiz | undefined> {
    return this.quizzes$.pipe(map((qs) => qs.find((q) => q.id === id)));
  }
}
