var n = require("./0.js");
var r = require("./114.js");
n(n.S + n.F * require("./core-js-_fails.js")(function () {
  function e() {}
  return !(Array.of.call(e) instanceof e);
}), "Array", {
  of: function () {
    for (var e = 0, t = arguments.length, i = new (typeof this == "function" ? this : Array)(t); t > e;) {
      r(i, e, arguments[e++]);
    }
    i.length = t;
    return i;
  }
});