var n = require("./core-js-_object-dp.js");
var r = require("./core-js-_object-gopd.js");
var o = require("./core-js-_object-gpo.js");
var a = require("./core-js-_has.js");
var s = require("./core-js-_export.js");
var c = require("./core-js-_property-desc.js");
var u = require("./core-js-_an-object.js");
var l = require("./core-js-_is-object.js");
s(s.S, "Reflect", {
  set: function e(t, i, s) {
    var h;
    var f;
    var d = arguments.length < 4 ? t : arguments[3];
    var p = r.f(u(t), i);
    if (!p) {
      if (l(f = o(t))) {
        return e(f, i, s, d);
      }
      p = c(0);
    }
    if (a(p, "value")) {
      if (p.writable === false || !l(d)) {
        return false;
      }
      if (h = r.f(d, i)) {
        if (h.get || h.set || h.writable === false) {
          return false;
        }
        h.value = s;
        n.f(d, i, h);
      } else {
        n.f(d, i, c(0, s));
      }
      return true;
    }
    return p.set !== undefined && (p.set.call(d, s), true);
  }
});