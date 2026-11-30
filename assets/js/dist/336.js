var n = require("./5.js");
var r = require("./104.js");
var o = require("./12.js").f;
var a = require("./51.js").f;
var s = require("./111.js");
var c = require("./78.js");
var u = n.RegExp;
var l = u;
var h = u.prototype;
var f = /a/g;
var d = /a/g;
var p = new u(f) !== f;
if (require("./13.js") && (!p || require("./3.js")(function () {
  d[require("./8.js")("match")] = false;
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
  require("./19.js")(n, "RegExp", u);
}
require("./59.js")("RegExp");