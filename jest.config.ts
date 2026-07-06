import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "jsdom",

  collectCoverage: true, //enable coverage colection

collectCoverageFrom: [
  "src/**/*.{ts,tsx}",
  "!src/main.tsx",       // exclude entry file (optional)
  "!src/**/*.test.{ts,tsx}", // exclude test files
],

  setupFilesAfterEnv: ["<rootDir>/src/setupTests.ts"],

  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
  },

//   transform: {
//     "^.+\\.(ts|tsx)$": ["ts-jest", { tsconfig: "tsconfig.app.json" }],
//   },

transform: {
  "^.+\\.(ts|tsx)$": ["ts-jest", { tsconfig: "tsconfig.jest.json" }],
},

  moduleFileExtensions: ["ts", "tsx", "js", "jsx"],

  testMatch: ["<rootDir>/src/**/*.test.(ts|tsx)"],

  clearMocks: true,
};

export default config;