var n = require("./browserify-aes-gcm-encrypter.js");
var r = require("./safe-buffer.js").Buffer;
var o = require("./browserify-aes-modes.js");
var a = require("./browserify-aes-stream-cipher.js");
var s = require("./cipher-base.js");
var c = require("./browserify-aes-aes.js");
var u = require("./evp_bytestokey.js");
function l(e, t, i) {
  s.call(this);
  this._cache = new h();
  this._last = undefined;
  this._cipher = new c.AES(t);
  this._prev = r.from(i);
  this._mode = e;
  this._autopadding = true;
}
function h() {
  this.cache = r.allocUnsafe(0);
}
function f(e, t, i) {
  var s = o[e.toLowerCase()];
  if (!s) {
    throw new TypeError("invalid suite type");
  }
  if (typeof i == "string") {
    i = r.from(i);
  }
  if (s.mode !== "GCM" && i.length !== s.iv) {
    throw new TypeError("invalid iv length " + i.length);
  }
  if (typeof t == "string") {
    t = r.from(t);
  }
  if (t.length !== s.key / 8) {
    throw new TypeError("invalid key length " + t.length);
  }
  if (s.type === "stream") {
    return new a(s.module, t, i, true);
  } else if (s.type === "auth") {
    return new n(s.module, t, i, true);
  } else {
    return new l(s.module, t, i);
  }
}
require("./inherits.js")(l, s);
l.prototype._update = function (e) {
  var t;
  var i;
  this._cache.add(e);
  var n = [];
  while (t = this._cache.get(this._autopadding)) {
    i = this._mode.decrypt(this, t);
    n.push(i);
  }
  return r.concat(n);
};
l.prototype._final = function () {
  var e = this._cache.flush();
  if (this._autopadding) {
    return function (e) {
      var t = e[15];
      if (t < 1 || t > 16) {
        throw new Error("unable to decrypt data");
      }
      var i = -1;
      while (++i < t) {
        if (e[i + (16 - t)] !== t) {
          throw new Error("unable to decrypt data");
        }
      }
      if (t === 16) {
        return;
      }
      return e.slice(0, 16 - t);
    }(this._mode.decrypt(this, e));
  }
  if (e) {
    throw new Error("data not multiple of block length");
  }
};
l.prototype.setAutoPadding = function (e) {
  this._autopadding = !!e;
  return this;
};
h.prototype.add = function (e) {
  this.cache = r.concat([this.cache, e]);
};
h.prototype.get = function (e) {
  var t;
  if (e) {
    if (this.cache.length > 16) {
      t = this.cache.slice(0, 16);
      this.cache = this.cache.slice(16);
      return t;
    }
  } else if (this.cache.length >= 16) {
    t = this.cache.slice(0, 16);
    this.cache = this.cache.slice(16);
    return t;
  }
  return null;
};
h.prototype.flush = function () {
  if (this.cache.length) {
    return this.cache;
  }
};
exports.createDecipher = function (e, t) {
  var i = o[e.toLowerCase()];
  if (!i) {
    throw new TypeError("invalid suite type");
  }
  var n = u(t, false, i.key, i.iv);
  return f(e, n.key, n.iv);
};
exports.createDecipheriv = f;