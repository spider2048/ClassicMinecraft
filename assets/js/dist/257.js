var n = require("./0.js");
var r = require("./core-js-_fails.js");
var o = require("./149.js");
var a = 1 .toPrecision;
n(n.P + n.F * (r(function () {
  return a.call(1, undefined) !== "1";
}) || !r(function () {
  a.call({});
})), "Number", {
  toPrecision: function (e) {
    var t = o(this, "Number#toPrecision: incorrect invocation!");
    if (e === undefined) {
      return a.call(t);
    } else {
      return a.call(t, e);
    }
  }
});