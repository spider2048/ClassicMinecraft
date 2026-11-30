var n = require("./minimalistic-assert.js");
var r = require("./inherits.js");
var o = {};
function a(e) {
  n.equal(e.length, 8, "Invalid IV length");
  this.iv = new Array(8);
  for (var t = 0; t < this.iv.length; t++) {
    this.iv[t] = e[t];
  }
}
exports.instantiate = function (e) {
  function t(t) {
    e.call(this, t);
    this._cbcInit();
  }
  r(t, e);
  for (var i = Object.keys(o), n = 0; n < i.length; n++) {
    var a = i[n];
    t.prototype[a] = o[a];
  }
  t.create = function (e) {
    return new t(e);
  };
  return t;
};
o._cbcInit = function () {
  var e = new a(this.options.iv);
  this._cbcState = e;
};
o._update = function (e, t, i, n) {
  var r = this._cbcState;
  var o = this.constructor.super_.prototype;
  var a = r.iv;
  if (this.type === "encrypt") {
    for (var s = 0; s < this.blockSize; s++) {
      a[s] ^= e[t + s];
    }
    o._update.call(this, a, 0, i, n);
    for (s = 0; s < this.blockSize; s++) {
      a[s] = i[n + s];
    }
  } else {
    o._update.call(this, e, t, i, n);
    for (s = 0; s < this.blockSize; s++) {
      i[n + s] ^= a[s];
    }
    for (s = 0; s < this.blockSize; s++) {
      a[s] = e[t + s];
    }
  }
};