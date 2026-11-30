var n = require("./core-js-_export.js");
var r = require("./core-js-_math-log1p.js");
var o = Math.sqrt;
var a = Math.acosh;
n(n.S + n.F * (!a || Math.floor(a(Number.MAX_VALUE)) != 710 || a(Infinity) != Infinity), "Math", {
  acosh: function (e) {
    if ((e = +e) < 1) {
      return NaN;
    } else if (e > 94906265.62425156) {
      return Math.log(e) + Math.LN2;
    } else {
      return r(e - 1 + o(e - 1) * o(e + 1));
    }
  }
});