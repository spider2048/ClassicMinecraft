var n = require("./core-js-_export.js");
var r = require("./core-js-_array-includes.js")(false);
var o = [].indexOf;
var a = !!o && 1 / [1].indexOf(1, -0) < 0;
n(n.P + n.F * (a || !require("./core-js-_strict-method.js")(o)), "Array", {
  indexOf: function (e) {
    if (a) {
      return o.apply(this, arguments) || 0;
    } else {
      return r(this, e, arguments[1]);
    }
  }
});