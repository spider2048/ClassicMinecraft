module.exports = function (e, t) {
  if (t <= n * 4) {
    r(0, t - 1, e);
  } else {
    (function e(t, i, h) {
      var f = (i - t + 1) / 6 | 0;
      var d = t + f;
      var p = i - f;
      var m = t + i >> 1;
      var g = m - f;
      var _ = m + f;
      var v = d;
      var y = g;
      var b = m;
      var E = _;
      var T = p;
      var A = t + 1;
      var x = i - 1;
      var S = 0;
      if (u(v, y, h)) {
        S = v;
        v = y;
        y = S;
      }
      if (u(E, T, h)) {
        S = E;
        E = T;
        T = S;
      }
      if (u(v, b, h)) {
        S = v;
        v = b;
        b = S;
      }
      if (u(y, b, h)) {
        S = y;
        y = b;
        b = S;
      }
      if (u(v, E, h)) {
        S = v;
        v = E;
        E = S;
      }
      if (u(b, E, h)) {
        S = b;
        b = E;
        E = S;
      }
      if (u(y, T, h)) {
        S = y;
        y = T;
        T = S;
      }
      if (u(y, b, h)) {
        S = y;
        y = b;
        b = S;
      }
      if (u(E, T, h)) {
        S = E;
        E = T;
        T = S;
      }
      var C = h[y * 2];
      var P = h[y * 2 + 1];
      var R = h[E * 2];
      var M = h[E * 2 + 1];
      var O = v * 2;
      var w = b * 2;
      var I = T * 2;
      var D = d * 2;
      var L = m * 2;
      var F = p * 2;
      for (var B = 0; B < 2; ++B) {
        var N = h[O + B];
        var k = h[w + B];
        var U = h[I + B];
        h[D + B] = N;
        h[L + B] = k;
        h[F + B] = U;
      }
      a(g, t, h);
      a(_, i, h);
      for (var V = A; V <= x; ++V) {
        if (l(V, C, P, h)) {
          if (V !== A) {
            o(V, A, h);
          }
          ++A;
        } else if (!l(V, R, M, h)) {
          while (true) {
            if (l(x, R, M, h)) {
              if (l(x, C, P, h)) {
                s(V, A, x, h);
                ++A;
                --x;
              } else {
                o(V, x, h);
                --x;
              }
              break;
            }
            if (--x < V) {
              break;
            }
          }
        }
      }
      c(t, A - 1, C, P, h);
      c(i, x + 1, R, M, h);
      if (A - 2 - t <= n) {
        r(t, A - 2, h);
      } else {
        e(t, A - 2, h);
      }
      if (i - (x + 2) <= n) {
        r(x + 2, i, h);
      } else {
        e(x + 2, i, h);
      }
      if (x - A <= n) {
        r(A, x, h);
      } else {
        e(A, x, h);
      }
    })(0, t - 1, e);
  }
};
var n = 32;
function r(e, t, i) {
  var n = (e + 1) * 2;
  for (var r = e + 1; r <= t; ++r) {
    var o = i[n++];
    var a = i[n++];
    for (var s = r, c = n - 2; s-- > e;) {
      var u = i[c - 2];
      var l = i[c - 1];
      if (u < o) {
        break;
      }
      if (u === o && l < a) {
        break;
      }
      i[c] = u;
      i[c + 1] = l;
      c -= 2;
    }
    i[c] = o;
    i[c + 1] = a;
  }
}
function o(e, t, i) {
  t *= 2;
  var n = i[e *= 2];
  var r = i[e + 1];
  i[e] = i[t];
  i[e + 1] = i[t + 1];
  i[t] = n;
  i[t + 1] = r;
}
function a(e, t, i) {
  t *= 2;
  i[e *= 2] = i[t];
  i[e + 1] = i[t + 1];
}
function s(e, t, i, n) {
  t *= 2;
  i *= 2;
  var r = n[e *= 2];
  var o = n[e + 1];
  n[e] = n[t];
  n[e + 1] = n[t + 1];
  n[t] = n[i];
  n[t + 1] = n[i + 1];
  n[i] = r;
  n[i + 1] = o;
}
function c(e, t, i, n, r) {
  t *= 2;
  r[e *= 2] = r[t];
  r[t] = i;
  r[e + 1] = r[t + 1];
  r[t + 1] = n;
}
function u(e, t, i) {
  t *= 2;
  var n = i[e *= 2];
  var r = i[t];
  return !(n < r) && (n !== r || i[e + 1] > i[t + 1]);
}
function l(e, t, i, n) {
  var r = n[e *= 2];
  return r < t || r === t && n[e + 1] < i;
}