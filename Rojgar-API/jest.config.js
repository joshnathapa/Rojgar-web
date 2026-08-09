// jest.config.js
const common = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    roots: ['<rootDir>/src'],
    collectCoverageFrom: [
        'src/**/*.ts',
        '!src/**/*.d.ts',
        '!src/index.ts',
        '!src/app.ts',
        '!src/__tests__/**',
    ],
    setupFilesAfterEnv: ['<rootDir>/src/__tests__/setup.ts'],
    moduleNameMapper: {
        "^uuid$": "<rootDir>/src/__tests__/__mocks__/uuid.js",
    },
    globals: {
        'ts-jest': {
            tsconfig: 'tsconfig.jest.json',
        },
    },
};

module.exports = {
    // define two projects so we can run unit and integration tests separately
    projects: [
        {
            displayName: 'unit',
            ...common,
            // match tests under src/unit or src/__tests__/unit
            testMatch: ['**/unit/**/*.test.ts', '**/__tests__/unit/**/*.test.ts'],
            testTimeout: 10000,
        },
        {
            displayName: 'integration',
            ...common,
            // match tests under src/integration or src/__tests__/integration
            testMatch: ['**/integration/**/*.test.ts', '**/__tests__/integration/**/*.test.ts'],
            // integration tests may require more time / run serially
            testTimeout: 30000,
        },
    ],
};
