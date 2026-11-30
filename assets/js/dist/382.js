var n = require("./0.js");
var r = require("./165.js");
var o = require("./core-js-_to-iobject.js");
var a = require("./29.js");
var s = require("./114.js");
n(n.S, "Object", {
  getOwnPropertyDescriptors: function (e) {
    var t;
    var i;
    var n = o(e);
    var c = a.f;
    for (var u = r(n), l = {}, h = 0; u.length > h;) {
      if ((i = c(n, t = u[h++])) !== undefined) {
        s(l, t, i);
      }
    }
    return l;
  }
});