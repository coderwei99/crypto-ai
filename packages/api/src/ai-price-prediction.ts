/**
 * AI Price Prediction Module
 *
 * Integrates BTC price data with AI for future price prediction
 */

import { TechnicalIndicators, MarketData } from "./technical-indicators";

/**
 * AI Price Prediction Request
 */
export interface AIPredictionRequest {
  /** Market symbol (e.g., 'BTC/USDT') */
  symbol: string;
  /** Current market data */
  marketData: MarketData;
  /** Technical indicators */
  technicalIndicators: TechnicalIndicators;
  /** Prediction time horizon */
  timeHorizon: "1h" | "4h" | "24h" | "7d" | "30d";
  /** AI provider to use */
  provider?: "gemini" | "openai" | "grok";
}

/**
 * AI Price Prediction Response
 */
export interface AIPredictionResponse {
  /** Success status */
  success: boolean;
  /** Prediction results */
  prediction?: {
    /** Predicted price range */
    priceRange: {
      low: number;
      high: number;
      target: number;
    };
    /** Confidence level (0-100%) */
    confidence: number;
    /** Prediction summary */
    summary: string;
    /** Key factors influencing the prediction */
    keyFactors: string[];
    /** Risk assessment */
    riskLevel: "low" | "medium" | "high";
    /** Recommended action */
    recommendation: "buy" | "sell" | "hold";
  };
  /** Error message if failed */
  error?: string;
  /** Metadata */
  metadata?: {
    provider: string;
    model: string;
    timestamp: number;
    processingTime: number;
  };
}

/**
 * Generate AI prompt for price prediction
 */
export function generatePricePredictionPrompt(
  request: AIPredictionRequest,
): string {
  const { symbol, marketData, technicalIndicators, timeHorizon } = request;

  // Format time horizon descriptions
  const timeHorizonDescriptions = {
    "1h": "未来1小时",
    "4h": "未来4小时",
    "24h": "未来24小时",
    "7d": "未来7天",
    "30d": "未来30天",
  };

  // Calculate price momentum
  const firstPrice =
    marketData.priceHistory[0]?.close || marketData.currentPrice;
  const priceMomentum = (
    ((marketData.currentPrice - firstPrice) / firstPrice) *
    100
  ).toFixed(2);

  return `你是一位专业的加密货币技术分析师和AI交易顾问。请基于以下提供的BTC/USDT市场数据和技术指标，对${timeHorizonDescriptions[timeHorizon]}的价格走势进行预测分析。

## 📊 市场数据概览
- **交易对**: ${symbol}
- **当前价格**: $${marketData.currentPrice.toLocaleString()}
- **24小时价格变化**: ${technicalIndicators.stats.priceChangePercent24h > 0 ? "+" : ""}${technicalIndicators.stats.priceChangePercent24h.toFixed(2)}%
- **24小时最高价**: $${technicalIndicators.stats.high24h.toLocaleString()}
- **24小时最低价**: $${technicalIndicators.stats.low24h.toLocaleString()}
- **24小时成交量**: ${technicalIndicators.stats.volume24h.toLocaleString()}
- **价格动量**: ${priceMomentum}%

## 📈 技术指标分析

### 移动平均线 (Moving Averages)
- **SMA20**: $${technicalIndicators.ma.sma20.toLocaleString()} (${marketData.currentPrice > technicalIndicators.ma.sma20 ? "上方" : "下方"})
- **SMA50**: $${technicalIndicators.ma.sma50.toLocaleString()} (${marketData.currentPrice > technicalIndicators.ma.sma50 ? "上方" : "下方"})
- **SMA200**: $${technicalIndicators.ma.sma200.toLocaleString()} (${marketData.currentPrice > technicalIndicators.ma.sma200 ? "上方" : "下方"})
- **EMA12**: $${technicalIndicators.ma.ema12.toLocaleString()}
- **EMA26**: $${technicalIndicators.ma.ema26.toLocaleString()}

### RSI 相对强弱指标
- **RSI14**: ${technicalIndicators.rsi.rsi14.toFixed(2)} (${technicalIndicators.rsi.rsi14 > 70 ? "超买" : technicalIndicators.rsi.rsi14 < 30 ? "超卖" : "正常"})

### MACD 指标
- **MACD线**: ${technicalIndicators.macd.macd.toFixed(4)}
- **信号线**: ${technicalIndicators.macd.signal.toFixed(4)}
- **柱状图**: ${technicalIndicators.macd.histogram.toFixed(4)} (${technicalIndicators.macd.histogram > 0 ? "看涨" : "看跌"})

### 布林带 (Bollinger Bands)
- **上轨**: $${technicalIndicators.bollinger.upper.toLocaleString()}
- **中轨**: $${technicalIndicators.bollinger.middle.toLocaleString()}
- **下轨**: $${technicalIndicators.bollinger.lower.toLocaleString()}
- **价格位置**: ${
    marketData.currentPrice > technicalIndicators.bollinger.upper
      ? "上轨之上"
      : marketData.currentPrice < technicalIndicators.bollinger.lower
        ? "下轨之下"
        : "布林带内部"
  }

## 🎯 分析要求

请基于以上数据，提供专业的价格预测分析，包括：

1. **价格预测**: 给出${timeHorizonDescriptions[timeHorizon]}的预测价格区间（最低价、最高价、目标价）
2. **置信度**: 评估预测的置信度（0-100%）
3. **关键因素**: 列出影响预测的主要技术因素
4. **风险评估**: 评估当前市场风险水平（低/中/高）
5. **操作建议**: 基于分析给出操作建议（买入/卖出/持有）

## 📋 分析要点
- 综合考虑移动平均线的趋势方向和金叉死叉信号
- 分析RSI是否处于超买超卖区域
- 评估MACD的动量变化
- 考虑布林带的压力和支撑位
- 结合价格动量和成交量变化
- 注意多个时间周期的趋势一致性

请以专业、客观的语气进行分析，避免过度乐观或悲观的预测。重点关注技术指标的信号强度和相互验证。

请以JSON格式返回预测结果：
\`\`\`json
{
  "priceRange": {
    "low": 预测最低价,
    "high": 预测最高价, 
    "target": 预测目标价
  },
  "confidence": 置信度百分比,
  "summary": "预测总结分析",
  "keyFactors": ["关键因素1", "关键因素2", "关键因素3"],
  "riskLevel": "风险级别",
  "recommendation": "操作建议"
}
\`\`\``;
}

/**
 * Parse AI response to structured prediction
 */
export function parseAIPredictionResponse(
  aiResponse: string,
): AIPredictionResponse["prediction"] {
  try {
    // Try to extract JSON from AI response
    const jsonMatch = aiResponse.match(/```json\s*([\s\S]*?)\s*```/);
    if (jsonMatch && jsonMatch[1]) {
      const predictionData = JSON.parse(jsonMatch[1]);
      return predictionData;
    }

    // Fallback: try to parse entire response as JSON
    return JSON.parse(aiResponse);
  } catch (error) {
    console.error("Failed to parse AI prediction response:", error);

    // Return a basic structure if parsing fails
    return {
      priceRange: {
        low: 0,
        high: 0,
        target: 0,
      },
      confidence: 0,
      summary: "AI响应解析失败",
      keyFactors: ["解析错误"],
      riskLevel: "high",
      recommendation: "hold",
    };
  }
}
