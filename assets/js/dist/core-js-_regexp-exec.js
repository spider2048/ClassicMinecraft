var n;
var r;
var o = require("./core-js-_flags.js");
var a = RegExp.prototype.exec;
var s = String.prototype.replace;
var c = a;
n = /a/;
r = /b*/g;
a.call(n, "a");
a.call(r, "a");
var u = n.lastIndex !== 0 || r.lastIndex !== 0;
var l = /()??/.exec("")[1] !== undefined;
if (u || l) {
  c = function (e) {
    var t;
    var i;
    var n;
    var r;
    var c = this;
    if (l) {
      i = new RegExp("^" + c.source + "$(?!\\s)", o.call(c));
    }
    if (u) {
      t = c.lastIndex;
    }
    n = a.call(c, e);
    if (u && n) {
      c.lastIndex = c.global ? n.index + n[0].length : t;
    }
    if (l && n && n.length > 1) {
      s.call(n[0], i, function () {
        for (r = 1; r < arguments.length - 2; r++) {
          if (arguments[r] === undefined) {
            n[r] = undefined;
          }
        }
      });
    }
    return n;
  };
}
module.exports = c;