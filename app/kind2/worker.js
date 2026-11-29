// Runs Kind 2 once in a Web Worker, with cvc5 as its solver. The build copies it
// to public/kind2/worker.js, next to kind2.js and kind2-cvc5.js.
//
//   const worker = new Worker('kind2/worker.js');
//   worker.onmessage = ({ data }) => console.log(data);
//   worker.postMessage({ args: ['-json', '/input.lus'], files: { '/input.lus': program } });
//   // { type: 'output', fd: 1, text: '[{"objectType" : "kind2Options", ...' }
//   // { type: 'exit', code: 0 }
//
// `cvc5` may be a WebAssembly.Module of kind2-cvc5.wasm, compiled once by the page.

/* global createCvc5 */

function base64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

self.onmessage = async ({ data }) => {
  const { args, files = {}, cvc5: module } = data;
  try {
    importScripts('kind2-cvc5.js');
    const cvc5 = await createCvc5(
      module
        ? {
            instantiateWasm(imports, done) {
              WebAssembly.instantiate(module, imports).then((instance) => done(instance, module));
              return {};
            },
          }
        : {},
    );
    // What Kind 2 calls for its solver (Cvc5Wasm in its source)
    self.kind2Cvc5 = {
      create: (options) => cvc5.ccall('kind2_cvc5_new', 'number', ['string'], [options]),
      eval: (id, text, ms) =>
        cvc5.ccall('kind2_cvc5_eval', 'string', ['number', 'string', 'number'], [id, text, ms]),
      delete: (id) => cvc5.ccall('kind2_cvc5_delete', null, ['number'], [id]),
      version: () => cvc5.ccall('kind2_cvc5_version', 'string', [], []),
    };
    // What the loader reads instead of a command line (patch-loader.py)
    self.kind2Argv = ['kind2', ...args];
    self.kind2Files = Object.fromEntries(
      Object.entries(files).map(([path, text]) => [path, base64(text)]),
    );
    self.kind2Write = (fd, text) => postMessage({ type: 'output', fd, text });
    self.kind2Exit = (code) => postMessage({ type: 'exit', code });
    importScripts('kind2.js');
  } catch (error) {
    postMessage({ type: 'output', fd: 2, text: String(error?.stack ?? error) });
    postMessage({ type: 'exit', code: 1 });
  }
};
