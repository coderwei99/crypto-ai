/**
 * Commitlint 配置
 *
 * 提交信息规范：type(scope): subject
 * 示例：feat(ai): add new feature
 */

export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // type 必须是以下之一
    'type-enum': [
      2,
      'always',
      [
        'feat',      // 新功能
        'fix',       // 修复 bug
        'refactor',  // 重构
        'docs',      // 文档变更
        'style',     // 代码格式（不影响功能）
        'perf',      // 性能优化
        'test',      // 测试相关
        'chore',     // 构建过程或辅助工具的变动
        'revert',    // 回退
        'build',     // 构建系统或外部依赖
        'ci',        // CI 配置文件和脚本的变动
      ],
    ],
    // scope 必须是以下之一
    'scope-enum': [
      2,
      'always',
      [
        'ai',                 // AI SDK 包
        'api',                // API 包
        'web',                // Web 应用
        'docs',               // 文档应用
        'ui',                 // UI 组件包
        'eslint-config',      // ESLint 配置
        'typescript-config',  // TypeScript 配置
        'deps',               // 依赖更新
        'root',               // 根目录配置
      ],
    ],
    // scope 必须存在
    'scope-empty': [2, 'never'],
    // subject 不能为空
    'subject-empty': [2, 'never'],
    // subject 不能以句号结尾
    'subject-full-stop': [2, 'never', '.'],
    // type 必须小写
    'type-case': [2, 'always', 'lower-case'],
    // scope 必须小写
    'scope-case': [2, 'always', 'lower-case'],
    // subject 首字母小写
    'subject-case': [2, 'never', ['upper-case']],
    // header 最大长度 100
    'header-max-length': [2, 'always', 100],
  },
};
