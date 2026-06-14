/**
 * Production environment.
 * Market data: set `provider` to 'twelvedata' and paste your free API key
 * (https://twelvedata.com) to switch Markets/Dashboard from bundled sample
 * data to live quotes. Leaving provider as 'static' uses the bundled JSON.
 */
export const environment = {
  production: true,
  market: {
    // 'indianapi' = NSE/BSE via stock.indianapi.in; 'twelvedata' = US; 'static' = bundled JSON
    provider: 'indianapi' as 'static' | 'twelvedata' | 'indianapi',
    // Paste your free key for the chosen provider (indianapi.in key when provider is 'indianapi').
    apiKey: 'sk-live-DNTMqf5yQ6LgksIzwSueOnZGNyWLiZGLkZTzEUGV',
    /** Auto-refresh interval in ms while on a market page (0 = off). */
    refreshMs: 0,
    /** Indian (NSE) tickers used by the 'indianapi' provider. */
    stockSymbols: ['RELIANCE', 'TCS', 'INFY', 'HDFCBANK', 'ICICIBANK', 'SBIN'],
    /** Index symbols (used by twelvedata only — indianapi has no index feed). */
    indexSymbols: ['SPY', 'QQQ', 'DIA'],
  },
};
