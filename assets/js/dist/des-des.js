var n = require("./minimalistic-assert.js");
var r = require("./inherits.js");
var o = require("./des.js");
var a = o.utils;
var s = o.Cipher;
function c() {
  this.tmp = new Array(2);
  this.keys = null;
}
function u(e) {
  s.call(this, e);
  var t = new c();
  this._desState = t;
  this.deriveKeys(t, e.key);
}
r(u, s);
module.exports = u;
u.create = function (e) {
  return new u(e);
};
var l = [1, 1, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1];
u.prototype.deriveKeys = function (e, t) {
  e.keys = new Array(32);
  n.equal(t.length, this.blockSize, "Invalid key length");
  var i = a.readUInt32BE(t, 0);
  var r = a.readUInt32BE(t, 4);
  a.pc1(i, r, e.tmp, 0);
  i = e.tmp[0];
  r = e.tmp[1];
  for (var o = 0; o < e.keys.length; o += 2) {
    var s = l[o >>> 1];
    i = a.r28shl(i, s);
    r = a.r28shl(r, s);
    a.pc2(i, r, e.keys, o);
  }
};
u.prototype._update = function (e, t, i, n) {
  var r = this._desState;
  var o = a.readUInt32BE(e, t);
  var s = a.readUInt32BE(e, t + 4);
  a.ip(o, s, r.tmp, 0);
  o = r.tmp[0];
  s = r.tmp[1];
  if (this.type === "encrypt") {
    this._encrypt(r, o, s, r.tmp, 0);
  } else {
    this._decrypt(r, o, s, r.tmp, 0);
  }
  o = r.tmp[0];
  s = r.tmp[1];
  a.writeUInt32BE(i, o, n);
  a.writeUInt32BE(i, s, n + 4);
};
u.prototype._pad = function (e, t) {
  var i = e.length - t;
  for (var n = t; n < e.length; n++) {
    e[n] = i;
  }
  return true;
};
u.prototype._unpad = function (e) {
  var t = e[e.length - 1];
  for (var i = e.length - t; i < e.length; i++) {
    n.equal(e[i], t);
  }
  return e.slice(0, e.length - t);
};
u.prototype._encrypt = function (e, t, i, n, r) {
  var o = t;
  var s = i;
  for (var c = 0; c < e.keys.length; c += 2) {
    var u = e.keys[c];
    var l = e.keys[c + 1];
    a.expand(s, e.tmp, 0);
    u ^= e.tmp[0];
    l ^= e.tmp[1];
    var h = a.substitute(u, l);
    var f = s;
    s = (o ^ a.permute(h)) >>> 0;
    o = f;
  }
  a.rip(s, o, n, r);
};
u.prototype._decrypt = function (e, t, i, n, r) {
  var o = i;
  var s = t;
  for (var c = e.keys.length - 2; c >= 0; c -= 2) {
    var u = e.keys[c];
    var l = e.keys[c + 1];
    a.expand(o, e.tmp, 0);
    u ^= e.tmp[0];
    l ^= e.tmp[1];
    var h = a.substitute(u, l);
    var f = o;
    o = (s ^ a.permute(h)) >>> 0;
    s = f;
  }
  a.rip(o, s, n, r);
};