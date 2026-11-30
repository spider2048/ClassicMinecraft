var t = require("./buffer-browser.js").Buffer;
var n = require("./create-hash-browser.js");
var r = require("./stream-legacy-facade.js");
var o = require("./inherits.js");
var a = require("./browserify-sign-sign.js");
var s = require("./browserify-sign-verify.js");
var c = require("./browserify-sign-algorithms.js");
function u(e) {
  r.Writable.call(this);
  var t = c[e];
  if (!t) {
    throw new Error("Unknown message digest");
  }
  this._hashType = t.hash;
  this._hash = n(t.hash);
  this._tag = t.id;
  this._signType = t.sign;
}
function l(e) {
  r.Writable.call(this);
  var t = c[e];
  if (!t) {
    throw new Error("Unknown message digest");
  }
  this._hash = n(t.hash);
  this._tag = t.id;
  this._signType = t.sign;
}
function h(e) {
  return new u(e);
}
function f(e) {
  return new l(e);
}
Object.keys(c).forEach(function (e) {
  c[e].id = new t(c[e].id, "hex");
  c[e.toLowerCase()] = c[e];
});
o(u, r.Writable);
u.prototype._write = function (e, t, i) {
  this._hash.update(e);
  i();
};
u.prototype.update = function (e, i) {
  if (typeof e == "string") {
    e = new t(e, i);
  }
  this._hash.update(e);
  return this;
};
u.prototype.sign = function (e, t) {
  this.end();
  var i = this._hash.digest();
  var n = a(i, e, this._hashType, this._signType, this._tag);
  if (t) {
    return n.toString(t);
  } else {
    return n;
  }
};
o(l, r.Writable);
l.prototype._write = function (e, t, i) {
  this._hash.update(e);
  i();
};
l.prototype.update = function (e, i) {
  if (typeof e == "string") {
    e = new t(e, i);
  }
  this._hash.update(e);
  return this;
};
l.prototype.verify = function (e, i, n) {
  if (typeof i == "string") {
    i = new t(i, n);
  }
  this.end();
  var r = this._hash.digest();
  return s(i, r, e, this._signType, this._tag);
};
module.exports = {
  Sign: h,
  Verify: f,
  createSign: h,
  createVerify: f
};