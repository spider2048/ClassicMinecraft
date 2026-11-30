var n = require("./hash-js-utils.js");
var r = require("./minimalistic-assert.js");
function o() {
  this.pending = null;
  this.pendingTotal = 0;
  this.blockSize = this.constructor.blockSize;
  this.outSize = this.constructor.outSize;
  this.hmacStrength = this.constructor.hmacStrength;
  this.padLength = this.constructor.padLength / 8;
  this.endian = "big";
  this._delta8 = this.blockSize / 8;
  this._delta32 = this.blockSize / 32;
}
exports.BlockHash = o;
o.prototype.update = function (e, t) {
  e = n.toArray(e, t);
  if (this.pending) {
    this.pending = this.pending.concat(e);
  } else {
    this.pending = e;
  }
  this.pendingTotal += e.length;
  if (this.pending.length >= this._delta8) {
    var i = (e = this.pending).length % this._delta8;
    this.pending = e.slice(e.length - i, e.length);
    if (this.pending.length === 0) {
      this.pending = null;
    }
    e = n.join32(e, 0, e.length - i, this.endian);
    for (var r = 0; r < e.length; r += this._delta32) {
      this._update(e, r, r + this._delta32);
    }
  }
  return this;
};
o.prototype.digest = function (e) {
  this.update(this._pad());
  r(this.pending === null);
  return this._digest(e);
};
o.prototype._pad = function () {
  var e = this.pendingTotal;
  var t = this._delta8;
  var i = t - (e + this.padLength) % t;
  var n = new Array(i + this.padLength);
  n[0] = 128;
  for (var r = 1; r < i; r++) {
    n[r] = 0;
  }
  e <<= 3;
  if (this.endian === "big") {
    for (var o = 8; o < this.padLength; o++) {
      n[r++] = 0;
    }
    n[r++] = 0;
    n[r++] = 0;
    n[r++] = 0;
    n[r++] = 0;
    n[r++] = e >>> 24 & 255;
    n[r++] = e >>> 16 & 255;
    n[r++] = e >>> 8 & 255;
    n[r++] = e & 255;
  } else {
    n[r++] = e & 255;
    n[r++] = e >>> 8 & 255;
    n[r++] = e >>> 16 & 255;
    n[r++] = e >>> 24 & 255;
    n[r++] = 0;
    n[r++] = 0;
    n[r++] = 0;
    n[r++] = 0;
    o = 8;
    for (; o < this.padLength; o++) {
      n[r++] = 0;
    }
  }
  return n;
};