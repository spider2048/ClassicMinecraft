var n = require("./minimalistic-assert.js");
var r = require("./inherits.js");
function o(e, t) {
  return (e.charCodeAt(t) & 64512) == 55296 && !(t < 0) && !(t + 1 >= e.length) && (e.charCodeAt(t + 1) & 64512) == 56320;
}
function a(e) {
  return (e >>> 24 | e >>> 8 & 65280 | e << 8 & 16711680 | (e & 255) << 24) >>> 0;
}
function s(e) {
  if (e.length === 1) {
    return "0" + e;
  } else {
    return e;
  }
}
function c(e) {
  if (e.length === 7) {
    return "0" + e;
  } else if (e.length === 6) {
    return "00" + e;
  } else if (e.length === 5) {
    return "000" + e;
  } else if (e.length === 4) {
    return "0000" + e;
  } else if (e.length === 3) {
    return "00000" + e;
  } else if (e.length === 2) {
    return "000000" + e;
  } else if (e.length === 1) {
    return "0000000" + e;
  } else {
    return e;
  }
}
exports.inherits = r;
exports.toArray = function (e, t) {
  if (Array.isArray(e)) {
    return e.slice();
  }
  if (!e) {
    return [];
  }
  var i = [];
  if (typeof e == "string") {
    if (t) {
      if (t === "hex") {
        if ((e = e.replace(/[^a-z0-9]+/gi, "")).length % 2 != 0) {
          e = "0" + e;
        }
        r = 0;
        for (; r < e.length; r += 2) {
          i.push(parseInt(e[r] + e[r + 1], 16));
        }
      }
    } else {
      var n = 0;
      for (var r = 0; r < e.length; r++) {
        var a = e.charCodeAt(r);
        if (a < 128) {
          i[n++] = a;
        } else if (a < 2048) {
          i[n++] = a >> 6 | 192;
          i[n++] = a & 63 | 128;
        } else if (o(e, r)) {
          a = 65536 + ((a & 1023) << 10) + (e.charCodeAt(++r) & 1023);
          i[n++] = a >> 18 | 240;
          i[n++] = a >> 12 & 63 | 128;
          i[n++] = a >> 6 & 63 | 128;
          i[n++] = a & 63 | 128;
        } else {
          i[n++] = a >> 12 | 224;
          i[n++] = a >> 6 & 63 | 128;
          i[n++] = a & 63 | 128;
        }
      }
    }
  } else {
    for (r = 0; r < e.length; r++) {
      i[r] = e[r] | 0;
    }
  }
  return i;
};
exports.toHex = function (e) {
  var t = "";
  for (var i = 0; i < e.length; i++) {
    t += s(e[i].toString(16));
  }
  return t;
};
exports.htonl = a;
exports.toHex32 = function (e, t) {
  var i = "";
  for (var n = 0; n < e.length; n++) {
    var r = e[n];
    if (t === "little") {
      r = a(r);
    }
    i += c(r.toString(16));
  }
  return i;
};
exports.zero2 = s;
exports.zero8 = c;
exports.join32 = function (e, t, i, r) {
  var o = i - t;
  n(o % 4 == 0);
  for (var a = new Array(o / 4), s = 0, c = t; s < a.length; s++, c += 4) {
    var u;
    u = r === "big" ? e[c] << 24 | e[c + 1] << 16 | e[c + 2] << 8 | e[c + 3] : e[c + 3] << 24 | e[c + 2] << 16 | e[c + 1] << 8 | e[c];
    a[s] = u >>> 0;
  }
  return a;
};
exports.split32 = function (e, t) {
  var i = new Array(e.length * 4);
  for (var n = 0, r = 0; n < e.length; n++, r += 4) {
    var o = e[n];
    if (t === "big") {
      i[r] = o >>> 24;
      i[r + 1] = o >>> 16 & 255;
      i[r + 2] = o >>> 8 & 255;
      i[r + 3] = o & 255;
    } else {
      i[r + 3] = o >>> 24;
      i[r + 2] = o >>> 16 & 255;
      i[r + 1] = o >>> 8 & 255;
      i[r] = o & 255;
    }
  }
  return i;
};
exports.rotr32 = function (e, t) {
  return e >>> t | e << 32 - t;
};
exports.rotl32 = function (e, t) {
  return e << t | e >>> 32 - t;
};
exports.sum32 = function (e, t) {
  return e + t >>> 0;
};
exports.sum32_3 = function (e, t, i) {
  return e + t + i >>> 0;
};
exports.sum32_4 = function (e, t, i, n) {
  return e + t + i + n >>> 0;
};
exports.sum32_5 = function (e, t, i, n, r) {
  return e + t + i + n + r >>> 0;
};
exports.sum64 = function (e, t, i, n) {
  var r = e[t];
  var o = n + e[t + 1] >>> 0;
  var a = (o < n ? 1 : 0) + i + r;
  e[t] = a >>> 0;
  e[t + 1] = o;
};
exports.sum64_hi = function (e, t, i, n) {
  return (t + n >>> 0 < t ? 1 : 0) + e + i >>> 0;
};
exports.sum64_lo = function (e, t, i, n) {
  return t + n >>> 0;
};
exports.sum64_4_hi = function (e, t, i, n, r, o, a, s) {
  var c = 0;
  var u = t;
  c += (u = u + n >>> 0) < t ? 1 : 0;
  c += (u = u + o >>> 0) < o ? 1 : 0;
  return e + i + r + a + (c += (u = u + s >>> 0) < s ? 1 : 0) >>> 0;
};
exports.sum64_4_lo = function (e, t, i, n, r, o, a, s) {
  return t + n + o + s >>> 0;
};
exports.sum64_5_hi = function (e, t, i, n, r, o, a, s, c, u) {
  var l = 0;
  var h = t;
  l += (h = h + n >>> 0) < t ? 1 : 0;
  l += (h = h + o >>> 0) < o ? 1 : 0;
  l += (h = h + s >>> 0) < s ? 1 : 0;
  return e + i + r + a + c + (l += (h = h + u >>> 0) < u ? 1 : 0) >>> 0;
};
exports.sum64_5_lo = function (e, t, i, n, r, o, a, s, c, u) {
  return t + n + o + s + u >>> 0;
};
exports.rotr64_hi = function (e, t, i) {
  return (t << 32 - i | e >>> i) >>> 0;
};
exports.rotr64_lo = function (e, t, i) {
  return (e << 32 - i | t >>> i) >>> 0;
};
exports.shr64_hi = function (e, t, i) {
  return e >>> i;
};
exports.shr64_lo = function (e, t, i) {
  return (e << 32 - i | t >>> i) >>> 0;
};