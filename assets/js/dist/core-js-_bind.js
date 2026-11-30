var n = require("./core-js-_a-function.js");
var r = require("./core-js-_is-object.js");
var o = require("./core-js-_invoke.js");
var a = [].slice;
var s = {};
module.exports = Function.bind || function (e) {
  var t = n(this);
  var i = a.call(arguments, 1);
  var c = function n() {
    var r = i.concat(a.call(arguments));
    if (this instanceof n) {
      return function (e, t, i) {
        if (!(t in s)) {
          var n = [];
          for (var r = 0; r < t; r++) {
            n[r] = "a[" + r + "]";
          }
          s[t] = Function("F,a", "return new F(" + n.join(",") + ")");
        }
        return s[t](e, i);
      }(t, r.length, r);
    } else {
      return o(t, r, e);
    }
  };
  if (r(t.prototype)) {
    c.prototype = t.prototype;
  }
  return c;
};