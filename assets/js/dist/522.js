var n = require("./inherits.js");
var r = require("./safe-buffer.js").Buffer;
var o = require("./cipher-base.js");
var a = r.alloc(128);
var s = 64;
function c(e, t) {
  o.call(this, "digest");
  if (typeof t == "string") {
    t = r.from(t);
  }
  this._alg = e;
  this._key = t;
  if (t.length > s) {
    t = e(t);
  } else if (t.length < s) {
    t = r.concat([t, a], s);
  }
  var i = this._ipad = r.allocUnsafe(s);
  var n = this._opad = r.allocUnsafe(s);
  for (var c = 0; c < s; c++) {
    i[c] = t[c] ^ 54;
    n[c] = t[c] ^ 92;
  }
  this._hash = [i];
}
n(c, o);
c.prototype._update = function (e) {
  this._hash.push(e);
};
c.prototype._final = function () {
  var e = this._alg(r.concat(this._hash));
  return this._alg(r.concat([this._opad, e]));
};
module.exports = c;