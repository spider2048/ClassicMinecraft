var n = require("./core-js-_export.js");
var r = require("./core-js-_to-length.js");
var o = require("./core-js-_string-context.js");
var a = "".endsWith;
n(n.P + n.F * require("./core-js-_fails-is-regexp.js")("endsWith"), "String", {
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