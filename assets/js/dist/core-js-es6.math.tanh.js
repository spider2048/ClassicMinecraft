var n = require("./core-js-_export.js");
var r = require("./core-js-_math-expm1.js");
var o = Math.exp;
n(n.S, "Math", {
  tanh: function (e) {
    var t = r(e = +e);
    var i = r(-e);
    if (t == Infinity) {
      return 1;
    } else if (i == Infinity) {
      return -1;
    } else {
      return (t - i) / (o(e) + o(-e));
    }
  }
});