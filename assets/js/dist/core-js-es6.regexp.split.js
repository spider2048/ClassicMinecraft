var n = require("./core-js-_is-regexp.js");
var r = require("./core-js-_an-object.js");
var o = require("./core-js-_species-constructor.js");
var a = require("./core-js-_advance-string-index.js");
var s = require("./core-js-_to-length.js");
var c = require("./core-js-_regexp-exec-abstract.js");
var u = require("./core-js-_regexp-exec.js");
var l = Math.min;
var h = [].push;
var f = !!function () {
  try {
    return new RegExp("x", "y");
  } catch (e) {}
}();
require("./core-js-_fix-re-wks.js")("split", 2, function (e, t, i, d) {
  var p = i;
  if ("abbc".split(/(b)*/)[1] == "c" || "test".split(/(?:)/, -1).length != 4 || "ab".split(/(?:ab)*/).length != 2 || ".".split(/(.?)(.?)/).length != 4 || ".".split(/()()/).length > 1 || "".split(/.?/).length) {
    p = function (e, t) {
      var r = String(this);
      if (e === undefined && t === 0) {
        return [];
      }
      if (!n(e)) {
        return i.call(r, e, t);
      }
      for (var o, a, s, c = [], l = (e.ignoreCase ? "i" : "") + (e.multiline ? "m" : "") + (e.unicode ? "u" : "") + (e.sticky ? "y" : ""), f = 0, d = t === undefined ? 4294967295 : t >>> 0, p = new RegExp(e.source, l + "g"); (o = u.call(p, r)) && (!((a = p.lastIndex) > f) || !(c.push(r.slice(f, o.index)), o.length > 1 && o.index < r.length && h.apply(c, o.slice(1)), s = o[0].length, f = a, c.length >= d));) {
        if (p.lastIndex === o.index) {
          p.lastIndex++;
        }
      }
      if (f === r.length) {
        if (!!s || !p.test("")) {
          c.push("");
        }
      } else {
        c.push(r.slice(f));
      }
      if (c.length > d) {
        return c.slice(0, d);
      } else {
        return c;
      }
    };
  } else if ("0".split(undefined, 0).length) {
    p = function (e, t) {
      if (e === undefined && t === 0) {
        return [];
      } else {
        return i.call(this, e, t);
      }
    };
  }
  return [function (i, n) {
    var r = e(this);
    var o = i == null ? undefined : i[t];
    if (o !== undefined) {
      return o.call(i, r, n);
    } else {
      return p.call(String(r), i, n);
    }
  }, function (e, t) {
    var n = d(p, e, this, t, p !== i);
    if (n.done) {
      return n.value;
    }
    var u = r(e);
    var h = String(this);
    var m = o(u, RegExp);
    var g = u.unicode;
    var _ = (u.ignoreCase ? "i" : "") + (u.multiline ? "m" : "") + (u.unicode ? "u" : "") + (f ? "y" : "g");
    var v = new m(f ? u : "^(?:" + u.source + ")", _);
    var y = t === undefined ? 4294967295 : t >>> 0;
    if (y === 0) {
      return [];
    }
    if (h.length === 0) {
      if (c(v, h) === null) {
        return [h];
      } else {
        return [];
      }
    }
    var b = 0;
    for (var E = 0, T = []; E < h.length;) {
      v.lastIndex = f ? E : 0;
      var A;
      var x = c(v, f ? h : h.slice(E));
      if (x === null || (A = l(s(v.lastIndex + (f ? 0 : E)), h.length)) === b) {
        E = a(h, E, g);
      } else {
        T.push(h.slice(b, E));
        if (T.length === y) {
          return T;
        }
        for (var S = 1; S <= x.length - 1; S++) {
          T.push(x[S]);
          if (T.length === y) {
            return T;
          }
        }
        E = b = A;
      }
    }
    T.push(h.slice(b));
    return T;
  }];
});