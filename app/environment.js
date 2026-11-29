/**
 * Runtime configuration. Edit this file on the server: no rebuild is needed.
 *
 * apiUrl is the address of kind2-webservices (examples, shared programs):
 *
 *   '/kindservices/'                              same host as this page (production)
 *   '/kindservices-dev/'                          the development services
 *   'https://kind.cs.uiowa.edu/kindservices/'     another host (it must allow CORS)
 *
 * lspUrl is the address of the Kind 2 language server gateway (checks, simulations):
 *
 *   'lsp'                                 next to this page: https://host/app/ -> wss://host/app/lsp
 *   'wss://kind.cs.uiowa.edu/app/lsp'     another host (it must allow this page's origin)
 *
 * engine is where Kind 2 runs until the user chooses another place:
 *
 *   'server'     the language server, at lspUrl
 *   'browser'    Kind 2 in WebAssembly, in kind2/ next to this page (scripts/build-kind2-wasm.sh)
 */
window.kindEnvironment = {
  apiUrl: 'https://kind.cs.uiowa.edu/kindservices/',
  lspUrl: 'lsp',
  engine: 'browser',
};
