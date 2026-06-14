/** Market data models (static JSON now, real API later). */

export interface Stock {
  symbol: string;
  name: string;
  sector: string;
  price: number;
  change: number; // absolute change
  changePct: number; // percent change
  marketCap: number; // in absolute currency
  pe: number;
  eps: number;
  dividendYield: number;
  volume: number;
  /** Recent closing prices for a sparkline / mini chart. */
  history: number[];
}

export interface MarketIndex {
  symbol: string;
  name: string;
  value: number;
  change: number;
  changePct: number;
  history: number[];
}

export interface SectorPerf {
  sector: string;
  changePct: number;
}
