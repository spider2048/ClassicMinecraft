var n = require("./core-js-_export.js");
var r = require("./core-js-_math-sign.js");
n(n.S, "Math", {
  cbrt: function (e) {
    return r(e = +e) * Math.pow(Math.abs(e), 1 / 3);
  }
});