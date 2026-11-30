var n = require("./0.js");
var r = require("./10.js");
var o = require("./110.js");
var a = "".endsWith;
n(n.P + n.F * require("./112.js")("endsWith"), "String", {
  endsWith: function (e) {
    var t = o(this, e, "endsWith");
    var i = arguments.length > 1 ? arguments[1] : undefined;
    var n = r(t.length);
    var s = i === undefined ? n : Math.min(r(i), n);
    var c = String(e);
    if (a) {
      return a.call(t, c, s);
    } else {
      return t.slice(s - c.length, s) === c;
    }
  }
});