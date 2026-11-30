module.exports = function (e, t, i, o, l, P, R, M, O) {
  (function (e, t) {
    var i = r.log2(t + 1) * 8 * (e + 1) | 0;
    var o = r.nextPow2(b * i);
    if (T.length < o) {
      n.free(T);
      T = n.mallocInt32(o);
    }
    var a = r.nextPow2(E * i);
    if (A < a) {
      n.free(A);
      A = n.mallocDouble(a);
    }
  })(e, o + R);
  var w;
  var I = 0;
  var D = e * 2;
  x(I++, 0, 0, o, 0, R, i ? 16 : 0, -Infinity, Infinity);
  if (!i) {
    x(I++, 0, 0, R, 0, o, 1, -Infinity, Infinity);
  }
  while (I > 0) {
    var L = (I -= 1) * b;
    var F = T[L];
    var B = T[L + 1];
    var N = T[L + 2];
    var k = T[L + 3];
    var U = T[L + 4];
    var V = T[L + 5];
    var G = I * E;
    var z = A[G];
    var j = A[G + 1];
    var H = V & 1;
    var W = !!(V & 16);
    var X = l;
    var Y = P;
    var K = M;
    var Q = O;
    if (H) {
      X = M;
      Y = O;
      K = l;
      Q = P;
    }
    if ((!(V & 2) || !(N = g(e, F, B, N, X, Y, j), B >= N)) && (!(V & 4) || !((B = _(e, F, B, N, X, Y, z)) >= N))) {
      var q = N - B;
      var Z = U - k;
      if (W) {
        if (e * q * (q + Z) < d) {
          if ((w = c.scanComplete(e, F, t, B, N, X, Y, k, U, K, Q)) !== undefined) {
            return w;
          }
          continue;
        }
      } else {
        if (e * Math.min(q, Z) < h) {
          if ((w = a(e, F, t, H, B, N, X, Y, k, U, K, Q)) !== undefined) {
            return w;
          }
          continue;
        }
        if (e * q * Z < f) {
          if ((w = c.scanBipartite(e, F, t, H, B, N, X, Y, k, U, K, Q)) !== undefined) {
            return w;
          }
          continue;
        }
      }
      var J = p(e, F, B, N, X, Y, z, j);
      if (B < J) {
        if (e * (J - B) < h) {
          if ((w = s(e, F + 1, t, B, J, X, Y, k, U, K, Q)) !== undefined) {
            return w;
          }
        } else if (F === e - 2) {
          if ((w = H ? c.sweepBipartite(e, t, k, U, K, Q, B, J, X, Y) : c.sweepBipartite(e, t, B, J, X, Y, k, U, K, Q)) !== undefined) {
            return w;
          }
        } else {
          x(I++, F + 1, B, J, k, U, H, -Infinity, Infinity);
          x(I++, F + 1, k, U, B, J, H ^ 1, -Infinity, Infinity);
        }
      }
      if (J < N) {
        var $ = u(e, F, k, U, K, Q);
        var ee = K[D * $ + F];
        var te = m(e, F, $, U, K, Q, ee);
        if (te < U) {
          x(I++, F, J, N, te, U, (H | 4) + (W ? 16 : 0), ee, j);
        }
        if (k < $) {
          x(I++, F, J, N, k, $, (H | 2) + (W ? 16 : 0), z, ee);
        }
        if ($ + 1 === te) {
          if ((w = W ? C(e, F, t, J, N, X, Y, $, K, Q[$]) : S(e, F, t, H, J, N, X, Y, $, K, Q[$])) !== undefined) {
            return w;
          }
        } else if ($ < te) {
          var ie;
          if (W) {
            ie = v(e, F, J, N, X, Y, ee);
            if (J < ie) {
              var ne = m(e, F, J, ie, X, Y, ee);
              if (F === e - 2) {
                if (J < ne && (w = c.sweepComplete(e, t, J, ne, X, Y, $, te, K, Q)) !== undefined) {
                  return w;
                }
                if (ne < ie && (w = c.sweepBipartite(e, t, ne, ie, X, Y, $, te, K, Q)) !== undefined) {
                  return w;
                }
              } else {
                if (J < ne) {
                  x(I++, F + 1, J, ne, $, te, 16, -Infinity, Infinity);
                }
                if (ne < ie) {
                  x(I++, F + 1, ne, ie, $, te, 0, -Infinity, Infinity);
                  x(I++, F + 1, $, te, ne, ie, 1, -Infinity, Infinity);
                }
              }
            }
          } else {
            ie = H ? y(e, F, J, N, X, Y, ee) : v(e, F, J, N, X, Y, ee);
            if (J < ie) {
              if (F === e - 2) {
                w = H ? c.sweepBipartite(e, t, $, te, K, Q, J, ie, X, Y) : c.sweepBipartite(e, t, J, ie, X, Y, $, te, K, Q);
              } else {
                x(I++, F + 1, J, ie, $, te, H, -Infinity, Infinity);
                x(I++, F + 1, $, te, J, ie, H ^ 1, -Infinity, Infinity);
              }
            }
          }
        }
      }
    }
  }
};
var n = require("./typedarray-pool.js");
var r = require("./bit-twiddle.js");
var o = require("./box-intersect-brute.js");
var a = o.partial;
var s = o.full;
var c = require("./box-intersect-sweep.js");
var u = require("./box-intersect-median.js");
var l = require("./box-intersect-partition.js");
var h = 128;
var f = 4194304;
var d = 4194304;
var p = l("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]);
var m = l("lo===p0", ["p0"]);
var g = l("lo<p0", ["p0"]);
var _ = l("hi<=p0", ["p0"]);
var v = l("lo<=p0&&p0<=hi", ["p0"]);
var y = l("lo<p0&&p0<=hi", ["p0"]);
var b = 6;
var E = 2;
var T = n.mallocInt32(1024);
var A = n.mallocDouble(1024);
function x(e, t, i, n, r, o, a, s, c) {
  var u = b * e;
  T[u] = t;
  T[u + 1] = i;
  T[u + 2] = n;
  T[u + 3] = r;
  T[u + 4] = o;
  T[u + 5] = a;
  var l = E * e;
  A[l] = s;
  A[l + 1] = c;
}
function S(e, t, i, n, r, o, a, s, c, u, l) {
  var h = e * 2;
  var f = c * h;
  var d = u[f + t];
  e: for (var p = r, m = r * h; p < o; ++p, m += h) {
    var g = a[m + t];
    var _ = a[m + t + e];
    if (!(d < g) && !(_ < d) && (!n || d !== g)) {
      var v;
      var y = s[p];
      for (var b = t + 1; b < e; ++b) {
        g = a[m + b];
        _ = a[m + b + e];
        var E = u[f + b];
        var T = u[f + b + e];
        if (_ < E || T < g) {
          continue e;
        }
      }
      if ((v = n ? i(l, y) : i(y, l)) !== undefined) {
        return v;
      }
    }
  }
}
function C(e, t, i, n, r, o, a, s, c, u) {
  var l = e * 2;
  var h = s * l;
  var f = c[h + t];
  e: for (var d = n, p = n * l; d < r; ++d, p += l) {
    var m = a[d];
    if (m !== u) {
      var g = o[p + t];
      var _ = o[p + t + e];
      if (!(f < g) && !(_ < f)) {
        for (var v = t + 1; v < e; ++v) {
          g = o[p + v];
          _ = o[p + v + e];
          var y = c[h + v];
          var b = c[h + v + e];
          if (_ < y || b < g) {
            continue e;
          }
        }
        var E = i(m, u);
        if (E !== undefined) {
          return E;
        }
      }
    }
  }
}