var t = require("./buffer-browser.js").Buffer;
module.exports = function (e, i) {
  for (var n = Math.min(e.length, i.length), r = new t(n), o = 0; o < n; ++o) {
    r[o] = e[o] ^ i[o];
  }
  return r;
};