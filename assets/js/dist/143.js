var n = require("./core-js-_object-keys.js");
var r = require("./core-js-_object-gops.js");
var o = require("./core-js-_object-pie.js");
var a = require("./core-js-_to-object.js");
var s = require("./core-js-_iobject.js");
var c = Object.assign;
module.exports = !c || require("./core-js-_fails.js")(function () {
  var e = {};
  var t = {};
  var i = Symbol();
  var n = "abcdefghijklmnopqrst";
  e[i] = 7;
  n.split("").forEach(function (e) {
    t[e] = e;
  });
  return c({}, e)[i] != 7 || Object.keys(c({}, t)).join("") != n;
}) ? function (e, t) {
  var i = a(e);
  for (var c = arguments.length, u = 1, l = r.f, h = o.f; c > u;) {
    var f;
    var d = s(arguments[u++]);
    var p = l ? n(d).concat(l(d)) : n(d);
    for (var m = p.length, g = 0; m > g;) {
      if (h.call(d, f = p[g++])) {
        i[f] = d[f];
      }
    }
  }
  return i;
} : c;