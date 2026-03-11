module.exports = {
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: 'tsconfig.json',
    sourceType: 'module',
  },
  plugins: [
    '@typescript-eslint/eslint-plugin',
    'unused-imports',
  ],
  extends: [
    'airbnb-base',
    'airbnb-typescript/base',
    'eslint:recommended',
    'plugin:import/recommended',
    'plugin:import/errors',
    'plugin:import/warnings',
    'plugin:import/typescript',
    'plugin:@typescript-eslint/recommended',
  ],
  root: true,
  env: {
    es2021: true,
    jest: true,
  },
  ignorePatterns: ['.eslintrc.js', 'test/gql-cli-fix.js', 'src/seed.ts'],
  rules: {
    '@typescript-eslint/ban-types': ['error', {
      extendDefaults: true,
      types: {
        Function: false,
      },
    }],
    '@typescript-eslint/comma-dangle': ['error', 'always-multiline'],
    '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/indent': ['error', 2, {
      SwitchCase: 1,
    }],
    '@typescript-eslint/member-delimiter-style': ['error'],
    '@typescript-eslint/no-unused-vars': ['warn', {
      args: 'after-used',
      argsIgnorePattern: '^_',
      vars: 'all',
      varsIgnorePattern: '^_',
    }],
    '@typescript-eslint/semi': ['error'],
    '@typescript-eslint/space-infix-ops': ['error', {
      int32Hint: false,
    }],
    '@typescript-eslint/type-annotation-spacing': ['error', {
      after: true,
      before: true,
      overrides: {
        colon: {
          before: false,
        },
      },
    }],
    'arrow-body-style': ['off', 'never'],
    'arrow-parens': ['error', 'always'],
    'class-methods-use-this': 'off',
    'comma-dangle': 'off',
    'eol-last': ['error', 'always'],
    'function-paren-newline': ['error', 'consistent'],
    'import/extensions': 'off',
    'import/no-extraneous-dependencies': ['error', {
      devDependencies: ['**/*.spec.ts', '**/*.e2e-spec.ts', '**/*.mocks.ts', '**/?(*.)test.utils.ts'],
    }],
    'import/order': ['error', {
      alphabetize: {
        caseInsensitive: true,
        order: 'asc',
      },
    }],
    'import/prefer-default-export': 0,
    indent: 'off',
    'key-spacing': ['error', {
      afterColon: true,
      beforeColon: false,
    }],
    'max-classes-per-file': 'off',
    'max-len': ['error', {
      code: 140,
    }],
    'no-console': ['error'],
    'no-multi-spaces': 'error',
    'no-multiple-empty-lines': ['error', {
      max: 1,
      maxBOF: 0,
      maxEOF: 1,
    }],
    'no-nested-ternary': 0,
    'no-restricted-exports': 'off',
    'no-trailing-spaces': 'error',
    'no-underscore-dangle': 'off',
    'no-unused-vars': 'off',
    'object-curly-newline': ['error', {
      ImportDeclaration: {
        minProperties: 7,
        multiline: true,
      },
    }],
    'object-curly-spacing': ['error', 'always'],
    quotes: ['error', 'single'],
    semi: 'off',
    'space-infix-ops': 'off',
    'unused-imports/no-unused-imports': 'error',
    'unused-imports/no-unused-vars': ['warn', {
      args: 'after-used',
      argsIgnorePattern: '^_',
      vars: 'all',
      varsIgnorePattern: '^_',
    }],
  },
  settings: {
    'import/resolver': {
      node: {
        paths: ['.'],
      },
    },
  },
};
