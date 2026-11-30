var e = require("./buffer-browser.js").Buffer;
var n = require("./diffie-hellman-generate-prime.js");
var r = require("./diffie-hellman-primes.js");
var o = require("./diffie-hellman-dh.js");
var a = {
  binary: true,
  hex: true,
  base64: true
};
exports.DiffieHellmanGroup = exports.createDiffieHellmanGroup = exports.getDiffieHellman = function (t) {
  var i = new e(r[t].prime, "hex");
  var n = new e(r[t].gen, "hex");
  return new o(i, n);
};
exports.createDiffieHellman = exports.DiffieHellman = function t(i, r, s, c) {
  if (e.isBuffer(r) || a[r] === undefined) {
    return t(i, "binary", r, s);
  } else {
    r = r || "binary";
    c = c || "binary";
    s = s || new e([2]);
    if (!e.isBuffer(s)) {
      s = new e(s, c);
    }
    if (typeof i == "number") {
      return new o(n(i, s), s, true);
    } else {
      if (!e.isBuffer(i)) {
        i = new e(i, r);
      }
      return new o(i, s, true);
    }
  }
};