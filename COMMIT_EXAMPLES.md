# Commit Validation Examples

This document demonstrates how commitlint validates commit messages.

## Quick Test

### ❌ Error Example 1: Missing type and scope

```bash
git commit -m "add feature"
```

**Error message:**
```
✖   subject may not be empty [subject-empty]
✖   type may not be empty [type-empty]
✖   scope may not be empty [scope-empty]
```

---

### ❌ Error Example 2: Missing scope

```bash
git commit -m "feat: add feature"
```

**Error message:**
```
✖   scope may not be empty [scope-empty]
```

---

### ❌ Error Example 3: Scope not in allowed list

```bash
git commit -m "feat(unknown): add feature"
```

**Error message:**
```
✖   scope must be one of [ai, api, web, docs, ui, eslint-config, typescript-config, deps, root] [scope-enum]
```

---

### ❌ Error Example 4: Type must be lowercase

```bash
git commit -m "Feat(ai): add feature"
```

**Error message:**
```
✖   type must be lower-case [type-case]
✖   type must be one of [feat, fix, refactor, docs, style, perf, test, chore, revert, build, ci] [type-enum]
```

---

### ❌ Error Example 5: Subject must not end with period

```bash
git commit -m "feat(ai): add feature."
```

**Error message:**
```
✖   subject may not end with full stop [subject-full-stop]
```

---

### ✅ Correct Examples

```bash
# Add new feature
git commit -m "feat(ai): add OpenAI provider support"

# Fix bug
git commit -m "fix(web): resolve dark mode toggle issue"

# Refactor code
git commit -m "refactor(api): simplify price fetcher logic"

# Update documentation
git commit -m "docs(root): update README with setup instructions"

# Dependency update
git commit -m "chore(deps): upgrade Next.js to v16"
```

---

## How to Bypass Validation (Not Recommended)

In emergency situations, you can use `--no-verify` to skip hooks:

```bash
git commit -m "emergency fix" --no-verify
```

**⚠️ Warning: This will skip all git hooks, including code checks. Use with caution!**

---

## Troubleshooting

### Issue: Git hooks showing "command not found"

**Error message:**
```
.git/hooks/commit-msg: line 12: bunx: command not found
```

**Solution:**

This has been fixed by using `npx` instead of `bunx` for better compatibility. If you encounter issues, please:

1. **Reinstall hooks:**
   ```bash
   bun run prepare
   # Or
   npx simple-git-hooks
   ```

2. **Verify hook configuration:**
   ```bash
   cat .git/hooks/commit-msg
   # Should see: npx commitlint --edit $1
   ```

3. **Ensure Node.js is installed:**
   ```bash
   node --version
   npx --version
   ```

---

## View Allowed Types and Scopes

### Type Categories
- `feat` - New feature
- `fix` - Bug fix
- `refactor` - Code refactoring
- `docs` - Documentation changes
- `style` - Code formatting
- `perf` - Performance optimization
- `test` - Test related
- `chore` - Build or tool changes
- `revert` - Revert commit
- `build` - Build system
- `ci` - CI configuration

### Scope
- `ai` - AI SDK package
- `api` - API package
- `web` - Web application
- `docs` - Documentation application
- `ui` - UI component package
- `eslint-config` - ESLint configuration
- `typescript-config` - TypeScript configuration
- `deps` - Dependency updates
- `root` - Root directory configuration
