var n = require("./core-js-_object-gopd.js");
var r = require("./core-js-_object-gpo.js");
var o = require("./core-js-_has.js");
var a = require("./core-js-_export.js");
var s = require("./core-js-_is-object.js");
var c = require("./core-js-_an-object.js");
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