import * as ccxt from 'ccxt';

/**
 * Ticker 数据接口
 */
export interface Ticker {
  /** 最新成交价 */
  last: number;
  /** 买一价 */
  bid: number;
  /** 卖一价 */
  ask: number;
  /** 24小时成交量 */
  volume: number;
  /** 时间戳 */
  timestamp: number;
}

/**
 * 错误响应接口
 */
export interface ErrorResponse {
  error: string;
}

/**
 * 价格查询结果类型
 */
export type PriceResult = Ticker | ErrorResponse;

/**
 * 支持的交易所类型
 */
export type SupportedExchange = 'okx' | 'binance';

/**
 * 构造函数选项接口
 */
export interface ExchangePriceFetcherOptions {
  /** 交易所名称，默认 'okx' */
  exchangeName?: SupportedExchange;
  /** API 密钥（预留，当前无需） */
  apiKey?: string;
  /** API 密钥（预留，当前无需） */
  secret?: string;
}

/**
 * 加密货币交易所价格查询类
 *
 * 使用 CCXT 库查询指定交易所的实时价格数据
 * 支持现货和合约市场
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
   * 创建交易所价格查询实例
   *
   * @param options - 配置选项
   * @param options.exchangeName - 交易所名称，支持 'okx' 或 'binance'，默认 'okx'
   * @param options.apiKey - API 密钥（预留参数，当前查询公共行情无需）
   * @param options.secret - API Secret（预留参数，当前查询公共行情无需）
   *
   * @throws {Error} 如果交易所不支持或初始化失败
   *
   * @example
   * ```typescript
   * // 使用默认交易所 OKX
   * const fetcher = new ExchangePriceFetcher();
   *
   * // 指定交易所
   * const binanceFetcher = new ExchangePriceFetcher({ exchangeName: 'binance' });
   *
   * // 预留 API 密钥参数（未来扩展私有 API）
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

    // 验证交易所是否支持
    if (!['okx', 'binance'].includes(exchangeName)) {
      throw new Error(
        `不支持的交易所: ${exchangeName}。当前仅支持: okx, binance`
      );
    }

    try {
      // 动态创建交易所实例
      const ExchangeClass = ccxt[exchangeName as keyof typeof ccxt] as typeof ccxt.Exchange;

      this.exchange = new ExchangeClass({
        apiKey,
        secret,
        enableRateLimit: true, // 启用请求限流保护
      });

      console.log(`✓ 成功初始化交易所: ${exchangeName.toUpperCase()}`);
    } catch (error) {
      throw new Error(
        `初始化交易所失败: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  /**
   * 初始化交易所（加载市场数据）
   *
   * 必须在查询价格前调用，用于加载交易所支持的所有交易对信息
   *
   * @throws {Error} 如果加载市场失败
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
   * 查询指定交易对的实时价格
   *
   * @param symbol - 交易对符号
   *   - 现货格式: 'BTC/USDT', 'ETH/USDT'
   *   - 合约格式: 'BTC/USDT:USDT', 'ETH/USDT:USDT'
   * @param isFutures - 是否为合约市场，默认 false（现货）
   *
   * @returns Promise<PriceResult> - 价格数据或错误信息
   *
   * @example
   * ```typescript
   * // 查询现货价格
   * const btcPrice = await fetcher.getPrice('BTC/USDT');
   *
   * // 查询合约价格
   * const btcFuturesPrice = await fetcher.getPrice('BTC/USDT:USDT', true);
   *
   * // 处理结果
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
      // 如果市场未加载，自动加载
      if (!this.exchange.markets || Object.keys(this.exchange.markets).length === 0) {
        await this.initialize();
      }

      // 验证交易对是否存在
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

      // 调用 CCXT fetchTicker 方法
      const ticker = await this.exchange.fetchTicker(symbol);

      // 提取关键字段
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
      // 网络错误或 API 错误
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error(`✗ 查询失败:`, errorMessage);

      return {
        error: `查询价格失败: ${errorMessage}`,
      };
    }
  }

  /**
   * 切换到另一个交易所
   *
   * 支持在运行时动态切换交易所，无需重新创建实例
   *
   * @param newExchangeName - 新的交易所名称
   *
   * @throws {Error} 如果交易所不支持或切换失败
   *
   * @example
   * ```typescript
   * const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });
   *
   * // 查询 OKX 的 BTC 价格
   * const okxPrice = await fetcher.getPrice('BTC/USDT');
   *
   * // 切换到 Binance
   * await fetcher.switchExchange('binance');
   *
   * // 查询 Binance 的 BTC 价格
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

      // 创建新的交易所实例
      const ExchangeClass = ccxt[newExchangeName as keyof typeof ccxt] as typeof ccxt.Exchange;
      this.exchange = new ExchangeClass({
        enableRateLimit: true,
      });

      this.exchangeName = newExchangeName;

      // 加载新交易所的市场数据
      await this.initialize();

      console.log(`✓ 成功切换到 ${newExchangeName.toUpperCase()}`);
    } catch (error) {
      throw new Error(
        `切换交易所失败: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  /**
   * 获取当前使用的交易所名称
   *
   * @returns 交易所名称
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
   * 获取支持的所有交易对列表
   *
   * @returns 交易对符号数组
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
   * 未来扩展：获取 K 线数据（OHLCV）
   *
   * @param symbol - 交易对符号
   * @param timeframe - 时间周期，如 '1m', '5m', '1h', '1d'
   * @param limit - 返回的数据条数
   *
   * @returns Promise<Array<[timestamp, open, high, low, close, volume]>>
   *
   * @example
   * ```typescript
   * // 未来实现示例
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
