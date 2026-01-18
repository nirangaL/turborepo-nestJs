module.exports = {
    root: true,
    extends: "@repo/eslint-config/library.json",
    parser: "@typescript-eslint/parser",
    parserOptions: {
        tsconfigRootDir: __dirname,
    }
}