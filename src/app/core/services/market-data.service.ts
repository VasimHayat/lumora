import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { forkJoin, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Stock, MarketIndex, SectorPerf } from '../models';
import { environment } from '../../../environments/environment';

interface MarketFile {
  stocks: Stock[];
  indices: MarketIndex[];
  sectors: SectorPerf[];
}

/** Non-price metadata overlaid onto live quotes (fundamentals change slowly). */
interface StockRef {
  name: string;
  sector: string;
  pe: number;
  eps: number;
  dividendYield: number;
  marketCap: number;
}

const STOCK_REF: Record<string, StockRef> = {
  AAPL: { name: 'Apple Inc.', sector: 'Technology', pe: 31, eps: 6.4, dividendYield: 0.5, marketCap: 3.4e12 },
  MSFT: { name: 'Microsoft Corp.', sector: 'Technology', pe: 36, eps: 12.1, dividendYield: 0.7, marketCap: 3.2e12 },
  GOOGL: { name: 'Alphabet Inc.', sector: 'Communication', pe: 25, eps: 7.5, dividendYield: 0.0, marketCap: 2.1e12 },
  AMZN: { name: 'Amazon.com Inc.', sector: 'Consumer', pe: 42, eps: 4.1, dividendYield: 0.0, marketCap: 1.9e12 },
  NVDA: { name: 'NVIDIA Corp.', sector: 'Technology', pe: 55, eps: 2.5, dividendYield: 0.03, marketCap: 3.0e12 },
  JPM: { name: 'JPMorgan Chase', sector: 'Financials', pe: 12, eps: 16.2, dividendYield: 2.3, marketCap: 6.0e11 },
};

const INDEX_REF: Record<string, string> = {
  SPY: 'S&P 500 (SPY)',
  QQQ: 'Nasdaq 100 (QQQ)',
  DIA: 'Dow Jones (DIA)',
};

const QUOTE_URL = 'https://api.twelvedata.com/quote';
const SERIES_URL = 'https://api.twelvedata.com/time_series';

/**
 * Single source of market data for Markets & Dashboard.
 * - provider 'static' (or no API key) → bundled public/data/market.json
 * - provider 'twelvedata' → live quotes, with automatic fallback to static on any error.
 * Exposes signals so views can show loading / error / live-or-sample state.
 */
@Injectable({ providedIn: 'root' })
export class MarketDataService {
  private http = inject(HttpClient);
  private cfg = environment.market;

