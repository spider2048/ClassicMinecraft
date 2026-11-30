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
var r = require("./core-js-_to-iobject.js");
var o = require("./core-js-_object-gopn.js").f;
var a = {}.toString;
var s = (typeof window == "undefined" ? "undefined" : n(window)) == "object" && window && Object.getOwnPropertyNames ? Object.getOwnPropertyNames(window) : [];
module.exports.f = function (e) {
  if (s && a.call(e) == "[object Window]") {
    return function (e) {
      try {
        return o(e);
      } catch (e) {
        return s.slice();
      }
    }(e);
  } else {
    return o(r(e));
  }
};