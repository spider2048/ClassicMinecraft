var n = require("./buffer-browser.js").Buffer;
var r = require("./inherits.js");
var o = require("./hash-base.js");
var a = new Array(16);
var s = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8, 3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12, 1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2, 4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13];
var c = [5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2, 15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13, 8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14, 12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11];
var u = [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12, 11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5, 11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12, 9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6];
var l = [8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11, 9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5, 15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8, 8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11];
var h = [0, 1518500249, 1859775393, 2400959708, 2840853838];
var f = [1352829926, 1548603684, 1836072691, 2053994217, 0];
function d() {
  o.call(this, 64);
  this._a = 1732584193;
  this._b = 4023233417;
  this._c = 2562383102;
  this._d = 271733878;
  this._e = 3285377520;
}
function p(e, t) {
  return e << t | e >>> 32 - t;
}
function m(e, t, i, n, r, o, a, s) {
  return p(e + (t ^ i ^ n) + o + a | 0, s) + r | 0;
}
function g(e, t, i, n, r, o, a, s) {
  return p(e + (t & i | ~t & n) + o + a | 0, s) + r | 0;
}
function _(e, t, i, n, r, o, a, s) {
  return p(e + ((t | ~i) ^ n) + o + a | 0, s) + r | 0;
}
function v(e, t, i, n, r, o, a, s) {
  return p(e + (t & n | i & ~n) + o + a | 0, s) + r | 0;
}
function y(e, t, i, n, r, o, a, s) {
  return p(e + (t ^ (i | ~n)) + o + a | 0, s) + r | 0;
}
r(d, o);
d.prototype._update = function () {
  var e = a;
  for (var t = 0; t < 16; ++t) {
    e[t] = this._block.readInt32LE(t * 4);
  }
  var i = this._a | 0;
  var n = this._b | 0;
  var r = this._c | 0;
  var o = this._d | 0;
  var d = this._e | 0;
  var b = this._a | 0;
  var E = this._b | 0;
  var T = this._c | 0;
  var A = this._d | 0;
  var x = this._e | 0;
  for (var S = 0; S < 80; S += 1) {
    var C;
    var P;
    if (S < 16) {
      C = m(i, n, r, o, d, e[s[S]], h[0], u[S]);
      P = y(b, E, T, A, x, e[c[S]], f[0], l[S]);
    } else if (S < 32) {
      C = g(i, n, r, o, d, e[s[S]], h[1], u[S]);
      P = v(b, E, T, A, x, e[c[S]], f[1], l[S]);
    } else if (S < 48) {
      C = _(i, n, r, o, d, e[s[S]], h[2], u[S]);
      P = _(b, E, T, A, x, e[c[S]], f[2], l[S]);
    } else if (S < 64) {
      C = v(i, n, r, o, d, e[s[S]], h[3], u[S]);
      P = g(b, E, T, A, x, e[c[S]], f[3], l[S]);
    } else {
      C = y(i, n, r, o, d, e[s[S]], h[4], u[S]);
      P = m(b, E, T, A, x, e[c[S]], f[4], l[S]);
    }
    i = d;
    d = o;
    o = p(r, 10);
    r = n;
    n = C;
    b = x;
    x = A;
    A = p(T, 10);
    T = E;
    E = P;
  }
  var R = this._b + r + A | 0;
  this._b = this._c + o + x | 0;
  this._c = this._d + d + b | 0;
  this._d = this._e + i + E | 0;
  this._e = this._a + n + T | 0;
  this._a = R;
};
d.prototype._digest = function () {
  this._block[this._blockOffset++] = 128;
  if (this._blockOffset > 56) {
    this._block.fill(0, this._blockOffset, 64);
    this._update();
    this._blockOffset = 0;
  }
  this._block.fill(0, this._blockOffset, 56);
  this._block.writeUInt32LE(this._length[0], 56);
  this._block.writeUInt32LE(this._length[1], 60);
  this._update();
  var e = n.alloc ? n.alloc(20) : new n(20);
  e.writeInt32LE(this._a, 0);
  e.writeInt32LE(this._b, 4);
  e.writeInt32LE(this._c, 8);
  e.writeInt32LE(this._d, 12);
  e.writeInt32LE(this._e, 16);
  return e;
};
module.exports = d;