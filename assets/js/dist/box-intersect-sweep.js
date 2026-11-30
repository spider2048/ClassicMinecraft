module.exports = {
  init: function (e) {
    var t = r.nextPow2(e);
    if (s.length < t) {
      n.free(s);
      s = n.mallocInt32(t);
    }
    if (c.length < t) {
      n.free(c);
      c = n.mallocInt32(t);
    }
    if (u.length < t) {
      n.free(u);
      u = n.mallocInt32(t);
    }
    if (l.length < t) {
      n.free(l);
      l = n.mallocInt32(t);
    }
    if (h.length < t) {
      n.free(h);
      h = n.mallocInt32(t);
    }
    if (f.length < t) {
      n.free(f);
      f = n.mallocInt32(t);
    }
    var i = t * 8;
    if (d.length < i) {
      n.free(d);
      d = n.mallocDouble(i);
    }
  },
  sweepBipartite: function (e, t, i, n, r, h, f, g, _, v) {
    var y = 0;
    var b = e * 2;
    var E = e - 1;
    var T = b - 1;
    for (var A = i; A < n; ++A) {
      var x = h[A];
      var S = b * A;
      d[y++] = r[S + E];
      d[y++] = -(x + 1);
      d[y++] = r[S + T];
      d[y++] = x;
    }
    for (var A = f; A < g; ++A) {
      var x = v[A] + a;
      var C = b * A;
      d[y++] = _[C + E];
      d[y++] = -x;
      d[y++] = _[C + T];
      d[y++] = x;
    }
    var P = y >>> 1;
    o(d, P);
    var R = 0;
    var M = 0;
    for (var A = 0; A < P; ++A) {
      var O = d[A * 2 + 1] | 0;
      if (O >= a) {
        p(u, l, M--, O = O - a | 0);
      } else if (O >= 0) {
        p(s, c, R--, O);
      } else if (O <= -a) {
        O = -O - a | 0;
        for (var w = 0; w < R; ++w) {
          var I = t(s[w], O);
          if (I !== undefined) {
            return I;
          }
        }
        m(u, l, M++, O);
      } else {
        O = -O - 1 | 0;
        for (var w = 0; w < M; ++w) {
          var I = t(O, u[w]);
          if (I !== undefined) {
            return I;
          }
        }
        m(s, c, R++, O);
      }
    }
  },
  sweepComplete: function (e, t, i, n, r, a, g, _, v, y) {
    var b = 0;
    var E = e * 2;
    var T = e - 1;
    var A = E - 1;
    for (var x = i; x < n; ++x) {
      var S = a[x] + 1 << 1;
      var C = E * x;
      d[b++] = r[C + T];
      d[b++] = -S;
      d[b++] = r[C + A];
      d[b++] = S;
    }
    for (var x = g; x < _; ++x) {
      var S = y[x] + 1 << 1;
      var P = E * x;
      d[b++] = v[P + T];
      d[b++] = -S | 1;
      d[b++] = v[P + A];
      d[b++] = S | 1;
    }
    var R = b >>> 1;
    o(d, R);
    var M = 0;
    var O = 0;
    var w = 0;
    for (var x = 0; x < R; ++x) {
      var I = d[x * 2 + 1] | 0;
      var D = I & 1;
      if (x < R - 1 && I >> 1 == d[x * 2 + 3] >> 1) {
        D = 2;
        x += 1;
      }
      if (I < 0) {
        var L = -(I >> 1) - 1;
        for (var F = 0; F < w; ++F) {
          var B = t(h[F], L);
          if (B !== undefined) {
            return B;
          }
        }
        if (D !== 0) {
          for (var F = 0; F < M; ++F) {
            var B = t(s[F], L);
            if (B !== undefined) {
              return B;
            }
          }
        }
        if (D !== 1) {
          for (var F = 0; F < O; ++F) {
            var B = t(u[F], L);
            if (B !== undefined) {
              return B;
            }
          }
        }
        if (D === 0) {
          m(s, c, M++, L);
        } else if (D === 1) {
          m(u, l, O++, L);
        } else if (D === 2) {
          m(h, f, w++, L);
        }
      } else {
        var L = (I >> 1) - 1;
        if (D === 0) {
          p(s, c, M--, L);
        } else if (D === 1) {
          p(u, l, O--, L);
        } else if (D === 2) {
          p(h, f, w--, L);
        }
      }
    }
  },
  scanBipartite: function (e, t, i, n, r, u, l, h, f, g, _, v) {
    var y = 0;
    var b = e * 2;
    var E = t;
    var T = t + e;
    var A = 1;
    var x = 1;
    if (n) {
      x = a;
    } else {
      A = a;
    }
    for (var S = r; S < u; ++S) {
      var C = S + A;
      var P = b * S;
      d[y++] = l[P + E];
      d[y++] = -C;
      d[y++] = l[P + T];
      d[y++] = C;
    }
    for (var S = f; S < g; ++S) {
      var C = S + x;
      var R = b * S;
      d[y++] = _[R + E];
      d[y++] = -C;
    }
    var M = y >>> 1;
    o(d, M);
    var O = 0;
    for (var S = 0; S < M; ++S) {
      var w = d[S * 2 + 1] | 0;
      if (w < 0) {
        var C = -w;
        var I = false;
        if (C >= a) {
          I = !n;
          C -= a;
        } else {
          I = !!n;
          C -= 1;
        }
        if (I) {
          m(s, c, O++, C);
        } else {
          var D = v[C];
          var L = b * C;
          var F = _[L + t + 1];
          var B = _[L + t + 1 + e];
          e: for (var N = 0; N < O; ++N) {
            var k = s[N];
            var U = b * k;
            if (!(B < l[U + t + 1]) && !(l[U + t + 1 + e] < F)) {
              for (var V = t + 2; V < e; ++V) {
                if (_[L + V + e] < l[U + V] || l[U + V + e] < _[L + V]) {
                  continue e;
                }
              }
              var G;
              var z = h[k];
              if ((G = n ? i(D, z) : i(z, D)) !== undefined) {
                return G;
              }
            }
          }
        }
      } else {
        p(s, c, O--, w - A);
      }
    }
  },
  scanComplete: function (e, t, i, n, r, c, u, l, h, f, p) {
    var m = 0;
    var g = e * 2;
    var _ = t;
    var v = t + e;
    for (var y = n; y < r; ++y) {
      var b = y + a;
      var E = g * y;
      d[m++] = c[E + _];
      d[m++] = -b;
      d[m++] = c[E + v];
      d[m++] = b;
    }
    for (var y = l; y < h; ++y) {
      var b = y + 1;
      var T = g * y;
      d[m++] = f[T + _];
      d[m++] = -b;
    }
    var A = m >>> 1;
    o(d, A);
    var x = 0;
    for (var y = 0; y < A; ++y) {
      var S = d[y * 2 + 1] | 0;
      if (S < 0) {
        var b = -S;
        if (b >= a) {
          s[x++] = b - a;
        } else {
          var C = p[b -= 1];
          var P = g * b;
          var R = f[P + t + 1];
          var M = f[P + t + 1 + e];
          e: for (var O = 0; O < x; ++O) {
            var w = s[O];
            var I = u[w];
            if (I === C) {
              break;
            }
            var D = g * w;
            if (!(M < c[D + t + 1]) && !(c[D + t + 1 + e] < R)) {
              for (var L = t + 2; L < e; ++L) {
                if (f[P + L + e] < c[D + L] || c[D + L + e] < f[P + L]) {
                  continue e;
                }
              }
              var F = i(I, C);
              if (F !== undefined) {
                return F;
              }
            }
          }
        }
      } else {
        var b = S - a;
        for (var O = x - 1; O >= 0; --O) {
          if (s[O] === b) {
            for (var L = O + 1; L < x; ++L) {
              s[L - 1] = s[L];
            }
            break;
          }
        }
        --x;
      }
    }
  }
};
var n = require("./typedarray-pool.js");
var r = require("./bit-twiddle.js");
var o = require("./box-intersect-sort.js");
var a = 268435456;
var s = n.mallocInt32(1024);
var c = n.mallocInt32(1024);
var u = n.mallocInt32(1024);
var l = n.mallocInt32(1024);
var h = n.mallocInt32(1024);
var f = n.mallocInt32(1024);
var d = n.mallocDouble(8192);
function p(e, t, i, n) {
  var r = t[n];
  var o = e[i - 1];
  e[r] = o;
  t[o] = r;
}
function m(e, t, i, n) {
  e[i] = n;
  t[n] = i;
}