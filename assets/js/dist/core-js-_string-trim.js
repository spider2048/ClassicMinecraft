var n = require("./core-js-_export.js");
var r = require("./core-js-_defined.js");
var o = require("./core-js-_fails.js");
var a = require("./core-js-_string-ws.js");
var s = "[" + a + "]";
var c = RegExp("^" + s + s + "*");
var u = RegExp(s + s + "*$");
function l(e, t, i) {
  var r = {};
  var s = o(function () {
    return !!a[e]() || "ΓÇï┬à"[e]() != "ΓÇï┬à";
  });
  var c = r[e] = s ? t(h) : a[e];
  if (i) {
    r[i] = c;
  }
  n(n.P + n.F * s, "String", r);
}
var h = l.trim = function (e, t) {
  e = String(r(e));
  if (t & 1) {
    e = e.replace(c, "");
  }
  if (t & 2) {
    e = e.replace(u, "");
  }
  return e;
};
module.exports = l;