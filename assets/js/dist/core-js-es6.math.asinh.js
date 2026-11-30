var n = require("./core-js-_export.js");
var r = Math.asinh;
n(n.S + n.F * (!r || !(1 / r(0) > 0)), "Math", {
  asinh: function e(t) {
    if (isFinite(t = +t) && t != 0) {
      if (t < 0) {
        return -e(-t);
      } else {
        return Math.log(t + Math.sqrt(t * t + 1));
      }
    } else {
      return t;
    }
  }
});