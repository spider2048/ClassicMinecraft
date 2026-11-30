var n = require("./core-js-_export.js");
var r = Math.abs;
n(n.S, "Math", {
  hypot: function (e, t) {
    for (var i, n, o = 0, a = 0, s = arguments.length, c = 0; a < s;) {
      if (c < (i = r(arguments[a++]))) {
        o = o * (n = c / i) * n + 1;
        c = i;
      } else {
        o += i > 0 ? (n = i / c) * n : i;
      }
    }
    if (c === Infinity) {
      return Infinity;
    } else {
      return c * Math.sqrt(o);
    }
  }
});