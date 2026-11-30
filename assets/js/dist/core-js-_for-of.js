var n = require("./core-js-_ctx.js");
var r = require("./core-js-_iter-call.js");
var o = require("./core-js-_is-array-iter.js");
var a = require("./core-js-_an-object.js");
var s = require("./core-js-_to-length.js");
var c = require("./core-js-core.get-iterator-method.js");
var u = {};
var l = {};
(exports = module.exports = function (e, t, i, h, f) {
  var d;
  var p;
  var m;
  var g;
  var _ = f ? function () {
    return e;
  } : c(e);
  var v = n(i, h, t ? 2 : 1);
  var y = 0;
  if (typeof _ != "function") {
    throw TypeError(e + " is not iterable!");
  }
  if (o(_)) {
    for (d = s(e.length); d > y; y++) {
      if ((g = t ? v(a(p = e[y])[0], p[1]) : v(e[y])) === u || g === l) {
        return g;
      }
    }
  } else {
    for (m = _.call(e); !(p = m.next()).done;) {
      if ((g = r(m, v, p.value, t)) === u || g === l) {
        return g;
      }
    }
  }
}).BREAK = u;
exports.RETURN = l;