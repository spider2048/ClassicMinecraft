var n = require("./0.js");
var r = require("./29.js").f;
var o = require("./4.js");
n(n.S, "Reflect", {
  deleteProperty: function (e, t) {
    var i = r(o(e), t);
    return (!i || !!i.configurable) && delete e[t];
  }
});