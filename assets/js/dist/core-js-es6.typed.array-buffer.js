var n = require("./core-js-_export.js");
var r = require("./core-js-_typed.js");
var o = require("./core-js-_typed-buffer.js");
var a = require("./core-js-_an-object.js");
var s = require("./core-js-_to-absolute-index.js");
var c = require("./core-js-_to-length.js");
var u = require("./core-js-_is-object.js");
var l = require("./core-js-_global.js").ArrayBuffer;
var h = require("./core-js-_species-constructor.js");
var f = o.ArrayBuffer;
var d = o.DataView;
var p = r.ABV && l.isView;
var m = f.prototype.slice;
var g = r.VIEW;
n(n.G + n.W + n.F * (l !== f), {
  ArrayBuffer: f
});
n(n.S + n.F * !r.CONSTR, "ArrayBuffer", {
  isView: function (e) {
    return p && p(e) || u(e) && g in e;
  }
});
n(n.P + n.U + n.F * require("./core-js-_fails.js")(function () {
  return !new f(2).slice(1, undefined).byteLength;
}), "ArrayBuffer", {
  slice: function (e, t) {
    if (m !== undefined && t === undefined) {
      return m.call(a(this), e);
    }
    var i = a(this).byteLength;
    for (var n = s(e, i), r = s(t === undefined ? i : t, i), o = new (h(this, f))(c(r - n)), u = new d(this), l = new d(o), p = 0; n < r;) {
      l.setUint8(p++, u.getUint8(n++));
    }
    return o;
  }
});
require("./core-js-_set-species.js")("ArrayBuffer");