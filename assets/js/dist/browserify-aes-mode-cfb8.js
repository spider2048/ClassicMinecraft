var n = require("./safe-buffer.js").Buffer;
function r(e, t, i) {
  var r = e._cipher.encryptBlock(e._prev)[0] ^ t;
  e._prev = n.concat([e._prev.slice(1), n.from([i ? t : r])]);
  return r;
}
exports.encrypt = function (e, t, i) {
  for (var o = t.length, a = n.allocUnsafe(o), s = -1; ++s < o;) {
    a[s] = r(e, t[s], i);
  }
  return a;
};