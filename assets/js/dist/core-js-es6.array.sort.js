var n = require("./core-js-_export.js");
var r = require("./core-js-_a-function.js");
var o = require("./core-js-_to-object.js");
var a = require("./core-js-_fails.js");
var s = [].sort;
var c = [1, 2, 3];
n(n.P + n.F * (a(function () {
  c.sort(undefined);
}) || !a(function () {
  c.sort(null);
}) || !require("./core-js-_strict-method.js")(s)), "Array", {
  sort: function (e) {
    if (e === undefined) {
      return s.call(o(this));
    } else {
      return s.call(o(this), r(e));
    }
  }
});