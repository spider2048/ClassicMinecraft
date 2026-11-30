var n = require("./core-js-_export.js");
var r = require("./core-js-_create-property.js");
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