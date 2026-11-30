var n = require("./29.js");
var r = require("./52.js");
var o = require("./22.js");
var a = require("./0.js");
var s = require("./6.js");
var c = require("./4.js");
a(a.S, "Reflect", {
  get: function e(t, i) {
    var a;
    var u;
    var l = arguments.length < 3 ? t : arguments[2];
    if (c(t) === l) {
      return t[i];
    } else if (a = n.f(t, i)) {
      if (o(a, "value")) {
        return a.value;
      } else if (a.get !== undefined) {
        return a.get.call(l);
      } else {
        return undefined;
      }
    } else if (s(u = r(t))) {
      return e(u, i, l);
    } else {
      return undefined;
    }
  }
});