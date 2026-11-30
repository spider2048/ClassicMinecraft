var n = require("./browserify-aes-aes.js");
var r = require("./safe-buffer.js").Buffer;
var o = require("./cipher-base.js");
function a(e, t, i, a) {
  o.call(this);
  this._cipher = new n.AES(t);
  this._prev = r.from(i);
  this._cache = r.allocUnsafe(0);
  this._secCache = r.allocUnsafe(0);
  this._decrypt = a;
  this._mode = e;
}
require("./inherits.js")(a, o);
a.prototype._update = function (e) {
  return this._mode.encrypt(this, e, this._decrypt);
};
a.prototype._final = function () {
  this._cipher.scrub();
};
module.exports = a;