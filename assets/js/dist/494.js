module.exports = function (e, t, i, n, r, o) {
  var a = +t[0];
  var s = +t[1];
  var c = +t[2];
  var u = +i[0];
  var l = +i[1];
  var h = +i[2];
  var f = Math.sqrt(u * u + l * l + h * h);
  if (f === 0) {
    throw new Error("Can't raycast along a zero vector");
  }
  return function (e, t, i, n, r, o, a, s, c, u) {
    for (var l = 0, h = Math.floor, f = h(t) | 0, d = h(i) | 0, p = h(n) | 0, m = r > 0 ? 1 : -1, g = o > 0 ? 1 : -1, _ = a > 0 ? 1 : -1, v = Math.abs(1 / r), y = Math.abs(1 / o), b = Math.abs(1 / a), E = v < Infinity ? v * (m > 0 ? f + 1 - t : t - f) : Infinity, T = y < Infinity ? y * (g > 0 ? d + 1 - i : i - d) : Infinity, A = b < Infinity ? b * (_ > 0 ? p + 1 - n : n - p) : Infinity, x = -1; l <= s;) {
      var S = e(f, d, p);
      if (S) {
        if (c) {
          c[0] = t + l * r;
          c[1] = i + l * o;
          c[2] = n + l * a;
        }
        if (u) {
          u[0] = u[1] = u[2] = 0;
          if (x === 0) {
            u[0] = -m;
          }
          if (x === 1) {
            u[1] = -g;
          }
          if (x === 2) {
            u[2] = -_;
          }
        }
        return S;
      }
      if (E < T) {
        if (E < A) {
          f += m;
          l = E;
          E += v;
          x = 0;
        } else {
          p += _;
          l = A;
          A += b;
          x = 2;
        }
      } else if (T < A) {
        d += g;
        l = T;
        T += y;
        x = 1;
      } else {
        p += _;
        l = A;
        A += b;
        x = 2;
      }
    }
    if (c) {
      c[0] = t + l * r;
      c[1] = i + l * o;
      c[2] = n + l * a;
    }
    if (u) {
      u[0] = u[1] = u[2] = 0;
    }
    return 0;
  }(e, a, s, c, u /= f, l /= f, h /= f, n = n === undefined ? 64 : +n, r, o);
};