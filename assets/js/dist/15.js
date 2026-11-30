function i(e) {
  return (i = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
var n;
n = function () {
  return this;
}();
try {
  n = n || new Function("return this")();
} catch (e) {
  if ((typeof window == "undefined" ? "undefined" : i(window)) === "object") {
    n = window;
  }
}
module.exports = n;