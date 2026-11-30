var n = require("./6.js");
require("./core-js-_object-sap.js")("isExtensible", function (e) {
  return function (t) {
    return !!n(t) && (!e || e(t));
  };
});