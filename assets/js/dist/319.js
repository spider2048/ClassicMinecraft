var n = require("./0.js");
var r = require("./35.js");
var o = require("./20.js");
var a = require("./3.js");
var s = [].sort;
var c = [1, 2, 3];
n(n.P + n.F * (a(function () {
  c.sort(undefined);
}) || !a(function () {
  c.sort(null);
}) || !require("./26.js")(s)), "Array", {
  sort: function (e) {
    if (e === undefined) {
      return s.call(o(this));
    } else {
      return s.call(o(this), r(e));
    }
  }
});