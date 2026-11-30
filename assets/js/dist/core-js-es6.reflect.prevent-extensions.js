var n = require("./core-js-_export.js");
var r = require("./core-js-_an-object.js");
var o = Object.preventExtensions;
n(n.S, "Reflect", {
  preventExtensions: function (e) {
    r(e);
    try {
      if (o) {
        o(e);
      }
      return true;
    } catch (e) {
      return false;
    }
  }
});