var t = require("./buffer-browser.js").Buffer;
function n(e) {
  return (n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
var r = require("./parse-asn1-asn1.js");
var o = require("./parse-asn1-aesid.js");
var a = require("./parse-asn1-fixProc.js");
var s = require("./browserify-aes-browser.js");
var c = require("./pbkdf2-browser.js");
function u(e) {
  var i;
  if (n(e) === "object" && !t.isBuffer(e)) {
    i = e.passphrase;
    e = e.key;
  }
  if (typeof e == "string") {
    e = new t(e);
  }
  var u;
  var l;
  var h = a(e, i);
  var f = h.tag;
  var d = h.data;
  switch (f) {
    case "CERTIFICATE":
      l = r.certificate.decode(d, "der").tbsCertificate.subjectPublicKeyInfo;
    case "PUBLIC KEY":
      l ||= r.PublicKey.decode(d, "der");
      switch (u = l.algorithm.algorithm.join(".")) {
        case "1.2.840.113549.1.1.1":
          return r.RSAPublicKey.decode(l.subjectPublicKey.data, "der");
        case "1.2.840.10045.2.1":
          l.subjectPrivateKey = l.subjectPublicKey;
          return {
            type: "ec",
            data: l
          };
        case "1.2.840.10040.4.1":
          l.algorithm.params.pub_key = r.DSAparam.decode(l.subjectPublicKey.data, "der");
          return {
            type: "dsa",
            data: l.algorithm.params
          };
        default:
          throw new Error("unknown key id " + u);
      }
      throw new Error("unknown key type " + f);
    case "ENCRYPTED PRIVATE KEY":
      d = function (e, i) {
        var n = e.algorithm.decrypt.kde.kdeparams.salt;
        var r = parseInt(e.algorithm.decrypt.kde.kdeparams.iters.toString(), 10);
        var a = o[e.algorithm.decrypt.cipher.algo.join(".")];
        var u = e.algorithm.decrypt.cipher.iv;
        var l = e.subjectPrivateKey;
        var h = parseInt(a.split("-")[1], 10) / 8;
        var f = c.pbkdf2Sync(i, n, r, h);
        var d = s.createDecipheriv(a, f, u);
        var p = [];
        p.push(d.update(l));
        p.push(d.final());
        return t.concat(p);
      }(d = r.EncryptedPrivateKey.decode(d, "der"), i);
    case "PRIVATE KEY":
      switch (u = (l = r.PrivateKey.decode(d, "der")).algorithm.algorithm.join(".")) {
        case "1.2.840.113549.1.1.1":
          return r.RSAPrivateKey.decode(l.subjectPrivateKey, "der");
        case "1.2.840.10045.2.1":
          return {
            curve: l.algorithm.curve,
            privateKey: r.ECPrivateKey.decode(l.subjectPrivateKey, "der").privateKey
          };
        case "1.2.840.10040.4.1":
          l.algorithm.params.priv_key = r.DSAparam.decode(l.subjectPrivateKey, "der");
          return {
            type: "dsa",
            params: l.algorithm.params
          };
        default:
          throw new Error("unknown key id " + u);
      }
      throw new Error("unknown key type " + f);
    case "RSA PUBLIC KEY":
      return r.RSAPublicKey.decode(d, "der");
    case "RSA PRIVATE KEY":
      return r.RSAPrivateKey.decode(d, "der");
    case "DSA PRIVATE KEY":
      return {
        type: "dsa",
        params: r.DSAPrivateKey.decode(d, "der")
      };
    case "EC PRIVATE KEY":
      return {
        curve: (d = r.ECPrivateKey.decode(d, "der")).parameters.value,
        privateKey: d.privateKey
      };
    default:
      throw new Error("unknown key type " + f);
  }
}
module.exports = u;
u.signature = r.signature;