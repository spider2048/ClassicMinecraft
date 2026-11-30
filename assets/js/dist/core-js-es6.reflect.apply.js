var n = require("./core-js-_export.js");
var r = require("./core-js-_a-function.js");
var o = require("./core-js-_an-object.js");
var a = (require("./core-js-_global.js").Reflect || {}).apply;
var s = Function.apply;
n(n.S + n.F * !require("./core-js-_fails.js")(function () {
  a(function () {});
}), "Reflect", {
  apply: function (e, t, i) {
    var n = r(e);
    var c = o(i);
    if (a) {
      return a(n, t, c);
    } else {
      return s.call(n, t, c);
    }
  }
});