var n = require("./safe-buffer.js").Buffer;
var r = require("./buffer-xor.js");
function o(e, t, i) {
  var o = t.length;
  var a = r(t, e._cache);
  e._cache = e._cache.slice(o);
  e._prev = n.concat([e._prev, i ? t : a]);
  return a;
}
exports.encrypt = function (e, t, i) {
  var r;
  var a = n.allocUnsafe(0);
  while (t.length) {
    if (e._cache.length === 0) {
      e._cache = e._cipher.encryptBlock(e._prev);
      e._prev = n.allocUnsafe(0);
    }
    if (!(e._cache.length <= t.length)) {
      a = n.concat([a, o(e, t, i)]);
      break;
    }
    r = e._cache.length;
    a = n.concat([a, o(e, t.slice(0, r), i)]);
    t = t.slice(r);
  }
  return a;
};