/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { isolatedModules: process.env.PDK_TYPECHECKED === 'true' }],
  },
  testEnvironment: 'node',
  testMatch: [
    "**/src/**/*.spec.ts",
    "**/src/**/*.test.ts"
    ],
    moduleNameMapper: {
        "@patchworkdev/common/(.*)": "<rootDir>/src/$1"
    }
};
