var n = require("./0.js");
var r = require("./108.js")(false);
n(n.P, "String", {
  codePointAt: function (e) {
    return r(this, e);
  }
});