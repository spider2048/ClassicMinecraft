var n = require("./core-js-_export.js");
var r = require("./core-js-_to-iobject.js");
var o = require("./core-js-_to-length.js");
n(n.S, "String", {
  raw: function (e) {
    var t = r(e.raw);
    for (var i = o(t.length), n = arguments.length, a = [], s = 0; i > s;) {
      a.push(String(t[s++]));
      if (s < n) {
        a.push(String(arguments[s]));
      }
    }
    return a.join("");
  }
});