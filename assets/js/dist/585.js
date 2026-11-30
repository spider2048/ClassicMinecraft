var t = require("./buffer-browser.js").Buffer;
var n = require("./elliptic.js");
var r = require("./bn.js");
module.exports = function (e) {
  return new a(e);
};
var o = {
  secp256k1: {
    name: "secp256k1",
    byteLength: 32
  },
  secp224r1: {
    name: "p224",
    byteLength: 28
  },
  prime256v1: {
    name: "p256",
    byteLength: 32
  },
  prime192v1: {
    name: "p192",
    byteLength: 24
  },
  ed25519: {
    name: "ed25519",
    byteLength: 32
  },
  secp384r1: {
    name: "p384",
    byteLength: 48
  },
  secp521r1: {
    name: "p521",
    byteLength: 66
  }
};
function a(e) {
  this.curveType = o[e];
  this.curveType ||= {
    name: e
  };
  this.curve = new n.ec(this.curveType.name);
  this.keys = undefined;
}
function s(e, i, n) {
  if (!Array.isArray(e)) {
    e = e.toArray();
  }
  var r = new t(e);
  if (n && r.length < n) {
    var o = new t(n - r.length);
    o.fill(0);
    r = t.concat([o, r]);
  }
  if (i) {
    return r.toString(i);
  } else {
    return r;
  }
}
o.p224 = o.secp224r1;
o.p256 = o.secp256r1 = o.prime256v1;
o.p192 = o.secp192r1 = o.prime192v1;
o.p384 = o.secp384r1;
o.p521 = o.secp521r1;
a.prototype.generateKeys = function (e, t) {
  this.keys = this.curve.genKeyPair();
  return this.getPublicKey(e, t);
};
a.prototype.computeSecret = function (e, i, n) {
  i = i || "utf8";
  if (!t.isBuffer(e)) {
    e = new t(e, i);
  }
  return s(this.curve.keyFromPublic(e).getPublic().mul(this.keys.getPrivate()).getX(), n, this.curveType.byteLength);
};
a.prototype.getPublicKey = function (e, t) {
  var i = this.keys.getPublic(t === "compressed", true);
  if (t === "hybrid") {
    if (i[i.length - 1] % 2) {
      i[0] = 7;
    } else {
      i[0] = 6;
    }
  }
  return s(i, e);
};
a.prototype.getPrivateKey = function (e) {
  return s(this.keys.getPrivate(), e);
};
a.prototype.setPublicKey = function (e, i) {
  i = i || "utf8";
  if (!t.isBuffer(e)) {
    e = new t(e, i);
  }
  this.keys._importPublic(e);
  return this;
};
a.prototype.setPrivateKey = function (e, i) {
  i = i || "utf8";
  if (!t.isBuffer(e)) {
    e = new t(e, i);
  }
  var n = new r(e);
  n = n.toString(16);
  this.keys = this.curve.genKeyPair();
  this.keys._importPrivate(n);
  return this;
};