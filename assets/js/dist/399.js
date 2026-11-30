exports.read = function (e, t, i, n, r) {
  var o;
  var a;
  var s = r * 8 - n - 1;
  var c = (1 << s) - 1;
  var u = c >> 1;
  var l = -7;
  var h = i ? r - 1 : 0;
  var f = i ? -1 : 1;
  var d = e[t + h];
  h += f;
  o = d & (1 << -l) - 1;
  d >>= -l;
  l += s;
  for (; l > 0; l -= 8) {
    o = o * 256 + e[t + h];
    h += f;
  }
  a = o & (1 << -l) - 1;
  o >>= -l;
  l += n;
  for (; l > 0; l -= 8) {
    a = a * 256 + e[t + h];
    h += f;
  }
  if (o === 0) {
    o = 1 - u;
  } else {
    if (o === c) {
      if (a) {
        return NaN;
      } else {
        return (d ? -1 : 1) * Infinity;
      }
    }
    a += Math.pow(2, n);
    o -= u;
  }
  return (d ? -1 : 1) * a * Math.pow(2, o - n);
};
exports.write = function (e, t, i, n, r, o) {
  var a;
  var s;
  var c;
  var u = o * 8 - r - 1;
  var l = (1 << u) - 1;
  var h = l >> 1;
  var f = r === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
  var d = n ? 0 : o - 1;
  var p = n ? 1 : -1;
  var m = t < 0 || t === 0 && 1 / t < 0 ? 1 : 0;
  t = Math.abs(t);
  if (isNaN(t) || t === Infinity) {
    s = isNaN(t) ? 1 : 0;
    a = l;
  } else {
    a = Math.floor(Math.log(t) / Math.LN2);
    if (t * (c = Math.pow(2, -a)) < 1) {
      a--;
      c *= 2;
    }
    if ((t += a + h >= 1 ? f / c : f * Math.pow(2, 1 - h)) * c >= 2) {
      a++;
      c /= 2;
    }
    if (a + h >= l) {
      s = 0;
      a = l;
    } else if (a + h >= 1) {
      s = (t * c - 1) * Math.pow(2, r);
      a += h;
    } else {
      s = t * Math.pow(2, h - 1) * Math.pow(2, r);
      a = 0;
    }
  }
  for (; r >= 8; r -= 8) {
    e[i + d] = s & 255;
    d += p;
    s /= 256;
  }
  a = a << r | s;
  u += r;
  for (; u > 0; u -= 8) {
    e[i + d] = a & 255;
    d += p;
    a /= 256;
  }
  e[i + d - p] |= m * 128;
};