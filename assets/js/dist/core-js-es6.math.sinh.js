var n = require("./core-js-_export.js");
var r = require("./core-js-_math-expm1.js");
var o = Math.exp;
n(n.S + n.F * require("./core-js-_fails.js")(function () {
  return !Math.sinh(-2e-17) != -2e-17;
}), "Math", {
  sinh: function (e) {
    if (Math.abs(e = +e) < 1) {
      return (r(e) - r(-e)) / 2;
    } else {
      return (o(e - 1) - o(-e - 1)) * (Math.E / 2);
    }
  }
});