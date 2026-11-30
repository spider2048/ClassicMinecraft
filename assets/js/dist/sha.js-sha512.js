var n = require("./inherits.js");
var r = require("./sha.js-hash.js");
var o = require("./safe-buffer.js").Buffer;
var a = [1116352408, 3609767458, 1899447441, 602891725, 3049323471, 3964484399, 3921009573, 2173295548, 961987163, 4081628472, 1508970993, 3053834265, 2453635748, 2937671579, 2870763221, 3664609560, 3624381080, 2734883394, 310598401, 1164996542, 607225278, 1323610764, 1426881987, 3590304994, 1925078388, 4068182383, 2162078206, 991336113, 2614888103, 633803317, 3248222580, 3479774868, 3835390401, 2666613458, 4022224774, 944711139, 264347078, 2341262773, 604807628, 2007800933, 770255983, 1495990901, 1249150122, 1856431235, 1555081692, 3175218132, 1996064986, 2198950837, 2554220882, 3999719339, 2821834349, 766784016, 2952996808, 2566594879, 3210313671, 3203337956, 3336571891, 1034457026, 3584528711, 2466948901, 113926993, 3758326383, 338241895, 168717936, 666307205, 1188179964, 773529912, 1546045734, 1294757372, 1522805485, 1396182291, 2643833823, 1695183700, 2343527390, 1986661051, 1014477480, 2177026350, 1206759142, 2456956037, 344077627, 2730485921, 1290863460, 2820302411, 3158454273, 3259730800, 3505952657, 3345764771, 106217008, 3516065817, 3606008344, 3600352804, 1432725776, 4094571909, 1467031594, 275423344, 851169720, 430227734, 3100823752, 506948616, 1363258195, 659060556, 3750685593, 883997877, 3785050280, 958139571, 3318307427, 1322822218, 3812723403, 1537002063, 2003034995, 1747873779, 3602036899, 1955562222, 1575990012, 2024104815, 1125592928, 2227730452, 2716904306, 2361852424, 442776044, 2428436474, 593698344, 2756734187, 3733110249, 3204031479, 2999351573, 3329325298, 3815920427, 3391569614, 3928383900, 3515267271, 566280711, 3940187606, 3454069534, 4118630271, 4000239992, 116418474, 1914138554, 174292421, 2731055270, 289380356, 3203993006, 460393269, 320620315, 685471733, 587496836, 852142971, 1086792851, 1017036298, 365543100, 1126000580, 2618297676, 1288033470, 3409855158, 1501505948, 4234509866, 1607167915, 987167468, 1816402316, 1246189591];
var s = new Array(160);
function c() {
  this.init();
  this._w = s;
  r.call(this, 128, 112);
}
function u(e, t, i) {
  return i ^ e & (t ^ i);
}
function l(e, t, i) {
  return e & t | i & (e | t);
}
function h(e, t) {
  return (e >>> 28 | t << 4) ^ (t >>> 2 | e << 30) ^ (t >>> 7 | e << 25);
}
function f(e, t) {
  return (e >>> 14 | t << 18) ^ (e >>> 18 | t << 14) ^ (t >>> 9 | e << 23);
}
function d(e, t) {
  return (e >>> 1 | t << 31) ^ (e >>> 8 | t << 24) ^ e >>> 7;
}
function p(e, t) {
  return (e >>> 1 | t << 31) ^ (e >>> 8 | t << 24) ^ (e >>> 7 | t << 25);
}
function m(e, t) {
  return (e >>> 19 | t << 13) ^ (t >>> 29 | e << 3) ^ e >>> 6;
}
function g(e, t) {
  return (e >>> 19 | t << 13) ^ (t >>> 29 | e << 3) ^ (e >>> 6 | t << 26);
}
function _(e, t) {
  if (e >>> 0 < t >>> 0) {
    return 1;
  } else {
    return 0;
  }
}
n(c, r);
c.prototype.init = function () {
  this._ah = 1779033703;
  this._bh = 3144134277;
  this._ch = 1013904242;
  this._dh = 2773480762;
  this._eh = 1359893119;
  this._fh = 2600822924;
  this._gh = 528734635;
  this._hh = 1541459225;
  this._al = 4089235720;
  this._bl = 2227873595;
  this._cl = 4271175723;
  this._dl = 1595750129;
  this._el = 2917565137;
  this._fl = 725511199;
  this._gl = 4215389547;
  this._hl = 327033209;
  return this;
};
c.prototype._update = function (e) {
  var t = this._w;
  var i = this._ah | 0;
  var n = this._bh | 0;
  var r = this._ch | 0;
  var o = this._dh | 0;
  var s = this._eh | 0;
  var c = this._fh | 0;
  var v = this._gh | 0;
  var y = this._hh | 0;
  var b = this._al | 0;
  var E = this._bl | 0;
  var T = this._cl | 0;
  var A = this._dl | 0;
  var x = this._el | 0;
  var S = this._fl | 0;
  var C = this._gl | 0;
  var P = this._hl | 0;
  for (var R = 0; R < 32; R += 2) {
    t[R] = e.readInt32BE(R * 4);
    t[R + 1] = e.readInt32BE(R * 4 + 4);
  }
  for (; R < 160; R += 2) {
    var M = t[R - 30];
    var O = t[R - 30 + 1];
    var w = d(M, O);
    var I = p(O, M);
    var D = m(M = t[R - 4], O = t[R - 4 + 1]);
    var L = g(O, M);
    var F = t[R - 14];
    var B = t[R - 14 + 1];
    var N = t[R - 32];
    var k = t[R - 32 + 1];
    var U = I + B | 0;
    var V = w + F + _(U, I) | 0;
    V = (V = V + D + _(U = U + L | 0, L) | 0) + N + _(U = U + k | 0, k) | 0;
    t[R] = V;
    t[R + 1] = U;
  }
  for (var G = 0; G < 160; G += 2) {
    V = t[G];
    U = t[G + 1];
    var z = l(i, n, r);
    var j = l(b, E, T);
    var H = h(i, b);
    var W = h(b, i);
    var X = f(s, x);
    var Y = f(x, s);
    var K = a[G];
    var Q = a[G + 1];
    var q = u(s, c, v);
    var Z = u(x, S, C);
    var J = P + Y | 0;
    var $ = y + X + _(J, P) | 0;
    $ = ($ = ($ = $ + q + _(J = J + Z | 0, Z) | 0) + K + _(J = J + Q | 0, Q) | 0) + V + _(J = J + U | 0, U) | 0;
    var ee = W + j | 0;
    var te = H + z + _(ee, W) | 0;
    y = v;
    P = C;
    v = c;
    C = S;
    c = s;
    S = x;
    s = o + $ + _(x = A + J | 0, A) | 0;
    o = r;
    A = T;
    r = n;
    T = E;
    n = i;
    E = b;
    i = $ + te + _(b = J + ee | 0, J) | 0;
  }
  this._al = this._al + b | 0;
  this._bl = this._bl + E | 0;
  this._cl = this._cl + T | 0;
  this._dl = this._dl + A | 0;
  this._el = this._el + x | 0;
  this._fl = this._fl + S | 0;
  this._gl = this._gl + C | 0;
  this._hl = this._hl + P | 0;
  this._ah = this._ah + i + _(this._al, b) | 0;
  this._bh = this._bh + n + _(this._bl, E) | 0;
  this._ch = this._ch + r + _(this._cl, T) | 0;
  this._dh = this._dh + o + _(this._dl, A) | 0;
  this._eh = this._eh + s + _(this._el, x) | 0;
  this._fh = this._fh + c + _(this._fl, S) | 0;
  this._gh = this._gh + v + _(this._gl, C) | 0;
  this._hh = this._hh + y + _(this._hl, P) | 0;
};
c.prototype._hash = function () {
  var e = o.allocUnsafe(64);
  function t(t, i, n) {
    e.writeInt32BE(t, n);
    e.writeInt32BE(i, n + 4);
  }
  t(this._ah, this._al, 0);
  t(this._bh, this._bl, 8);
  t(this._ch, this._cl, 16);
  t(this._dh, this._dl, 24);
  t(this._eh, this._el, 32);
  t(this._fh, this._fl, 40);
  t(this._gh, this._gl, 48);
  t(this._hh, this._hl, 56);
  return e;
};
module.exports = c;