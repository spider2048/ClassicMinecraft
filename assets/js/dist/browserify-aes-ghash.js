var n = require("./safe-buffer.js").Buffer;
var r = n.alloc(16, 0);
function o(e) {
  var t = n.allocUnsafe(16);
  t.writeUInt32BE(e[0] >>> 0, 0);
  t.writeUInt32BE(e[1] >>> 0, 4);
  t.writeUInt32BE(e[2] >>> 0, 8);
  t.writeUInt32BE(e[3] >>> 0, 12);
  return t;
}
function a(e) {
  this.h = e;
  this.state = n.alloc(16, 0);
  this.cache = n.allocUnsafe(0);
}
a.prototype.ghash = function (e) {
  for (var t = -1; ++t < e.length;) {
    this.state[t] ^= e[t];
  }
  this._multiply();
};
a.prototype._multiply = function () {
  var e;
  var t;
  var i;
  var n = [(e = this.h).readUInt32BE(0), e.readUInt32BE(4), e.readUInt32BE(8), e.readUInt32BE(12)];
  var r = [0, 0, 0, 0];
  for (var a = -1; ++a < 128;) {
    if ((this.state[~~(a / 8)] & 1 << 7 - a % 8) != 0) {
      r[0] ^= n[0];
      r[1] ^= n[1];
      r[2] ^= n[2];
      r[3] ^= n[3];
    }
    i = (n[3] & 1) != 0;
    t = 3;
    for (; t > 0; t--) {
      n[t] = n[t] >>> 1 | (n[t - 1] & 1) << 31;
    }
    n[0] = n[0] >>> 1;
    if (i) {
      n[0] = n[0] ^ -520093696;
    }
  }
  this.state = o(r);
};
a.prototype.update = function (e) {
  var t;
  for (this.cache = n.concat([this.cache, e]); this.cache.length >= 16;) {
    t = this.cache.slice(0, 16);
    this.cache = this.cache.slice(16);
    this.ghash(t);
  }
};
a.prototype.final = function (e, t) {
  if (this.cache.length) {
    this.ghash(n.concat([this.cache, r], 16));
  }
  this.ghash(o([0, e, 0, t]));
  return this.state;
};
module.exports = a;