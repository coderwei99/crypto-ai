import { NextResponse } from "next/server";
import { generateText, getAIModel, type AIProvider } from "@repo/ai";
import { ExchangePriceFetcher } from "@repo/api";
import {
  generatePricePredictionPrompt,
  parseAIPredictionResponse,
  type AIPredictionRequest,
  type AIPredictionResponse,
} from "@repo/api/ai-price-prediction";

/**
 * AI Price Prediction API
 *
 * Integrates BTC price data with AI for future price prediction
 * POST /api/ai/price-prediction
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      symbol = "BTC/USDT",
      timeHorizon = "24h",
      provider = "gemini",
      model,
      exchange = "okx",
    }: {
      symbol?: string;
      timeHorizon?: "1h" | "4h" | "24h" | "7d" | "30d";
      provider?: AIProvider;
      model?: string;
      exchange?: "okx" | "binance";
    } = body;

    console.log(`\n🔮 AI Price Prediction 请求:`);
    console.log(`   Symbol: ${symbol}`);
    console.log(`   Time Horizon: ${timeHorizon}`);
    console.log(`   Provider: ${provider}`);
    console.log(`   Exchange: ${exchange}`);

    // Initialize price fetcher
    const fetcher = new ExchangePriceFetcher({ exchangeName: exchange });
    await fetcher.initialize();

    // Get current price data
    const currentPrice = await fetcher.getPrice(symbol);
    if ("error" in currentPrice) {
      return NextResponse.json(
        {
          success: false,
          error: `获取价格失败: ${currentPrice.error}`,
        },
        { status: 400 },
      );
    }

    // Get historical OHLCV data for technical analysis
    const ohlcvData = await fetcher.getOHLCV(symbol, "1h", 100);

    // Calculate technical indicators (simplified version)
    const technicalIndicators = calculateTechnicalIndicators(
      currentPrice,
      ohlcvData,
    );

    // Prepare market data
    const marketData = {
      symbol,
      currentPrice: currentPrice.last,
      priceHistory: ohlcvData.map(
        ([timestamp, open, high, low, close, volume]) => ({
          timestamp,
          open,
          high,
          low,
          close,
          volume,
        }),
      ),
      volume24h: currentPrice.volume,
      timestamp: currentPrice.timestamp,
    };

    // Generate AI prediction request
    const predictionRequest: AIPredictionRequest = {
      symbol,
      marketData,
      technicalIndicators,
      timeHorizon,
      provider,
    };

    // Generate AI prompt
    const prompt = generatePricePredictionPrompt(predictionRequest);

    // Get AI model and generate prediction
    const aiModel = getAIModel(provider, model);
    const startTime = Date.now();

    const { text } = await generateText({
      model: aiModel,
      prompt,
    });

    const processingTime = Date.now() - startTime;

    // Parse AI response
    const prediction = parseAIPredictionResponse(text);

    console.log(`\n✅ AI Price Prediction 完成 (${processingTime}ms)`);
    if (prediction) {
      console.log(
        `   Target Price: $${prediction.priceRange.target.toLocaleString()}`,
      );
      console.log(`   Confidence: ${prediction.confidence}%`);
      console.log(`   Recommendation: ${prediction.recommendation}`);
    }

    const response: AIPredictionResponse = {
      success: true,
      prediction,
      metadata: {
        provider,
        model: model || "default",
        timestamp: Date.now(),
        processingTime,
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("\n❌ AI Price Prediction 错误:", error);

    // Handle API Key not configured error
    if (error instanceof Error && error.message.includes("API_KEY 未设置")) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
          hint: "请在 .env.local 文件中配置相应的 API Key",
        },
        { status: 401 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "AI Price Prediction 请求失败",
      },
      { status: 500 },
    );
  }
}

/**
 * Get available prediction options
 * GET /api/ai/price-prediction
 */
export async function GET() {
  return NextResponse.json({
    success: true,
    supportedSymbols: ["BTC/USDT", "ETH/USDT", "SOL/USDT"],
    supportedTimeHorizons: ["1h", "4h", "24h", "7d", "30d"],
    supportedProviders: ["gemini", "openai", "grok"],
    supportedExchanges: ["okx", "binance"],
    description: "AI-powered cryptocurrency price prediction API",
  });
}

/**
 * Calculate basic technical indicators
 * TODO: Move this to a dedicated technical analysis module
 */
