var n = require("./core-js-_ctx.js");
var r = require("./core-js-_iobject.js");
var o = require("./core-js-_to-object.js");
var a = require("./core-js-_to-length.js");
var s = require("./core-js-_array-species-create.js");
module.exports = function (e, t) {
  var i = e == 1;
  var c = e == 2;
  var u = e == 3;
  var l = e == 4;
  var h = e == 6;
  var f = e == 5 || h;
  var d = t || s;
  return function (t, s, p) {
    var m;
    var g;
    var _ = o(t);
    var v = r(_);
    var y = n(s, p, 3);
    for (var b = a(v.length), E = 0, T = i ? d(t, b) : c ? d(t, 0) : undefined; b > E; E++) {
      if ((f || E in v) && (g = y(m = v[E], E, _), e)) {
        if (i) {
          T[E] = g;
        } else if (g) {
          switch (e) {
            case 3:
              return true;
            case 5:
              return m;
            case 6:
              return E;
            case 2:
              T.push(m);
          }
        } else if (l) {
          return false;
        }
      }
    }
    if (h) {
      return -1;
    } else if (u || l) {
      return l;
    } else {
      return T;
    }
  };
};