# Commit 校验演示

本文档演示 commitlint 如何验证提交信息。

## 快速测试

### ❌ 错误示例 1：缺少 type 和 scope

```bash
git commit -m "add feature"
```

**错误信息：**
```
✖   subject may not be empty [subject-empty]
✖   type may not be empty [type-empty]
✖   scope may not be empty [scope-empty]
```

---

### ❌ 错误示例 2：缺少 scope

```bash
git commit -m "feat: add feature"
```

**错误信息：**
```
✖   scope may not be empty [scope-empty]
```

---

### ❌ 错误示例 3：scope 不在允许列表中

```bash
git commit -m "feat(unknown): add feature"
```

**错误信息：**
```
✖   scope must be one of [ai, api, web, docs, ui, eslint-config, typescript-config, deps, root] [scope-enum]
```

---

### ❌ 错误示例 4：type 必须小写

```bash
git commit -m "Feat(ai): add feature"
```

**错误信息：**
```
✖   type must be lower-case [type-case]
✖   type must be one of [feat, fix, refactor, docs, style, perf, test, chore, revert, build, ci] [type-enum]
```

---

### ❌ 错误示例 5：subject 不能以句号结尾

```bash
git commit -m "feat(ai): add feature."
```

**错误信息：**
```
✖   subject may not end with full stop [subject-full-stop]
```

---

### ✅ 正确示例

```bash
# 添加新功能
git commit -m "feat(ai): add OpenAI provider support"

# 修复 bug
git commit -m "fix(web): resolve dark mode toggle issue"

# 重构代码
git commit -m "refactor(api): simplify price fetcher logic"

# 更新文档
git commit -m "docs(root): update README with setup instructions"

# 依赖更新
git commit -m "chore(deps): upgrade Next.js to v16"
```

---

## 如何绕过校验（不推荐）

在紧急情况下，可以使用 `--no-verify` 跳过 hook：

```bash
git commit -m "emergency fix" --no-verify
```

**⚠️ 警告：这会跳过所有 git hooks，包括代码检查等，请谨慎使用！**

---

## 查看允许的 type 和 scope

### Type 类型
- `feat` - 新功能
- `fix` - 修复 bug
- `refactor` - 重构
- `docs` - 文档变更
- `style` - 代码格式
- `perf` - 性能优化
- `test` - 测试相关
- `chore` - 构建或工具变动
- `revert` - 回退提交
- `build` - 构建系统
- `ci` - CI 配置

### Scope 范围
- `ai` - AI SDK 包
- `api` - API 包
- `web` - Web 应用
- `docs` - 文档应用
- `ui` - UI 组件包
- `eslint-config` - ESLint 配置
- `typescript-config` - TypeScript 配置
- `deps` - 依赖更新
- `root` - 根目录配置
