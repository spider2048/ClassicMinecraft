var n = [];
var r = [];
var o = [];
var a = [];
var s = [];
var c = [];
var u = [];
var l = [];
var h = [];
var f = [];
var d = [];
var p = [];
module.exports = function (e, t, i, m, g, _) {
  var v = u;
  var y = h;
  var b = f;
  var E = p;
  for (var T = 0; T < 3; T++) {
    v[T] = +i[T];
    b[T] = +t.max[T];
    y[T] = +t.base[T];
  }
  _ ||= 1e-10;
  var A = function (e, t, i, u, h, f) {
    var p = n;
    var m = r;
    var g = o;
    var _ = a;
    var v = s;
    var y = c;
    var b = l;
    var E = Math.floor;
    var T = 0;
    var A = 0;
    var x = 0;
    var S = 0;
    var C = 0;
    P();
    if (x === 0) {
      return 0;
    }
    for (S = O(); A <= x;) {
      if (R(S) && M()) {
        return T;
      }
      S = O();
    }
    T += x;
    C = 0;
    for (; C < 3; C++) {
      u[C] += i[C];
      h[C] += i[C];
    }
    return T;
    function P() {
      A = 0;
      if ((x = Math.sqrt(i[0] * i[0] + i[1] * i[1] + i[2] * i[2])) !== 0) {
        for (var e = 0; e < 3; e++) {
          var t = i[e] >= 0;
          _[e] = t ? 1 : -1;
          var n = t ? h[e] : u[e];
          p[e] = t ? u[e] : h[e];
          m[e] = w(n, _[e]);
          g[e] = I(p[e], _[e]);
          b[e] = i[e] / x;
          v[e] = Math.abs(1 / b[e]);
          var r = t ? m[e] + 1 - n : n - m[e];
          y[e] = v[e] < Infinity ? v[e] * r : Infinity;
        }
      }
    }
    function R(t) {
      for (var i = _[0], n = t === 0 ? m[0] : g[0], r = m[0] + i, o = _[1], a = t === 1 ? m[1] : g[1], s = m[1] + o, c = _[2], u = t === 2 ? m[2] : g[2], l = m[2] + c, h = n; h != r; h += i) {
        for (var f = a; f != s; f += o) {
          for (var d = u; d != l; d += c) {
            if (e(h, f, d)) {
              return true;
            }
          }
        }
      }
      return false;
    }
    function M() {
      T += A;
      var e = _[S];
      var n = A / x;
      var r = d;
      for (C = 0; C < 3; C++) {
        var o = i[C] * n;
        u[C] += o;
        h[C] += o;
        r[C] = i[C] - o;
      }
      if (e > 0) {
        h[S] = Math.round(h[S]);
      } else {
        u[S] = Math.round(u[S]);
      }
      if (t(T, S, e, r)) {
        return true;
      }
      for (C = 0; C < 3; C++) {
        i[C] = r[C];
      }
      P();
      return x === 0;
    }
    function O() {
      var e = y[0] < y[1] ? y[0] < y[2] ? 0 : 2 : y[1] < y[2] ? 1 : 2;
      var t = y[e] - A;
      A = y[e];
      m[e] += _[e];
      y[e] += v[e];
      C = 0;
      for (; C < 3; C++) {
        p[C] += t * b[C];
        g[C] = I(p[C], _[C]);
      }
      return e;
    }
    function w(e, t) {
      return E(e - t * f);
    }
    function I(e, t) {
      return E(e + t * f);
    }
  }(e, m, v, y, b, _);
  if (!g) {
    for (T = 0; T < 3; T++) {
      E[T] = i[T] > 0 ? b[T] - t.max[T] : y[T] - t.base[T];
    }
    t.translate(E);
  }
  return A;
};