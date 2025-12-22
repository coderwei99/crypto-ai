# Crypto AI - 加密货币智能分析平台

> 基于 Turborepo 的加密货币 AI 分析 Monorepo 项目

[English](./README.md) | 🇨🇳 中文版文档

## 🎯 项目概览

Crypto AI 是一个现代化的加密货币数据分析和 AI 辅助平台，使用由 Turborepo 管理的 Monorepo 架构，结合最新的 React 19、Next.js 16 和 TypeScript 技术栈。

## 📦 项目结构

### 应用程序 (Apps)

- **`web`** - 主要 Web 应用 (Next.js 16 + React 19)
  - 端口: 3000
  - 加密货币数据展示和分析界面

- **`docs`** - 文档站点 (Next.js 16)
  - 端口: 3001
  - 项目文档和 API 文档

### 共享包 (Packages)

- **`@repo/api`** - 🚀 **加密货币价格查询 API**
  - 基于 CCXT 库
  - 支持 OKX、Binance 等交易所
  - 实时价格查询、K线数据获取
  - 完整的 TypeScript 类型定义
  - [详细文档](./packages/api/README.md)

- **`@repo/ui`** - React 组件库
  - 共享 UI 组件
  - 基础组件如 Button、Card、Code

- **`@repo/eslint-config`** - ESLint 配置
  - 统一代码规范
  - 支持 Next.js、React、TypeScript

- **`@repo/typescript-config`** - TypeScript 配置
  - 共享 tsconfig.json
  - 不同场景的配置预设

## 🚀 快速开始

### 安装依赖

```bash
bun install
```

### 开发模式

```bash
# 启动所有应用程序
bun dev

# 启动特定应用程序
bun dev --filter=web
bun dev --filter=docs
```

### 运行 API 示例

```bash
# 运行加密货币价格查询示例
bun api:demo

# 或者
bun api:start
```

### 构建

```bash
# 构建所有应用程序和包
bun build

# 构建特定包
bun build --filter=web
```

### 代码质量检查

```bash
# 类型检查
bun check-types

# 代码检查
bun lint

# 代码格式化
bun format
```

## 💡 核心功能

### 🔥 加密货币价格 API (@repo/api)

**功能特性:**

- ✅ 支持 OKX、Binance 交易所
- ✅ 实时价格查询（现货 & 期货）
- ✅ K线数据获取 (OHLCV)
- ✅ 多货币并发查询
- ✅ 交易所切换和价格比较
- ✅ 完整的错误处理
- ✅ TypeScript 类型安全

**快速示例:**

```typescript
import { ExchangePriceFetcher } from "@repo/api";

const fetcher = new ExchangePriceFetcher({ exchangeName: "okx" });
await fetcher.initialize();

const btcPrice = await fetcher.getPrice("BTC/USDT");
console.log(`BTC 价格: $${btcPrice.last}`);
```

查看完整文档: [packages/api/README.md](./packages/api/README.md)

## 🛠️ 技术栈

### 核心框架

- **React 19.2.0** - 最新 React 框架
- **Next.js 16.0.10** - 全栈 React 框架 (App Router)
- **TypeScript 5.9.2** - 类型安全
- **Turborepo 2.6.3** - Monorepo 构建工具

### API & 数据

- **CCXT 4.5.28** - 统一的加密货币交易所 API

### 开发工具

- **Bun 1.2.19** - 高性能 JavaScript 运行时
- **ESLint 9.39.1** - 代码检查
- **Prettier 3.7.4** - 代码格式化

## 📁 目录结构

```
crypto-ai/
├── apps/
│   ├── web/              # 主要 Web 应用
│   └── docs/             # 文档站点
├── packages/
│   ├── api/              # 加密货币 API 模块
│   ├── ui/               # UI 组件库
│   ├── eslint-config/    # ESLint 配置
│   └── typescript-config/ # TypeScript 配置
├── node_modules/
├── package.json
├── turbo.json
└── README.md
```

## 🎨 开发指南

### 代码规范

项目遵循严格的代码规范：

- **SOLID 原则** - 面向对象设计原则
- **KISS 原则** - 保持简单
- **DRY 原则** - 不要重复自己
- **YAGNI 原则** - 你不会需要它

### 类型检查

所有代码都使用 100% TypeScript 并启用严格模式：

```json
{
  "strict": true,
  "noImplicitAny": true
}
```

### 提交规范

建议使用 Conventional Commits 规范：

```
feat: 添加新功能
fix: 修复 bug
docs: 更新文档
style: 代码格式化
refactor: 代码重构
test: 添加测试
chore: 构建工具或依赖更新
```

## 📊 测试验证

### API 模块测试结果

运行 `bun api:demo` 查看完整功能演示：

```bash
✅ 基础示例: 查询 OKX 上 BTC 价格
   最新价格: 87033.7 USDT

✅ 多货币查询: BTC, ETH, SOL

✅ 交易所切换: OKX vs Binance
   价格差异: $2.87 (0.0033%)

✅ 期货市场: BTC/USDT 永续合约

✅ K线数据: 获取 10 根 1小时 K线

✅ 错误处理: 正确捕获无效交易对

✅ 支持 2349+ 交易对
```

## 🔮 发展路线图

### 第一阶段: 数据层 ✅

- [x] CCXT API 集成
- [x] 实时价格查询
- [x] K线数据获取
- [x] 多交易所支持

### 第二阶段: AI 分析 🚧

- [ ] 价格预测模型
- [ ] 趋势分析
- [ ] 异常检测
- [ ] 智能推荐

### 第三阶段: Web 界面 📋

- [ ] 实时价格显示
- [ ] 图表可视化
- [ ] 交易信号仪表板
- [ ] 用户设置

### 第四阶段: 高级功能 📋

- [ ] WebSocket 实时推送
- [ ] 价格提醒
- [ ] 套利机会检测
- [ ] 历史数据分析

## 📚 相关文档

- [API 模块文档](./packages/api/README.md)
- [Turborepo 文档](https://turborepo.com/docs)
- [CCXT 文档](https://docs.ccxt.com/)
- [Next.js 文档](https://nextjs.org/docs)

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

### 本地开发

1. Fork 项目
2. 创建功能分支: `git checkout -b feature/amazing-feature`
3. 提交更改: `git commit -m 'feat: 添加神奇功能'`
4. 推送分支: `git push origin feature/amazing-feature`
5. 提交 Pull Request

## 📄 开源协议

本项目采用 [MIT License](LICENSE) 开源协议。

## 🤝 贡献

欢迎所有形式的贡献！请查看 [贡献指南](./CONTRIBUTING.md) 了解如何参与项目开发。

## 📞 社区

- 🌟 [Star 本项目](https://github.com/your-org/crypto-ai) - 支持项目发展
- 🐛 [报告问题](https://github.com/your-org/crypto-ai/issues) - 帮助改进项目
- 💬 [参与讨论](https://github.com/your-org/crypto-ai/discussions) - 分享想法和建议

---

## 🌟 致谢

- [CCXT](https://github.com/ccxt/ccxt) - 统一的加密货币交易所 API
- [Turborepo](https://turborepo.com/) - 高性能 Monorepo 工具
- [Bun](https://bun.sh/) - 快速 JavaScript 运行时

---

**使用 ❤️ 基于 React 19, Next.js 16, TypeScript & CCXT 制作**
