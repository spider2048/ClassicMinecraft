var n = require("./core-js-_export.js");
var r = require("./31.js")(5);
var o = true;
if ("find" in []) {
  Array(1).find(function () {
    o = false;
  });
}
n(n.P + n.F * o, "Array", {
  find: function (e) {
    return r(this, e, arguments.length > 1 ? arguments[1] : undefined);
  }
});
require("./58.js")("find");