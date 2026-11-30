var n = require("./core-js-_export.js");
var r = require("./core-js-_to-absolute-index.js");
var o = String.fromCharCode;
var a = String.fromCodePoint;
n(n.S + n.F * (!!a && a.length != 1), "String", {
  fromCodePoint: function (e) {
    var t;
    var i = [];
    for (var n = arguments.length, a = 0; n > a;) {
      t = +arguments[a++];
      if (r(t, 1114111) !== t) {
        throw RangeError(t + " is not a valid code point");
      }
      i.push(t < 65536 ? o(t) : o(55296 + ((t -= 65536) >> 10), t % 1024 + 56320));
    }
    return i.join("");
  }
});