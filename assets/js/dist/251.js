var n = require("./core-js-_object-dp.js").f;
var r = Function.prototype;
var o = /^\s*function ([^ (]*)/;
if (!("name" in r)) {
  if (require("./core-js-_descriptors.js")) {
    n(r, "name", {
      configurable: true,
      get: function () {
        try {
          return ("" + this).match(o)[1];
        } catch (e) {
          return "";
        }
      }
    });
  }
}