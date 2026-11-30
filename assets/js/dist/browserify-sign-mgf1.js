var n = require("./create-hash-browser.js");
var r = require("./safe-buffer.js").Buffer;
function o(e) {
  var t = r.allocUnsafe(4);
  t.writeUInt32BE(e, 0);
  return t;
}
module.exports = function (e, t) {
  var i;
  for (var a = r.alloc(0), s = 0; a.length < t;) {
    i = o(s++);
    a = r.concat([a, n("sha1").update(e).update(i).digest()]);
  }
  return a.slice(0, t);
};