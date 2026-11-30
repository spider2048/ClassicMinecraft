var n = require("./buffer-xor.js");
var r = require("./safe-buffer.js").Buffer;
var o = require("./browserify-aes-incr32.js");
function a(e) {
  var t = e._cipher.encryptBlockRaw(e._prev);
  o(e._prev);
  return t;
}
exports.encrypt = function (e, t) {
  var i = Math.ceil(t.length / 16);
  var o = e._cache.length;
  e._cache = r.concat([e._cache, r.allocUnsafe(i * 16)]);
  for (var s = 0; s < i; s++) {
    var c = a(e);
    var u = o + s * 16;
    e._cache.writeUInt32BE(c[0], u + 0);
    e._cache.writeUInt32BE(c[1], u + 4);
    e._cache.writeUInt32BE(c[2], u + 8);
    e._cache.writeUInt32BE(c[3], u + 12);
  }
  var l = e._cache.slice(0, t.length);
  e._cache = e._cache.slice(t.length);
  return n(t, l);
};