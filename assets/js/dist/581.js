var n = require("./asn1-api.js");
var r = n.define("Time", function () {
  this.choice({
    utcTime: this.utctime(),
    generalTime: this.gentime()
  });
});
var o = n.define("AttributeTypeValue", function () {
  this.seq().obj(this.key("type").objid(), this.key("value").any());
});
var a = n.define("AlgorithmIdentifier", function () {
  this.seq().obj(this.key("algorithm").objid(), this.key("parameters").optional());
});
var s = n.define("SubjectPublicKeyInfo", function () {
  this.seq().obj(this.key("algorithm").use(a), this.key("subjectPublicKey").bitstr());
});
var c = n.define("RelativeDistinguishedName", function () {
  this.setof(o);
});
var u = n.define("RDNSequence", function () {
  this.seqof(c);
});
var l = n.define("Name", function () {
  this.choice({
    rdnSequence: this.use(u)
  });
});
var h = n.define("Validity", function () {
  this.seq().obj(this.key("notBefore").use(r), this.key("notAfter").use(r));
});
var f = n.define("Extension", function () {
  this.seq().obj(this.key("extnID").objid(), this.key("critical").bool().def(false), this.key("extnValue").octstr());
});
var d = n.define("TBSCertificate", function () {
  this.seq().obj(this.key("version").explicit(0).int(), this.key("serialNumber").int(), this.key("signature").use(a), this.key("issuer").use(l), this.key("validity").use(h), this.key("subject").use(l), this.key("subjectPublicKeyInfo").use(s), this.key("issuerUniqueID").implicit(1).bitstr().optional(), this.key("subjectUniqueID").implicit(2).bitstr().optional(), this.key("extensions").explicit(3).seqof(f).optional());
});
var p = n.define("X509Certificate", function () {
  this.seq().obj(this.key("tbsCertificate").use(d), this.key("signatureAlgorithm").use(a), this.key("signatureValue").bitstr());
});
module.exports = p;