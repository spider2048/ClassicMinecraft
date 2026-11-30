var n = require("./inherits.js");
var r = require("./create-hash-md5.js");
var o = require("./ripemd160.js");
var a = require("./sha.js-index.js");
var s = require("./cipher-base.js");
function c(e) {
  s.call(this, "digest");
  this._hash = e;
}
n(c, s);
c.prototype._update = function (e) {
  this._hash.update(e);
};
c.prototype._final = function () {
  return this._hash.digest();
};
module.exports = function (e) {
  if ((e = e.toLowerCase()) === "md5") {
    return new r();
  } else if (e === "rmd160" || e === "ripemd160") {
    return new o();
  } else {
    return new c(a(e));
  }
};