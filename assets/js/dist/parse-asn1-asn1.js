var n = require("./asn1-api.js");
exports.certificate = require("./parse-asn1-certificate.js");
var r = n.define("RSAPrivateKey", function () {
  this.seq().obj(this.key("version").int(), this.key("modulus").int(), this.key("publicExponent").int(), this.key("privateExponent").int(), this.key("prime1").int(), this.key("prime2").int(), this.key("exponent1").int(), this.key("exponent2").int(), this.key("coefficient").int());
});
exports.RSAPrivateKey = r;
var o = n.define("RSAPublicKey", function () {
  this.seq().obj(this.key("modulus").int(), this.key("publicExponent").int());
});
exports.RSAPublicKey = o;
var a = n.define("SubjectPublicKeyInfo", function () {
  this.seq().obj(this.key("algorithm").use(s), this.key("subjectPublicKey").bitstr());
});
exports.PublicKey = a;
var s = n.define("AlgorithmIdentifier", function () {
  this.seq().obj(this.key("algorithm").objid(), this.key("none").null_().optional(), this.key("curve").objid().optional(), this.key("params").seq().obj(this.key("p").int(), this.key("q").int(), this.key("g").int()).optional());
});
var c = n.define("PrivateKeyInfo", function () {
  this.seq().obj(this.key("version").int(), this.key("algorithm").use(s), this.key("subjectPrivateKey").octstr());
});
exports.PrivateKey = c;
var u = n.define("EncryptedPrivateKeyInfo", function () {
  this.seq().obj(this.key("algorithm").seq().obj(this.key("id").objid(), this.key("decrypt").seq().obj(this.key("kde").seq().obj(this.key("id").objid(), this.key("kdeparams").seq().obj(this.key("salt").octstr(), this.key("iters").int())), this.key("cipher").seq().obj(this.key("algo").objid(), this.key("iv").octstr()))), this.key("subjectPrivateKey").octstr());
});
exports.EncryptedPrivateKey = u;
var l = n.define("DSAPrivateKey", function () {
  this.seq().obj(this.key("version").int(), this.key("p").int(), this.key("q").int(), this.key("g").int(), this.key("pub_key").int(), this.key("priv_key").int());
});
exports.DSAPrivateKey = l;
exports.DSAparam = n.define("DSAparam", function () {
  this.int();
});
var h = n.define("ECPrivateKey", function () {
  this.seq().obj(this.key("version").int(), this.key("privateKey").octstr(), this.key("parameters").optional().explicit(0).use(f), this.key("publicKey").optional().explicit(1).bitstr());
});
exports.ECPrivateKey = h;
var f = n.define("ECParameters", function () {
  this.choice({
    namedCurve: this.objid()
  });
});
exports.signature = n.define("signature", function () {
  this.seq().obj(this.key("r").int(), this.key("s").int());
});