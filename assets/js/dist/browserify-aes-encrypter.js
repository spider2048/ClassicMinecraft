var n = require("./browserify-aes-modes.js");
var r = require("./browserify-aes-gcm-encrypter.js");
var o = require("./safe-buffer.js").Buffer;
var a = require("./browserify-aes-stream-cipher.js");
var s = require("./cipher-base.js");
var c = require("./browserify-aes-aes.js");
var u = require("./evp_bytestokey.js");
function l(e, t, i) {
  s.call(this);
  this._cache = new f();
  this._cipher = new c.AES(t);
  this._prev = o.from(i);
  this._mode = e;
  this._autopadding = true;
}
require("./inherits.js")(l, s);
l.prototype._update = function (e) {
  var t;
  var i;
  this._cache.add(e);
  var n = [];
  while (t = this._cache.get()) {
    i = this._mode.encrypt(this, t);
    n.push(i);
  }
  return o.concat(n);
};
var h = o.alloc(16, 16);
function f() {
  this.cache = o.allocUnsafe(0);
}
function d(e, t, i) {
  var s = n[e.toLowerCase()];
  if (!s) {
    throw new TypeError("invalid suite type");
  }
  if (typeof t == "string") {
    t = o.from(t);
  }
  if (t.length !== s.key / 8) {
    throw new TypeError("invalid key length " + t.length);
  }
  if (typeof i == "string") {
    i = o.from(i);
  }
  if (s.mode !== "GCM" && i.length !== s.iv) {
    throw new TypeError("invalid iv length " + i.length);
  }
  if (s.type === "stream") {
    return new a(s.module, t, i);
  } else if (s.type === "auth") {
    return new r(s.module, t, i);
  } else {
    return new l(s.module, t, i);
  }
}
l.prototype._final = function () {
  var e = this._cache.flush();
  if (this._autopadding) {
    e = this._mode.encrypt(this, e);
    this._cipher.scrub();
    return e;
  }
  if (!e.equals(h)) {
    this._cipher.scrub();
    throw new Error("data not multiple of block length");
  }
};
l.prototype.setAutoPadding = function (e) {
  this._autopadding = !!e;
  return this;
};
f.prototype.add = function (e) {
  this.cache = o.concat([this.cache, e]);
};
f.prototype.get = function () {
  if (this.cache.length > 15) {
    var e = this.cache.slice(0, 16);
    this.cache = this.cache.slice(16);
    return e;
  }
  return null;
};
f.prototype.flush = function () {
  for (var e = 16 - this.cache.length, t = o.allocUnsafe(e), i = -1; ++i < e;) {
    t.writeUInt8(e, i);
  }
  return o.concat([this.cache, t]);
};
exports.createCipheriv = d;
exports.createCipher = function (e, t) {
  var i = n[e.toLowerCase()];
  if (!i) {
    throw new TypeError("invalid suite type");
  }
  var r = u(t, false, i.key, i.iv);
  return d(e, r.key, r.iv);
};