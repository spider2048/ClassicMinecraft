var n = require("./0.js");
var r = require("./101.js");
var o = require("./core-js-_cof.js");
var a = require("./core-js-_to-length.js");
var s = require("./10.js");
var c = [].slice;
n(n.P + n.F * require("./core-js-_fails.js")(function () {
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