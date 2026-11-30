var n = require("./core-js-_export.js");
var r = require("./core-js-_array-reduce.js");
n(n.P + n.F * !require("./core-js-_strict-method.js")([].reduce, true), "Array", {
  reduce: function (e) {
    return r(this, e, arguments.length, arguments[1], false);
  }
});