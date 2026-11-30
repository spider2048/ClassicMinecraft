function n(e) {
  return (n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
module.exports = function (e, t = 0) {
  switch (n(e)) {
    case "number":
      if (e > 0) {
        return function (e, t) {
          var i;
          var n;
          i = new Array(e);
          n = 0;
          for (; n < e; ++n) {
            i[n] = t;
          }
          return i;
        }(e | 0, t);
      }
      break;
    case "object":
      if (typeof e.length == "number") {
        return function e(t, i, n) {
          var r = t[n] | 0;
          if (r <= 0) {
            return [];
          }
          var o;
          var a = new Array(r);
          if (n === t.length - 1) {
            for (o = 0; o < r; ++o) {
              a[o] = i;
            }
          } else {
            for (o = 0; o < r; ++o) {
              a[o] = e(t, i, n + 1);
            }
          }
          return a;
        }(e, t, 0);
      }
  }
  return [];
};