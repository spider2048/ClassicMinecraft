var e = require("./buffer-browser.js").Buffer;
var n = require("./buffer-xor.js");
function r(e) {
  e._prev = e._cipher.encryptBlock(e._prev);
  return e._prev;
}
exports.encrypt = function (t, i) {
  while (t._cache.length < i.length) {
    t._cache = e.concat([t._cache, r(t)]);
  }
  var o = t._cache.slice(0, i.length);
  t._cache = t._cache.slice(i.length);
  return n(i, o);
};