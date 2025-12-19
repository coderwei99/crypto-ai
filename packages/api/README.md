# @repo/api - Crypto Price Fetcher

> 基于 CCXT 的加密货币交易所价格查询模块

## 📋 功能特性

- ✅ **多交易所支持**：OKX、Binance（可扩展更多）
- ✅ **现货 & 合约**：支持现货和永续合约市场
- ✅ **实时价格**：获取最新成交价、买卖盘价格、成交量
- ✅ **K 线数据**：获取 OHLCV 历史数据
- ✅ **类型安全**：完整的 TypeScript 类型定义
- ✅ **错误处理**：优雅的错误处理和提示
- ✅ **零配置**：无需 API 密钥（查询公共行情）

## 🚀 快速开始

### 安装

```bash
bun install
```

### 基础用法

```typescript
import { ExchangePriceFetcher } from '@repo/api';

// 创建实例
const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });

// 初始化（加载市场数据）
await fetcher.initialize();

// 查询价格
const btcPrice = await fetcher.getPrice('BTC/USDT');

if ('error' in btcPrice) {
  console.error(btcPrice.error);
} else {
  console.log(`BTC 价格: $${btcPrice.last}`);
}
```

## 📚 API 文档

### `ExchangePriceFetcher`

#### 构造函数

```typescript
new ExchangePriceFetcher(options?: ExchangePriceFetcherOptions)
```

**参数：**
- `options.exchangeName` - 交易所名称，默认 `'okx'`
  - 支持: `'okx'` | `'binance'`
- `options.apiKey` - API 密钥（预留，当前无需）
- `options.secret` - API Secret（预留，当前无需）

**示例：**
```typescript
// 默认使用 OKX
const fetcher = new ExchangePriceFetcher();

// 指定交易所
const binanceFetcher = new ExchangePriceFetcher({
  exchangeName: 'binance'
});
```

#### `initialize(): Promise<void>`

加载交易所市场数据，必须在查询价格前调用。

```typescript
await fetcher.initialize();
```

#### `getPrice(symbol, isFutures?): Promise<PriceResult>`

查询指定交易对的实时价格。

**参数：**
- `symbol: string` - 交易对符号
  - 现货格式: `'BTC/USDT'`, `'ETH/USDT'`
  - 合约格式: `'BTC/USDT:USDT'`
- `isFutures?: boolean` - 是否为合约，默认 `false`

**返回：**
```typescript
type PriceResult =
  | { last: number; bid: number; ask: number; volume: number; timestamp: number }
  | { error: string }
```

**示例：**
```typescript
// 查询现货
const btc = await fetcher.getPrice('BTC/USDT');

// 查询合约
const btcFutures = await fetcher.getPrice('BTC/USDT:USDT', true);

// 处理结果
if ('error' in btc) {
  console.error('查询失败:', btc.error);
} else {
  console.log({
    价格: btc.last,
    买一: btc.bid,
    卖一: btc.ask,
    成交量: btc.volume,
    时间: new Date(btc.timestamp).toLocaleString()
  });
}
```

#### `switchExchange(newExchangeName): Promise<void>`

切换到另一个交易所。

**参数：**
- `newExchangeName: 'okx' | 'binance'`

**示例：**
```typescript
// 查询 OKX 价格
const okxPrice = await fetcher.getPrice('BTC/USDT');

// 切换到 Binance
await fetcher.switchExchange('binance');

// 查询 Binance 价格
const binancePrice = await fetcher.getPrice('BTC/USDT');

// 对比价差
const diff = Math.abs(okxPrice.last - binancePrice.last);
console.log(`价差: $${diff}`);
```

#### `getCurrentExchange(): string`

获取当前使用的交易所名称。

```typescript
console.log(fetcher.getCurrentExchange()); // 'okx'
```

#### `getSupportedSymbols(): string[]`

获取支持的所有交易对列表。

```typescript
const symbols = fetcher.getSupportedSymbols();
console.log(`支持 ${symbols.length} 个交易对`);
console.log(symbols.slice(0, 10)); // 显示前 10 个
```

#### `getOHLCV(symbol, timeframe?, limit?): Promise<OHLCV[]>`

获取 K 线数据。

**参数：**
- `symbol: string` - 交易对符号
- `timeframe?: string` - 时间周期，默认 `'1h'`
  - 支持: `'1m'`, `'5m'`, `'15m'`, `'1h'`, `'4h'`, `'1d'` 等
- `limit?: number` - 返回数据条数，默认 `100`

**返回：**
```typescript
type OHLCV = [timestamp, open, high, low, close, volume];
```

**示例：**
```typescript
// 获取最近 24 个 1 小时 K 线
const ohlcv = await fetcher.getOHLCV('BTC/USDT', '1h', 24);

ohlcv.forEach(([timestamp, open, high, low, close, volume]) => {
  console.log({
    时间: new Date(timestamp).toLocaleString(),
    开盘: open,
    最高: high,
    最低: low,
    收盘: close,
    成交量: volume
  });
});
```

