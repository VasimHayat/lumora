/**
 * Development environment (used by `ng serve`).
 * Paste your free Twelve Data API key below and set provider to 'twelvedata'
 * to see live quotes locally. Stays on bundled sample data otherwise.
 */
export const environment = {
  production: false,
  market: {
    // 'indianapi' = NSE/BSE via stock.indianapi.in; 'twelvedata' = US; 'static' = bundled JSON
    provider: 'indianapi' as 'static' | 'twelvedata' | 'indianapi',
    // Paste your free key for the chosen provider.
    //   indianapi.in key goes here when provider is 'indianapi'
    //   (previous Twelve Data US key: 8e963f1261e84098b7cc2fa13b0e267c)
    apiKey: 'sk-live-DNTMqf5yQ6LgksIzwSueOnZGNyWLiZGLkZTzEUGV',
    refreshMs: 0,
    /** Indian (NSE) tickers used by the 'indianapi' provider. */
    stockSymbols: ['RELIANCE', 'TCS', 'INFY', 'HDFCBANK', 'ICICIBANK', 'SBIN'],
    /** Index symbols (used by twelvedata only — indianapi has no index feed). */
    indexSymbols: ['SPY', 'QQQ', 'DIA'],
  },
};
