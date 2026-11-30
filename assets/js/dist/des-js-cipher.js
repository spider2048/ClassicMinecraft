var n = require("./minimalistic-assert.js");
function r(e) {
  this.options = e;
  this.type = this.options.type;
  this.blockSize = 8;
  this._init();
  this.buffer = new Array(this.blockSize);
  this.bufferOff = 0;
}
module.exports = r;
r.prototype._init = function () {};
r.prototype.update = function (e) {
  if (e.length === 0) {
    return [];
  } else if (this.type === "decrypt") {
    return this._updateDecrypt(e);
  } else {
    return this._updateEncrypt(e);
  }
};
r.prototype._buffer = function (e, t) {
  for (var i = Math.min(this.buffer.length - this.bufferOff, e.length - t), n = 0; n < i; n++) {
    this.buffer[this.bufferOff + n] = e[t + n];
  }
  this.bufferOff += i;
  return i;
};
r.prototype._flushBuffer = function (e, t) {
  this._update(this.buffer, 0, e, t);
  this.bufferOff = 0;
  return this.blockSize;
};
r.prototype._updateEncrypt = function (e) {
  var t = 0;
  var i = 0;
  var n = (this.bufferOff + e.length) / this.blockSize | 0;
  var r = new Array(n * this.blockSize);
  if (this.bufferOff !== 0) {
    t += this._buffer(e, t);
    if (this.bufferOff === this.buffer.length) {
      i += this._flushBuffer(r, i);
    }
  }
  for (var o = e.length - (e.length - t) % this.blockSize; t < o; t += this.blockSize) {
    this._update(e, t, r, i);
    i += this.blockSize;
  }
  for (; t < e.length; t++, this.bufferOff++) {
    this.buffer[this.bufferOff] = e[t];
  }
  return r;
};
r.prototype._updateDecrypt = function (e) {
  var t = 0;
  var i = 0;
  for (var n = Math.ceil((this.bufferOff + e.length) / this.blockSize) - 1, r = new Array(n * this.blockSize); n > 0; n--) {
    t += this._buffer(e, t);
    i += this._flushBuffer(r, i);
  }
  t += this._buffer(e, t);
  return r;
};
r.prototype.final = function (e) {
  var t;
  var i;
  if (e) {
    t = this.update(e);
  }
  i = this.type === "encrypt" ? this._finalEncrypt() : this._finalDecrypt();
  if (t) {
    return t.concat(i);
  } else {
    return i;
  }
};
r.prototype._pad = function (e, t) {
  if (t === 0) {
    return false;
  }
  while (t < e.length) {
    e[t++] = 0;
  }
  return true;
};
r.prototype._finalEncrypt = function () {
  if (!this._pad(this.buffer, this.bufferOff)) {
    return [];
  }
  var e = new Array(this.blockSize);
  this._update(this.buffer, 0, e, 0);
  return e;
};
r.prototype._unpad = function (e) {
  return e;
};
r.prototype._finalDecrypt = function () {
  n.equal(this.bufferOff, this.blockSize, "Not enough data to decrypt");
  var e = new Array(this.blockSize);
  this._flushBuffer(e, 0);
  return this._unpad(e);
};