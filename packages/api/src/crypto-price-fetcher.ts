import * as ccxt from 'ccxt';

/**
 * Ticker data interface
 */
export interface Ticker {
  /** Latest trade price */
  last: number;
  /** Best bid price */
  bid: number;
  /** Best ask price */
  ask: number;
  /** 24-hour trading volume */
  volume: number;
  /** Timestamp */
  timestamp: number;
}

/**
 * Error response interface
 */
export interface ErrorResponse {
  error: string;
}

/**
 * Price query result type
 */
export type PriceResult = Ticker | ErrorResponse;

/**
 * Supported exchange types
 */
export type SupportedExchange = 'okx' | 'binance';

/**
 * Constructor options interface
 */
export interface ExchangePriceFetcherOptions {
  /** Exchange name, defaults to 'okx' */
  exchangeName?: SupportedExchange;
  /** API key (reserved, currently not required) */
  apiKey?: string;
  /** API secret (reserved, currently not required) */
  secret?: string;
}

/**
 * Cryptocurrency exchange price fetcher class
 *
 * Uses CCXT library to query real-time price data from specified exchanges
 * Supports both spot and futures markets
 *
 * @example
 * ```typescript
 * const fetcher = new ExchangePriceFetcher('okx');
 * const price = await fetcher.getPrice('BTC/USDT');
 * if ('error' in price) {
 *   console.error(price.error);
 * } else {
 *   console.log(`最新价格: ${price.last}`);
 * }
 * ```
 */
export class ExchangePriceFetcher {
  private exchange: ccxt.Exchange;
  private exchangeName: SupportedExchange;

