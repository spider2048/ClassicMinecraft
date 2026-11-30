var n = require("./core-js-_export.js");
var r = require("./31.js")(6);
var o = "findIndex";
var a = true;
if (o in []) {
  Array(1)[o](function () {
    a = false;
  });
}
n(n.P + n.F * a, "Array", {
  findIndex: function (e) {
    return r(this, e, arguments.length > 1 ? arguments[1] : undefined);
  }
});
require("./58.js")(o);