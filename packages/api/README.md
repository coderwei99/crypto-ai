# @repo/api - Crypto Price Fetcher

> CCXT-based cryptocurrency exchange price query module

## 📋 Features

- ✅ **Multi-Exchange Support**: OKX, Binance (extensible to more)
- ✅ **Spot & Futures**: Supports both spot and perpetual futures markets
- ✅ **Real-time Prices**: Get latest trade price, bid/ask prices, trading volume
- ✅ **Candlestick Data**: Retrieve OHLCV historical data
- ✅ **Type Safety**: Complete TypeScript type definitions
- ✅ **Error Handling**: Elegant error handling and prompts
- ✅ **Zero Configuration**: No API key required (for public market data)

## 🚀 Quick Start

### Installation

```bash
bun install
```

### Basic Usage

```typescript
import { ExchangePriceFetcher } from '@repo/api';

// Create instance
const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });

// Initialize (load market data)
await fetcher.initialize();

// Query price
const btcPrice = await fetcher.getPrice('BTC/USDT');

if ('error' in btcPrice) {
  console.error(btcPrice.error);
} else {
  console.log(`BTC Price: $${btcPrice.last}`);
}
```

## 📚 API Documentation

### `ExchangePriceFetcher`

#### Constructor

```typescript
new ExchangePriceFetcher(options?: ExchangePriceFetcherOptions)
```

**Parameters:**
- `options.exchangeName` - Exchange name, defaults to `'okx'`
  - Supports: `'okx'` | `'binance'`
- `options.apiKey` - API key (reserved, currently not required)
- `options.secret` - API Secret (reserved, currently not required)

**Example:**
```typescript
// Use default exchange OKX
const fetcher = new ExchangePriceFetcher();

// Specify exchange
const binanceFetcher = new ExchangePriceFetcher({
  exchangeName: 'binance'
});
```

#### `initialize(): Promise<void>`

Load exchange market data, must be called before querying prices.

```typescript
await fetcher.initialize();
```

#### `getPrice(symbol, isFutures?): Promise<PriceResult>`

Query real-time price for specified trading pair.

**Parameters:**
- `symbol: string` - Trading pair symbol
  - Spot format: `'BTC/USDT'`, `'ETH/USDT'`
  - Futures format: `'BTC/USDT:USDT'`
- `isFutures?: boolean` - Whether it's futures, defaults to `false`

**Returns:**
```typescript
type PriceResult =
  | { last: number; bid: number; ask: number; volume: number; timestamp: number }
  | { error: string }
```

**Example:**
```typescript
// Query spot
const btc = await fetcher.getPrice('BTC/USDT');

// Query futures
const btcFutures = await fetcher.getPrice('BTC/USDT:USDT', true);

// Handle result
if ('error' in btc) {
  console.error('Query failed:', btc.error);
} else {
  console.log({
    price: btc.last,
    bid: btc.bid,
    ask: btc.ask,
    volume: btc.volume,
    time: new Date(btc.timestamp).toLocaleString()
  });
}
```

#### `switchExchange(newExchangeName): Promise<void>`

Switch to another exchange.

**Parameters:**
- `newExchangeName: 'okx' | 'binance'`

**Example:**
```typescript
// Query OKX price
const okxPrice = await fetcher.getPrice('BTC/USDT');

// Switch to Binance
await fetcher.switchExchange('binance');

// Query Binance price
const binancePrice = await fetcher.getPrice('BTC/USDT');

// Compare price difference
const diff = Math.abs(okxPrice.last - binancePrice.last);
console.log(`Price difference: $${diff}`);
```

#### `getCurrentExchange(): string`

Get the currently used exchange name.

```typescript
console.log(fetcher.getCurrentExchange()); // 'okx'
```

#### `getSupportedSymbols(): string[]`

Get list of all supported trading pairs.

```typescript
const symbols = fetcher.getSupportedSymbols();
console.log(`Supports ${symbols.length} trading pairs`);
console.log(symbols.slice(0, 10)); // Display first 10
```

#### `getOHLCV(symbol, timeframe?, limit?): Promise<OHLCV[]>`

Get candlestick data.

**Parameters:**
- `symbol: string` - Trading pair symbol
- `timeframe?: string` - Time period, defaults to `'1h'`
  - Supports: `'1m'`, `'5m'`, `'15m'`, `'1h'`, `'4h'`, `'1d'`, etc.
