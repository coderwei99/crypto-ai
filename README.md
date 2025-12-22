# Crypto AI - Cryptocurrency Intelligent Analysis Platform

> Cryptocurrency AI Analysis Monorepo Project based on Turborepo

[🇨🇳 中文版文档](./README.zh-CN.md) | English

## 🎯 Project Overview

Crypto AI is a modern cryptocurrency data analysis and AI-assisted platform, using a Monorepo architecture managed by Turborepo, combined with the latest React 19, Next.js 16, and TypeScript technology stack.

## 📦 Project Structure

### Applications (Apps)

- **`web`** - Main Web Application (Next.js 16 + React 19)
  - Port: 3000
  - Cryptocurrency data display and analysis interface

- **`docs`** - Documentation Site (Next.js 16)
  - Port: 3001
  - Project documentation and API documentation

### Shared Packages (Packages)

- **`@repo/api`** - 🚀 **Cryptocurrency Price Query API**
  - Based on CCXT library
  - Supports exchanges like OKX, Binance
  - Real-time price queries, K-line data retrieval
  - Complete TypeScript type definitions
  - [Detailed Documentation](./packages/api/README.md)

- **`@repo/ui`** - React Component Library
  - Shared UI components
  - Basic components like Button, Card, Code

- **`@repo/eslint-config`** - ESLint Configuration
  - Unified code standards
  - Supports Next.js, React, TypeScript

- **`@repo/typescript-config`** - TypeScript Configuration
  - Shared tsconfig.json
  - Configuration presets for different scenarios

## 🚀 Quick Start

### Install Dependencies

```bash
bun install
```

### Development Mode

```bash
# Start all applications
bun dev

# Start specific application
bun dev --filter=web
bun dev --filter=docs
```

### Run API Examples

```bash
# Run cryptocurrency price query example
bun api:demo

# Or
bun api:start
```

### Build

```bash
# Build all applications and packages
bun build

# Build specific package
bun build --filter=web
```

### Code Quality Check

```bash
# Type checking
bun check-types

# Code linting
bun lint

# Code formatting
bun format
```

## 💡 Core Features

### 🔥 Crypto Price API (@repo/api)

**Features:**

- ✅ Supports OKX, Binance exchanges
- ✅ Real-time price queries (Spot & Futures)
- ✅ K-line data retrieval (OHLCV)
- ✅ Multi-currency concurrent queries
- ✅ Exchange switching and price comparison
- ✅ Complete error handling
- ✅ TypeScript type safety

**Quick Example:**

```typescript
import { ExchangePriceFetcher } from "@repo/api";

const fetcher = new ExchangePriceFetcher({ exchangeName: "okx" });
await fetcher.initialize();

const btcPrice = await fetcher.getPrice("BTC/USDT");
console.log(`BTC Price: $${btcPrice.last}`);
```

See full documentation: [packages/api/README.md](./packages/api/README.md)

## 🛠️ Technology Stack

### Core Frameworks

- **React 19.2.0** - Latest React framework
- **Next.js 16.0.10** - Full-stack React framework (App Router)
- **TypeScript 5.9.2** - Type safety
- **Turborepo 2.6.3** - Monorepo build tool

### API & Data

- **CCXT 4.5.28** - Unified cryptocurrency exchange API

### Development Tools

- **Bun 1.2.19** - High-performance JavaScript runtime
- **ESLint 9.39.1** - Code linting
- **Prettier 3.7.4** - Code formatting

## 📁 Directory Structure

```
crypto-ai/
├── apps/
│   ├── web/              # Main Web application
│   └── docs/             # Documentation site
├── packages/
│   ├── api/              # Cryptocurrency API module
│   ├── ui/               # UI component library
│   ├── eslint-config/    # ESLint configuration
│   └── typescript-config/ # TypeScript configuration
├── node_modules/
├── package.json
├── turbo.json
└── README.md
```

## 🎨 Development Guidelines

### Code Standards

The project follows strict code standards:

- **SOLID Principles** - Object-oriented design principles
- **KISS Principle** - Keep it simple
- **DRY Principle** - Don't repeat yourself
- **YAGNI Principle** - You ain't gonna need it

### Type Checking

All code is 100% TypeScript with strict mode enabled:

```json
{
  "strict": true,
  "noImplicitAny": true
}
```

### Commit Convention

It is recommended to use Conventional Commits specification:

```
feat: add new feature
fix: fix bug
docs: update documentation
style: code formatting
refactor: code refactoring
test: add tests
chore: build tools or dependency updates
```

## 📊 Test Verification

### API Module Test Results

Run `bun api:demo` to see complete feature demonstration:

```bash
✅ Basic Example: Query BTC price on OKX
   Latest Price: 87033.7 USDT

✅ Multi-currency Query: BTC, ETH, SOL

✅ Exchange Switching: OKX vs Binance
   Price Difference: $2.87 (0.0033%)

✅ Futures Market: BTC/USDT Perpetual Contract

✅ K-line Data: Retrieve 10 1-hour K-lines

✅ Error Handling: Correctly capture invalid trading pairs

✅ Supports 2349+ trading pairs
```

## 🔮 Roadmap

### Phase 1: Data Layer ✅

- [x] CCXT API integration
- [x] Real-time price queries
- [x] K-line data retrieval
- [x] Multi-exchange support

### Phase 2: AI Analysis 🚧

- [ ] Price prediction model
- [ ] Trend analysis
- [ ] Anomaly detection
- [ ] Intelligent recommendations

### Phase 3: Web Interface 📋

- [ ] Real-time price display
- [ ] Chart visualization
- [ ] Trading signal dashboard
- [ ] User settings

### Phase 4: Advanced Features 📋

- [ ] WebSocket real-time push
- [ ] Price alerts
- [ ] Arbitrage opportunity detection
- [ ] Historical data analysis

## 📚 Related Documentation

- [API Module Documentation](./packages/api/README.md)
- [Turborepo Documentation](https://turborepo.com/docs)
- [CCXT Documentation](https://docs.ccxt.com/)
- [Next.js Documentation](https://nextjs.org/docs)

## 🤝 Contributing Guide

Issues and Pull Requests are welcome!

### Local Development

1. Fork the project
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'feat: add amazing feature'`
4. Push branch: `git push origin feature/amazing-feature`
5. Submit Pull Request

## 📄 开源协议

本项目采用 [MIT License](LICENSE) 开源协议。

## 🤝 贡献

欢迎所有形式的贡献！请查看 [贡献指南](./CONTRIBUTING.md) 了解如何参与项目开发。

## 📞 社区

- 🌟 [Star 本项目](https://github.com/your-org/crypto-ai) - 支持项目发展
- 🐛 [报告问题](https://github.com/your-org/crypto-ai/issues) - 帮助改进项目
- 💬 [参与讨论](https://github.com/your-org/crypto-ai/discussions) - 分享想法和建议

Private - Crypto AI Project

## 🌟 Acknowledgments

- [CCXT](https://github.com/ccxt/ccxt) - Unified cryptocurrency exchange API
- [Turborepo](https://turborepo.com/) - High-performance Monorepo tool
- [Bun](https://bun.sh/) - Fast JavaScript runtime

---

**Made with ❤️ using React 19, Next.js 16, TypeScript & CCXT**
