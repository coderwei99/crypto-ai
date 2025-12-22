/**
 * Technical indicators for price analysis
 */

export interface TechnicalIndicators {
  /** Moving Averages */
  ma: {
    sma20: number; // 20-period Simple Moving Average
    sma50: number; // 50-period Simple Moving Average
    sma200: number; // 200-period Simple Moving Average
    ema12: number; // 12-period Exponential Moving Average
    ema26: number; // 26-period Exponential Moving Average
  };
  /** RSI */
  rsi: {
    rsi14: number; // 14-period RSI
    rsi: number; // Current RSI value
  };
  /** MACD */
  macd: {
    macd: number; // MACD line
    signal: number; // Signal line
    histogram: number; // MACD histogram
  };
  /** Bollinger Bands */
  bollinger: {
    upper: number; // Upper band
    middle: number; // Middle band (SMA20)
    lower: number; // Lower band
  };
  /** Price statistics */
  stats: {
    currentPrice: number;
    priceChange24h: number;
    priceChangePercent24h: number;
    high24h: number;
    low24h: number;
    volume24h: number;
  };
}

export interface MarketData {
  symbol: string;
  currentPrice: number;
  priceHistory: Array<{
    timestamp: number;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
  }>;
  volume24h: number;
  timestamp: number;
}
