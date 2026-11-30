var n = require("./core-js-_to-object.js");
var r = require("./core-js-_object-gpo.js");
require("./core-js-_object-sap.js")("getPrototypeOf", function () {
  return function (e) {
    return r(n(e));
  };
});