  readonly stocks = signal<Stock[]>([]);
  readonly indices = signal<MarketIndex[]>([]);
  readonly sectors = signal<SectorPerf[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly isLive = signal(false);

  private started = false;
  private timer?: ReturnType<typeof setInterval>;

  /** Idempotent: call from any market view's constructor. */
  init(): void {
    if (this.started) return;
    this.started = true;
    this.refresh();
    if (this.useLive() && this.cfg.refreshMs > 0) {
      this.timer = setInterval(() => this.refresh(), this.cfg.refreshMs);
    }
  }

  refresh(): void {
    this.loading.set(true);
    this.error.set(null);
    if (!this.useLive()) {
      this.loadStatic(false);
      return;
    }
    this.cfg.provider === 'indianapi' ? this.loadIndianApi() : this.loadTwelveData();
  }

  private useLive(): boolean {
    return this.cfg.provider !== 'static' && !!this.cfg.apiKey;
  }

  // ---- static ----
  private loadStatic(keepError: boolean): void {
    this.http
      .get<MarketFile>('data/market.json')
      .pipe(catchError(() => of({ stocks: [], indices: [], sectors: [] } as MarketFile)))
      .subscribe((d) => {
        this.stocks.set(d.stocks);
        this.indices.set(d.indices);
        this.sectors.set(d.sectors);
        this.isLive.set(false);
        if (!keepError) this.error.set(null);
        this.loading.set(false);
      });
  }

  // ---- live (Twelve Data — US) ----
  private loadTwelveData(): void {
    const key = this.cfg.apiKey;
    const stocks$ = this.http.get<any>(
      `${QUOTE_URL}?symbol=${this.cfg.stockSymbols.join(',')}&apikey=${key}`,
    );
    const indices$ = this.http.get<any>(
      `${QUOTE_URL}?symbol=${this.cfg.indexSymbols.join(',')}&apikey=${key}`,
    );
    // real daily history for the headline index (one extra call)
    const headline$ = this.http
      .get<any>(
        `${SERIES_URL}?symbol=${this.cfg.indexSymbols[0]}&interval=1day&outputsize=12&apikey=${key}`,
      )
      .pipe(catchError(() => of(null)));
    // sectors aren't available on free tiers — reuse bundled values
    const sectors$ = this.http
      .get<MarketFile>('data/market.json')
      .pipe(
        map((d) => d.sectors),
        catchError(() => of([] as SectorPerf[])),
      );

    forkJoin([stocks$, indices$, headline$, sectors$])
      .pipe(catchError(() => of(null)))
      .subscribe((res) => {
        if (!res) return this.fail('Could not reach the market API');
        const [sQ, iQ, headline, sectors] = res;
        if (sQ?.status === 'error' || iQ?.status === 'error') {
          return this.fail(sQ?.message || iQ?.message || 'Market API returned an error');
        }
        try {
          const indices = this.mapIndices(iQ);
          const hist = this.mapHistory(headline);
          if (indices.length && hist.length) indices[0].history = hist;
          this.stocks.set(this.mapStocks(sQ));
          this.indices.set(indices);
          this.sectors.set(sectors as SectorPerf[]);
          this.isLive.set(true);
          this.error.set(null);
          this.loading.set(false);
        } catch {
          this.fail('Unexpected response from the market API');
        }
      });
  }

  // ---- live (indianapi.in — NSE / BSE) ----
  private loadIndianApi(): void {
    const headers = new HttpHeaders({ 'X-Api-Key': this.cfg.apiKey });
    const base = 'https://stock.indianapi.in';
    // one /stock call per ticker (no batch endpoint); each is independently caught
    const quotes$ = this.cfg.stockSymbols.map((sym) =>
      this.http.get<any>(`${base}/stock?name=${encodeURIComponent(sym)}`, { headers }).pipe(
        map((r) => ({ sym, r })),
        catchError(() => of({ sym, r: null })),
      ),
    );
    const refs$ = this.http
      .get<MarketFile>('data/market.json')
      .pipe(catchError(() => of({ stocks: [], indices: [], sectors: [] } as MarketFile)));

    forkJoin([forkJoin(quotes$), refs$])
      .pipe(catchError(() => of(null)))
      .subscribe((res) => {
        if (!res) return this.fail('Could not reach the Indian market API');
        const [quotes, refs] = res;
        const stocks = quotes
          .map(({ sym, r }) => this.mapIndianStock(sym, r))
          .filter((s): s is Stock => s !== null);
        if (!stocks.length) {
          return this.fail('No data returned — check your indianapi.in key / plan');
        }
        this.stocks.set(stocks);
        this.indices.set([]); // indianapi.in has no Nifty/Sensex index feed
        this.sectors.set(refs.sectors);
        this.isLive.set(true);
        this.error.set(null);
        this.loading.set(false);
      });
  }

  /** Maps an indianapi.in /stock response → Stock (tolerant of camel/snake casing). */
  private mapIndianStock(sym: string, q: any): Stock | null {
    if (!q) return null;
    const cp = q.currentPrice ?? q.current_price ?? {};
    const price = +(cp.NSE ?? cp.BSE ?? q.price ?? 0) || 0;
    if (!price) return null;
    const changePct = +(q.percentChange ?? q.percent_change ?? 0) || 0;
    return {
      symbol: sym,
      name: q.companyName ?? q.company_name ?? sym,
      sector: q.industry ?? '—',
      price,
      change: +((price * changePct) / 100).toFixed(2),
      changePct,
      marketCap: 0,
      pe: 0,
      eps: 0,
      dividendYield: 0,
      volume: 0,
      history: [price],
    };
  }

  /** On any live error, surface the message and fall back to sample data. */
  private fail(message: string): void {
    this.error.set(message);
    this.isLive.set(false);
    this.loadStatic(true);
  }

  private quoteFor(resp: any, symbol: string): any {
    // multi-symbol responses are keyed by symbol; single-symbol is the object itself
    return resp && resp[symbol] ? resp[symbol] : resp;
  }

  private mapStocks(resp: any): Stock[] {
    return this.cfg.stockSymbols.map((sym) => {
      const q = this.quoteFor(resp, sym);
      const ref = STOCK_REF[sym] ?? {
        name: sym,
        sector: '—',
        pe: 0,
        eps: 0,
        dividendYield: 0,
        marketCap: 0,
      };
      const price = +q?.close || 0;
      const prev = +q?.previous_close || price;
      return {
        symbol: sym,
        name: ref.name,
        sector: ref.sector,
        price,
        change: +q?.change || 0,
        changePct: +q?.percent_change || 0,
        marketCap: ref.marketCap,
        pe: ref.pe,
        eps: ref.eps,
        dividendYield: ref.dividendYield,
        volume: +q?.volume || 0,
        history: [prev, price],
      };
    });
  }

  private mapIndices(resp: any): MarketIndex[] {
    return this.cfg.indexSymbols.map((sym) => {
      const q = this.quoteFor(resp, sym);
      const value = +q?.close || 0;
      const prev = +q?.previous_close || value;
      return {
        symbol: sym,
        name: INDEX_REF[sym] ?? sym,
        value,
        change: +q?.change || 0,
        changePct: +q?.percent_change || 0,
        history: [prev, value],
      };
    });
  }

  /** Twelve Data time_series → ascending array of closes. */
  private mapHistory(resp: any): number[] {
    const values = resp?.values;
    if (!Array.isArray(values)) return [];
    return values
      .map((v: any) => +v.close)
      .filter((n: number) => !isNaN(n))
      .reverse();
  }
}
