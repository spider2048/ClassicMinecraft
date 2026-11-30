var n = require("./safe-buffer.js").Buffer;
var r = require("./stream-legacy-facade.js").Transform;
var o = require("./string_decoder.js").StringDecoder;
function a(e) {
  r.call(this);
  this.hashMode = typeof e == "string";
  if (this.hashMode) {
    this[e] = this._finalOrDigest;
  } else {
    this.final = this._finalOrDigest;
  }
  if (this._final) {
    this.__final = this._final;
    this._final = null;
  }
  this._decoder = null;
  this._encoding = null;
}
require("./inherits.js")(a, r);
a.prototype.update = function (e, t, i) {
  if (typeof e == "string") {
    e = n.from(e, t);
  }
  var r = this._update(e);
  if (this.hashMode) {
    return this;
  } else {
    if (i) {
      r = this._toString(r, i);
    }
    return r;
  }
};
a.prototype.setAutoPadding = function () {};
a.prototype.getAuthTag = function () {
  throw new Error("trying to get auth tag in unsupported state");
};
a.prototype.setAuthTag = function () {
  throw new Error("trying to set auth tag in unsupported state");
};
a.prototype.setAAD = function () {
  throw new Error("trying to set aad in unsupported state");
};
a.prototype._transform = function (e, t, i) {
  var n;
  try {
    if (this.hashMode) {
      this._update(e);
    } else {
      this.push(this._update(e));
    }
  } catch (e) {
    n = e;
  } finally {
    i(n);
  }
};
a.prototype._flush = function (e) {
  var t;
  try {
    this.push(this.__final());
  } catch (e) {
    t = e;
  }
  e(t);
};
a.prototype._finalOrDigest = function (e) {
  var t = this.__final() || n.alloc(0);
  if (e) {
    t = this._toString(t, e, true);
  }
  return t;
};
a.prototype._toString = function (e, t, i) {
  if (!this._decoder) {
    this._decoder = new o(t);
    this._encoding = t;
  }
  if (this._encoding !== t) {
    throw new Error("can't switch encodings");
  }
  var n = this._decoder.write(e);
  if (i) {
    n += this._decoder.end();
  }
  return n;
};
module.exports = a;