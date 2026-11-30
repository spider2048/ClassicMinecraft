var n = require("./hash-js-utils.js");
var r = require("./hash-js-common.js");
var o = n.rotl32;
var a = n.sum32;
var s = n.sum32_3;
var c = n.sum32_4;
var u = r.BlockHash;
function l() {
  if (!(this instanceof l)) {
    return new l();
  }
  u.call(this);
  this.h = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
  this.endian = "little";
}
function h(e, t, i, n) {
  if (e <= 15) {
    return t ^ i ^ n;
  } else if (e <= 31) {
    return t & i | ~t & n;
  } else if (e <= 47) {
    return (t | ~i) ^ n;
  } else if (e <= 63) {
    return t & n | i & ~n;
  } else {
    return t ^ (i | ~n);
  }
}
function f(e) {
  if (e <= 15) {
    return 0;
  } else if (e <= 31) {
    return 1518500249;
  } else if (e <= 47) {
    return 1859775393;
  } else if (e <= 63) {
    return 2400959708;
  } else {
    return 2840853838;
  }
}
function d(e) {
  if (e <= 15) {
    return 1352829926;
  } else if (e <= 31) {
    return 1548603684;
  } else if (e <= 47) {
    return 1836072691;
  } else if (e <= 63) {
    return 2053994217;
  } else {
    return 0;
  }
}
n.inherits(l, u);
exports.ripemd160 = l;
l.blockSize = 512;
l.outSize = 160;
l.hmacStrength = 192;
l.padLength = 64;
l.prototype._update = function (e, t) {
  var i = this.h[0];
  var n = this.h[1];
  var r = this.h[2];
  var u = this.h[3];
  var l = this.h[4];
  var v = i;
  var y = n;
  var b = r;
  var E = u;
  var T = l;
  for (var A = 0; A < 80; A++) {
    var x = a(o(c(i, h(A, n, r, u), e[p[A] + t], f(A)), g[A]), l);
    i = l;
    l = u;
    u = o(r, 10);
    r = n;
    n = x;
    x = a(o(c(v, h(79 - A, y, b, E), e[m[A] + t], d(A)), _[A]), T);
    v = T;
    T = E;
    E = o(b, 10);
    b = y;
    y = x;
  }
  x = s(this.h[1], r, E);
  this.h[1] = s(this.h[2], u, T);
  this.h[2] = s(this.h[3], l, v);
  this.h[3] = s(this.h[4], i, y);
  this.h[4] = s(this.h[0], n, b);
  this.h[0] = x;
};
l.prototype._digest = function (e) {
  if (e === "hex") {
    return n.toHex32(this.h, "little");
  } else {
    return n.split32(this.h, "little");
  }
};
var p = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8, 3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12, 1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2, 4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13];
var m = [5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2, 15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13, 8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14, 12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11];
var g = [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12, 11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5, 11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12, 9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6];
var _ = [8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11, 9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5, 15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8, 8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11];