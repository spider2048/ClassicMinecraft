var n = require("./inherits.js");
var r = require("./sha.js-hash.js");
var o = require("./safe-buffer.js").Buffer;
var a = [1518500249, 1859775393, -1894007588, -899497514];
var s = new Array(80);
function c() {
  this.init();
  this._w = s;
  r.call(this, 64, 56);
}
function u(e) {
  return e << 5 | e >>> 27;
}
function l(e) {
  return e << 30 | e >>> 2;
}
function h(e, t, i, n) {
  if (e === 0) {
    return t & i | ~t & n;
  } else if (e === 2) {
    return t & i | t & n | i & n;
  } else {
    return t ^ i ^ n;
  }
}
n(c, r);
c.prototype.init = function () {
  this._a = 1732584193;
  this._b = 4023233417;
  this._c = 2562383102;
  this._d = 271733878;
  this._e = 3285377520;
  return this;
};
c.prototype._update = function (e) {
  var t;
  var i = this._w;
  var n = this._a | 0;
  var r = this._b | 0;
  var o = this._c | 0;
  var s = this._d | 0;
  var c = this._e | 0;
  for (var f = 0; f < 16; ++f) {
    i[f] = e.readInt32BE(f * 4);
  }
  for (; f < 80; ++f) {
    i[f] = (t = i[f - 3] ^ i[f - 8] ^ i[f - 14] ^ i[f - 16]) << 1 | t >>> 31;
  }
  for (var d = 0; d < 80; ++d) {
    var p = ~~(d / 20);
    var m = u(n) + h(p, r, o, s) + c + i[d] + a[p] | 0;
    c = s;
    s = o;
    o = l(r);
    r = n;
    n = m;
  }
  this._a = n + this._a | 0;
  this._b = r + this._b | 0;
  this._c = o + this._c | 0;
  this._d = s + this._d | 0;
  this._e = c + this._e | 0;
};
c.prototype._hash = function () {
  var e = o.allocUnsafe(20);
  e.writeInt32BE(this._a | 0, 0);
  e.writeInt32BE(this._b | 0, 4);
  e.writeInt32BE(this._c | 0, 8);
  e.writeInt32BE(this._d | 0, 12);
  e.writeInt32BE(this._e | 0, 16);
  return e;
};
module.exports = c;