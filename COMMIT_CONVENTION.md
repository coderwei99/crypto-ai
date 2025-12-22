# Commit Message Convention

This project uses commitlint for commit message validation.

## Format

```
type(scope): subject
```

## Type Categories

- **feat**: New feature
- **fix**: Bug fix
- **refactor**: Code refactoring
- **docs**: Documentation changes
- **style**: Code formatting (does not affect functionality)
- **perf**: Performance optimization
- **test**: Test related
- **chore**: Build process or auxiliary tool changes
- **revert**: Revert changes
- **build**: Build system or external dependencies
- **ci**: CI configuration files and script changes

## Scope

- **ai**: AI SDK package
- **api**: API package
- **web**: Web application
- **docs**: Documentation application
- **ui**: UI component package
- **eslint-config**: ESLint configuration
- **typescript-config**: TypeScript configuration
- **deps**: Dependency updates
- **root**: Root directory configuration

## Examples

✅ Correct commit messages:
```
feat(ai): add OpenAI provider support
fix(web): resolve dark mode toggle issue
refactor(api): simplify price fetcher logic
docs(root): update README with setup instructions
```

❌ Incorrect commit messages:
```
add feature           # Missing type and scope
feat: add feature     # Missing scope
feat(unknown): test   # Scope not in allowed list
Feat(ai): test        # Type must be lowercase
```

