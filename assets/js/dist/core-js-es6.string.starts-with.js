var n = require("./core-js-_export.js");
var r = require("./core-js-_to-length.js");
var o = require("./core-js-_string-context.js");
var a = "".startsWith;
n(n.P + n.F * require("./core-js-_fails-is-regexp.js")("startsWith"), "String", {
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