var n = require("./5.js");
var r = require("./23.js");
var o = require("./22.js");
var a = require("./46.js")("src");
var s = Function.toString;
var c = ("" + s).split("toString");
require("./14.js").inspectSource = function (e) {
  return s.call(e);
};
(module.exports = function (e, t, i, s) {
  var u = typeof i == "function";
  if (u) {
    if (!o(i, "name")) {
      r(i, "name", t);
    }
  }
  if (e[t] !== i) {
    if (u) {
      if (!o(i, a)) {
        r(i, a, e[t] ? "" + e[t] : c.join(String(t)));
      }
    }
    if (e === n) {
      e[t] = i;
    } else if (s) {
      if (e[t]) {
        e[t] = i;
      } else {
        r(e, t, i);
      }
    } else {
      delete e[t];
      r(e, t, i);
    }
  }
})(Function.prototype, "toString", function () {
  return typeof this == "function" && this[a] || s.call(this);
});