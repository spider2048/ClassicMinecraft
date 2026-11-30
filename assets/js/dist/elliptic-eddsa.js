var n = require("./hash-js.js");
var r = require("./elliptic.js");
var o = r.utils;
var a = o.assert;
var s = o.parseBytes;
var c = require("./elliptic-eddsa-key.js");
var u = require("./elliptic-eddsa-signature.js");
function l(e) {
  a(e === "ed25519", "only tested with ed25519 so far");
  if (!(this instanceof l)) {
    return new l(e);
  }
  e = r.curves[e].curve;
  this.curve = e;
  this.g = e.g;
  this.g.precompute(e.n.bitLength() + 1);
  this.pointClass = e.point().constructor;
  this.encodingLength = Math.ceil(e.n.bitLength() / 8);
  this.hash = n.sha512;
}
module.exports = l;
l.prototype.sign = function (e, t) {
  e = s(e);
  var i = this.keyFromSecret(t);
  var n = this.hashInt(i.messagePrefix(), e);
  var r = this.g.mul(n);
  var o = this.encodePoint(r);
  var a = this.hashInt(o, i.pubBytes(), e).mul(i.priv());
  var c = n.add(a).umod(this.curve.n);
  return this.makeSignature({
    R: r,
    S: c,
    Rencoded: o
  });
};
l.prototype.verify = function (e, t, i) {
  e = s(e);
  t = this.makeSignature(t);
  var n = this.keyFromPublic(i);
  var r = this.hashInt(t.Rencoded(), n.pubBytes(), e);
  var o = this.g.mul(t.S());
  return t.R().add(n.pub().mul(r)).eq(o);
};
l.prototype.hashInt = function () {
  var e = this.hash();
  for (var t = 0; t < arguments.length; t++) {
    e.update(arguments[t]);
  }
  return o.intFromLE(e.digest()).umod(this.curve.n);
};
l.prototype.keyFromPublic = function (e) {
  return c.fromPublic(this, e);
};
l.prototype.keyFromSecret = function (e) {
  return c.fromSecret(this, e);
};
l.prototype.makeSignature = function (e) {
  if (e instanceof u) {
    return e;
  } else {
    return new u(this, e);
  }
};
l.prototype.encodePoint = function (e) {
  var t = e.getY().toArray("le", this.encodingLength);
  t[this.encodingLength - 1] |= e.getX().isOdd() ? 128 : 0;
  return t;
};
l.prototype.decodePoint = function (e) {
  var t = (e = o.parseBytes(e)).length - 1;
  var i = e.slice(0, t).concat(e[t] & -129);
  var n = (e[t] & 128) != 0;
  var r = o.intFromLE(i);
  return this.curve.pointFromY(r, n);
};
l.prototype.encodeInt = function (e) {
  return e.toArray("le", this.encodingLength);
};
l.prototype.decodeInt = function (e) {
  return o.intFromLE(e);
};
l.prototype.isPoint = function (e) {
  return e instanceof this.pointClass;
};