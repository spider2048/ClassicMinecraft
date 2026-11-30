var n = require("./safe-buffer.js").Buffer;
function r(e, t, i) {
  var n;
  var r;
  for (var a = -1, s = 0; ++a < 8;) {
    n = t & 1 << 7 - a ? 128 : 0;
    s += ((r = e._cipher.encryptBlock(e._prev)[0] ^ n) & 128) >> a % 8;
    e._prev = o(e._prev, i ? n : r);
  }
  return s;
}
function o(e, t) {
  var i = e.length;
  var r = -1;
  var o = n.allocUnsafe(e.length);
  for (e = n.concat([e, n.from([t])]); ++r < i;) {
    o[r] = e[r] << 1 | e[r + 1] >> 7;
  }
  return o;
}
exports.encrypt = function (e, t, i) {
  for (var o = t.length, a = n.allocUnsafe(o), s = -1; ++s < o;) {
    a[s] = r(e, t[s], i);
  }
  return a;
};