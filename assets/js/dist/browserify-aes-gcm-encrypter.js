var n = require("./browserify-aes-aes.js");
var r = require("./safe-buffer.js").Buffer;
var o = require("./cipher-base.js");
var a = require("./inherits.js");
var s = require("./browserify-aes-ghash.js");
var c = require("./buffer-xor.js");
var u = require("./browserify-aes-incr32.js");
function l(e, t, i, a) {
  o.call(this);
  var c = r.alloc(4, 0);
  this._cipher = new n.AES(t);
  var l = this._cipher.encryptBlock(c);
  this._ghash = new s(l);
  i = function (e, t, i) {
    if (t.length === 12) {
      e._finID = r.concat([t, r.from([0, 0, 0, 1])]);
      return r.concat([t, r.from([0, 0, 0, 2])]);
    }
    var n = new s(i);
    var o = t.length;
    var a = o % 16;
    n.update(t);
    if (a) {
      a = 16 - a;
      n.update(r.alloc(a, 0));
    }
    n.update(r.alloc(8, 0));
    var c = o * 8;
    var l = r.alloc(8);
    l.writeUIntBE(c, 0, 8);
    n.update(l);
    e._finID = n.state;
    var h = r.from(e._finID);
    u(h);
    return h;
  }(this, i, l);
  this._prev = r.from(i);
  this._cache = r.allocUnsafe(0);
  this._secCache = r.allocUnsafe(0);
  this._decrypt = a;
  this._alen = 0;
  this._len = 0;
  this._mode = e;
  this._authTag = null;
  this._called = false;
}
a(l, o);
l.prototype._update = function (e) {
  if (!this._called && this._alen) {
    var t = 16 - this._alen % 16;
    if (t < 16) {
      t = r.alloc(t, 0);
      this._ghash.update(t);
    }
  }
  this._called = true;
  var i = this._mode.encrypt(this, e);
  if (this._decrypt) {
    this._ghash.update(e);
  } else {
    this._ghash.update(i);
  }
  this._len += e.length;
  return i;
};
l.prototype._final = function () {
  if (this._decrypt && !this._authTag) {
    throw new Error("Unsupported state or unable to authenticate data");
  }
  var e = c(this._ghash.final(this._alen * 8, this._len * 8), this._cipher.encryptBlock(this._finID));
  if (this._decrypt && function (e, t) {
    var i = 0;
    if (e.length !== t.length) {
      i++;
    }
    for (var n = Math.min(e.length, t.length), r = 0; r < n; ++r) {
      i += e[r] ^ t[r];
    }
    return i;
  }(e, this._authTag)) {
    throw new Error("Unsupported state or unable to authenticate data");
  }
  this._authTag = e;
  this._cipher.scrub();
};
l.prototype.getAuthTag = function () {
  if (this._decrypt || !r.isBuffer(this._authTag)) {
    throw new Error("Attempting to get auth tag in unsupported state");
  }
  return this._authTag;
};
l.prototype.setAuthTag = function (e) {
  if (!this._decrypt) {
    throw new Error("Attempting to set auth tag in unsupported state");
  }
  this._authTag = e;
};
l.prototype.setAAD = function (e) {
  if (this._called) {
    throw new Error("Attempting to set AAD in unsupported state");
  }
  this._ghash.update(e);
  this._alen += e.length;
};
module.exports = l;