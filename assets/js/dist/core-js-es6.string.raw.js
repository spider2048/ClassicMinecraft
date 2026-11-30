var n = require("./0.js");
var r = require("./core-js-_to-iobject.js");
var o = require("./10.js");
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