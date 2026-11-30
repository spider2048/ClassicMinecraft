var n = require("./core-js-_export.js");
var r = Math.atanh;
n(n.S + n.F * (!r || !(1 / r(-0) < 0)), "Math", {
  atanh: function (e) {
    if ((e = +e) == 0) {
      return e;
    } else {
      return Math.log((1 + e) / (1 - e)) / 2;
    }
  }
});