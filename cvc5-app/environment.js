/**
 * Runtime configuration. Edit this file on the server: no rebuild is needed.
 *
 * apiUrl is the address of the cvc5 web service (https://github.com/cvc5/webservice):
 *
 *   'https://kind.cs.uiowa.edu/cvc5services/'   production (it must allow this page's origin)
 *   '/cvc5services/'                            same host; `npm start` forwards it to localhost:8090
 *
 * A page opened with ?api=http://localhost:8090/cvc5services/ uses that local service instead.
 */
window.cvc5Environment = {
  apiUrl: location.port === '4200' ? '/cvc5services/' : 'https://kind.cs.uiowa.edu/cvc5services/',
};
