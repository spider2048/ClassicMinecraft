var t = require("./process-browser.js");
if (!t.version || t.version.indexOf("v0.") === 0 || t.version.indexOf("v1.") === 0 && t.version.indexOf("v1.8.") !== 0) {
  module.exports = {
    nextTick: function (e, i, n, r) {
      if (typeof e != "function") {
        throw new TypeError("\"callback\" argument must be a function");
      }
      var o;
      var a;
      var s = arguments.length;
      switch (s) {
        case 0:
        case 1:
          return t.nextTick(e);
        case 2:
          return t.nextTick(function () {
            e.call(null, i);
          });
        case 3:
          return t.nextTick(function () {
            e.call(null, i, n);
          });
        case 4:
          return t.nextTick(function () {
            e.call(null, i, n, r);
          });
        default:
          o = new Array(s - 1);
          a = 0;
          while (a < o.length) {
            o[a++] = arguments[a];
          }
          return t.nextTick(function () {
            e.apply(null, o);
          });
      }
    }
  };
} else {
  module.exports = t;
}