- `limit?: number` - Number of data points to return, defaults to `100`

**Returns:**
```typescript
type OHLCV = [timestamp, open, high, low, close, volume];
```

**Example:**
```typescript
// Get last 24 1-hour candlesticks
const ohlcv = await fetcher.getOHLCV('BTC/USDT', '1h', 24);

ohlcv.forEach(([timestamp, open, high, low, close, volume]) => {
  console.log({
    time: new Date(timestamp).toLocaleString(),
    open: open,
    high: high,
    low: low,
    close: close,
    volume: volume
  });
});
```

## 📖 Complete Examples

### Multi-Cryptocurrency Price Monitoring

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

### Cross-Exchange Arbitrage Opportunity Detection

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
    console.log(`Difference: $${diff} (${percentDiff}%)`);

    if (parseFloat(percentDiff) > 0.5) {
      console.log('🚨 Arbitrage opportunity detected!');
    }
  }
}

findArbitrage();
```

### Price Trend Analysis

```typescript
async function analyzeTrend() {
  const fetcher = new ExchangePriceFetcher({ exchangeName: 'okx' });
  await fetcher.initialize();

  // Get last 24 1-hour candlesticks
  const ohlcv = await fetcher.getOHLCV('BTC/USDT', '1h', 24);

  // Calculate 24-hour price change
  const firstPrice = ohlcv[0][1]; // First candlestick open price
  const lastPrice = ohlcv[ohlcv.length - 1][4]; // Last candlestick close price
  const change = ((lastPrice - firstPrice) / firstPrice * 100).toFixed(2);

  console.log(`24h change: ${change > 0 ? '+' : ''}${change}%`);

  // Calculate 24-hour high and low
  const high24h = Math.max(...ohlcv.map(k => k[2]));
  const low24h = Math.min(...ohlcv.map(k => k[3]));

  console.log(`24h high: $${high24h}`);
  console.log(`24h low: $${low24h}`);
  console.log(`Range: $${(high24h - low24h).toFixed(2)}`);
}

analyzeTrend();
```

## 🛠️ Development Commands

```bash
# Run examples
bun run start

# Development mode (auto-reload)
bun run dev

# Type checking
bun run check-types

# Linting
bun run lint

# Build
bun run build
```

## 📁 Project Structure

```
packages/api/
├── src/
│   ├── crypto-price-fetcher.ts  # Core class implementation
│   └── index.ts                 # Exports and usage examples
├── package.json
├── tsconfig.json
├── eslint.config.js
└── README.md
```

## 🔧 Tech Stack

- **CCXT 4.5.28** - Unified cryptocurrency exchange API
- **TypeScript 5.9.2** - Type safety
- **Bun** - Fast JavaScript runtime

## 📊 Test Results

Run `bun run start` to see complete feature demonstration:

```bash
✅ Basic example: Query BTC price on OKX
✅ Multi-cryptocurrency query example
✅ Exchange switching example: Compare OKX and Binance prices
✅ Futures market query example
✅ Candlestick data retrieval example
✅ Error handling example
✅ Supported trading pairs list
```

## 🌟 Feature Highlights

### 1. **Type Safety**
Complete TypeScript type definitions, intelligent hints and compile-time checking.

### 2. **Error Handling**
All methods include comprehensive error handling, return types clearly distinguish success and failure.

### 3. **JSDoc Comments**
Each method has detailed JSDoc comments, including parameter descriptions and usage examples.

### 4. **Extensibility**
- Reserved API key parameters (future support for private API)
- Supports switching exchanges
- Extensible to more exchanges and features

### 5. **Performance Optimization**
- Enable CCXT rate limit protection
- Market data caching
- Asynchronous concurrent queries

## 🔮 Future Enhancements

- [ ] More exchange support (Coinbase, Kraken, etc.)
- [ ] WebSocket real-time price streaming
- [ ] Order book data retrieval
- [ ] Trading functionality (requires API key)
- [ ] Price alerts and notifications
- [ ] Historical data export
- [ ] Browser version support

## 📄 License

Private - @repo/api

## 🤝 Contributing

Issues and Pull Requests are welcome!

---

**Made with ❤️ using CCXT and TypeScript**
