// Lightweight TypeScript loader for Node-based scripts/tests.
// Uses the repo's installed `typescript` compiler (no extra dev dependency)
// and resolves the `@/*` path alias plus extensionless relative imports.

const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");

let installedRoot = null;

function resolveFileCandidate(base) {
  if (fs.existsSync(base) && fs.statSync(base).isFile()) return base;
  for (const ext of [".ts", ".tsx", ".mts", ".cts", ".js", ".mjs", ".cjs", ".json"]) {
    if (fs.existsSync(base + ext)) return base + ext;
  }
  if (fs.existsSync(base) && fs.statSync(base).isDirectory()) {
    for (const ext of [".ts", ".tsx", ".js", ".mjs", ".cjs"]) {
      const indexPath = path.join(base, "index" + ext);
      if (fs.existsSync(indexPath)) return indexPath;
    }
  }
  return null;
}

function installTsRuntime(root = process.cwd()) {
  const resolvedRoot = path.resolve(root);
  if (installedRoot === resolvedRoot + "|" + Module._resolveFilename) return resolvedRoot;

  const ts = require(path.join(resolvedRoot, "node_modules", "typescript"));

  require.extensions[".ts"] = function compileTs(module, filename) {
    const source = fs.readFileSync(filename, "utf8");
    const output = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
        jsx: ts.JsxEmit.ReactJSX,
      },
      fileName: filename,
    }).outputText;
    module._compile(output, filename);
  };

  const originalResolve = Module._resolveFilename;
  Module._resolveFilename = function resolveWithAlias(request, parent, isMain, options) {
    let candidate = request;
    if (candidate.startsWith("@/")) {
      candidate = path.join(resolvedRoot, "src", candidate.slice(2));
    } else if (candidate.startsWith("./") || candidate.startsWith("../")) {
      candidate = path.resolve(path.dirname(parent?.filename ?? resolvedRoot), candidate);
    } else {
      return originalResolve.call(this, request, parent, isMain, options);
    }

    const resolved = resolveFileCandidate(candidate);
    if (resolved) return resolved;
    return originalResolve.call(this, request, parent, isMain, options);
  };

  installedRoot = resolvedRoot + "|" + Module._resolveFilename;
  return resolvedRoot;
}

function loadModule(root, relativePath) {
  installTsRuntime(root);
  const absolute = path.resolve(root, relativePath);
  const resolved = resolveFileCandidate(absolute) ?? absolute;
  return require(resolved);
}

module.exports = { installTsRuntime, loadModule };
