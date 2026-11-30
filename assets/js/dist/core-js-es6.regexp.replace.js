var n = require("./core-js-_an-object.js");
var r = require("./core-js-_to-object.js");
var o = require("./core-js-_to-length.js");
var a = require("./core-js-_to-integer.js");
var s = require("./core-js-_advance-string-index.js");
var c = require("./core-js-_regexp-exec-abstract.js");
var u = Math.max;
var l = Math.min;
var h = Math.floor;
var f = /\$([$&`']|\d\d?|<[^>]*>)/g;
var d = /\$([$&`']|\d\d?)/g;
require("./core-js-_fix-re-wks.js")("replace", 2, function (e, t, i, p) {
  return [function (n, r) {
    var o = e(this);
    var a = n == null ? undefined : n[t];
    if (a !== undefined) {
      return a.call(n, o, r);
    } else {
      return i.call(String(o), n, r);
    }
  }, function (e, t) {
    var r = p(i, e, this, t);
    if (r.done) {
      return r.value;
    }
    var h = n(e);
    var f = String(this);
    var d = typeof t == "function";
    if (!d) {
      t = String(t);
    }
    var g = h.global;
    if (g) {
      var _ = h.unicode;
      h.lastIndex = 0;
    }
    var v = [];
    while (true) {
      var y = c(h, f);
      if (y === null) {
        break;
      }
      v.push(y);
      if (!g) {
        break;
      }
      if (String(y[0]) === "") {
        h.lastIndex = s(f, o(h.lastIndex), _);
      }
    }
    var b;
    var E = "";
    var T = 0;
    for (var A = 0; A < v.length; A++) {
      y = v[A];
      var x = String(y[0]);
      var S = u(l(a(y.index), f.length), 0);
      var C = [];
      for (var P = 1; P < y.length; P++) {
        C.push((b = y[P]) === undefined ? b : String(b));
      }
      var R = y.groups;
      if (d) {
        var M = [x].concat(C, S, f);
        if (R !== undefined) {
          M.push(R);
        }
        var O = String(t.apply(undefined, M));
      } else {
        O = m(x, f, S, C, R, t);
      }
      if (S >= T) {
        E += f.slice(T, S) + O;
        T = S + x.length;
      }
    }
    return E + f.slice(T);
  }];
  function m(e, t, n, o, a, s) {
    var c = n + e.length;
    var u = o.length;
    var l = d;
    if (a !== undefined) {
      a = r(a);
      l = f;
    }
    return i.call(s, l, function (i, r) {
      var s;
      switch (r.charAt(0)) {
        case "$":
          return "$";
        case "&":
          return e;
        case "`":
          return t.slice(0, n);
        case "'":
          return t.slice(c);
        case "<":
          s = a[r.slice(1, -1)];
          break;
        default:
          var l = +r;
          if (l === 0) {
            return r;
          }
          if (l > u) {
            var f = h(l / 10);
            if (f === 0) {
              return r;
            } else if (f <= u) {
              if (o[f - 1] === undefined) {
                return r.charAt(1);
              } else {
                return o[f - 1] + r.charAt(1);
              }
            } else {
              return r;
            }
          }
          s = o[l - 1];
      }
      if (s === undefined) {
        return "";
      } else {
        return s;
      }
    });
  }
});