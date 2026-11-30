var n = require("./0.js");
var r = require("./35.js");
var o = require("./4.js");
var a = (require("./5.js").Reflect || {}).apply;
var s = Function.apply;
n(n.S + n.F * !require("./3.js")(function () {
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