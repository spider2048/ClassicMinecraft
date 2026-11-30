var n = require("./safe-buffer.js").Buffer;
function r(e, t) {
  this._block = n.alloc(e);
  this._finalSize = t;
  this._blockSize = e;
  this._len = 0;
}
r.prototype.update = function (e, t) {
  if (typeof e == "string") {
    t = t || "utf8";
    e = n.from(e, t);
  }
  var i = this._block;
  var r = this._blockSize;
  for (var o = e.length, a = this._len, s = 0; s < o;) {
    var c = a % r;
    for (var u = Math.min(o - s, r - c), l = 0; l < u; l++) {
      i[c + l] = e[s + l];
    }
    s += u;
    if ((a += u) % r == 0) {
      this._update(i);
    }
  }
  this._len += o;
  return this;
};
r.prototype.digest = function (e) {
  var t = this._len % this._blockSize;
  this._block[t] = 128;
  this._block.fill(0, t + 1);
  if (t >= this._finalSize) {
    this._update(this._block);
    this._block.fill(0);
  }
  var i = this._len * 8;
  if (i <= 4294967295) {
    this._block.writeUInt32BE(i, this._blockSize - 4);
  } else {
    var n = (i & -1) >>> 0;
    var r = (i - n) / 4294967296;
    this._block.writeUInt32BE(r, this._blockSize - 8);
    this._block.writeUInt32BE(n, this._blockSize - 4);
  }
  this._update(this._block);
  var o = this._hash();
  if (e) {
    return o.toString(e);
  } else {
    return o;
  }
};
r.prototype._update = function () {
  throw new Error("_update must be implemented by subclass");
};
module.exports = r;