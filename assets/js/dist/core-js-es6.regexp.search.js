var n = require("./core-js-_an-object.js");
var r = require("./core-js-_same-value.js");
var o = require("./core-js-_regexp-exec-abstract.js");
require("./core-js-_fix-re-wks.js")("search", 1, function (e, t, i, a) {
  return [function (i) {
    var n = e(this);
    var r = i == null ? undefined : i[t];
    if (r !== undefined) {
      return r.call(i, n);
    } else {
      return new RegExp(i)[t](String(n));
    }
  }, function (e) {
    var t = a(i, e, this);
    if (t.done) {
      return t.value;
    }
    var s = n(e);
    var c = String(this);
    var u = s.lastIndex;
    if (!r(u, 0)) {
      s.lastIndex = 0;
    }
    var l = o(s, c);
    if (!r(s.lastIndex, u)) {
      s.lastIndex = u;
    }
    if (l === null) {
      return -1;
    } else {
      return l.index;
    }
  }];
});