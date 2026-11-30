var n = require("./inherits.js");
var r = require("./buffer-browser.js").Buffer;
var o = require("./der-decoder.js");
function a(e) {
  o.call(this, e);
  this.enc = "pem";
}
n(a, o);
module.exports = a;
a.prototype.decode = function (e, t) {
  for (var i = e.toString().split(/[\r\n]+/g), n = t.label.toUpperCase(), a = /^-----(BEGIN|END) ([^-]+)-----$/, s = -1, c = -1, u = 0; u < i.length; u++) {
    var l = i[u].match(a);
    if (l !== null && l[2] === n) {
      if (s !== -1) {
        if (l[1] !== "END") {
          break;
        }
        c = u;
        break;
      }
      if (l[1] !== "BEGIN") {
        break;
      }
      s = u;
    }
  }
  if (s === -1 || c === -1) {
    throw new Error("PEM section not found for: " + n);
  }
  var h = i.slice(s + 1, c).join("");
  h.replace(/[^a-z0-9\+\/=]+/gi, "");
  var f = new r(h, "base64");
  return o.prototype.decode.call(this, f, t);
};