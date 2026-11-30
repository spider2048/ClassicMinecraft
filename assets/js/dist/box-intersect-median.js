module.exports = function (e, t, i, a, s, c) {
  if (a <= i + 1) {
    return i;
  }
  var u = i;
  var l = a;
  var h = a + i >>> 1;
  var f = e * 2;
  var d = h;
  var p = s[f * h + t];
  while (u < l) {
    if (l - u < r) {
      o(e, t, u, l, s, c);
      p = s[f * h + t];
      break;
    }
    var m = l - u;
    var g = Math.random() * m + u | 0;
    var _ = s[f * g + t];
    var v = Math.random() * m + u | 0;
    var y = s[f * v + t];
    var b = Math.random() * m + u | 0;
    var E = s[f * b + t];
    if (_ <= y) {
      if (E >= y) {
        d = v;
        p = y;
      } else if (_ >= E) {
        d = g;
        p = _;
      } else {
        d = b;
        p = E;
      }
    } else if (y >= E) {
      d = v;
      p = y;
    } else if (E >= _) {
      d = g;
      p = _;
    } else {
      d = b;
      p = E;
    }
    for (var T = f * (l - 1), A = f * d, x = 0; x < f; ++x, ++T, ++A) {
      var S = s[T];
      s[T] = s[A];
      s[A] = S;
    }
    var C = c[l - 1];
    c[l - 1] = c[d];
    c[d] = C;
    d = n(e, t, u, l - 1, s, c, p);
    for (var T = f * (l - 1), A = f * d, x = 0; x < f; ++x, ++T, ++A) {
      var S = s[T];
      s[T] = s[A];
      s[A] = S;
    }
    var C = c[l - 1];
    c[l - 1] = c[d];
    c[d] = C;
    if (h < d) {
      for (l = d - 1; u < l && s[f * (l - 1) + t] === p;) {
        l -= 1;
      }
      l += 1;
    } else {
      if (!(d < h)) {
        break;
      }
      for (u = d + 1; u < l && s[f * u + t] === p;) {
        u += 1;
      }
    }
  }
  return n(e, t, i, h, s, c, s[f * h + t]);
};
var n = require("./box-intersect-partition.js")("lo<p0", ["p0"]);
var r = 8;
function o(e, t, i, n, r, o) {
  for (var a = e * 2, s = a * (i + 1) + t, c = i + 1; c < n; ++c, s += a) {
    for (var u = r[s], l = c, h = a * (c - 1); l > i && r[h + t] > u; --l, h -= a) {
      for (var f = h, d = h + a, p = 0; p < a; ++p, ++f, ++d) {
        var m = r[f];
        r[f] = r[d];
        r[d] = m;
      }
      var g = o[l];
      o[l] = o[l - 1];
      o[l - 1] = g;
    }
  }
}