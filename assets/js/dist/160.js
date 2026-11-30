var n = require("./core-js-_a-function.js");
function r(e) {
  var t;
  var i;
  this.promise = new e(function (e, n) {
    if (t !== undefined || i !== undefined) {
      throw TypeError("Bad Promise constructor");
    }
    t = e;
    i = n;
  });
  this.resolve = n(t);
  this.reject = n(i);
}
module.exports.f = function (e) {
  return new r(e);
};