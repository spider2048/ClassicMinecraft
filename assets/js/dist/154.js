var n = require("./core-js-_a-function.js");
var r = require("./core-js-_to-object.js");
var o = require("./core-js-_iobject.js");
var a = require("./core-js-_to-length.js");
module.exports = function (e, t, i, s, c) {
  n(t);
  var u = r(e);
  var l = o(u);
  var h = a(u.length);
  var f = c ? h - 1 : 0;
  var d = c ? -1 : 1;
  if (i < 2) {
    while (true) {
      if (f in l) {
        s = l[f];
        f += d;
        break;
      }
      f += d;
      if (c ? f < 0 : h <= f) {
        throw TypeError("Reduce of empty array with no initial value");
      }
    }
  }
  for (; c ? f >= 0 : h > f; f += d) {
    if (f in l) {
      s = t(s, l[f], f, u);
    }
  }
  return s;
};