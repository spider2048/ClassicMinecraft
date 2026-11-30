var n = require("./safe-buffer.js").Buffer;
var r = require("./create-hash-md5.js");
module.exports = function (e, t, i, o) {
  if (!n.isBuffer(e)) {
    e = n.from(e, "binary");
  }
  if (t && (n.isBuffer(t) || (t = n.from(t, "binary")), t.length !== 8)) {
    throw new RangeError("salt should be Buffer with 8 byte length");
  }
  for (var a = i / 8, s = n.alloc(a), c = n.alloc(o || 0), u = n.alloc(0); a > 0 || o > 0;) {
    var l = new r();
    l.update(u);
    l.update(e);
    if (t) {
      l.update(t);
    }
    u = l.digest();
    var h = 0;
    if (a > 0) {
      var f = s.length - a;
      h = Math.min(a, u.length);
      u.copy(s, f, 0, h);
      a -= h;
    }
    if (h < u.length && o > 0) {
      var d = c.length - o;
      var p = Math.min(o, u.length - h);
      u.copy(c, d, h, h + p);
      o -= p;
    }
  }
  u.fill(0);
  return {
    key: s,
    iv: c
  };
};