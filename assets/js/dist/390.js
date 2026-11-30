var n = require("./core-js-_global.js");
var r = require("./0.js");
var o = require("./82.js");
var a = [].slice;
var s = /MSIE .\./.test(o);
function c(e) {
  return function (t, i) {
    var n = arguments.length > 2;
    var r = !!n && a.call(arguments, 2);
    return e(n ? function () {
      (typeof t == "function" ? t : Function(t)).apply(this, r);
    } : t, i);
  };
}
r(r.G + r.B + r.F * s, {
  setTimeout: c(n.setTimeout),
  setInterval: c(n.setInterval)
});