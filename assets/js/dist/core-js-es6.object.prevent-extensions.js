var n = require("./6.js");
var r = require("./core-js-_meta.js").onFreeze;
require("./core-js-_object-sap.js")("preventExtensions", function (e) {
  return function (t) {
    if (e && n(t)) {
      return e(r(t));
    } else {
      return t;
    }
  };
});