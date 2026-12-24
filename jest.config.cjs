// react-router >= 8 and its dependencies ship ES modules only; Jest runs CommonJS.
const esmPackages = ['react-router', 'cookie-es', '@remix-run/route-pattern'];

module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
    '^.+\\.m?js$': '<rootDir>/jest.esm-transform.cjs'
  },
  transformIgnorePatterns: [`/node_modules/(?!(${esmPackages.join('|')})/)`],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': '<rootDir>/__mocks__/styleMock.js'
  }
}
