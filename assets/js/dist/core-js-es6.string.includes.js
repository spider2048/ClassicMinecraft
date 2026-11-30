var n = require("./core-js-_export.js");
var r = require("./core-js-_string-context.js");
n(n.P + n.F * require("./112.js")("includes"), "String", {
  includes: function (e) {
    return !!~r(this, e, "includes").indexOf(e, arguments.length > 1 ? arguments[1] : undefined);
  }
});