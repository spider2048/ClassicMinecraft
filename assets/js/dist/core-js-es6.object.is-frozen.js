var n = require("./core-js-_is-object.js");
require("./core-js-_object-sap.js")("isFrozen", function (e) {
  return function (t) {
    return !n(t) || !!e && e(t);
  };
});