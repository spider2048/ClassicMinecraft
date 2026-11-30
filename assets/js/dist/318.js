var n = require("./0.js");
var r = require("./101.js");
var o = require("./36.js");
var a = require("./49.js");
var s = require("./10.js");
var c = [].slice;
n(n.P + n.F * require("./3.js")(function () {
  if (r) {
    c.call(r);
  }
}), "Array", {
  slice: function (e, t) {
    var i = s(this.length);
    var n = o(this);
    t = t === undefined ? i : t;
    if (n == "Array") {
      return c.call(this, e, t);
    }
    var r = a(e, i);
    var u = a(t, i);
    for (var l = s(u - r), h = new Array(l), f = 0; f < l; f++) {
      h[f] = n == "String" ? this.charAt(r + f) : this[r + f];
    }
    return h;
  }
});