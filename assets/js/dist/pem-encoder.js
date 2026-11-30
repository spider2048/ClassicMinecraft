var n = require("./inherits.js");
var r = require("./der-encoder.js");
function o(e) {
  r.call(this, e);
  this.enc = "pem";
}
n(o, r);
module.exports = o;
o.prototype.encode = function (e, t) {
  for (var i = r.prototype.encode.call(this, e).toString("base64"), n = ["-----BEGIN " + t.label + "-----"], o = 0; o < i.length; o += 64) {
    n.push(i.slice(o, o + 64));
  }
  n.push("-----END " + t.label + "-----");
  return n.join("\n");
};