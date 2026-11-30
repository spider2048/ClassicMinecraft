var n = require("./safe-buffer.js").Buffer;
var r = require("./stream-legacy-facade.js").Transform;
function o(e) {
  r.call(this);
  this._block = n.allocUnsafe(e);
  this._blockSize = e;
  this._blockOffset = 0;
  this._length = [0, 0, 0, 0];
  this._finalized = false;
}
require("./inherits.js")(o, r);
o.prototype._transform = function (e, t, i) {
  var n = null;
  try {
    this.update(e, t);
  } catch (e) {
    n = e;
  }
  i(n);
};
o.prototype._flush = function (e) {
  var t = null;
  try {
    this.push(this.digest());
  } catch (e) {
    t = e;
  }
  e(t);
};
o.prototype.update = function (e, t) {
  (function (e, t) {
    if (!n.isBuffer(e) && typeof e != "string") {
      throw new TypeError(t + " must be a string or a buffer");
    }
  })(e, "Data");
  if (this._finalized) {
    throw new Error("Digest already called");
  }
  if (!n.isBuffer(e)) {
    e = n.from(e, t);
  }
  var i = this._block;
  for (var r = 0; this._blockOffset + e.length - r >= this._blockSize;) {
    for (var o = this._blockOffset; o < this._blockSize;) {
      i[o++] = e[r++];
    }
    this._update();
    this._blockOffset = 0;
  }
  while (r < e.length) {
    i[this._blockOffset++] = e[r++];
  }
  for (var a = 0, s = e.length * 8; s > 0; ++a) {
    this._length[a] += s;
    if ((s = this._length[a] / 4294967296 | 0) > 0) {
      this._length[a] -= s * 4294967296;
    }
  }
  return this;
};
o.prototype._update = function () {
  throw new Error("_update is not implemented");
};
o.prototype.digest = function (e) {
  if (this._finalized) {
    throw new Error("Digest already called");
  }
  this._finalized = true;
  var t = this._digest();
  if (e !== undefined) {
    t = t.toString(e);
  }
  this._block.fill(0);
  this._blockOffset = 0;
  for (var i = 0; i < 4; ++i) {
    this._length[i] = 0;
  }
  return t;
};
o.prototype._digest = function () {
  throw new Error("_digest is not implemented");
};
module.exports = o;