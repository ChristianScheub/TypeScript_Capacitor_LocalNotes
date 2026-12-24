// Transpiles ESM-only dependencies (react-router >= 8) to CommonJS for Jest.
// `import.meta.hot` is a bundler hook that does not exist outside ES modules.
const ts = require('typescript');

module.exports = {
  process(source, filename) {
    const { outputText } = ts.transpileModule(source.replace(/import\.meta\.hot/g, 'undefined'), {
      // TypeScript keeps ES module syntax for *.mjs names, so hand it a *.js name
      fileName: filename.replace(/\.mjs$/, '.js'),
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, allowJs: true, esModuleInterop: true }
    });
    return { code: outputText };
  }
};
