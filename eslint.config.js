import { createConfig } from "@anolilab/eslint-config";

export default createConfig(
    {
        ignores: [
            "dist",
            "node_modules",
            "coverage",
            "__fixtures__",
            "__docs__",
            "app.config.ts",
            "vitest.config.ts",
            "packem.config.ts",
            ".secretlintrc.cjs",
            "tsconfig.eslint.json",
            "package.json",
            "README.md",
            "CHANGELOG.md",
            "src/routeTree.gen.ts",
        ],
        typescript: {
            tsconfigPath: "./tsconfig.json",
        },
    },
    {
        rules: {
            // Fire-and-forget promises in effects and handlers are written as `void promise;`.
            // Awaiting is not possible there, and unicorn/prefer-await rejects .then/.catch.
            "no-void": ["error", { allowAsStatement: true }],
        },
    },
);
