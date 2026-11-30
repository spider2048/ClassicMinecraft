var n = require("./hash-js-utils.js");
var r = require("./minimalistic-assert.js");
function o(e, t, i) {
  if (!(this instanceof o)) {
    return new o(e, t, i);
  }
  this.Hash = e;
  this.blockSize = e.blockSize / 8;
  this.outSize = e.outSize / 8;
  this.inner = null;
  this.outer = null;
  this._init(n.toArray(t, i));
}
module.exports = o;
o.prototype._init = function (e) {
  if (e.length > this.blockSize) {
    e = new this.Hash().update(e).digest();
  }
  r(e.length <= this.blockSize);
  for (var t = e.length; t < this.blockSize; t++) {
    e.push(0);
  }
  for (t = 0; t < e.length; t++) {
    e[t] ^= 54;
  }
  this.inner = new this.Hash().update(e);
  t = 0;
  for (; t < e.length; t++) {
    e[t] ^= 106;
  }
  this.outer = new this.Hash().update(e);
};
o.prototype.update = function (e, t) {
  this.inner.update(e, t);
  return this;
};
o.prototype.digest = function (e) {
  this.outer.update(this.inner.digest());
  return this.outer.digest(e);
};