  /**
   * Create an exchange price fetcher instance
   *
   * @param options - Configuration options
   * @param options.exchangeName - Exchange name, supports 'okx' or 'binance', defaults to 'okx'
   * @param options.apiKey - API key (reserved parameter, currently not required for public market data)
   * @param options.secret - API Secret (reserved parameter, currently not required for public market data)
   *
   * @throws {Error} If exchange is not supported or initialization fails
   *
   * @example
   * ```typescript
   * // Use default exchange OKX
   * const fetcher = new ExchangePriceFetcher();
   *
   * // Specify exchange
   * const binanceFetcher = new ExchangePriceFetcher({ exchangeName: 'binance' });
   *
   * // Reserved API key parameters (for future private API expansion)
   * const authenticatedFetcher = new ExchangePriceFetcher({
   *   exchangeName: 'okx',
   *   apiKey: 'your-api-key',
   *   secret: 'your-secret'
   * });
   * ```
   */
  constructor(options: ExchangePriceFetcherOptions = {}) {
    const { exchangeName = 'okx', apiKey, secret } = options;
    this.exchangeName = exchangeName;

    // Validate if exchange is supported
    if (!['okx', 'binance'].includes(exchangeName)) {
      throw new Error(
        `不支持的交易所: ${exchangeName}。当前仅支持: okx, binance`
      );
    }

    try {
      // Dynamically create exchange instance
      const ExchangeClass = ccxt[exchangeName as keyof typeof ccxt] as typeof ccxt.Exchange;

      this.exchange = new ExchangeClass({
        apiKey,
        secret,
        enableRateLimit: true, // Enable rate limit protection
      });

      console.log(`✓ 成功初始化交易所: ${exchangeName.toUpperCase()}`);
    } catch (error) {
      throw new Error(
        `初始化交易所失败: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  /**
   * Initialize the exchange (load market data)
   *
   * Must be called before querying prices, used to load all trading pair information supported by the exchange
   *
   * @throws {Error} If loading markets fails
   *
   * @example
   * ```typescript
   * const fetcher = new ExchangePriceFetcher();
   * await fetcher.initialize();
   * ```
   */
  async initialize(): Promise<void> {
    try {
      console.log(`正在加载 ${this.exchangeName.toUpperCase()} 市场数据...`);
      await this.exchange.loadMarkets();
      console.log(`✓ 市场数据加载完成，共 ${Object.keys(this.exchange.markets).length} 个交易对`);
    } catch (error) {
      throw new Error(
        `加载市场失败: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  /**
   * Query real-time price for specified trading pair
   *
   * @param symbol - Trading pair symbol
   *   - Spot format: 'BTC/USDT', 'ETH/USDT'
   *   - Futures format: 'BTC/USDT:USDT', 'ETH/USDT:USDT'
   * @param isFutures - Whether it's a futures market, defaults to false (spot)
   *
   * @returns Promise<PriceResult> - Price data or error message
   *
   * @example
   * ```typescript
   * // Query spot price
   * const btcPrice = await fetcher.getPrice('BTC/USDT');
   *
   * // Query futures price
   * const btcFuturesPrice = await fetcher.getPrice('BTC/USDT:USDT', true);
   *
   * // Handle result
   * if ('error' in btcPrice) {
   *   console.error('查询失败:', btcPrice.error);
   * } else {
   *   console.log(`BTC 价格: ${btcPrice.last} USDT`);
   *   console.log(`买一: ${btcPrice.bid}, 卖一: ${btcPrice.ask}`);
   *   console.log(`成交量: ${btcPrice.volume}`);
   * }
   * ```
   */
  async getPrice(symbol: string, isFutures = false): Promise<PriceResult> {
    try {
      // Automatically load markets if not loaded yet
      if (!this.exchange.markets || Object.keys(this.exchange.markets).length === 0) {
        await this.initialize();
      }

      // Validate if trading pair exists
      if (!this.exchange.markets[symbol]) {
        return {
          error: `交易对不存在: ${symbol}。请检查符号格式是否正确。${
            isFutures
              ? '合约格式示例: BTC/USDT:USDT'
              : '现货格式示例: BTC/USDT'
          }`
        };
      }

      console.log(`正在查询 ${this.exchangeName.toUpperCase()} ${symbol} 价格...`);

      // Call CCXT fetchTicker method
      const ticker = await this.exchange.fetchTicker(symbol);

      // Extract key fields
      const result: Ticker = {
        last: ticker.last ?? 0,
        bid: ticker.bid ?? 0,
        ask: ticker.ask ?? 0,
        volume: ticker.baseVolume ?? 0,
        timestamp: ticker.timestamp ?? Date.now(),
      };

      console.log(`✓ 查询成功: ${symbol} = ${result.last}`);
      return result;

    } catch (error) {
      // Network error or API error
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error(`✗ 查询失败:`, errorMessage);

      return {
        error: `查询价格失败: ${errorMessage}`,
      };
    }
  }

  /**
   * Switch to another exchange
   *
   * Supports dynamically switching exchanges at runtime without recreating the instance
   *
   * @param newExchangeName - New exchange name
   *
   * @throws {Error} If exchange is not supported or switching fails
   *
   * @example
   * ```typescript
   * const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });
   *
   * // Query BTC price on OKX
   * const okxPrice = await fetcher.getPrice('BTC/USDT');
   *
   * // Switch to Binance
   * await fetcher.switchExchange('binance');
   *
   * // Query BTC price on Binance
   * const binancePrice = await fetcher.getPrice('BTC/USDT');
   * ```
   */
  async switchExchange(newExchangeName: SupportedExchange): Promise<void> {
    if (!['okx', 'binance'].includes(newExchangeName)) {
      throw new Error(
        `不支持的交易所: ${newExchangeName}。当前仅支持: okx, binance`
      );
    }

    if (newExchangeName === this.exchangeName) {
      console.log(`已经在使用 ${newExchangeName.toUpperCase()}，无需切换`);
      return;
    }

    try {
      console.log(`正在从 ${this.exchangeName.toUpperCase()} 切换到 ${newExchangeName.toUpperCase()}...`);

      // Create new exchange instance
      const ExchangeClass = ccxt[newExchangeName as keyof typeof ccxt] as typeof ccxt.Exchange;
      this.exchange = new ExchangeClass({
        enableRateLimit: true,
      });

      this.exchangeName = newExchangeName;

      // Load market data for the new exchange
      await this.initialize();

      console.log(`✓ 成功切换到 ${newExchangeName.toUpperCase()}`);
    } catch (error) {
      throw new Error(
        `切换交易所失败: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  /**
   * Get the currently used exchange name
   *
   * @returns Exchange name
   *
   * @example
   * ```typescript
   * const fetcher = new ExchangePriceFetcher();
   * console.log(fetcher.getCurrentExchange()); // 'okx'
   * ```
   */
  getCurrentExchange(): SupportedExchange {
    return this.exchangeName;
  }

  /**
   * Get list of all supported trading pairs
   *
   * @returns Array of trading pair symbols
   *
   * @example
   * ```typescript
   * const fetcher = new ExchangePriceFetcher();
   * await fetcher.initialize();
   * const symbols = fetcher.getSupportedSymbols();
   * console.log(`支持 ${symbols.length} 个交易对`);
   * console.log(symbols.slice(0, 10)); // 显示前 10 个
   * ```
   */
  getSupportedSymbols(): string[] {
    if (!this.exchange.markets) {
      return [];
    }
    return Object.keys(this.exchange.markets);
  }

  /**
   * Future expansion: Get candlestick data (OHLCV)
   *
   * @param symbol - Trading pair symbol
   * @param timeframe - Time period, such as '1m', '5m', '1h', '1d'
   * @param limit - Number of data points to return
   *
   * @returns Promise<Array<[timestamp, open, high, low, close, volume]>>
   *
   * @example
   * ```typescript
   * // Future implementation example
   * // const ohlcv = await fetcher.getOHLCV('BTC/USDT', '1h', 24);
   * // console.log(`最近 24 小时 K 线数据:`, ohlcv);
   * ```
   */
  async getOHLCV(
    symbol: string,
    timeframe: string = '1h',
    limit: number = 100
  ): Promise<Array<[number, number, number, number, number, number]>> {
    try {
      if (!this.exchange.markets || Object.keys(this.exchange.markets).length === 0) {
        await this.initialize();
      }

      console.log(`正在获取 ${symbol} ${timeframe} K线数据...`);
      const ohlcv = await this.exchange.fetchOHLCV(symbol, timeframe, undefined, limit);
      console.log(`✓ 获取成功，共 ${ohlcv.length} 条数据`);

      return ohlcv as Array<[number, number, number, number, number, number]>;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error(`✗ 获取 K 线失败:`, errorMessage);
      throw new Error(`获取 K 线数据失败: ${errorMessage}`);
    }
  }
}
