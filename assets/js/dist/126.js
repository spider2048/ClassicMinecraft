function n(e) {
  var t = 32;
  if (e &= -e) {
    t--;
  }
  if (e & 65535) {
    t -= 16;
  }
  if (e & 16711935) {
    t -= 8;
  }
  if (e & 252645135) {
    t -= 4;
  }
  if (e & 858993459) {
    t -= 2;
  }
  if (e & 1431655765) {
    t -= 1;
  }
  return t;
}
exports.INT_BITS = 32;
exports.INT_MAX = 2147483647;
exports.INT_MIN = -2147483648;
exports.sign = function (e) {
  return (e > 0) - (e < 0);
};
exports.abs = function (e) {
  var t = e >> 31;
  return (e ^ t) - t;
};
exports.min = function (e, t) {
  return t ^ (e ^ t) & -(e < t);
};
exports.max = function (e, t) {
  return e ^ (e ^ t) & -(e < t);
};
exports.isPow2 = function (e) {
  return !(e & e - 1) && !!e;
};
exports.log2 = function (e) {
  var t;
  var i;
  t = (e > 65535) << 4;
  t |= i = ((e >>>= t) > 255) << 3;
  t |= i = ((e >>>= i) > 15) << 2;
  return (t |= i = ((e >>>= i) > 3) << 1) | (e >>>= i) >> 1;
};
exports.log10 = function (e) {
  if (e >= 1000000000) {
    return 9;
  } else if (e >= 100000000) {
    return 8;
  } else if (e >= 10000000) {
    return 7;
  } else if (e >= 1000000) {
    return 6;
  } else if (e >= 100000) {
    return 5;
  } else if (e >= 10000) {
    return 4;
  } else if (e >= 1000) {
    return 3;
  } else if (e >= 100) {
    return 2;
  } else if (e >= 10) {
    return 1;
  } else {
    return 0;
  }
};
exports.popCount = function (e) {
  return ((e = ((e -= e >>> 1 & 1431655765) & 858993459) + (e >>> 2 & 858993459)) + (e >>> 4) & 252645135) * 16843009 >>> 24;
};
exports.countTrailingZeros = n;
exports.nextPow2 = function (e) {
  e += e === 0;
  --e;
  e |= e >>> 1;
  e |= e >>> 2;
  e |= e >>> 4;
  e |= e >>> 8;
  return (e |= e >>> 16) + 1;
};
exports.prevPow2 = function (e) {
  e |= e >>> 1;
  e |= e >>> 2;
  e |= e >>> 4;
  e |= e >>> 8;
  return (e |= e >>> 16) - (e >>> 1);
};
exports.parity = function (e) {
  e ^= e >>> 16;
  e ^= e >>> 8;
  e ^= e >>> 4;
  return 27030 >>> (e &= 15) & 1;
};
var r = new Array(256);
(function (e) {
  for (var t = 0; t < 256; ++t) {
    var i = t;
    var n = t;
    var r = 7;
    for (i >>>= 1; i; i >>>= 1) {
      n <<= 1;
      n |= i & 1;
      --r;
    }
    e[t] = n << r & 255;
  }
})(r);
exports.reverse = function (e) {
  return r[e & 255] << 24 | r[e >>> 8 & 255] << 16 | r[e >>> 16 & 255] << 8 | r[e >>> 24 & 255];
};
exports.interleave2 = function (e, t) {
  return (e = ((e = ((e = ((e = ((e &= 65535) | e << 8) & 16711935) | e << 4) & 252645135) | e << 2) & 858993459) | e << 1) & 1431655765) | (t = ((t = ((t = ((t = ((t &= 65535) | t << 8) & 16711935) | t << 4) & 252645135) | t << 2) & 858993459) | t << 1) & 1431655765) << 1;
};
exports.deinterleave2 = function (e, t) {
  return (e = ((e = ((e = ((e = ((e = e >>> t & 1431655765) | e >>> 1) & 858993459) | e >>> 2) & 252645135) | e >>> 4) & 16711935) | e >>> 16) & 65535) << 16 >> 16;
};
exports.interleave3 = function (e, t, i) {
  e = ((e = ((e = ((e = ((e &= 1023) | e << 16) & -16776961) | e << 8) & 251719695) | e << 4) & -1022611261) | e << 2) & 1227133513;
  return (e |= (t = ((t = ((t = ((t = ((t &= 1023) | t << 16) & -16776961) | t << 8) & 251719695) | t << 4) & -1022611261) | t << 2) & 1227133513) << 1) | (i = ((i = ((i = ((i = ((i &= 1023) | i << 16) & -16776961) | i << 8) & 251719695) | i << 4) & -1022611261) | i << 2) & 1227133513) << 2;
};
exports.deinterleave3 = function (e, t) {
  return (e = ((e = ((e = ((e = ((e = e >>> t & 1227133513) | e >>> 2) & -1022611261) | e >>> 4) & 251719695) | e >>> 8) & -16776961) | e >>> 16) & 1023) << 22 >> 22;
};
exports.nextCombination = function (e) {
  var t = e | e - 1;
  return t + 1 | (~t & -~t) - 1 >>> n(e) + 1;
};