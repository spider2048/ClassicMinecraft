var n = require("./0.js");
var r = require("./166.js");
var o = require("./82.js");
n(n.P + n.F * /Version\/10\.\d+(\.\d+)? Safari\//.test(o), "String", {
  padStart: function (e) {
    return r(this, e, arguments.length > 1 ? arguments[1] : undefined, true);
  }
});