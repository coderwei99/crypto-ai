/**
 * Crypto Price Fetcher Usage Examples
 *
 * Demonstrates how to use the ExchangePriceFetcher class to query cryptocurrency prices
 */

import { ExchangePriceFetcher } from "./crypto-price-fetcher";

/**
 * Main function: Demonstrates basic usage
 */
async function basicExample() {
  console.log("\n=== Basic Example: Query BTC price on OKX ===\n");

  // Create OKX exchange instance
  const fetcher = new ExchangePriceFetcher({ exchangeName: "okx" });

  // Initialize (load market data)
  await fetcher.initialize();

  // Query BTC/USDT spot price
  const btcPrice = await fetcher.getPrice("BTC/USDT");

  if ("error" in btcPrice) {
    console.error(`❌ 错误: ${btcPrice.error}`);
  } else {
    console.log(`\n📊 BTC/USDT 实时价格:`);
    console.log(`   最新价: ${btcPrice.last} USDT`);
    console.log(`   买一价: ${btcPrice.bid} USDT`);
    console.log(`   卖一价: ${btcPrice.ask} USDT`);
    console.log(`   成交量: ${btcPrice.volume.toFixed(2)} BTC`);
    console.log(`   时间戳: ${new Date(btcPrice.timestamp).toLocaleString()}`);
  }
}

/**
 * Multi-cryptocurrency query example
 */
async function multiCryptoExample() {
  console.log("\n=== Multi-Cryptocurrency Query Example ===\n");

  const fetcher = new ExchangePriceFetcher({ exchangeName: "okx" });
  await fetcher.initialize();

  const symbols = ["BTC/USDT", "ETH/USDT", "SOL/USDT"];

  for (const symbol of symbols) {
    const price = await fetcher.getPrice(symbol);

    if ("error" in price) {
      console.log(`❌ ${symbol}: ${price.error}`);
    } else {
      console.log(
        `✓ ${symbol.padEnd(12)} 价格: $${price.last.toLocaleString()}`,
      );
    }
  }
}

/**
 * Exchange switching example
 */
async function exchangeSwitchExample() {
  console.log(
    "\n=== Exchange Switching Example: Compare OKX and Binance Prices ===\n",
  );

  const fetcher = new ExchangePriceFetcher({ exchangeName: "okx" });
  await fetcher.initialize();

  const symbol = "BTC/USDT";

  // Query OKX price
  const okxPrice = await fetcher.getPrice(symbol);
  if (!("error" in okxPrice)) {
    console.log(`📈 OKX     ${symbol}: $${okxPrice.last.toLocaleString()}`);
  }

  // Switch to Binance
  await fetcher.switchExchange("binance");

  // Query Binance price
  const binancePrice = await fetcher.getPrice(symbol);
  if (!("error" in binancePrice)) {
    console.log(`📈 Binance ${symbol}: $${binancePrice.last.toLocaleString()}`);
  }

  // Calculate price difference
  if (!("error" in okxPrice) && !("error" in binancePrice)) {
    const difference = Math.abs(okxPrice.last - binancePrice.last);
    const percentDiff = ((difference / okxPrice.last) * 100).toFixed(4);
    console.log(`\n💹 价差: $${difference.toFixed(2)} (${percentDiff}%)`);
  }
}

/**
 * Futures market query example
 */
async function futuresExample() {
  console.log("\n=== Futures Market Query Example ===\n");

  const fetcher = new ExchangePriceFetcher({ exchangeName: "okx" });
  await fetcher.initialize();

  // Query BTC perpetual futures
  const btcFutures = await fetcher.getPrice("BTC/USDT:USDT", true);

  if ("error" in btcFutures) {
    console.log(`❌ 合约查询失败: ${btcFutures.error}`);
  } else {
    console.log(
      `📊 BTC/USDT 永续合约价格: $${btcFutures.last.toLocaleString()}`,
    );
  }
}

/**
 * Candlestick data retrieval example
 */
async function ohlcvExample() {
  console.log("\n=== Candlestick Data Retrieval Example ===\n");

  const fetcher = new ExchangePriceFetcher({ exchangeName: "okx" });
  await fetcher.initialize();

  try {
    // Get the last 10 1-hour candlesticks
    const ohlcv = await fetcher.getOHLCV("BTC/USDT", "1h", 10);

    console.log(`📈 BTC/USDT 最近 10 个 1 小时 K 线:\n`);
    console.log(
      "时间                    开盘       最高       最低       收盘       成交量",
    );
    console.log("─".repeat(85));

    ohlcv.forEach(([timestamp, open, high, low, close, volume]) => {
      const time = new Date(timestamp).toLocaleString("zh-CN", {
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
      console.log(
        `${time}  ${open.toFixed(2).padStart(10)}  ${high.toFixed(2).padStart(10)}  ` +
          `${low.toFixed(2).padStart(10)}  ${close.toFixed(2).padStart(10)}  ${volume.toFixed(2).padStart(10)}`,
      );
    });
  } catch (error) {
    console.error(`❌ K 线获取失败:`, error);
  }
}

/**
 * Error handling example
 */
async function errorHandlingExample() {
  console.log("\n=== Error Handling Example ===\n");

  const fetcher = new ExchangePriceFetcher({ exchangeName: "okx" });
  await fetcher.initialize();

  // Try to query a non-existent trading pair
  const invalidPrice = await fetcher.getPrice("INVALID/SYMBOL");

  if ("error" in invalidPrice) {
    console.log(`✓ 正确捕获错误: ${invalidPrice.error}`);
  }
}

/**
 * Utility function: Get supported trading pairs list
 */
async function listSupportedSymbols() {
  console.log("\n=== Supported Trading Pairs List (First 20) ===\n");

  const fetcher = new ExchangePriceFetcher({ exchangeName: "okx" });
  await fetcher.initialize();

  const symbols = fetcher.getSupportedSymbols();
  console.log(`共支持 ${symbols.length} 个交易对\n`);
  console.log("前 20 个交易对:");
  symbols.slice(0, 20).forEach((symbol, index) => {
    console.log(`  ${(index + 1).toString().padStart(2)}. ${symbol}`);
  });
}

/**
 * Main program entry point
 */
async function main() {
  try {
    console.log("🚀 Crypto Price Fetcher - 使用示例演示\n");
    console.log("=".repeat(60));

    // Run all examples
    await basicExample();
    await multiCryptoExample();
    await exchangeSwitchExample();
    await futuresExample();
    await ohlcvExample();
    await errorHandlingExample();
    await listSupportedSymbols();

    console.log("\n" + "=".repeat(60));
    console.log("\n✅ 所有示例运行完成！\n");
  } catch (error) {
    console.error("\n❌ 程序运行出错:", error);
    process.exit(1);
  }
}

// Export class and example functions for external use
export { ExchangePriceFetcher, basicExample };

// Export AI price prediction functionality
export {
  generatePricePredictionPrompt,
  parseAIPredictionResponse,
  type AIPredictionRequest,
  type AIPredictionResponse,
} from "./ai-price-prediction";

// Export technical indicators types
export {
  type TechnicalIndicators,
  type MarketData,
} from "./technical-indicators";

// If this file is run directly, execute examples
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}
