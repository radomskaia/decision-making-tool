module.exports = {
  root: true,
  env: { browser: true, es2022: true },
  ignorePatterns: ['dist', 'node_modules', '*.js', '*.cjs', '*.mjs'],
  noInlineConfig: true,
  reportUnusedDisableDirectives: true,
  overrides: [
    {
      files: ['*.ts'],
      parser: '@typescript-eslint/parser',
      parserOptions: {
        project: './tsconfig.json',
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
      plugins: ['@typescript-eslint', 'import', 'prettier'],
      extends: [
        'airbnb-base',
        'airbnb-typescript/base',
        'plugin:@typescript-eslint/recommended',
        'prettier',
      ],
      settings: {
        'import/resolver': { typescript: { project: './tsconfig.json' } },
        'import/parsers': { '@typescript-eslint/parser': ['.ts'] },
      },
      rules: {
        curly: ['error', 'all'],
        'max-lines-per-function': [
          'error',
          { max: 40, skipBlankLines: true, skipComments: true },
        ],
        'no-magic-numbers': [
          'error',
          { ignore: [0, 1, -1], detectObjects: true },
        ],
        '@typescript-eslint/no-inferrable-types': 'error',
        '@typescript-eslint/no-explicit-any': 'error',
        '@typescript-eslint/explicit-function-return-type': 'error',
        '@typescript-eslint/consistent-type-exports': 'error',
        '@typescript-eslint/consistent-type-imports': 'error',
        'import/order': ['error', { 'newlines-between': 'always' }],
        '@typescript-eslint/no-misused-promises': [
          'error',
          { checksVoidReturn: false },
        ],
        '@typescript-eslint/explicit-member-accessibility': [
          'error',
          { accessibility: 'explicit', overrides: { constructors: 'off' } },
        ],
        '@typescript-eslint/consistent-type-assertions': [
          'error',
          { assertionStyle: 'never' },
        ],
        '@typescript-eslint/member-ordering': 'error',
        'class-methods-use-this': 'error',
        'no-console': ['warn', { allow: ['warn', 'error'] }],
      },
    },
  ],
};
