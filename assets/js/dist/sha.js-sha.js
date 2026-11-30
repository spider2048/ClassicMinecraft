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
  return e << 30 | e >>> 2;
}
function l(e, t, i, n) {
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
  for (var h = 0; h < 16; ++h) {
    i[h] = e.readInt32BE(h * 4);
  }
  for (; h < 80; ++h) {
    i[h] = i[h - 3] ^ i[h - 8] ^ i[h - 14] ^ i[h - 16];
  }
  for (var f = 0; f < 80; ++f) {
    var d = ~~(f / 20);
    var p = ((t = n) << 5 | t >>> 27) + l(d, r, o, s) + c + i[f] + a[d] | 0;
    c = s;
    s = o;
    o = u(r);
    r = n;
    n = p;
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