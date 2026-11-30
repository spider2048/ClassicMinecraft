var n = require("./core-js-_ctx.js");
var r = require("./core-js-_export.js");
var o = require("./core-js-_to-object.js");
var a = require("./core-js-_iter-call.js");
var s = require("./core-js-_is-array-iter.js");
var c = require("./core-js-_to-length.js");
var u = require("./core-js-_create-property.js");
var l = require("./core-js-core.get-iterator-method.js");
r(r.S + r.F * !require("./core-js-_iter-detect.js")(function (e) {
  Array.from(e);
}), "Array", {
  from: function (e) {
    var t;
    var i;
    var r;
    var h;
    var f = o(e);
    var d = typeof this == "function" ? this : Array;
    var p = arguments.length;
    var m = p > 1 ? arguments[1] : undefined;
    var g = m !== undefined;
    var _ = 0;
    var v = l(f);
    if (g) {
      m = n(m, p > 2 ? arguments[2] : undefined, 2);
    }
    if (v == null || d == Array && s(v)) {
      for (i = new d(t = c(f.length)); t > _; _++) {
        u(i, _, g ? m(f[_], _) : f[_]);
      }
    } else {
      h = v.call(f);
      i = new d();
      for (; !(r = h.next()).done; _++) {
        u(i, _, g ? a(h, m, [r.value, _], true) : r.value);
      }
    }
    i.length = _;
    return i;
  }
});