function calculateTechnicalIndicators(
  currentPrice: { last: number; volume: number; timestamp: number },
  ohlcvData: number[][],
) {
  const closes = ohlcvData.map((k) => k[4] || 0); // Close prices
  const highs = ohlcvData.map((k) => k[2] || 0); // High prices
  const lows = ohlcvData.map((k) => k[3] || 0); // Low prices

  // Simple Moving Averages
  const sma20 = calculateSMA(closes, 20);
  const sma50 = calculateSMA(closes, 50);
  const sma200 = calculateSMA(closes, 200);

  // Exponential Moving Averages
  const ema12 = calculateEMA(closes, 12);
  const ema26 = calculateEMA(closes, 26);

  // RSI
  const rsi14 = calculateRSI(closes, 14);

  // MACD
  const macd = calculateMACD(closes, 12, 26);

  // Bollinger Bands
  const bollinger = calculateBollingerBands(closes, 20, 2);

  // 24h stats
  const priceChange24h =
    closes.length > 24
      ? currentPrice.last - (closes[closes.length - 25] || currentPrice.last)
      : 0;
  const oldPrice =
    closes.length > 24
      ? closes[closes.length - 25] || currentPrice.last
      : currentPrice.last;
  const priceChangePercent24h =
    oldPrice !== 0 ? (priceChange24h / oldPrice) * 100 : 0;
  const high24h =
    closes.length > 24 ? Math.max(...highs.slice(-24)) : currentPrice.last;
  const low24h =
    closes.length > 24 ? Math.min(...lows.slice(-24)) : currentPrice.last;

  return {
    ma: {
      sma20,
      sma50,
      sma200,
      ema12,
      ema26,
    },
    rsi: {
      rsi14,
      rsi: rsi14,
    },
    macd: {
      macd: macd.macd,
      signal: macd.signal,
      histogram: macd.histogram,
    },
    bollinger: {
      upper: bollinger.upper,
      middle: bollinger.middle,
      lower: bollinger.lower,
    },
    stats: {
      currentPrice: currentPrice.last,
      priceChange24h,
      priceChangePercent24h,
      high24h,
      low24h,
      volume24h: currentPrice.volume,
    },
  };
}

/**
 * Calculate Simple Moving Average
 */
function calculateSMA(prices: number[], period: number): number {
  if (prices.length < period) return prices[prices.length - 1] || 0;

  const sum = prices.slice(-period).reduce((a, b) => a + b, 0);
  return sum / period;
}

/**
 * Calculate Exponential Moving Average
 */
function calculateEMA(prices: number[], period: number): number {
  if (prices.length < period) return prices[prices.length - 1] || 0;

  const multiplier = 2 / (period + 1);
  let ema: number = prices[0] || 0;

  for (let i = 1; i < prices.length; i++) {
    const currentPrice = prices[i] || 0;
    ema = currentPrice * multiplier + ema * (1 - multiplier);
  }

  return ema;
}

/**
 * Calculate RSI
 */
function calculateRSI(prices: number[], period: number): number {
  if (prices.length < period + 1) return 50;

  let gains = 0;
  let losses = 0;

  for (let i = 1; i <= period; i++) {
    const currentPrice = prices[i] || 0;
    const previousPrice = prices[i - 1] || 0;
    const change = currentPrice - previousPrice;
    if (change > 0) {
      gains += change;
    } else {
      losses -= change;
    }
  }

  const avgGain = gains / period;
  const avgLoss = losses / period;
  const rs = avgGain / avgLoss;

  return 100 - 100 / (1 + rs);
}

/**
 * Calculate MACD
 */
function calculateMACD(
  prices: number[],
  fastPeriod: number,
  slowPeriod: number,
) {
  const emaFast = calculateEMA(prices, fastPeriod);
  const emaSlow = calculateEMA(prices, slowPeriod);
  const macd = emaFast - emaSlow;

  // For simplicity, using current MACD as signal (should calculate EMA of MACD)
  const signal = macd * 0.9; // Simplified signal calculation
  const histogram = macd - signal;

  return { macd, signal, histogram };
}

/**
 * Calculate Bollinger Bands
 */
function calculateBollingerBands(
  prices: number[],
  period: number,
  stdDev: number,
) {
  const middle = calculateSMA(prices, period);

  if (prices.length < period) {
    return { upper: middle, middle, lower: middle };
  }

  const recentPrices = prices.slice(-period);
  const variance =
    recentPrices.reduce((sum, price) => {
      return sum + Math.pow(price - middle, 2);
    }, 0) / period;

  const standardDeviation = Math.sqrt(variance);

  return {
    upper: middle + standardDeviation * stdDev,
    middle,
    lower: middle - standardDeviation * stdDev,
  };
}
