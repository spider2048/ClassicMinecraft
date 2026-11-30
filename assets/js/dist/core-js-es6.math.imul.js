var n = require("./core-js-_export.js");
var r = Math.imul;
n(n.S + n.F * require("./core-js-_fails.js")(function () {
  return r(4294967295, 5) != -5 || r.length != 2;
}), "Math", {
  imul: function (e, t) {
    var i = +e;
    var n = +t;
    var r = i & 65535;
    var o = n & 65535;
    return r * o + ((i >>> 16 & 65535) * o + r * (n >>> 16 & 65535) << 16 >>> 0) | 0;
  }
});