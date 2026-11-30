var n = require("./core-js-_math-sign.js");
var r = Math.pow;
var o = r(2, -52);
var a = r(2, -23);
var s = r(2, 127) * (2 - a);
var c = r(2, -126);
module.exports = Math.fround || function (e) {
  var t;
  var i;
  var r = Math.abs(e);
  var u = n(e);
  if (r < c) {
    return u * (r / c / a + 1 / o - 1 / o) * c * a;
  } else if ((i = (t = (1 + a / o) * r) - (t - r)) > s || i != i) {
    return u * Infinity;
  } else {
    return u * i;
  }
};