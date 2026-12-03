/**
 * Runtime configuration. Edit this file on the server: no rebuild is needed.
 *
 * apiUrl is the address of the cvc5 web service (https://github.com/cvc5/webservice):
 *
 *   'https://kind.cs.uiowa.edu/cvc5services/'   production (it must allow this page's origin)
 *   '/cvc5services/'                            same host; `npm start` forwards it to localhost:8090
 *
 * wasmUrl is the folder of cvc5.js and cvc5.wasm, which must come from the same build:
 *
 *   'cvc5/'                                     the copy in the app (default)
 *   'https://your-host/wasm/'                   another site (it must allow this page's origin)
 *
 * A page opened with ?api=http://localhost:8090/cvc5services/ uses that local service instead,
 * and ?wasm=http://localhost:8000/ that local folder.
 */
window.cvc5Environment = {
  apiUrl: location.port === '4200' ? '/cvc5services/' : 'https://kind.cs.uiowa.edu/cvc5services/',
  wasmUrl: 'cvc5/',
};
