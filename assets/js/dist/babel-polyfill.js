var e = require("./core-js-global.js");
require("./core-js-shim.js");
require("./core-js-es7.array.includes.js");
require("./core-js-es7.string.pad-start.js");
require("./core-js-es7.string.pad-end.js");
require("./core-js-es7.symbol.async-iterator.js");
require("./core-js-es7.object.get-own-property-descriptors.js");
require("./core-js-es7.object.values.js");
require("./core-js-es7.object.entries.js");
require("./core-js-es7.promise.finally.js");
require("./core-js-web.js");
require("./regenerator-runtime.js");
if (e._babelPolyfill && typeof console != "undefined" && console.warn) {
  console.warn("@babel/polyfill is loaded more than once on this page. This is probably not desirable/intended and may have consequences if different versions of the polyfills are applied sequentially. If you do need to load the polyfill more than once, use @babel/polyfill/noConflict instead to bypass the warning.");
}
e._babelPolyfill = true;