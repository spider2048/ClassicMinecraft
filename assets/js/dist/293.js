var n = require("./0.js");
var r = require("./10.js");
var o = require("./110.js");
var a = "".startsWith;
n(n.P + n.F * require("./112.js")("startsWith"), "String", {
  startsWith: function (e) {
    var t = o(this, e, "startsWith");
    var i = r(Math.min(arguments.length > 1 ? arguments[1] : undefined, t.length));
    var n = String(e);
    if (a) {
      return a.call(t, n, i);
    } else {
      return t.slice(i, i + n.length) === n;
    }
  }
});