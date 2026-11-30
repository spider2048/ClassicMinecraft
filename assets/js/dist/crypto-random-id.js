var t = require("./buffer-browser.js").Buffer;
var n = require("./crypto-browserify.js");
module.exports = function (e, i) {
  if (t.isBuffer(e)) {
    i = e;
    e = 0;
  }
  if (typeof e != "number") {
    e = 16;
  }
  if (!t.isBuffer(i)) {
    var r = Math.log(Math.pow(64, e)) / Math.log(2) / 8;
    i = n.randomBytes(r);
  }
  return i.toString("base64").replace(/\//g, "_").replace(/\+/g, "-").replace(/=/g, "").substr(0, e || undefined);
};