var n;
var r = require("./core-js-_array-methods.js")(0);
var o = require("./core-js-_redefine.js");
var a = require("./core-js-_meta.js");
var s = require("./core-js-_object-assign.js");
var c = require("./core-js-_collection-weak.js");
var u = require("./core-js-_is-object.js");
var l = require("./core-js-_fails.js");
var h = require("./core-js-_validate-collection.js");
var f = a.getWeak;
var d = Object.isExtensible;
var p = c.ufstore;
var m = {};
function g(e) {
  return function () {
    return e(this, arguments.length > 0 ? arguments[0] : undefined);
  };
}
var _ = {
  get: function (e) {
    if (u(e)) {
      var t = f(e);
      if (t === true) {
        return p(h(this, "WeakMap")).get(e);
      } else if (t) {
        return t[this._i];
      } else {
        return undefined;
      }
    }
  },
  set: function (e, t) {
    return c.def(h(this, "WeakMap"), e, t);
  }
};
var v = module.exports = require("./core-js-_collection.js")("WeakMap", g, _, c, true, true);
if (l(function () {
  return new v().set((Object.freeze || Object)(m), 7).get(m) != 7;
})) {
  s((n = c.getConstructor(g, "WeakMap")).prototype, _);
  a.NEED = true;
  r(["delete", "has", "get", "set"], function (e) {
    var t = v.prototype;
    var i = t[e];
    o(t, e, function (t, r) {
      if (u(t) && !d(t)) {
        this._f ||= new n();
        var o = this._f[e](t, r);
        if (e == "set") {
          return this;
        } else {
          return o;
        }
      }
      return i.call(this, t, r);
    });
  });
}