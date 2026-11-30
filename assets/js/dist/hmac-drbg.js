var n = require("./hash-js.js");
var r = require("./minimalistic-crypto-utils.js");
var o = require("./minimalistic-assert.js");
function a(e) {
  if (!(this instanceof a)) {
    return new a(e);
  }
  this.hash = e.hash;
  this.predResist = !!e.predResist;
  this.outLen = this.hash.outSize;
  this.minEntropy = e.minEntropy || this.hash.hmacStrength;
  this._reseed = null;
  this.reseedInterval = null;
  this.K = null;
  this.V = null;
  var t = r.toArray(e.entropy, e.entropyEnc || "hex");
  var i = r.toArray(e.nonce, e.nonceEnc || "hex");
  var n = r.toArray(e.pers, e.persEnc || "hex");
  o(t.length >= this.minEntropy / 8, "Not enough entropy. Minimum is: " + this.minEntropy + " bits");
  this._init(t, i, n);
}
module.exports = a;
a.prototype._init = function (e, t, i) {
  var n = e.concat(t).concat(i);
  this.K = new Array(this.outLen / 8);
  this.V = new Array(this.outLen / 8);
  for (var r = 0; r < this.V.length; r++) {
    this.K[r] = 0;
    this.V[r] = 1;
  }
  this._update(n);
  this._reseed = 1;
  this.reseedInterval = 281474976710656;
};
a.prototype._hmac = function () {
  return new n.hmac(this.hash, this.K);
};
a.prototype._update = function (e) {
  var t = this._hmac().update(this.V).update([0]);
  if (e) {
    t = t.update(e);
  }
  this.K = t.digest();
  this.V = this._hmac().update(this.V).digest();
  if (e) {
    this.K = this._hmac().update(this.V).update([1]).update(e).digest();
    this.V = this._hmac().update(this.V).digest();
  }
};
a.prototype.reseed = function (e, t, i, n) {
  if (typeof t != "string") {
    n = i;
    i = t;
    t = null;
  }
  e = r.toArray(e, t);
  i = r.toArray(i, n);
  o(e.length >= this.minEntropy / 8, "Not enough entropy. Minimum is: " + this.minEntropy + " bits");
  this._update(e.concat(i || []));
  this._reseed = 1;
};
a.prototype.generate = function (e, t, i, n) {
  if (this._reseed > this.reseedInterval) {
    throw new Error("Reseed is required");
  }
  if (typeof t != "string") {
    n = i;
    i = t;
    t = null;
  }
  if (i) {
    i = r.toArray(i, n || "hex");
    this._update(i);
  }
  for (var o = []; o.length < e;) {
    this.V = this._hmac().update(this.V).digest();
    o = o.concat(this.V);
  }
  var a = o.slice(0, e);
  this._update(i);
  this._reseed++;
  return r.encode(a, t);
};