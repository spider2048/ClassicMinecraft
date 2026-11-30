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
if (i(window.performance) === "object") {
  if (window.performance.now) {
    module.exports = function () {
      return window.performance.now();
    };
  } else if (window.performance.webkitNow) {
    module.exports = function () {
      return window.performance.webkitNow();
    };
  }
} else if (Date.now) {
  module.exports = Date.now;
} else {
  module.exports = function () {
    return new Date().getTime();
  };
}