var n = require("./core-js-_an-object.js");
var r = require("./core-js-_to-length.js");
var o = require("./core-js-_advance-string-index.js");
var a = require("./core-js-_regexp-exec-abstract.js");
require("./core-js-_fix-re-wks.js")("match", 1, function (e, t, i, s) {
  return [function (i) {
    var n = e(this);
    var r = i == null ? undefined : i[t];
    if (r !== undefined) {
      return r.call(i, n);
    } else {
      return new RegExp(i)[t](String(n));
    }
  }, function (e) {
    var t = s(i, e, this);
    if (t.done) {
      return t.value;
    }
    var c = n(e);
    var u = String(this);
    if (!c.global) {
      return a(c, u);
    }
    var l = c.unicode;
    c.lastIndex = 0;
    for (var h, f = [], d = 0; (h = a(c, u)) !== null;) {
      var p = String(h[0]);
      f[d] = p;
      if (p === "") {
        c.lastIndex = o(u, r(c.lastIndex), l);
      }
      d++;
    }
    if (d === 0) {
      return null;
    } else {
      return f;
    }
  }];
});