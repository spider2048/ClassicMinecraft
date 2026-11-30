var n = require("./12.js");
var r = require("./0.js");
var o = require("./4.js");
var a = require("./39.js");
r(r.S + r.F * require("./3.js")(function () {
  Reflect.defineProperty(n.f({}, 1, {
    value: 1
  }), 1, {
    value: 2
  });
}), "Reflect", {
  defineProperty: function (e, t, i) {
    o(e);
    t = a(t, true);
    o(i);
    try {
      n.f(e, t, i);
      return true;
    } catch (e) {
      return false;
    }
  }
});