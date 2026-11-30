var n = require("./core-js-_object-dp.js");
var r = require("./core-js-_export.js");
var o = require("./core-js-_an-object.js");
var a = require("./core-js-_to-primitive.js");
r(r.S + r.F * require("./core-js-_fails.js")(function () {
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