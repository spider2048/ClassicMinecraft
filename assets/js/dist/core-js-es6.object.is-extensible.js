var n = require("./core-js-_is-object.js");
require("./core-js-_object-sap.js")("isExtensible", function (e) {
  return function (t) {
    return !!n(t) && (!e || e(t));
  };
});