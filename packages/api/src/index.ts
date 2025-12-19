/**
 * Crypto Price Fetcher 使用示例
 *
 * 演示如何使用 ExchangePriceFetcher 类查询加密货币价格
 */

import { ExchangePriceFetcher } from './crypto-price-fetcher';

/**
 * 主函数：演示基础用法
 */
async function basicExample() {
  console.log('\n=== 基础示例：查询 OKX 的 BTC 价格 ===\n');

  // 创建 OKX 交易所实例
  const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });

  // 初始化（加载市场数据）
  await fetcher.initialize();

  // 查询 BTC/USDT 现货价格
  const btcPrice = await fetcher.getPrice('BTC/USDT');

  if ('error' in btcPrice) {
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
 * 多币种查询示例
 */
async function multiCryptoExample() {
  console.log('\n=== 多币种查询示例 ===\n');

  const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });
  await fetcher.initialize();

  const symbols = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT'];

  for (const symbol of symbols) {
    const price = await fetcher.getPrice(symbol);

    if ('error' in price) {
      console.log(`❌ ${symbol}: ${price.error}`);
    } else {
      console.log(`✓ ${symbol.padEnd(12)} 价格: $${price.last.toLocaleString()}`);
    }
  }
}

/**
 * 交易所切换示例
 */
async function exchangeSwitchExample() {
  console.log('\n=== 交易所切换示例：对比 OKX 和 Binance 价格 ===\n');

  const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });
  await fetcher.initialize();

  const symbol = 'BTC/USDT';

  // 查询 OKX 价格
  const okxPrice = await fetcher.getPrice(symbol);
  if (!('error' in okxPrice)) {
    console.log(`📈 OKX     ${symbol}: $${okxPrice.last.toLocaleString()}`);
  }

  // 切换到 Binance
  await fetcher.switchExchange('binance');

  // 查询 Binance 价格
  const binancePrice = await fetcher.getPrice(symbol);
  if (!('error' in binancePrice)) {
    console.log(`📈 Binance ${symbol}: $${binancePrice.last.toLocaleString()}`);
  }

  // 计算价差
  if (!('error' in okxPrice) && !('error' in binancePrice)) {
    const difference = Math.abs(okxPrice.last - binancePrice.last);
    const percentDiff = ((difference / okxPrice.last) * 100).toFixed(4);
    console.log(`\n💹 价差: $${difference.toFixed(2)} (${percentDiff}%)`);
  }
}

/**
 * 合约市场查询示例
 */
async function futuresExample() {
  console.log('\n=== 合约市场查询示例 ===\n');

  const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });
  await fetcher.initialize();

  // 查询 BTC 永续合约
  const btcFutures = await fetcher.getPrice('BTC/USDT:USDT', true);

  if ('error' in btcFutures) {
    console.log(`❌ 合约查询失败: ${btcFutures.error}`);
  } else {
    console.log(`📊 BTC/USDT 永续合约价格: $${btcFutures.last.toLocaleString()}`);
  }
}

/**
 * K 线数据获取示例
 */
async function ohlcvExample() {
  console.log('\n=== K 线数据获取示例 ===\n');

  const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });
  await fetcher.initialize();

  try {
    // 获取最近 10 个 1 小时 K 线
    const ohlcv = await fetcher.getOHLCV('BTC/USDT', '1h', 10);

    console.log(`📈 BTC/USDT 最近 10 个 1 小时 K 线:\n`);
    console.log('时间                    开盘       最高       最低       收盘       成交量');
    console.log('─'.repeat(85));

    ohlcv.forEach(([timestamp, open, high, low, close, volume]) => {
      const time = new Date(timestamp).toLocaleString('zh-CN', {
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });
      console.log(
        `${time}  ${open.toFixed(2).padStart(10)}  ${high.toFixed(2).padStart(10)}  ` +
        `${low.toFixed(2).padStart(10)}  ${close.toFixed(2).padStart(10)}  ${volume.toFixed(2).padStart(10)}`
      );
    });
  } catch (error) {
    console.error(`❌ K 线获取失败:`, error);
  }
}

/**
 * 错误处理示例
 */
async function errorHandlingExample() {
  console.log('\n=== 错误处理示例 ===\n');

  const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });
  await fetcher.initialize();

  // 尝试查询不存在的交易对
  const invalidPrice = await fetcher.getPrice('INVALID/SYMBOL');

  if ('error' in invalidPrice) {
    console.log(`✓ 正确捕获错误: ${invalidPrice.error}`);
  }
}

/**
 * 工具函数：获取支持的交易对列表
 */
async function listSupportedSymbols() {
  console.log('\n=== 支持的交易对列表（前 20 个）===\n');

  const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });
  await fetcher.initialize();

  const symbols = fetcher.getSupportedSymbols();
  console.log(`共支持 ${symbols.length} 个交易对\n`);
  console.log('前 20 个交易对:');
  symbols.slice(0, 20).forEach((symbol, index) => {
    console.log(`  ${(index + 1).toString().padStart(2)}. ${symbol}`);
  });
}

/**
 * 主程序入口
 */
async function main() {
  try {
    console.log('🚀 Crypto Price Fetcher - 使用示例演示\n');
    console.log('=' .repeat(60));

    // 运行所有示例
    await basicExample();
    await multiCryptoExample();
    await exchangeSwitchExample();
    await futuresExample();
    await ohlcvExample();
    await errorHandlingExample();
    await listSupportedSymbols();

    console.log('\n' + '='.repeat(60));
    console.log('\n✅ 所有示例运行完成！\n');

  } catch (error) {
    console.error('\n❌ 程序运行出错:', error);
    process.exit(1);
  }
}

// 导出类和示例函数供外部使用
export { ExchangePriceFetcher, basicExample };

// 如果直接运行此文件，执行示例
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}
