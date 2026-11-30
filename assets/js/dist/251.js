var n = require("./12.js").f;
var r = Function.prototype;
var o = /^\s*function ([^ (]*)/;
if (!("name" in r)) {
  if (require("./13.js")) {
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