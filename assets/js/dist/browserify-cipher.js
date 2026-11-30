var n = require("./browserify-des.js");
var r = require("./browserify-aes-browser.js");
var o = require("./browserify-aes-modes.js");
var a = require("./browserify-des-modes.js");
var s = require("./evp_bytestokey.js");
function c(e, t, i) {
  e = e.toLowerCase();
  if (o[e]) {
    return r.createCipheriv(e, t, i);
  }
  if (a[e]) {
    return new n({
      key: t,
      iv: i,
      mode: e
    });
  }
  throw new TypeError("invalid suite type");
}
function u(e, t, i) {
  e = e.toLowerCase();
  if (o[e]) {
    return r.createDecipheriv(e, t, i);
  }
  if (a[e]) {
    return new n({
      key: t,
      iv: i,
      mode: e,
      decrypt: true
    });
  }
  throw new TypeError("invalid suite type");
}
exports.createCipher = exports.Cipher = function (e, t) {
  var i;
  var n;
  e = e.toLowerCase();
  if (o[e]) {
    i = o[e].key;
    n = o[e].iv;
  } else {
    if (!a[e]) {
      throw new TypeError("invalid suite type");
    }
    i = a[e].key * 8;
    n = a[e].iv;
  }
  var r = s(t, false, i, n);
  return c(e, r.key, r.iv);
};
exports.createCipheriv = exports.Cipheriv = c;
exports.createDecipher = exports.Decipher = function (e, t) {
  var i;
  var n;
  e = e.toLowerCase();
  if (o[e]) {
    i = o[e].key;
    n = o[e].iv;
  } else {
    if (!a[e]) {
      throw new TypeError("invalid suite type");
    }
    i = a[e].key * 8;
    n = a[e].iv;
  }
  var r = s(t, false, i, n);
  return u(e, r.key, r.iv);
};
exports.createDecipheriv = exports.Decipheriv = u;
exports.listCiphers = exports.getCiphers = function () {
  return Object.keys(a).concat(r.getCiphers());
};