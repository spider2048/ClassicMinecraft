var n = require("./core-js-_global.js");
var r = require("./core-js-_core.js");
var o = require("./core-js-_hide.js");
var a = require("./core-js-_redefine.js");
var s = require("./core-js-_ctx.js");
var c = function e(t, i, c) {
  var u;
  var l;
  var h;
  var f;
  var d = t & e.F;
  var p = t & e.G;
  var m = t & e.P;
  var g = t & e.B;
  var _ = p ? n : t & e.S ? n[i] ||= {} : (n[i] || {}).prototype;
  var v = p ? r : r[i] ||= {};
  var y = v.prototype ||= {};
  if (p) {
    c = i;
  }
  for (u in c) {
    h = ((l = !d && _ && _[u] !== undefined) ? _ : c)[u];
    f = g && l ? s(h, n) : m && typeof h == "function" ? s(Function.call, h) : h;
    if (_) {
      a(_, u, h, t & e.U);
    }
    if (v[u] != h) {
      o(v, u, f);
    }
    if (m && y[u] != h) {
      y[u] = h;
    }
  }
};
n.core = r;
c.F = 1;
c.G = 2;
c.S = 4;
c.P = 8;
c.B = 16;
c.W = 32;
c.U = 64;
c.R = 128;
module.exports = c;