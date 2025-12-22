/**
 * Commitlint Configuration
 *
 * Commit message format: type(scope): subject
 *
 * Example: feat(ai): add new feature
 */

export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Type must be one of the following
    'type-enum': [
      2,
      'always',
      [
        'feat',      // New feature
        'fix',       // Bug fix
        'refactor',  // Refactoring
        'docs',      // Documentation changes
        'style',     // Code formatting (no functional changes)
        'perf',      // Performance optimization
        'test',      // Testing related
        'chore',     // Build process or auxiliary tool changes
        'revert',    // Revert commit
        'build',     // Build system or external dependencies
        'ci',        // CI configuration files and scripts
      ],
    ],
    // Scope must be one of the following
    'scope-enum': [
      2,
      'always',
      [
        'ai',                 // AI SDK package
        'api',                // API package
        'web',                // Web application
        'docs',               // Docs application
        'ui',                 // UI component package
        'eslint-config',      // ESLint configuration
        'typescript-config',  // TypeScript configuration
        'deps',               // Dependencies update
        'root',               // Root directory configuration
      ],
    ],
    // Scope must exist
    'scope-empty': [2, 'never'],
    // Subject must not be empty
    'subject-empty': [2, 'never'],
    // Subject must not end with a period
    'subject-full-stop': [2, 'never', '.'],
    // Type must be lowercase
    'type-case': [2, 'always', 'lower-case'],
    // Scope must be lowercase
    'scope-case': [2, 'always', 'lower-case'],
    // Header max length 100
    'header-max-length': [2, 'always', 100],
  },
};
