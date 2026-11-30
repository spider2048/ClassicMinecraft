var n = require("./5.js");
var r = require("./22.js");
var o = require("./36.js");
var a = require("./104.js");
var s = require("./39.js");
var c = require("./3.js");
var u = require("./51.js").f;
var l = require("./29.js").f;
var h = require("./12.js").f;
var f = require("./76.js").trim;
var d = n.Number;
var p = d;
var m = d.prototype;
var g = o(require("./50.js")(m)) == "Number";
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
  for (var b = require("./13.js") ? u(p) : "MAX_VALUE,MIN_VALUE,NaN,NEGATIVE_INFINITY,POSITIVE_INFINITY,EPSILON,isFinite,isInteger,isNaN,isSafeInteger,MAX_SAFE_INTEGER,MIN_SAFE_INTEGER,parseFloat,parseInt,isInteger".split(","), E = 0; b.length > E; E++) {
    if (r(p, y = b[E]) && !r(d, y)) {
      h(d, y, l(p, y));
    }
  }
  d.prototype = m;
  m.constructor = d;
  require("./19.js")(n, "Number", d);
}