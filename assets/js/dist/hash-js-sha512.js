var n = require("./hash-js-utils.js");
var r = require("./hash-js-common.js");
var o = require("./minimalistic-assert.js");
var a = n.rotr64_hi;
var s = n.rotr64_lo;
var c = n.shr64_hi;
var u = n.shr64_lo;
var l = n.sum64;
var h = n.sum64_hi;
var f = n.sum64_lo;
var d = n.sum64_4_hi;
var p = n.sum64_4_lo;
var m = n.sum64_5_hi;
var g = n.sum64_5_lo;
var _ = r.BlockHash;
var v = [1116352408, 3609767458, 1899447441, 602891725, 3049323471, 3964484399, 3921009573, 2173295548, 961987163, 4081628472, 1508970993, 3053834265, 2453635748, 2937671579, 2870763221, 3664609560, 3624381080, 2734883394, 310598401, 1164996542, 607225278, 1323610764, 1426881987, 3590304994, 1925078388, 4068182383, 2162078206, 991336113, 2614888103, 633803317, 3248222580, 3479774868, 3835390401, 2666613458, 4022224774, 944711139, 264347078, 2341262773, 604807628, 2007800933, 770255983, 1495990901, 1249150122, 1856431235, 1555081692, 3175218132, 1996064986, 2198950837, 2554220882, 3999719339, 2821834349, 766784016, 2952996808, 2566594879, 3210313671, 3203337956, 3336571891, 1034457026, 3584528711, 2466948901, 113926993, 3758326383, 338241895, 168717936, 666307205, 1188179964, 773529912, 1546045734, 1294757372, 1522805485, 1396182291, 2643833823, 1695183700, 2343527390, 1986661051, 1014477480, 2177026350, 1206759142, 2456956037, 344077627, 2730485921, 1290863460, 2820302411, 3158454273, 3259730800, 3505952657, 3345764771, 106217008, 3516065817, 3606008344, 3600352804, 1432725776, 4094571909, 1467031594, 275423344, 851169720, 430227734, 3100823752, 506948616, 1363258195, 659060556, 3750685593, 883997877, 3785050280, 958139571, 3318307427, 1322822218, 3812723403, 1537002063, 2003034995, 1747873779, 3602036899, 1955562222, 1575990012, 2024104815, 1125592928, 2227730452, 2716904306, 2361852424, 442776044, 2428436474, 593698344, 2756734187, 3733110249, 3204031479, 2999351573, 3329325298, 3815920427, 3391569614, 3928383900, 3515267271, 566280711, 3940187606, 3454069534, 4118630271, 4000239992, 116418474, 1914138554, 174292421, 2731055270, 289380356, 3203993006, 460393269, 320620315, 685471733, 587496836, 852142971, 1086792851, 1017036298, 365543100, 1126000580, 2618297676, 1288033470, 3409855158, 1501505948, 4234509866, 1607167915, 987167468, 1816402316, 1246189591];
function y() {
  if (!(this instanceof y)) {
    return new y();
  }
  _.call(this);
  this.h = [1779033703, 4089235720, 3144134277, 2227873595, 1013904242, 4271175723, 2773480762, 1595750129, 1359893119, 2917565137, 2600822924, 725511199, 528734635, 4215389547, 1541459225, 327033209];
  this.k = v;
  this.W = new Array(160);
}
function b(e, t, i, n, r) {
  var o = e & i ^ ~e & r;
  if (o < 0) {
    o += 4294967296;
  }
  return o;
}
function E(e, t, i, n, r, o) {
  var a = t & n ^ ~t & o;
  if (a < 0) {
    a += 4294967296;
  }
  return a;
}
function T(e, t, i, n, r) {
  var o = e & i ^ e & r ^ i & r;
  if (o < 0) {
    o += 4294967296;
  }
  return o;
}
function A(e, t, i, n, r, o) {
  var a = t & n ^ t & o ^ n & o;
  if (a < 0) {
    a += 4294967296;
  }
  return a;
}
function x(e, t) {
  var i = a(e, t, 28) ^ a(t, e, 2) ^ a(t, e, 7);
  if (i < 0) {
    i += 4294967296;
  }
  return i;
}
function S(e, t) {
  var i = s(e, t, 28) ^ s(t, e, 2) ^ s(t, e, 7);
  if (i < 0) {
    i += 4294967296;
  }
  return i;
}
function C(e, t) {
  var i = a(e, t, 14) ^ a(e, t, 18) ^ a(t, e, 9);
  if (i < 0) {
    i += 4294967296;
  }
  return i;
}
function P(e, t) {
  var i = s(e, t, 14) ^ s(e, t, 18) ^ s(t, e, 9);
  if (i < 0) {
    i += 4294967296;
  }
  return i;
}
function R(e, t) {
  var i = a(e, t, 1) ^ a(e, t, 8) ^ c(e, t, 7);
  if (i < 0) {
    i += 4294967296;
  }
  return i;
}
function M(e, t) {
  var i = s(e, t, 1) ^ s(e, t, 8) ^ u(e, t, 7);
  if (i < 0) {
    i += 4294967296;
  }
  return i;
}
function O(e, t) {
  var i = a(e, t, 19) ^ a(t, e, 29) ^ c(e, t, 6);
  if (i < 0) {
    i += 4294967296;
  }
  return i;
}
function w(e, t) {
  var i = s(e, t, 19) ^ s(t, e, 29) ^ u(e, t, 6);
  if (i < 0) {
    i += 4294967296;
  }
  return i;
}
n.inherits(y, _);
module.exports = y;
y.blockSize = 1024;
y.outSize = 512;
y.hmacStrength = 192;
y.padLength = 128;
y.prototype._prepareBlock = function (e, t) {
  var i = this.W;
  for (var n = 0; n < 32; n++) {
    i[n] = e[t + n];
  }
  for (; n < i.length; n += 2) {
    var r = O(i[n - 4], i[n - 3]);
    var o = w(i[n - 4], i[n - 3]);
    var a = i[n - 14];
    var s = i[n - 13];
    var c = R(i[n - 30], i[n - 29]);
    var u = M(i[n - 30], i[n - 29]);
    var l = i[n - 32];
    var h = i[n - 31];
    i[n] = d(r, o, a, s, c, u, l, h);
    i[n + 1] = p(r, o, a, s, c, u, l, h);
  }
};
y.prototype._update = function (e, t) {
  this._prepareBlock(e, t);
  var i = this.W;
  var n = this.h[0];
  var r = this.h[1];
  var a = this.h[2];
  var s = this.h[3];
  var c = this.h[4];
  var u = this.h[5];
  var d = this.h[6];
  var p = this.h[7];
  var _ = this.h[8];
  var v = this.h[9];
  var y = this.h[10];
  var R = this.h[11];
  var M = this.h[12];
  var O = this.h[13];
  var w = this.h[14];
  var I = this.h[15];
  o(this.k.length === i.length);
  for (var D = 0; D < i.length; D += 2) {
    var L = w;
    var F = I;
    var B = C(_, v);
    var N = P(_, v);
    var k = b(_, v, y, R, M);
    var U = E(_, v, y, R, M, O);
    var V = this.k[D];
    var G = this.k[D + 1];
    var z = i[D];
    var j = i[D + 1];
    var H = m(L, F, B, N, k, U, V, G, z, j);
    var W = g(L, F, B, N, k, U, V, G, z, j);
    L = x(n, r);
    F = S(n, r);
    B = T(n, r, a, s, c);
    N = A(n, r, a, s, c, u);
    var X = h(L, F, B, N);
    var Y = f(L, F, B, N);
    w = M;
    I = O;
    M = y;
    O = R;
    y = _;
    R = v;
    _ = h(d, p, H, W);
    v = f(p, p, H, W);
    d = c;
    p = u;
    c = a;
    u = s;
    a = n;
    s = r;
    n = h(H, W, X, Y);
    r = f(H, W, X, Y);
  }
  l(this.h, 0, n, r);
  l(this.h, 2, a, s);
  l(this.h, 4, c, u);
  l(this.h, 6, d, p);
  l(this.h, 8, _, v);
  l(this.h, 10, y, R);
  l(this.h, 12, M, O);
  l(this.h, 14, w, I);
};
y.prototype._digest = function (e) {
  if (e === "hex") {
    return n.toHex32(this.h, "big");
  } else {
    return n.split32(this.h, "big");
  }
};