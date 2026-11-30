var n = require("./inherits.js");
var r = require("./create-hmac-legacy.js");
var o = require("./cipher-base.js");
var a = require("./safe-buffer.js").Buffer;
var s = require("./create-hash-md5-digest.js");
var c = require("./ripemd160.js");
var u = require("./sha.js-index.js");
var l = a.alloc(128);
function h(e, t) {
  o.call(this, "digest");
  if (typeof t == "string") {
    t = a.from(t);
  }
  var i = e === "sha512" || e === "sha384" ? 128 : 64;
  this._alg = e;
  this._key = t;
  if (t.length > i) {
    t = (e === "rmd160" ? new c() : u(e)).update(t).digest();
  } else if (t.length < i) {
    t = a.concat([t, l], i);
  }
  var n = this._ipad = a.allocUnsafe(i);
  var r = this._opad = a.allocUnsafe(i);
  for (var s = 0; s < i; s++) {
    n[s] = t[s] ^ 54;
    r[s] = t[s] ^ 92;
  }
  this._hash = e === "rmd160" ? new c() : u(e);
  this._hash.update(n);
}
n(h, o);
h.prototype._update = function (e) {
  this._hash.update(e);
};
h.prototype._final = function () {
  var e = this._hash.digest();
  return (this._alg === "rmd160" ? new c() : u(this._alg)).update(this._opad).update(e).digest();
};
module.exports = function (e, t) {
  if ((e = e.toLowerCase()) === "rmd160" || e === "ripemd160") {
    return new h("rmd160", t);
  } else if (e === "md5") {
    return new r(s, t);
  } else {
    return new h(e, t);
  }
};