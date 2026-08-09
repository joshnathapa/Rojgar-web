const nextJest = require("next/jest");

const createJestConfig = nextJest({
    // path to the Next.js app, so next/jest can load next.config.js and .env files
    dir: "./",
});

/** @type {import('jest').Config} */
const customJestConfig = {
    setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
    testEnvironment: "jest-environment-jsdom",
    testPathIgnorePatterns: ["<rootDir>/.next/", "<rootDir>/node_modules/"],
    moduleDirectories: ["node_modules", "<rootDir>/"],
    moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/$1",
        "^lucide-react$": "<rootDir>/__mocks__/lucide-react.js"
    },
    transformIgnorePatterns: ["node_modules/(?!(lucide-react)/)"],
};

// createJestConfig is exported this way to ensure next/jest can load the
// Next.js config, which is async
module.exports = createJestConfig(customJestConfig);
