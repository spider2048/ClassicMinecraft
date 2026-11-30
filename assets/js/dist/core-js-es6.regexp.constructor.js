var n = require("./core-js-_global.js");
var r = require("./core-js-_inherit-if-required.js");
var o = require("./core-js-_object-dp.js").f;
var a = require("./core-js-_object-gopn.js").f;
var s = require("./core-js-_is-regexp.js");
var c = require("./core-js-_flags.js");
var u = n.RegExp;
var l = u;
var h = u.prototype;
var f = /a/g;
var d = /a/g;
var p = new u(f) !== f;
if (require("./core-js-_descriptors.js") && (!p || require("./core-js-_fails.js")(function () {
  d[require("./core-js-_wks.js")("match")] = false;
  return u(f) != f || u(d) == d || u(f, "i") != "/a/i";
}))) {
  u = function (e, t) {
    var i = this instanceof u;
    var n = s(e);
    var o = t === undefined;
    if (!i && n && e.constructor === u && o) {
      return e;
    } else {
      return r(p ? new l(n && !o ? e.source : e, t) : l((n = e instanceof u) ? e.source : e, n && o ? c.call(e) : t), i ? this : h, u);
    }
  };
  var m = function (e) {
    if (!(e in u)) {
      o(u, e, {
        configurable: true,
        get: function () {
          return l[e];
        },
        set: function (t) {
          l[e] = t;
        }
      });
    }
  };
  for (var g = a(l), _ = 0; g.length > _;) {
    m(g[_++]);
  }
  h.constructor = u;
  u.prototype = h;
  require("./core-js-_redefine.js")(n, "RegExp", u);
}
require("./core-js-_set-species.js")("RegExp");