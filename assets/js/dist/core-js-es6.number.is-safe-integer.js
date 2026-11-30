var n = require("./core-js-_export.js");
var r = require("./core-js-_is-integer.js");
var o = Math.abs;
n(n.S, "Number", {
  isSafeInteger: function (e) {
    return r(e) && o(e) <= 9007199254740991;
  }
});