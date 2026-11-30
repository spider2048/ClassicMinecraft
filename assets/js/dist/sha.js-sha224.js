var n = require("./inherits.js");
var r = require("./sha.js-sha256.js");
var o = require("./sha.js-hash.js");
var a = require("./safe-buffer.js").Buffer;
var s = new Array(64);
function c() {
  this.init();
  this._w = s;
  o.call(this, 64, 56);
}
n(c, r);
c.prototype.init = function () {
  this._a = 3238371032;
  this._b = 914150663;
  this._c = 812702999;
  this._d = 4144912697;
  this._e = 4290775857;
  this._f = 1750603025;
  this._g = 1694076839;
  this._h = 3204075428;
  return this;
};
c.prototype._hash = function () {
  var e = a.allocUnsafe(28);
  e.writeInt32BE(this._a, 0);
  e.writeInt32BE(this._b, 4);
  e.writeInt32BE(this._c, 8);
  e.writeInt32BE(this._d, 12);
  e.writeInt32BE(this._e, 16);
  e.writeInt32BE(this._f, 20);
  e.writeInt32BE(this._g, 24);
  return e;
};
module.exports = c;