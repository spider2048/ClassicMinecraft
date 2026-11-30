var n = require("./0.js");
var r = require("./110.js");
n(n.P + n.F * require("./112.js")("includes"), "String", {
  includes: function (e) {
    return !!~r(this, e, "includes").indexOf(e, arguments.length > 1 ? arguments[1] : undefined);
  }
});