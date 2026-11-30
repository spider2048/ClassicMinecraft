var n = require("./core-js-_export.js");
var r = require("./core-js-_to-iobject.js");
var o = require("./core-js-_to-integer.js");
var a = require("./core-js-_to-length.js");
var s = [].lastIndexOf;
var c = !!s && 1 / [1].lastIndexOf(1, -0) < 0;
n(n.P + n.F * (c || !require("./core-js-_strict-method.js")(s)), "Array", {
  lastIndexOf: function (e) {
    if (c) {
      return s.apply(this, arguments) || 0;
    }
    var t = r(this);
    var i = a(t.length);
    var n = i - 1;
    if (arguments.length > 1) {
      n = Math.min(n, o(arguments[1]));
    }
    if (n < 0) {
      n = i + n;
    }
    for (; n >= 0; n--) {
      if (n in t && t[n] === e) {
        return n || 0;
      }
    }
    return -1;
  }
});