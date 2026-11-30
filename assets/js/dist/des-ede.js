var n = require("./minimalistic-assert.js");
var r = require("./inherits.js");
var o = require("./des.js");
var a = o.Cipher;
var s = o.DES;
function c(e, t) {
  n.equal(t.length, 24, "Invalid key length");
  var i = t.slice(0, 8);
  var r = t.slice(8, 16);
  var o = t.slice(16, 24);
  this.ciphers = e === "encrypt" ? [s.create({
    type: "encrypt",
    key: i
  }), s.create({
    type: "decrypt",
    key: r
  }), s.create({
    type: "encrypt",
    key: o
  })] : [s.create({
    type: "decrypt",
    key: o
  }), s.create({
    type: "encrypt",
    key: r
  }), s.create({
    type: "decrypt",
    key: i
  })];
}
function u(e) {
  a.call(this, e);
  var t = new c(this.type, this.options.key);
  this._edeState = t;
}
r(u, a);
module.exports = u;
u.create = function (e) {
  return new u(e);
};
u.prototype._update = function (e, t, i, n) {
  var r = this._edeState;
  r.ciphers[0]._update(e, t, i, n);
  r.ciphers[1]._update(i, n, i, n);
  r.ciphers[2]._update(i, n, i, n);
};
u.prototype._pad = s.prototype._pad;
u.prototype._unpad = s.prototype._unpad;