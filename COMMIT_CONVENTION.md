# Commit Message 规范

本项目使用 commitlint 进行 commit message 校验。

## 格式

```
type(scope): subject
```

## Type 类型

- **feat**: 新功能
- **fix**: 修复 bug
- **refactor**: 重构
- **docs**: 文档变更
- **style**: 代码格式（不影响功能）
- **perf**: 性能优化
- **test**: 测试相关
- **chore**: 构建过程或辅助工具的变动
- **revert**: 回退
- **build**: 构建系统或外部依赖
- **ci**: CI 配置文件和脚本的变动

## Scope 范围

- **ai**: AI SDK 包
- **api**: API 包
- **web**: Web 应用
- **docs**: 文档应用
- **ui**: UI 组件包
- **eslint-config**: ESLint 配置
- **typescript-config**: TypeScript 配置
- **deps**: 依赖更新
- **root**: 根目录配置

## 示例

✅ 正确的提交信息：
```
feat(ai): add OpenAI provider support
fix(web): resolve dark mode toggle issue
refactor(api): simplify price fetcher logic
docs(root): update README with setup instructions
```

❌ 错误的提交信息：
```
add feature           # 缺少 type 和 scope
feat: add feature     # 缺少 scope
feat(unknown): test   # scope 不在允许列表中
Feat(ai): test        # type 必须小写
```

