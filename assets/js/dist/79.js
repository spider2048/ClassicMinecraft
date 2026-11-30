function n(e) {
  return (n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
var r = require("./core-js-_classof.js");
var o = RegExp.prototype.exec;
module.exports = function (e, t) {
  var i = e.exec;
  if (typeof i == "function") {
    var a = i.call(e, t);
    if (n(a) !== "object") {
      throw new TypeError("RegExp exec method returned something other than an Object or null");
    }
    return a;
  }
  if (r(e) !== "RegExp") {
    throw new TypeError("RegExp#exec called on incompatible receiver");
  }
  return o.call(e, t);
};