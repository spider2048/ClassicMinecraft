var n = require("./core-js-_global.js");
var r = require("./core-js-_export.js");
var o = require("./core-js-_redefine.js");
var a = require("./core-js-_redefine-all.js");
var s = require("./core-js-_meta.js");
var c = require("./core-js-_for-of.js");
var u = require("./core-js-_an-instance.js");
var l = require("./core-js-_is-object.js");
var h = require("./core-js-_fails.js");
var f = require("./core-js-_iter-detect.js");
var d = require("./core-js-_set-to-string-tag.js");
var p = require("./core-js-_inherit-if-required.js");
module.exports = function (e, t, i, m, g, _) {
  var v = n[e];
  var y = v;
  var b = g ? "set" : "add";
  var E = y && y.prototype;
  var T = {};
  function A(e) {
    var t = E[e];
    o(E, e, e == "delete" ? function (e) {
      return (!_ || !!l(e)) && t.call(this, e === 0 ? 0 : e);
    } : e == "has" ? function (e) {
      return (!_ || !!l(e)) && t.call(this, e === 0 ? 0 : e);
    } : e == "get" ? function (e) {
      if (_ && !l(e)) {
        return undefined;
      } else {
        return t.call(this, e === 0 ? 0 : e);
      }
    } : e == "add" ? function (e) {
      t.call(this, e === 0 ? 0 : e);
      return this;
    } : function (e, i) {
      t.call(this, e === 0 ? 0 : e, i);
      return this;
    });
  }
  if (typeof y == "function" && (_ || E.forEach && !h(function () {
    new y().entries().next();
  }))) {
    var x = new y();
    var S = x[b](_ ? {} : -0, 1) != x;
    var C = h(function () {
      x.has(1);
    });
    var P = f(function (e) {
      new y(e);
    });
    var R = !_ && h(function () {
      var e = new y();
      for (var t = 5; t--;) {
        e[b](t, t);
      }
      return !e.has(-0);
    });
    if (!P) {
      (y = t(function (t, i) {
        u(t, y, e);
        var n = p(new v(), t, y);
        if (i != null) {
          c(i, g, n[b], n);
        }
        return n;
      })).prototype = E;
      E.constructor = y;
    }
    if (C || R) {
      A("delete");
      A("has");
      if (g) {
        A("get");
      }
    }
    if (R || S) {
      A(b);
    }
    if (_ && E.clear) {
      delete E.clear;
    }
  } else {
    y = m.getConstructor(t, e, g, b);
    a(y.prototype, i);
    s.NEED = true;
  }
  d(y, e);
  T[e] = y;
  r(r.G + r.W + r.F * (y != v), T);
  if (!_) {
    m.setStrong(y, e, g);
  }
  return y;
};