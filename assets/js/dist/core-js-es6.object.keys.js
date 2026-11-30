var n = require("./core-js-_to-object.js");
var r = require("./core-js-_object-keys.js");
require("./core-js-_object-sap.js")("keys", function () {
  return function (e) {
    return r(n(e));
  };
});