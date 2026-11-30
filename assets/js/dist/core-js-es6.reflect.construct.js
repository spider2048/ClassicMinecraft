var n = require("./core-js-_export.js");
var r = require("./core-js-_object-create.js");
var o = require("./core-js-_a-function.js");
var a = require("./core-js-_an-object.js");
var s = require("./core-js-_is-object.js");
var c = require("./core-js-_fails.js");
var u = require("./core-js-_bind.js");
var l = (require("./core-js-_global.js").Reflect || {}).construct;
var h = c(function () {
  function e() {}
  return !(l(function () {}, [], e) instanceof e);
});
var f = !c(function () {
  l(function () {});
});
n(n.S + n.F * (h || f), "Reflect", {
  construct: function (e, t) {
    o(e);
    a(t);
    var i = arguments.length < 3 ? e : o(arguments[2]);
    if (f && !h) {
      return l(e, t, i);
    }
    if (e == i) {
      switch (t.length) {
        case 0:
          return new e();
        case 1:
          return new e(t[0]);
        case 2:
          return new e(t[0], t[1]);
        case 3:
          return new e(t[0], t[1], t[2]);
        case 4:
          return new e(t[0], t[1], t[2], t[3]);
      }
      var n = [null];
      n.push.apply(n, t);
      return new (u.apply(e, n))();
    }
    var c = i.prototype;
    var d = r(s(c) ? c : Object.prototype);
    var p = Function.apply.call(e, d, t);
    if (s(p)) {
      return p;
    } else {
      return d;
    }
  }
});