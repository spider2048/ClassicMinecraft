var n = require("./0.js");
var r = require("./31.js")(0);
var o = require("./26.js")([].forEach, true);
n(n.P + n.F * !o, "Array", {
  forEach: function (e) {
    return r(this, e, arguments[1]);
  }
});