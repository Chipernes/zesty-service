// https://kulshekhar.github.io/ts-jest/docs/getting-started/options/#introduction

/** @type {import('ts-jest/dist/types').InitialOptionsTsJest} */
module.exports = {
  rootDir: './',
  preset: 'ts-jest',
  testEnvironment: 'node',
  moduleDirectories: [
    'node_modules',
  ],
  moduleFileExtensions: [
    'js',
    'json',
    'ts',
  ],
  modulePaths: ['<rootDir>'],
  collectCoverage: false,
  collectCoverageFrom: [
    'src/**/{!(*.input|*.entity|*.dto),}.(ts|tsx)',
  ],
  coverageReporters: ['lcov', 'text'],
  setupFilesAfterEnv: ['./jest.setup.ts'],
  globals: {
    'ts-jest': {
      // ts-jest configuration goes here and your IDE will suggest which configs when typing
    },
  },
  testMatch: ['**/?(*.)+(spec).ts'],
  testTimeout: 10000,
  modulePathIgnorePatterns: ['<rootDir>/dist/'],
};
