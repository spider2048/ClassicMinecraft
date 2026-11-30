var n = require("./6.js");
require("./core-js-_object-sap.js")("isSealed", function (e) {
  return function (t) {
    return !n(t) || !!e && e(t);
  };
});