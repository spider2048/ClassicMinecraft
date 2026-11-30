var n = require("./core-js-_global.js");
var r = require("./core-js-_has.js");
var o = require("./core-js-_cof.js");
var a = require("./core-js-_inherit-if-required.js");
var s = require("./core-js-_to-primitive.js");
var c = require("./core-js-_fails.js");
var u = require("./core-js-_object-gopn.js").f;
var l = require("./core-js-_object-gopd.js").f;
var h = require("./core-js-_object-dp.js").f;
var f = require("./core-js-_string-trim.js").trim;
var d = n.Number;
var p = d;
var m = d.prototype;
var g = o(require("./core-js-_object-create.js")(m)) == "Number";
var _ = "trim" in String.prototype;
function v(e) {
  var t = s(e, false);
  if (typeof t == "string" && t.length > 2) {
    var i;
    var n;
    var r;
    var o = (t = _ ? t.trim() : f(t, 3)).charCodeAt(0);
    if (o === 43 || o === 45) {
      if ((i = t.charCodeAt(2)) === 88 || i === 120) {
        return NaN;
      }
    } else if (o === 48) {
      switch (t.charCodeAt(1)) {
        case 66:
        case 98:
          n = 2;
          r = 49;
          break;
        case 79:
        case 111:
          n = 8;
          r = 55;
          break;
        default:
          return +t;
      }
      var a;
      var c = t.slice(2);
      for (var u = 0, l = c.length; u < l; u++) {
        if ((a = c.charCodeAt(u)) < 48 || a > r) {
          return NaN;
        }
      }
      return parseInt(c, n);
    }
  }
  return +t;
}
if (!d(" 0o1") || !d("0b1") || d("+0x1")) {
  d = function (e) {
    var t = arguments.length < 1 ? 0 : e;
    var i = this;
    if (i instanceof d && (g ? c(function () {
      m.valueOf.call(i);
    }) : o(i) != "Number")) {
      return a(new p(v(t)), i, d);
    } else {
      return v(t);
    }
  };
  var y;
  for (var b = require("./core-js-_descriptors.js") ? u(p) : "MAX_VALUE,MIN_VALUE,NaN,NEGATIVE_INFINITY,POSITIVE_INFINITY,EPSILON,isFinite,isInteger,isNaN,isSafeInteger,MAX_SAFE_INTEGER,MIN_SAFE_INTEGER,parseFloat,parseInt,isInteger".split(","), E = 0; b.length > E; E++) {
    if (r(p, y = b[E]) && !r(d, y)) {
      h(d, y, l(p, y));
    }
  }
  d.prototype = m;
  m.constructor = d;
  require("./core-js-_redefine.js")(n, "Number", d);
}