var n = require("./core-js-_export.js");
var r = require("./core-js-_string-pad.js");
var o = require("./core-js-_user-agent.js");
n(n.P + n.F * /Version\/10\.\d+(\.\d+)? Safari\//.test(o), "String", {
  padStart: function (e) {
    return r(this, e, arguments.length > 1 ? arguments[1] : undefined, true);
  }
});