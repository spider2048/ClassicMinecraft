var n = require("./core-js-_to-iobject.js");
var r = require("./core-js-_to-length.js");
var o = require("./core-js-_to-absolute-index.js");
module.exports = function (e) {
  return function (t, i, a) {
    var s;
    var c = n(t);
    var u = r(c.length);
    var l = o(a, u);
    if (e && i != i) {
      while (u > l) {
        if ((s = c[l++]) != s) {
          return true;
        }
      }
    } else {
      for (; u > l; l++) {
        if ((e || l in c) && c[l] === i) {
          return e || l || 0;
        }
      }
    }
    return !e && -1;
  };
};