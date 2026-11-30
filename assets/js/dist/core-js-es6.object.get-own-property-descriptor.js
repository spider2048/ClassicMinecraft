var n = require("./core-js-_to-iobject.js");
var r = require("./core-js-_object-gopd.js").f;
require("./core-js-_object-sap.js")("getOwnPropertyDescriptor", function () {
  return function (e, t) {
    return r(n(e), t);
  };
});