## 📖 完整示例

### 多币种价格监控

```typescript
import { ExchangePriceFetcher } from '@repo/api';

async function monitorPrices() {
  const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });
  await fetcher.initialize();

  const symbols = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT'];

  for (const symbol of symbols) {
    const price = await fetcher.getPrice(symbol);

    if ('error' in price) {
      console.log(`❌ ${symbol}: ${price.error}`);
    } else {
      console.log(`✓ ${symbol} = $${price.last.toLocaleString()}`);
    }
  }
}

monitorPrices();
```

### 跨交易所套利机会检测

```typescript
async function findArbitrage() {
  const okxFetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });
  await okxFetcher.initialize();

  const binanceFetcher = new ExchangePriceFetcher({ exchangeName: 'binance' });
  await binanceFetcher.initialize();

  const symbol = 'BTC/USDT';

  const [okxPrice, binancePrice] = await Promise.all([
    okxFetcher.getPrice(symbol),
    binanceFetcher.getPrice(symbol)
  ]);

  if (!('error' in okxPrice) && !('error' in binancePrice)) {
    const diff = Math.abs(okxPrice.last - binancePrice.last);
    const percentDiff = (diff / okxPrice.last * 100).toFixed(4);

    console.log(`OKX:     $${okxPrice.last}`);
    console.log(`Binance: $${binancePrice.last}`);
    console.log(`价差:    $${diff} (${percentDiff}%)`);

    if (parseFloat(percentDiff) > 0.5) {
      console.log('🚨 套利机会！');
    }
  }
}

findArbitrage();
```

### 价格趋势分析

```typescript
async function analyzeTrend() {
  const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });
  await fetcher.initialize();

  // 获取最近 24 个 1 小时 K 线
  const ohlcv = await fetcher.getOHLCV('BTC/USDT', '1h', 24);

  // 计算 24 小时涨跌幅
  const firstPrice = ohlcv[0][1]; // 第一个 K 线的开盘价
  const lastPrice = ohlcv[ohlcv.length - 1][4]; // 最后一个 K 线的收盘价
  const change = ((lastPrice - firstPrice) / firstPrice * 100).toFixed(2);

  console.log(`24 小时涨跌幅: ${change > 0 ? '+' : ''}${change}%`);

  // 计算最高价和最低价
  const high24h = Math.max(...ohlcv.map(k => k[2]));
  const low24h = Math.min(...ohlcv.map(k => k[3]));

  console.log(`24 小时最高: $${high24h}`);
  console.log(`24 小时最低: $${low24h}`);
  console.log(`波动范围: $${(high24h - low24h).toFixed(2)}`);
}

analyzeTrend();
```

## 🛠️ 开发命令

```bash
# 运行示例
bun run start

# 开发模式（自动重载）
bun run dev

# 类型检查
bun run check-types

# 代码检查
bun run lint

# 构建
bun run build
```

## 📁 项目结构

```
packages/api/
├── src/
│   ├── crypto-price-fetcher.ts  # 核心类实现
│   └── index.ts                 # 导出和使用示例
├── package.json
├── tsconfig.json
├── eslint.config.js
└── README.md
```

## 🔧 技术栈

- **CCXT 4.5.28** - 统一的加密货币交易所 API
- **TypeScript 5.9.2** - 类型安全
- **Bun** - 快速的 JavaScript 运行时

## 📊 测试结果

运行 `bun run start` 查看完整的功能演示：

```bash
✅ 基础示例：查询 OKX 的 BTC 价格
✅ 多币种查询示例
✅ 交易所切换示例：对比 OKX 和 Binance 价格
✅ 合约市场查询示例
✅ K 线数据获取示例
✅ 错误处理示例
✅ 支持的交易对列表
```

## 🌟 特性亮点

### 1. **类型安全**
完整的 TypeScript 类型定义，智能提示和编译时检查。

### 2. **错误处理**
所有方法都包含完善的错误处理，返回类型明确区分成功和失败。

### 3. **JSDoc 注释**
每个方法都有详细的 JSDoc 注释，包含参数说明和使用示例。

### 4. **扩展性**
- 预留 API 密钥参数（未来支持私有 API）
- 支持切换交易所
- 可扩展更多交易所和功能

### 5. **性能优化**
- 启用 CCXT 请求限流保护
- 市场数据缓存
- 异步并发查询

## 🔮 未来扩展

- [ ] 更多交易所支持（Coinbase、Kraken 等）
- [ ] WebSocket 实时价格推送
- [ ] 订单簿数据获取
- [ ] 交易功能（需要 API 密钥）
- [ ] 价格预警和通知
- [ ] 历史数据导出
- [ ] 浏览器版本支持

## 📄 许可证

Private - @repo/api

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**Made with ❤️ using CCXT and TypeScript**
